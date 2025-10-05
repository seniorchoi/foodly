# Foodly - Quick Start Guide

빠르게 시작하는 가이드입니다.

## 1. 백엔드 설정 및 실행 (5분)

```bash
# 1. 데이터베이스 생성
createdb foodly_dev

# 2. 백엔드 디렉토리로 이동
cd backend

# 3. 가상환경 생성 및 활성화 (이미 생성되어 있음)
source venv/bin/activate

# 4. 환경 변수 설정
cp .env.example .env
# .env 파일을 열어서 OPENAI_API_KEY를 추가하세요

# 5. 데이터베이스 마이그레이션 (이미 완료됨)
# export FLASK_APP=app.py
# flask db upgrade

# 6. 서버 실행
python3 app.py

# 참고: macOS에서 port 5000이 사용 중이면
# System Settings → General → AirDrop & Handoff에서
# AirPlay Receiver를 비활성화하세요
```

서버가 `http://localhost:5000`에서 실행됩니다!

**중요:** 반드시 `source venv/bin/activate`로 가상환경을 활성화한 상태에서 실행하세요!

## 2. API 테스트 (선택사항)

새 터미널에서:

```bash
# Health check
curl http://localhost:5000/health

# 출력:
# {"status":"healthy","message":"Foodly API is running"}
```

## 3. iOS 앱 실행

### 방법 1: Xcode에서 실행
```bash
open foodlyFrontend/foodlyFrontend.xcodeproj
```

Xcode에서:
1. 시뮬레이터 선택 (iPhone 15 추천)
2. ▶️ Run 버튼 클릭

### 방법 2: 명령줄에서 실행
```bash
cd foodlyFrontend
xcodebuild -project foodlyFrontend.xcodeproj \
  -scheme foodlyFrontend \
  -destination 'platform=iOS Simulator,name=iPhone 15' \
  build
```

## 4. 앱 사용하기

### 첫 화면 (홈 탭)
- 음식 기록이 날짜별로 표시됩니다
- 아직 기록이 없으면 빈 화면이 보입니다

### 음식 추가 (+ 탭)
1. "사진 선택" 버튼 클릭
2. 갤러리에서 음식 사진 선택
3. "분석하기" 버튼 클릭
4. AI가 음식을 분석합니다 (OpenAI API 키 필요)
5. 결과 확인 후 "저장" 클릭

### 설정 탭
- 사용자 정보 (현재 모의 데이터)
- 앱 버전 정보

## 주의사항

### OpenAI API 키가 필요합니다
- `backend/.env` 파일에 `OPENAI_API_KEY=your-key`를 설정해야 합니다
- OpenAI API 키가 없으면 이미지 분석 기능이 작동하지 않습니다
- https://platform.openai.com/api-keys 에서 발급 가능

### 현재 로컬 개발 모드
- 백엔드: `http://localhost:5000`
- iOS 앱: 시뮬레이터만 지원 (실제 기기는 네트워크 설정 필요)
- 인증: 모의 사용자 (user_id=1) 사용 중

### 이미지 표시
- 현재 버전에서는 업로드한 이미지가 플레이스홀더로 표시됩니다
- 실제 이미지 로딩은 추가 구현이 필요합니다

## 문제 해결

### PostgreSQL 연결 실패
```bash
# PostgreSQL이 실행 중인지 확인
brew services list | grep postgresql

# PostgreSQL 시작
brew services start postgresql@16
```

### 포트 5000이 이미 사용 중
```bash
# 다른 프로세스 종료
lsof -ti:5000 | xargs kill -9

# 또는 app.py에서 포트 변경
```

### iOS 앱 빌드 실패
- Xcode 버전 확인 (15.0+ 권장)
- Swift 파일들이 프로젝트에 추가되었는지 확인
- Clean Build Folder (Shift + Cmd + K)

## 다음 단계

1. ✅ 백엔드와 iOS 앱 실행 완료
2. 📸 실제 음식 사진으로 테스트
3. 🔐 인증 시스템 추가 (Apple/Google Sign-In)
4. 🚀 프로덕션 배포 (Heroku, App Store)

## 추가 문서

- [전체 README](README.md) - 프로젝트 전체 개요
- [Backend README](backend/README.md) - API 문서
- [Todo List](todo.md) - 개발 진행 상황
- [Instructions](instructions.md) - 상세 프로젝트 명세
