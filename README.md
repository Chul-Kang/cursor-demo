# cursor-demo

멤버 목록에서 이메일을 추출·검증·정규화하는 유틸리티 모듈입니다.

## 설치

```bash
npm install
```

## 테스트

```bash
npm test
```

## 사용법

```javascript
const { extractEmails, isValidEmail, getValidEmails, normalizeEmail } = require('./src/email');

const members = [
  { name: 'Alice', email: 'alice@example.com' },
  { name: 'Bob', email: 'not-an-email' },
];

extractEmails(members);    // ['alice@example.com', 'not-an-email']
getValidEmails(members);   // ['alice@example.com']
isValidEmail('user@example.com'); // true
normalizeEmail('  user@example.com  '); // 'user@example.com'
```

## 릴리스 노트

### v1.0.0 — 멤버 이메일 추출·검증 유틸리티 추가

이번 릴리스는 멤버 목록에서 이메일을 추출하고 RFC 5322 기준으로 검증·정규화하는 기능을 추가합니다.

#### ✨ 기능

- 멤버 객체 배열에서 이메일 주소만 추출하는 `extractEmails` 추가
- W3C HTML5 / RFC 5322 정규식 기반 이메일 형식 검증 `isValidEmail` 추가 (최대 254자)
- 유효한 이메일만 필터링하는 `getValidEmails` 추가
- 공백 제거 후 유효하지 않으면 `null`을 반환하는 `normalizeEmail` 추가

#### 🧹 기타

- Node.js 내장 테스트 러너(`node --test`)로 이메일 모듈 단위 테스트 추가
- `package.json`의 `test` 스크립트를 실제 테스트 실행으로 변경
- `src/index.js` 진입점 문자열 출력 형식 정리
