# 한 잔 중국어 v0.12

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
