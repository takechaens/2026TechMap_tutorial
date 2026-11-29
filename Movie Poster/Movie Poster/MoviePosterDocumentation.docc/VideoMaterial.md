# VideoMaterial

## 영상 재생 구조

| 구성 요소 | 역할 |
| --- | --- |
| 영상 파일 | 앱에 추가한 `.mov` 또는 `.mp4` 파일 |
| `AVPlayer` | 파일을 읽고 재생 |
| `VideoMaterial` | 재생 중인 영상을 3D 표면에 표시할 재질 |
| `ModelEntity` | 영상 재질을 입힌 화면 면 |

코드에서는 `AVPlayer(url: videoURL)`로 플레이어를 만들고, 이를 `VideoMaterial(avPlayer:)`에 전달합니다. 이 재질을 영상 면의 `ModelEntity`에 지정한 뒤 플레이어의 `play()`를 호출합니다.

이 튜토리얼은 일반 2D 영상을 사용합니다. Spatial Video의 좌우 시점 처리는 다루지 않습니다.
