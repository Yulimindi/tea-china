# 한 잔 중국어 v0.25

Node.js 18 이상에서 npm start로 실행한 뒤 http://127.0.0.1:3000 을 엽니다.
npm test는 학습 데이터와 화면 스크립트를 순서대로 실행하고 홈 화면 생성을 확인합니다.

- public/index.html — 화면 골격과 스크립트 로드 순서
- public/css/style.css — 화면 디자인
- public/data/lessons.js — 레슨과 연습 문제
- public/data/vocabulary.js — 단어, 급수, 선택지 필터
- public/js/state.js — 학습 상태 초기화와 피드백
- public/js/quiz.js — 단어 퀴즈 진행 및 채점
- public/js/app.js — 홈, 레슨, 오답 복습, 음성, 진도 저장
- server.cjs — 로컬 개발 서버
- check.cjs — 시작 화면 테스트

Render에서 New → Blueprint로 Yulimindi/tea-china의 main을 연결합니다.
render.yaml은 테스트 후 public 폴더만 정적 사이트로 배포합니다.
진도는 브라우저와 주소별로 저장되며 로컬 파일에서 배포 주소로 자동 이전되지 않습니다.

## 휴대폰 설치와 오프라인 학습

배포된 HTTPS 주소를 Chrome 또는 Safari에서 열고 앱 설치 버튼을 누릅니다.
처음에는 인터넷에 연결한 상태에서 화면 아래의 오프라인 학습 준비 완료 문구를 확인합니다.
설치 후 앱에서도 처음 한 번은 온라인으로 실행하세요. 발음은 Kokoro로 생성한 표준 중국어 MP3를 서버에서 재생합니다. 처음 듣는 발음은 인터넷 연결이 필요합니다. 앱에 저장된 발음은 오프라인에서도 다시 들을 수 있습니다.

[Kokoro-82M 음성 모델 및 라이선스](https://huggingface.co/hexgrad/Kokoro-82M)
진도는 기기별로 저장되며 기기를 바꾸면 동기화되지 않습니다.

public 파일 수정 시 public/sw.js의 캐시 버전을 올리고 새 리소스를 files 목록에 등록하세요.
새 버전은 기존 앱 창과 탭을 모두 닫고 다시 열면 적용됩니다.
