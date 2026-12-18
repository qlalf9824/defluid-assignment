# 디플루이드 과제 작업 계획

[공식 명세](https://recruit.dfluid.kr/spec.html)의 수치를 우선하고, 명세에 없는 배치와 문구는 [Figma 시안](https://www.figma.com/design/Pyhwuau2FSfoXiHw24NoMz/?node-id=1-9)과 [전체 이미지](https://recruit.dfluid.kr/assets/design-full.webp)를 참고한다.

## 작업 순서

1. [x] Tailwind CSS 4, 웹폰트, 색상과 타이포그래피 등록
2. [x] [제공 에셋](https://recruit.dfluid.kr/assets/assets.zip) 확인 후 공통 레이아웃과 프로필 섹션 구현
3. [x] 고정 샘플 이미지로 뉴스레터 섹션과 입력 상태 3종 구현
4. [x] 샘플 데이터로 필터, 장소 카드, 빈 결과 화면 구현
5. [x] 1680px 시안 대조 및 375px 화면 검수
6. [x] 아래 기능 4개를 각각 별도 작업으로 연결하고 검증

정적 화면 단계에서는 고정 데이터와 컴포넌트 props로 각 상태를 확인한다. 검수용 상태 선택 UI는 제출 화면에 남기지 않는다. 각 작업은 관련 문서와 함께 하나의 커밋으로 묶는다.

## 컴포넌트 기준

`App.tsx`는 세 섹션을 순서대로 조합한다. 구조가 바뀌면 README와 AGENTS도 갱신한다.

| 경로 | 섹션 | 내부 컴포넌트 |
| --- | --- | --- |
| `src/components/profiles/` | `ProfilesSection` | `ProfileCard` |
| `src/components/newsletter/` | `NewsletterSection` | `NewsletterForm` |
| `src/components/places/` | `PlacesSection` | `ContinentFilter`, `YearRangeSlider`, `PlaceCard` |

- 같은 구조가 반복되면 데이터를 props로 받는 컴포넌트로 분리한다. 폼과 슬라이더처럼 독립적인 상태나 키보드 조작이 있는 요소도 분리한다.
- 여러 섹션에서 마크업과 동작이 같을 때만 공용으로 옮긴다. 제목의 모양만 같으면 `type-section`을 재사용한다. 프로필과 장소 카드는 따로 유지한다.
- 필터 선택값은 두 필터와 목록을 조합하는 `PlacesSection`에 둔다. 입력값과 검증 상태는 폼에서 관리한다.

## 디자인 기준

1680px에서 컨테이너는 좌우 80px 여백을 포함해 최대 1680px로 가운데 정렬한다. 뉴스레터 배경은 화면 양끝까지 확장한다. 아래 값은 px 단위이며 스타일 정의는 [index.css](./src/styles/index.css)에서 관리한다.

| 클래스 | 용도 | 폰트 / 굵기 | 크기 / 행간 |
| --- | --- | --- | --- |
| `type-section` | 프로필·장소 섹션 제목 | Exo 2 400 | 48 / 72 |
| `type-heading` | 프로필·뉴스레터 제목 | Montserrat 700 | 24 / 36 |
| `type-body` | 본문 | Montserrat 400 | 18 / 30 |
| `type-link` | 대문자 링크 | Exo 2 700 | 18 / 30 |
| `type-note` | 배경 위 보조 문구 | Montserrat 400 | 14 / 22 |
| `type-label` | 폼 라벨 | Exo 2 700 | 16 / 기본 |
| `type-input`, `type-tab` | 입력값·placeholder·대륙 탭 | Exo 2 400 | 16 / 기본 |
| `type-handle` | 슬라이더 연도 | Exo 2 400 | 14 / 기본 |
| `type-card-title`, `type-card-year` | 장소명·연도 | Montserrat 700·400 | 16 / 기본 |
| `type-card-body` | 장소 설명 | Montserrat 400 | 14 / 기본 |

자간은 연도 핸들만 기본값이고 나머지는 `-0.015em`이다. 색상은 아래 이름에 `bg-`, `text-`, `border-` 등을 붙여 쓴다.

| 용도 | 테마 이름과 값 |
| --- | --- |
| 기본 | `surface` 흰색, `ink` 검정, `copy` 검정 80% |
| 링크 | `link` #18a0fb, `link-hover` #087dc3 |
| 카드·필터 | `card` #ececec, `track` #999999, `filter-border` 검정 50% |
| 배경 위 콘텐츠 | `overlay` 검정 50%, `on-image` 흰색, `image-copy` 흰색 80%, `image-note` 흰색 60% |
| 구분선·입력창 | `divider` 흰색 50%, `field` 흰색 10%, 테두리와 글자는 `on-image` |
| 유효성 | `valid` #00c300, `invalid` #ff6633 |

## 정적 화면 체크리스트

### 1. 프로필

- [x] 위 여백 120, 카드 3열과 열 간격 20을 적용한다. 제목 아래 간격은 명세 134와 전체 이미지가 달라 두 줄 제목 아래 70으로 사진 시작점(y=334)을 맞췄다.
- [x] 원형 사진 지름 108, 사진과 제목 사이 40, 본문과 링크 위에 각각 24를 둔다.
- [x] LEARN MORE 버튼의 기본·hover 색상과 키보드 포커스를 유지하고, 상세 기능 구현 전까지 준비 중 안내를 표시한다.

### 2. 뉴스레터

입력창 구현과 검수에는 [Figma @ Input validation](https://www.figma.com/design/Pyhwuau2FSfoXiHw24NoMz/디플루이드-채용-과제?node-id=2310-60)을 참고한다. `Subscribe to our newsletter` 라벨은 가운데 정렬하고, 오류 문구는 입력 텍스트의 왼쪽 시작점에 맞춘다. 시안 예시인 `email@domain.com`과 `emaildomaincom`으로 각각 유효·오류 상태를 확인한다.

- [x] 높이 740, 배경 가운데 정렬과 cover, 오버레이를 적용한다. 위에서 152만큼 내려 콘텐츠를 가운데 정렬한다.
- [x] 제목과 본문 사이 23, 두께 1인 구분선 위아래 32, 보조 문구와 폼 사이 106을 둔다.
- [x] 폼 최대 폭 500, 라벨 아래 16, 입력창 높이 50, 반경 7, 배경 흐림 5, 버튼 폭 56, 아이콘 32를 적용한다.
- [x] 기본 상태는 흰 테두리와 `Enter your email`, 유효 상태는 초록 테두리와 흰 아이콘으로 표시한다.
- [x] 오류 상태는 주황 테두리와 흐린 회색 아이콘을 적용하고 아래에 `Please enter a valid email!`을 주황색으로 표시한다.

### 3. 필터와 장소 카드

- [x] 위 여백 120, 제목 아래 59, 필터 사이 20, 필터 아래 67을 둔다.
- [x] 높이 50인 알약형 필터에 안쪽 여백 5, 탭 높이 40, 좌우 여백 16을 적용한다. 선택한 탭은 검정 바탕에 흰 글자로 표시한다.
- [x] 슬라이더 높이 50, 최대 폭 408, 트랙 높이 10, 연도 핸들 지름 40을 적용한다.
- [x] 768px 미만에서는 장소 카드를 한 열로 쌓아 페이지와 함께 세로로 스크롤한다. 768/1024/1280px부터 각각 2/3/4장까지 온전히 표시하고, 더 있으면 다음 카드의 절반을 노출한다. 가로 스크롤바는 목록에서만 숨긴다.
- [x] 카드 간격 20, 최소 높이 415, 반경 10, 안쪽 여백 20에 위쪽만 15를 적용한다.
- [x] 이미지는 360:227 비율과 cover, 반경 5를 적용하고 본문은 6줄로 제한한다.
- [x] 결과가 없으면 필터는 유지하고 목록 자리에 `No places found.`와 `Reset filters` 버튼을 표시한다.

## 디자인 검수 후 연결할 기능

| 작업 | 완료 기준 |
| --- | --- |
| 프로필 순서 (구현 완료) | `src/services/profile.ts`의 `getProfiles()`가 Fisher–Yates로 섞은 복사본을 반환한다. 섹션은 마운트 동안 순서를 유지한다. 새로고침 시 이전 순서가 다시 나올 수 있다. |
| 랜덤 배경 유지 (실제 연동 검증 완료) | Unsplash 사진이 로드되면 localStorage에 저장하고 재방문 시 재사용한다. 사진이 없으면 이미지와 오버레이를 생략하고 구독 폼은 유지한다. |
| 뉴스레터 검증 | 입력 즉시 검사한다. 빈 값이나 공백만 남으면 오류를 지우고 버튼을 비활성화한다. 유효할 때만 Enter와 버튼으로 제출하며 실제 전송 없이 입력값을 초기화한다. |
| 대륙 필터 (구현 완료) | 전체 12장, Asia 4장, Europe 3장, America 3장, Oceania 2장. 대륙을 바꾸면 첫 카드부터 표시한다. |
| 연도 및 복합 필터 (구현 완료) | 선택한 대륙과 연도 범위의 교집합을 양 끝값 포함으로 표시한다. 빈 결과에서 Reset filters로 전체 대륙과 기간을 복원한다. |

## 명세에 없는 동작 제안

- 필터는 공간이 부족하면 위아래로 쌓고 뉴스레터 높이는 내용에 맞춰 늘린다.
- 연도는 1000, 1300, 1700, 2000 네 지점에서 최소 한 구간을 선택한다. 선택한 원과 구간은 검정, 나머지는 회색으로 표시한다.
- Unsplash Access Key는 서버에서만 사용한다. [설정 방법](./README.md#뉴스레터-배경-설정)을 참고한다.
- [ ] [Vercel 배포](./README.md#vercel-배포) 후 실제 배포 주소에서 배경 로드와 재방문 시 사진 유지를 확인한다.
