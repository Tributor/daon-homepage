# daon-homepage

주식회사 다온에이아이랩(DAON AI Lab) 홈페이지. 빌드 과정 없는 정적 사이트이며 GitHub Pages로 배포합니다.

## 구조

| 파일 | 내용 |
| --- | --- |
| `index.html` | 메인 (히어로, 브랜드 영상, 워크로드, 하드웨어, FAQ, 소식, 문의) |
| `about.html` | 회사 소개 |
| `platform.html` | GPU 플랫폼 |
| `services.html` | 서비스 |
| `projects.html` | 프로젝트 · 전국 거점 지도 |
| `site.css` | 전체 스타일 |
| `site.js` | 한국어/영어 전환, 메뉴, 탭, 히어로 애니메이션, 영상 자동재생 |
| `media/daon-film-720p.mp4` | 브랜드 영상 (H.264, faststart, 무음) |
| `media/film-poster.jpg` | 영상 포스터 |

## 한국어 / 영어

모든 문구는 `<span class="ko">…</span><span class="en">…</span>` 쌍으로 적습니다.
우측 상단 버튼이 `<html lang>`을 바꾸고, 선택은 `localStorage`(`daon-lang`)에 저장됩니다. `#en` 주소로 영어 화면을 바로 열 수 있습니다.

## 배포

`main` 브랜치에 푸시하면 GitHub Pages가 1~2분 안에 반영합니다.
도메인을 연결하면 저장소 루트의 `CNAME` 파일에 도메인을 적습니다.
