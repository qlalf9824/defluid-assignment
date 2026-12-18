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

## 뉴스레터 배경 설정

랜덤 배경 사진을 사용하려면 다음 단계를 따릅니다.

1. [Unsplash Developers](https://unsplash.com/developers)에서 앱을 등록하고 Access Key를 발급받습니다.
2. 루트의 `.env.example`을 `.env.local`로 복사하고 `UNSPLASH_ACCESS_KEY=` 뒤에 Access Key를 입력합니다. Secret Key는 필요하지 않습니다. 키 이름에 `VITE_`를 붙이지 않습니다.
3. 개발 서버를 다시 시작합니다. `npm run preview`도 같은 설정을 사용합니다.

첫 방문 시 `GET /api/background`에서 가로형 바다 사진을 조회합니다. 이미지 로드에 성공하면 사진 ID, URL, 작가 이름과 계정을 localStorage의 `defluid:newsletter-background:v1`에 저장합니다. 같은 브라우저와 같은 출처(프로토콜·호스트·포트)에서는 저장된 사진을 재사용합니다. 새 사진을 테스트하려면 해당 항목만 삭제하고 새로고침합니다.

사진 오른쪽 아래에 작가 프로필과 Unsplash 링크를 표시합니다. 표시할 사진이 없거나 로드에 실패하면 배경 이미지와 오버레이를 생략하고 단색 배경에 구독 폼을 표시합니다. 저장소가 차단되면 재방문 시 사진이 달라질 수 있습니다.

## Vercel 배포

1. 저장소 루트를 프로젝트로 가져오고 Vite 프리셋을 사용합니다. 빌드 명령은 `npm run build`, 출력 폴더는 `dist`입니다.
2. 프로젝트의 Settings → Environment Variables에 `UNSPLASH_ACCESS_KEY`를 등록합니다. Production과 사진이 필요한 Preview 환경을 선택합니다. 로컬의 `.env.local`은 배포되지 않습니다.
3. 배포 후 첫 방문에서 뉴스레터 배경과 작가 링크를 확인합니다. 키를 변경한 경우 다시 배포합니다.

로컬 개발과 미리보기에서는 Vite 미들웨어가 `api/background.ts`의 `backgroundHandler`를 사용합니다. Vercel에서는 같은 파일의 기본 내보내기가 `GET /api/background` 요청을 처리합니다. 정적 파일인 `dist/`만 업로드하면 새 사진을 조회할 수 없습니다.

## 장소 필터

대륙과 연도를 함께 적용합니다. 처음에는 전체 12장을 표시합니다. 1000, 1300, 1700, 2000 중 두 지점을 차례로 선택하거나 범위 끝을 드래그해 조정합니다. 키보드에서는 Tab으로 연도에 포커스를 두고 방향키로 조정합니다. 선택한 구간은 양 끝 연도를 포함합니다. 결과가 없으면 `Reset filters`로 두 필터를 초기화할 수 있습니다.

## 프로젝트 구조

```text
defluid-assignment/
├── .env.example           # 서버 환경변수 예시
├── api/                   # Vercel에서 서버 함수로 실행되는 API 진입점 모음
│   └── background.ts      # 서버에서 Unsplash 배경 사진을 조회하는 GET /api/background 핸들러
├── tests/                 # 배경 API, 저장, 이메일 검증, 장소 필터와 연도 계산 테스트
├── src/
│   ├── assets/            # 이미지와 아이콘
│   ├── components/
│   │   ├── newsletter/    # 뉴스레터 배경과 구독 폼
│   │   ├── places/        # 대륙·연도 필터와 장소 카드 그리드
│   │   └── profiles/      # 프로필 섹션과 카드
│   ├── hooks/
│   │   ├── useBackgroundImage.ts  # 뉴스레터 배경 로딩 상태
│   │   └── useYearRangeSlider.ts  # 연도 선택, 드래그와 키보드 입력 처리
│   ├── services/
│   │   ├── image.ts       # 배경 조회, 저장, 중복 요청 방지
│   │   ├── place.ts       # 장소 12곳의 데이터와 대륙·연도 필터
│   │   └── profile.ts     # 임시 프로필 데이터를 섞어 반환
│   ├── types/
│   │   ├── image.ts       # 배경 이미지 타입
│   │   ├── place.ts       # 장소 타입과 대륙·연도 필터 상수 및 타입
│   │   └── profile.ts     # 프로필 데이터 타입
│   ├── utils/
│   │   ├── storage.ts     # localStorage 읽기와 쓰기
│   │   ├── shuffle.ts     # 원본을 유지하며 배열을 섞는 함수
│   │   ├── validation.ts  # 이메일 입력 상태 판별
│   │   └── yearRange.ts   # 슬라이더 위치와 연도 범위 계산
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

## 이미지 최적화

프로필 3장과 장소 사진 12장을 WebP로 변환했습니다. 프로필은 투명도를 유지한 216px 이미지로 바로 로드하고, 장소 사진은 너비를 최대 960px로 제한하고 지연 로딩을 적용했습니다.

| 파일 용량 합계 | 변경 전 | 변경 후 | 감소율 |
| --- | ---: | ---: | ---: |
| 이미지 15장 | 7.68 MB | 1.36 MB | 82.3% |
| 전체 빌드 결과물 (`dist/`) | 8.10 MB | 1.78 MB | 78.0% |

빌드 직후 디스크에 저장된 파일 크기를 기준으로 측정했습니다. 실제 전송량은 브라우저 캐시와 스크롤 위치에 따라 달라집니다.

## 검사 및 빌드

- `npm run lint` 코드 검사
- `node --test` 실제 키 없이 배경 API, 저장 동작, 이메일 형식, 장소 필터 검사
- `npm run build` 타입 검사 및 배포용 빌드
- `npm run preview` 빌드 후 `dist/` 결과 미리보기

## 문서 관리

프로젝트 구조가 바뀌면 같은 변경 작업에서 [AGENTS.md](./AGENTS.md)와 이 문서의 구조 설명을 함께 갱신합니다.
