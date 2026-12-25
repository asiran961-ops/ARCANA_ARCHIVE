# GATE : ARCANA — PUBLIC ARCHIVE

합작 세계관 GATE : ARCANA의 공개 정보 홈페이지입니다.

- 원본 보관: `main` 브랜치. 이전 제작 자료와 원본 카드 이미지 보존.
- 정리본: `site-cleanup-v1` 브랜치. 공개 홈페이지의 경량 버전.
- `index.html`: 반응형 단일 페이지. HOME / WORLD / ARCANA / HUNTER / GATE / BESTIARY / GUIDE.
- `assets/back/`: 22장의 카드 후면.
- `assets/front_temp/`: 기존 카드 전면 임시 이미지 22장. 최종 인물 이미지가 아닐 수 있으므로 공개 전 검수 필수.
- `assets/frame/*.webp`: 공용 카드 프레임.
- `data/arcana.json`: 22인의 공용 기본 정보(개별 설정 검수 필요).
- `data/monsters.json`: 몬스터 ID/명칭/분류/기본 경로. 이미지 준비 상태는 published:false.
- `assets/monsters/`: 추후 투명 배경 몬스터 에셋 저장 경로.

## 주의
현재 GitHub 저장소는 Private입니다. GitHub Pages 또는 다른 정적 호스팅으로 공개할 때는 별도의 공개 배포 방식이 필요합니다.

원본의 역방향 카드, 최초 역방향 트리거, 정립의 비공개 조건 및 개인 프롬프트는 공개 배포에 포함하지 않습니다.
`main`에 원본이 보존되므로 개발 중 이전 자료가 필요하면 해당 브랜치를 참고하세요.

몬스터 이미지 파일은 현재 이 브랜치에 업로드하지 않았습니다. 업로드 후 `data/monsters.json`과 `index.html`의 MONSTERS 배열에서 `published`를 true로 변경하세요.
