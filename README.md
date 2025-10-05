# Foodly - AI 칼로리 트래커

AI 기반 음식 칼로리 추적 앱 (한국 시장용)

## 프로젝트 개요

Foodly는 사용자가 음식 사진을 촬영하면 AI가 자동으로 영양 정보(칼로리, 단백질, 탄수화물, 지방)를 분석하여 제공하는 iOS 앱입니다.

### 주요 기능

- 📸 음식 사진 촬영 및 업로드
- 🤖 OpenAI Vision API를 통한 자동 영양 분석
- 📊 일별로 그룹화된 음식 기록 저장
- 🇰🇷 완전한 한국어 지원 (UI, 날짜, 숫자 포맷)
- 📱 SwiftUI 기반 네이티브 iOS 앱
- 🖼️ 이미지 캐싱 및 최적화
- 👆 스와이프로 삭제 기능
- 📳 햅틱 피드백
- 🔄 Pull-to-refresh
- 🗑️ 캐시 관리

## 기술 스택

### Backend
- **Framework:** Flask (Python 3.12+)
- **Database:** PostgreSQL 16+
- **AI:** OpenAI Vision API (GPT-4o)
- **ORM:** SQLAlchemy + Flask-Migrate

### Frontend
- **Framework:** SwiftUI (iOS)
- **Language:** Swift
- **Architecture:** MVVM 패턴
- **Network:** URLSession with async/await

## 프로젝트 구조

```
foodly/
├── backend/              # Flask REST API
│   ├── app.py           # Flask 앱 메인
│   ├── models.py        # 데이터베이스 모델
│   ├── routes.py        # API 엔드포인트
│   ├── openai_service.py # OpenAI Vision 통합
│   ├── config.py        # 설정
│   ├── requirements.txt # Python 의존성
│   ├── migrations/      # 데이터베이스 마이그레이션
│   └── README.md
│
├── foodlyFrontend/      # SwiftUI iOS 앱
│   └── foodlyFrontend/
│       ├── Models/      # 데이터 모델
│       ├── Views/       # SwiftUI 뷰
│       │   ├── Home/    # 홈 피드
│       │   ├── Camera/  # 카메라/업로드
│       │   └── Settings/ # 설정
│       ├── Services/    # API 서비스
│       └── Extensions/  # 유틸리티 확장
│
├── todo.md             # 개발 작업 목록
├── CLAUDE.md           # Claude Code 가이드
└── instructions.md     # 프로젝트 명세
```

## 시작하기

### 백엔드 설정

1. **PostgreSQL 데이터베이스 생성:**
```bash
createdb foodly_dev
```

2. **Python 가상환경 설정:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

3. **환경 변수 설정:**
```bash
cp .env.example .env
# .env 파일을 편집하여 OPENAI_API_KEY 등을 추가
```

4. **데이터베이스 마이그레이션:**
```bash
export FLASK_APP=app.py
flask db upgrade
```

5. **서버 실행:**
```bash
python3 app.py
```

서버는 `http://localhost:5000`에서 실행됩니다.

### iOS 앱 설정

1. **Xcode에서 프로젝트 열기:**
```bash
open foodlyFrontend/foodlyFrontend.xcodeproj
```

2. **Info.plist에 카메라 권한 추가:**
   - 자세한 가이드: [INFO_PLIST_SETUP.md](foodlyFrontend/INFO_PLIST_SETUP.md)
   - `Privacy - Camera Usage Description`: "음식 사진을 촬영하여 영양 정보를 분석합니다"
   - `Privacy - Photo Library Usage Description`: "갤러리에서 음식 사진을 선택할 수 있습니다"

3. **ngrok 터널로 연결 (실제 기기 테스트 시):**
   ```bash
   ngrok http 5000
   ```
   - ngrok URL을 `Services/APIService.swift` 37번째 줄에 업데이트

4. **시뮬레이터 또는 실제 기기에서 빌드 및 실행**

## API 엔드포인트

### 이미지 업로드 및 분석
```
POST /api/upload
Content-Type: multipart/form-data

Parameters:
- image: 이미지 파일

Response:
{
  "food_name_kr": "김치찌개",
  "calories": 450,
  "protein": 25.5,
  "carbs": 35.0,
  "fats": 18.5,
  "image_url": "/uploads/filename.jpg"
}
```

### 음식 기록 관리
- `POST /api/entries` - 새 기록 생성
- `GET /api/entries?user_id=1` - 사용자의 모든 기록 조회
- `GET /api/entries/2025-10-05?user_id=1` - 특정 날짜 기록 조회
- `DELETE /api/entries/{id}` - 기록 삭제

자세한 API 문서는 [backend/README.md](backend/README.md)를 참조하세요.

## 개발 상태

### ✅ MVP 완료! (100%)
**백엔드:**
- [x] Flask REST API 백엔드
- [x] PostgreSQL 데이터베이스 설정
- [x] OpenAI Vision API 통합
- [x] 이미지 업로드 및 압축
- [x] 전체 CRUD API 엔드포인트
- [x] 에러 핸들링 및 재시도 로직

**프론트엔드:**
- [x] SwiftUI 3탭 구조 (홈, 카메라, 설정)
- [x] 음식 기록 카드 UI
- [x] 한국어 날짜/숫자 포맷팅
- [x] API 네트워크 레이어
- [x] 실제 이미지 로딩 (RemoteImage with caching)
- [x] 카메라 권한 설정 가이드
- [x] 스와이프로 삭제 기능
- [x] Pull-to-refresh
- [x] 햅틱 피드백
- [x] 캐시 관리

**문서화:**
- [x] 전체 테스팅 가이드 ([TESTING_GUIDE.md](TESTING_GUIDE.md))
- [x] 빠른 시작 가이드 ([QUICKSTART.md](QUICKSTART.md))
- [x] API 문서
- [x] 설정 가이드

### 🚀 향후 작업 (Post-MVP)
- [ ] Apple Sign-In 인증
- [ ] Google Sign-In 인증
- [ ] Heroku 배포
- [ ] 클라우드 이미지 저장소 (S3/Cloudinary)
- [ ] 수동 항목 편집
- [ ] 영양 목표 추적
- [ ] 데이터 내보내기

## 테스트

### 백엔드 테스트
```bash
cd backend
python3 test_db.py  # 데이터베이스 연결 테스트
```

### API 테스트 (curl)
```bash
# 이미지 업로드
curl -X POST http://localhost:5000/api/upload \
  -F "image=@/path/to/food.jpg"

# 기록 조회
curl http://localhost:5000/api/entries?user_id=1
```

## 데이터베이스 스키마

### Users 테이블
- id (PK)
- email (unique)
- name
- auth_provider ('apple' | 'google')
- auth_id (unique)
- created_at

### FoodEntries 테이블
- id (PK)
- user_id (FK → Users.id)
- image_url
- food_name_kr (한국어 음식명)
- calories (칼로리)
- protein (단백질, g)
- carbs (탄수화물, g)
- fats (지방, g)
- timestamp
- created_at

## 한국어 지원

- ✅ 모든 UI 텍스트 한국어
- ✅ 날짜 포맷: "10월 5일 일요일"
- ✅ 시간 포맷: "오후 2:30"
- ✅ 숫자 포맷: 한국어 로케일
- ✅ OpenAI 프롬프트: 한국어 음식명 요청
- ✅ 에러 메시지: 한국어

## 환경 변수

### Backend (.env)
```bash
OPENAI_API_KEY=your-openai-api-key
DATABASE_URL=postgresql://localhost/foodly_dev
FLASK_SECRET_KEY=your-secret-key
UPLOAD_FOLDER=uploads
CORS_ORIGINS=*
```

## 라이선스

이 프로젝트는 교육 및 개발 목적으로 제작되었습니다.

## 문의

프로젝트 관련 문의사항은 이슈를 생성해주세요.
