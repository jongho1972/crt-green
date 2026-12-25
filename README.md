# crt-green

옛날 CRT 모니터 느낌의 Claude 데스크톱 앱(Code 세션) 테마입니다. 거의 검정인 바탕(`#050805`)에 초록 글자(`#33FF33`), 고정폭 글꼴, 움직이지 않는 옅은 가로 주사선을 씁니다. 오류는 빨강, 경고는 노랑 계열로 구분합니다. 터미널과 VS Code에는 그려지지 않습니다.

A green-phosphor CRT look for Code sessions in the Claude desktop app. It draws nothing in the terminal or in editors.

## 설치 / Install

데스크톱 앱: 입력창 옆 **+** → **Plugins** → **Add marketplace**에 `jongho1972/crt-green` 입력 → **Add plugin**

셸에서:

```bash
claude plugin install crt-green --marketplace jongho1972/crt-green
```

터미널 세션의 입력창에서 (`y`로 마켓플레이스 추가 후 범위 선택):

```
/plugin install crt-green --marketplace jongho1972/crt-green
```
