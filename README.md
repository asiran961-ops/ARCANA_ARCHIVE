# GATE : ARCANA — PUBLIC ARCHIVE

합작 세계관 GATE : ARCANA의 공개 정보 홈페이지입니다.

- 원본 보관: `main` 브랜치. 이전 제작 자료와 원본 카드 이미지 보존.
- 정리본: `site-cleanup-v1` 브랜치. 공개 홈페이지의 경량 버전.
- `index.html`: 반응형 단일 페이지. HOME / WORLD / ARCANA / HUNTER / GATE / BESTIARY / GUIDE.
- `assets/back/`: 22장의 카드 후면.
- `assets/front_temp/`: 기존 카드 전면 임시 이미지 22장. 최종 인물 이미지가 아닐 수 있으므로 공개 전 검수 필수.
- `assets/frame/*.webp`: 공용 카드 프레임.
- `data/arcana.json`: 22인의 공용 기본 정보(개별 설정 검수 필요).
- `data/monsters.json`: 몬스터 ID/명칭/분류/기본 경로. 대표 몬스터 8종의 이미지 연결 완료(published:true).
- `assets/monsters/`: 투명 배경 WebP 몬스터 에셋 8종(M01–M08).

## 주의
현재 GitHub 저장소는 Private입니다. GitHub Pages 또는 다른 정적 호스팅으로 공개할 때는 별도의 공개 배포 방식이 필요합니다.

원본의 역방향 카드, 최초 역방향 트리거, 정립의 비공개 조건 및 개인 프롬프트는 공개 배포에 포함하지 않습니다.
`main`에 원본이 보존되므로 개발 중 이전 자료가 필요하면 해당 브랜치를 참고하세요.

몬스터 이미지와 도감 데이터 연결이 완료되었습니다.


## 홈페이지 실행 및 유지 관리

- 루트에서 `python -m http.server 8000`을 실행하고 브라우저에서 `http://localhost:8000`을 열면 됩니다. JSON을 불러오므로 HTML 파일을 더블클릭하는 대신 HTTP 서버를 사용하세요.
- `css/archive.css`: 공용 색상, 타로 카드 홈, 인물록, 세계관, 도감 및 모바일 레이아웃.
- `js/archive.js`: 해시 기반 메뉴 이동, 인물 검색·등급 필터, 인물 상세, 몬스터 선택 및 이전/다음.
- `data/guilds.json`: 조직/길드 공개 정보. 인물과 몬스터 정보는 기존 JSON에서 직접 읽습니다.
- 인물록의 기본 이미지는 타로 카드 후면입니다. 검수 중인 기존 전면은 상세 창에서만 임시 이미지로 선택할 수 있습니다. 공개 전 미승인 에셋을 제거하거나 최종 이미지로 교체하세요.
- 도감은 `#bestiary/M01`~`#bestiary/M08`로 개별 개체를 열 수 있습니다.
