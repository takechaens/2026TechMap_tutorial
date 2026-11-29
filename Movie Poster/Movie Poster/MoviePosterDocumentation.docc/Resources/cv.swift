import SwiftUI

struct ContentView: View {
    var body: some View {
        // ARViewContainer를 화면에 표시합니다.
        // 화면의 안전 영역 바깥까지 표시합니다.
        ARViewContainer()
            .ignoresSafeArea()
    }
}
