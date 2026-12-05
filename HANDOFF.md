# HANDOFF

## 지금까지 한 작업 (2026-12-05)
- 세무회계 도구 모음 홈페이지 `index.html`을 만들고 GitHub·Vercel에 연결.
- 사이트 이름 **SUNNY**. 디자인은 기업 재무정보 조회 사이트(financial-three-theta)와 같은 흑백 톤.
- 첫 화면: 왼쪽 제목 + 메뉴 버튼(신고서 / 계산기 / 신고 일정), 오른쪽 검은 '다가오는 신고 기한' 게시판(D-day).
- 메뉴 버튼을 누르면 아래에 목록이 펼쳐지고, 다시 누르거나 '접기'로 닫힘. 처음엔 닫혀 있음.
- 도구 목록은 정사각형 카드(가로 3개 / 900px 아래 2개 / 600px 아래 1개). 평소엔 제목만, 마우스를 올리면 설명이 펼쳐지고 제목+설명이 카드 세로 가운데. 터치 화면은 설명이 처음부터 보임.
- 같은 Vercel 팀에 배포된 도구들을 카드로 연결. 'Net 급여 계산기'는 '실수령액 계산기'로 이름을 바꿈(그 저장소 index.html·README 제목, GitHub 설명도 변경, 주소는 그대로).

## 현재 상태
- 신고서 탭(5): 법인세 작성기, 종합소득세 작성기(표시 글자 '개인') / 준비 중: 원천징수이행상황신고서, 급여대장, 연말정산
- 계산기 탭(7): 종합소득세 산출세액 계산기, 실수령액 계산기, 장부 의무 판정기, 일용직 판정 도구, 연말정산 도우미, 기업 재무정보 조회 / 준비 중: 소득구분 에이전트
- 신고 일정 탭: `ANNUAL` 배열의 연간 기한 + 매월 10일 원천세. 주말은 다음 월요일로 옮김, 공휴일은 반영 안 함.
- 알려진 오류 없음. 노트북·태블릿 폭·휴대폰 화면 확인함.

## 남은 일
- 급여대장(payroll-ledger)·연말정산(year-end-tax)은 배포 주소는 있으나 '준비 중입니다' 화면 → 완성되면 `TOOLS`의 url 주석을 풀기
- 원천징수이행상황신고서(withholding-tax-report): Windows Python + 한글 HWP 자동화라 웹 배포 불가 → '준비 중'으로 둠(사용자 결정). 웹 버전·안내 페이지가 생기면 url 채우기
- 소득구분 에이전트(income-classifier-agent): Claude Code 에이전트 프로젝트라 웹 배포 불가 → '준비 중'으로 둠(사용자 결정)
- 신고 일정에 공휴일 반영

## 주의할 점
- 새 도구 추가: `<script>`의 `TOOLS` 배열에 객체 하나(`tab`: "forms" 또는 "calc"). 자세한 칸 설명은 배열 위 주석.
- 신고 기한은 12월 결산 법인·일반 개인사업자 기준. 해마다 세법 개정 여부 확인.
- USB가 FAT32라 git safe.directory 예외가 이 폴더에 등록돼 있음. 새 PC에서는 `git config --global --add safe.directory "<드라이브>:/홈페이지"` 필요.
- 커밋 작성자는 이 저장소 로컬 설정(cho-kyeongseon, GitHub noreply 이메일).

## 실행 방법
- 설치할 것 없음. `index.html`을 브라우저로 열면 됨(글꼴 Pretendard는 인터넷에서 불러옴).
- 배포: main에 푸시하면 Vercel이 자동 배포. 수동 확인은 `vercel.cmd ls tax-tools-home --scope sunny-f574`.

## 원본 자료 위치
- 이 프로젝트는 원본 자료가 없음. 모든 내용이 `index.html` 안에 있음.
- 연결된 각 도구는 자기 저장소·Vercel 프로젝트에 있음(같은 USB의 `D:\주말수업\`, `D:\법인세 작업물\` 등).

## 링크
- 사이트: https://tax-tools-home.vercel.app
- GitHub: https://github.com/cho-kyeongseon/tax-tools-home (main)
- Vercel: 프로젝트 tax-tools-home (팀 sunny-f574)
