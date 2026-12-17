# defluid-assignment

디플루이드 채용 과제의 Figma 시안을 React, TypeScript, Vite로 구현하는 프론트엔드 프로젝트입니다.

스타일은 Tailwind CSS 4를 사용합니다. Exo 2와 Montserrat는 Fontsource로 번들에 포함합니다.
섹션별 구현 순서와 디자인 기준은 [작업 계획](./PLAN.md)에서 확인할 수 있습니다.

## 설치 및 실행

Node.js 24 이상과 npm을 권장합니다. 이미 프로젝트를 내려받았다면 프로젝트 루트에서 `npm ci`부터 실행하세요.

```sh
git clone https://github.com/qlalf9824/defluid-assignment.git
cd defluid-assignment
npm ci
npm run dev
```

터미널에 표시되는 `Local` 주소를 브라우저에서 엽니다.

## 프로젝트 구조

```text
defluid-assignment/
├── src/
│   ├── assets/            # 과제 제공 이미지와 아이콘, 샘플 배경
│   ├── components/
│   │   ├── newsletter/    # 뉴스레터 배경과 구독 폼
│   │   ├── places/        # 장소 데이터, 필터, 카드 그리드
│   │   └── profiles/      # 프로필 섹션과 카드
│   ├── services/
│   │   └── profile.ts     # 임시 프로필 데이터를 섞어 반환
│   ├── types/
│   │   └── profile.ts     # 프로필 데이터 타입
│   ├── utils/
│   │   └── shuffle.ts     # 원본을 유지하며 배열을 섞는 함수
│   ├── main.tsx           # React 앱 진입점
│   ├── App.tsx            # 최상위 화면 컴포넌트
│   └── styles/
│       └── index.css      # Tailwind 테마, 웹폰트, 타이포그래피
├── index.html             # 앱을 불러오는 HTML
├── package.json           # 의존성과 실행 스크립트
├── package-lock.json      # 의존성 버전 고정
├── vite.config.ts         # 개발 서버와 빌드 설정
├── tsconfig*.json         # TypeScript 설정
├── eslint.config.js       # 코드 검사 규칙
├── PLAN.md                # 디자인 기준과 섹션별 작업 계획
├── AGENTS.md              # 작업 및 커밋 규칙
└── README.md              # 프로젝트 안내
```

## 검사 및 빌드

- `npm run lint` 코드 검사
- `npm run build` 타입 검사 및 배포용 빌드
- `npm run preview` 빌드 후 `dist/` 결과 미리보기

## 문서 관리

정적 화면에는 [Pexels 해변 사진](https://www.pexels.com/photo/1001682/)을 샘플 배경으로 사용합니다.

프로젝트 구조가 바뀌면 같은 변경 작업에서 [AGENTS.md](./AGENTS.md)와 이 문서의 구조 설명을 함께 갱신합니다.
