# 내 비행기 찾기 (광고 없는 항공편 추적 웹앱)

편명(예: CA140, KE907, 7C1101)을 넣으면 그 비행기가 지금 어디를 날고 있는지 위성 지도와 지형 위에서 보여줘요.

## 구성
- `index.html`: 앱 화면 (지도: MapLibre, 위성사진: Esri, 지형: AWS Terrain Tiles)
- `api/callsign/[cs].js`: 위치 데이터 중계 함수. 데이터 서버(adsb.lol, 예비 adsb.fi)가 브라우저 직접 호출을 막기 때문에 필요해요.
- `manifest.webmanifest`, `sw.js`, `icons/`: 휴대폰 홈 화면 설치용 파일

## 올리는 방법 (Vercel, 무료)
1. 이 폴더를 GitHub 새 저장소에 올려요.
2. vercel.com에 GitHub 계정으로 로그인하고 **Add New → Project**에서 그 저장소를 **Import**해요.
3. 설정은 건드리지 말고 **Deploy**를 눌러요. 1분쯤 뒤에 `https://(이름).vercel.app` 주소가 생겨요.

## 휴대폰에 설치
- **아이폰**: Safari로 주소를 열고 공유 버튼 → **홈 화면에 추가**
- **안드로이드**: Chrome으로 주소를 열고 메뉴(⋮) → **앱 설치** 또는 **홈 화면에 추가**

데이터: 공개 ADS-B 커뮤니티 데이터(adsb.lol, ODbL). 개인·비상업 용도로 사용하세요.
