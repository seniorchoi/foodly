"""OpenAI Vision API service for food analysis."""
import os
import base64
import json
import time
from openai import OpenAI

# Initialize OpenAI client
client = OpenAI(api_key=os.getenv('OPENAI_API_KEY'))

# Korean food analysis prompt
FOOD_ANALYSIS_PROMPT = """이 음식 이미지를 분석하고 영양 정보를 JSON 형식으로 제공해주세요.
보이는 모든 음식을 식별하고 1인분의 양을 추정해주세요.
각 음식의 한국어 이름을 제공해주세요.

다음과 같은 JSON 형식으로 데이터를 반환해주세요:
{
  "food_name_kr": "음식의 한국어 이름",
  "calories": 총 칼로리 추정치 (숫자),
  "protein": 단백질 그램 (숫자),
  "carbs": 탄수화물 그램 (숫자),
  "fats": 지방 그램 (숫자)
}

JSON만 반환하고 다른 설명은 포함하지 마세요."""


def encode_image_to_base64(image_file):
    """Encode image file to base64 string."""
    return base64.b64encode(image_file.read()).decode('utf-8')


def analyze_food_image(image_file, max_retries=3):
    """
    Analyze food image using OpenAI Vision API.

    Args:
        image_file: File-like object (BytesIO) containing the image
        max_retries: Maximum number of retry attempts

    Returns:
        dict: {
            'food_name_kr': str,
            'calories': int,
            'protein': float,
            'carbs': float,
            'fats': float
        }

    Raises:
        ValueError: If API returns invalid response or image analysis fails
        Exception: For other API errors
    """
    # Encode image to base64
    base64_image = encode_image_to_base64(image_file)

    for attempt in range(max_retries):
        try:
            response = client.chat.completions.create(
                model="gpt-4o",
                messages=[
                    {
                        "role": "user",
                        "content": [
                            {
                                "type": "text",
                                "text": FOOD_ANALYSIS_PROMPT
                            },
                            {
                                "type": "image_url",
                                "image_url": {
                                    "url": f"data:image/jpeg;base64,{base64_image}"
                                }
                            }
                        ]
                    }
                ],
                max_tokens=500
            )

            # Extract response content
            content = response.choices[0].message.content.strip()

            # Parse JSON response
            try:
                # Remove markdown code blocks if present
                if content.startswith('```'):
                    content = content.split('```')[1]
                    if content.startswith('json'):
                        content = content[4:]
                    content = content.strip()

                result = json.loads(content)

                # Validate required fields
                required_fields = ['food_name_kr', 'calories', 'protein', 'carbs', 'fats']
                for field in required_fields:
                    if field not in result:
                        raise ValueError(f"Missing required field: {field}")

                # Convert numeric fields to appropriate types
                result['calories'] = int(result['calories'])
                result['protein'] = float(result['protein'])
                result['carbs'] = float(result['carbs'])
                result['fats'] = float(result['fats'])

                return result

            except (json.JSONDecodeError, ValueError) as e:
                if attempt < max_retries - 1:
                    time.sleep(1)  # Wait before retry
                    continue
                raise ValueError(f"음식 분석 결과를 파싱할 수 없습니다: {str(e)}")

        except Exception as e:
            if attempt < max_retries - 1:
                time.sleep(2)  # Wait longer before retry
                continue
            raise Exception(f"OpenAI API 호출 중 오류가 발생했습니다: {str(e)}")

    raise Exception("최대 재시도 횟수를 초과했습니다")


def test_openai_connection():
    """Test OpenAI API connection."""
    try:
        # Simple test call
        response = client.chat.completions.create(
            model="gpt-4o",
            messages=[{"role": "user", "content": "Hello"}],
            max_tokens=5
        )
        return True
    except Exception as e:
        print(f"OpenAI connection test failed: {str(e)}")
        return False
