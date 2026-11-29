# Movie Poster ARKit DocC Tutorial

영화 포스터를 인식하면 포스터 안쪽에 깊이감 있는 영화관 포털과 일반 Video 예고편을 표시하는 ARKit 학습 프로젝트입니다.

## 문서 보기

Xcode에서 프로젝트를 연 뒤 **Product > Build Documentation**을 실행합니다. DocC 카탈로그는 다음 경로에 있습니다.

`Movie Poster/MoviePosterDocumentation.docc`

## GitHub Pages 배포

저장소의 GitHub Pages 설정에서 **Source**를 **GitHub Actions**로 선택합니다. 이후 `main` 브랜치에 push하면 `.github/workflows/deploy-docs.yml`이 DocC archive를 정적 사이트로 변환해 배포합니다.

## 실행 조건

- 카메라가 있는 실제 iPhone 또는 iPad
- 카메라 권한 허용
- `AR Resources`에 등록된 고양이 실습 이미지
- 앱 번들에 포함된 `Cat-Box.mp4`

이 튜토리얼은 Spatial Video가 아닌 일반 Video를 사용하며, ARKit Image Tracking의 기초와 RealityKit 콘텐츠 배치를 학습하는 데 초점을 둡니다.

## 실습 자료와 선택 시작 프로젝트

본문은 새 Xcode 프로젝트 생성부터 설명합니다. 시작 프로젝트 다운로드는 필수가 아닙니다.

- `Movie Poster/MoviePosterDocumentation.docc/Resources/MoviePoster-Materials.zip`: Movie Poster Example.png와 Cat-Box.mp4
- `Movie Poster/MoviePosterDocumentation.docc/Resources/MoviePoster-Starter.zip`: 기본 Swift 파일과 Materials 폴더를 담은 선택 프로젝트
- `Starter/MoviePoster-Starter`: 시작 프로젝트 원본

완성 앱과 실습 코드는 고양이 자료를 사용합니다. 토이스토리 이미지·영상은 본문의 마지막 응용 예시에만 사용하며 두 다운로드 묶음에는 포함하지 않습니다.


새 Movie Poster Example 포스터로 교체 후 Xcode 27.1에서 참조 이미지의 대비·질감 경고가 사라진 것을 확인했습니다. 본문의 해당 경고 안내를 삭제하고 세로형 크기·레터박스 설명을 수정했습니다. 실제 기기 인식은 별도 확인이 필요합니다.
