# OPIc 모의시험

브라우저에서 영어 질문을 듣고 답변을 연습합니다. 자체 제작한 문항을 사용하며 공식 OPIc 시험이나 등급 판정 서비스가 아닙니다. 세 판 모두 기기의 브라우저 음성 합성(TTS)으로 질문을 읽습니다.

| 연습 목적 | 시작하기 | 답변 기록 |
|---|---|---|
| 질문을 듣고 시간 재기 | [간단판](https://wlrudxo.github.io/AI_OpicTest/simple/) | 녹음, 전사, 결과 파일 없음 |
| PC나 휴대폰에서 답변을 글로 남기기 | [전달판](https://wlrudxo.github.io/AI_OpicTest/) | 브라우저 음성인식(STT), TXT와 Markdown 내보내기 |
| 녹음한 답변을 다시 듣고 고치기 | [Windows 로컬판](#windows-로컬판) | PC에 녹음 저장, GPU 전사, 세션별 복기 |

## 간단판과 전달판

**간단판**에서 KT 또는 SH와 회차를 고르면 첫 질문을 두 번 읽습니다. 다음 문항은 **질문 듣기**를 누르면 시작합니다. 음성 설정에서 자동 재생을 켜거나 재생 중 **바로 답변**으로 건너뛸 수 있습니다. Enter는 대기 중에 질문을 재생하고 그 외에는 다음 문항으로 넘어갑니다. Space로 일시정지하거나 계속합니다. 전체 시계는 대기와 일시정지 시간을 빼고, 답변 시계는 90초에 주황색, 120초에 빨간색으로 바뀝니다.

**전달판**은 Android Chrome이나 iPhone Safari에서 위 HTTPS 링크를 열고 첫 답변 때 마이크를 허용하세요. 브라우저의 인식 서비스가 음성을 제공업체 서버로 보낼 수 있습니다. 앱은 음성 파일을 남기지 않습니다. 시험마다 브라우저에 텍스트를 임시 저장하므로 결과를 파일로 내려받으세요. [모바일 사용법과 Windows ZIP 실행 방법](docs/PORTABLE.md)을 참고하세요.

## Windows 로컬판

Python 3.10 이상과 NVIDIA CUDA 환경이 필요합니다. 저장소 루트의 PowerShell에서 실행하세요.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

[faster-whisper](https://github.com/SYSTRAN/faster-whisper)의 `large-v3` 모델을 로컬 Hugging Face 캐시에 별도로 준비하세요. 서버는 시작할 때 캐시에서만 모델을 읽습니다. cuDNN 9와 cuBLAS 12 DLL 위치를 지정하려면 [STT 설정](docs/STT.md)의 `OPIC_CUDA_DLL_DIR`을 사용하세요.

`.\start.bat`을 실행하고 모델이 로드되면 Chrome이나 Edge에서 [로컬 앱](http://127.0.0.1:8765/)을 엽니다. AnkiConnect가 기본 포트를 쓰면 같은 PowerShell에서 먼저 `$env:OPIC_PORT=8767`을 설정하고 실행한 뒤 `http://127.0.0.1:8767/`을 여세요. 주소나 포트를 바꾸면 기존 브라우저 설정과 미전송 녹음을 읽을 수 없으니 원래 주소에서 저장을 먼저 마치세요.

### 시험과 복기

1. 처음 설치하면 설문을 직접 작성합니다. 개인 파일 `data/survey-presets.json`에 등록된 KT 또는 SH만 불러올 수 있습니다. 프리셋에 난이도, 회차, 모드가 없으면 난이도 5, 01회차, 실전 모드로 시작합니다. 비어 있는 수강 정보는 처음 한 번 선택하면 브라우저가 프로필별로 기억합니다.
2. 관심 항목 69개 중 12개 이상을 고릅니다. 여가는 2개 이상, 취미, 운동, 휴가 및 출장은 각 영역에서 1개 이상 선택합니다. 난이도 1–6과 회차 01–10, 실전 또는 연습 모드를 고르고 마이크와 샘플 음성을 확인합니다.
3. **실전**에서는 Begin Test를 누르면 40분이 시작됩니다. 질문이 끝나면 자동으로 녹음하고 Next로 저장합니다. 첫 청취가 끝나고 5초 안에 한 번 더 들을 수 있습니다. 7번 뒤 난이도를 다시 고릅니다. 새로고침 후 이어서 응시해도 제한시간은 계속 흐릅니다.
4. **연습**에서는 시간과 청취 횟수 제한이 없습니다. **질문 텍스트 보기**로 질문을 펼칩니다. **녹음 정지**를 누르면 녹음, 전사와 답변 길이를 확인할 수 있습니다. 재답변은 시도별로 남고 **다음 문제**로 넘어갑니다.
5. 전사는 다음 문항에 답하는 동안에도 진행됩니다. 복기 화면에서 녹음을 듣고 전사를 수정하거나 실패한 전사를 재시도할 수 있습니다. 채점용 Markdown을 내보내거나 연습 결과에서 피드백 요청 문구를 복사할 수 있습니다.

### 문항과 평가

- 관심 항목에 따라 KT 또는 SH의 10세트를 쓰거나 공통 템플릿을 순환합니다. 같은 설문과 회차, 난이도에는 같은 문항이 나옵니다. 직업, 학생 여부, 주거는 저장만 합니다. 난이도 1–2는 12문항, 3–6은 15문항입니다. [세트별 선택 조건과 문항 구성](docs/PRACTICE_SETS.md)에 중복 범위와 난이도 조정 방식을 정리했습니다.
- [설문 대조 기록](docs/SURVEY_AUDIT_2026-09-17.md), [문제 유형 조사](docs/QUESTION_TYPE_RESEARCH_2026-09-17.md), [공개 출처](docs/SOURCES.md)는 연습 자료의 근거입니다. 실제 시험의 전체 설문과 출제 알고리즘은 공개 자료만으로 확인할 수 없습니다.
- AI 출제나 자동 채점 API를 호출하지 않습니다. 세션 폴더에 외부에서 작성한 `feedback.json`을 넣으면 복기 화면에 표시합니다. 스키마와 답변 버전은 자동으로 대조하지 않습니다. 전사문만으로 발음이나 억양을 판정하지 말고 음성인식 오류와 영어 오류를 구분하세요.

## 저장 위치와 공개 범위

로컬판 서버는 `127.0.0.1`에서 한 사람이 사용하며 공유 서버용 인증 기능은 없습니다. 시험별 설문, 녹음, 전사와 피드백은 `data/sessions/`에, 마이크 단독 점검 결과는 `data/recordings/`에 둡니다. 브라우저에는 설문 설정과 전송 대기 중인 답변이 남을 수 있습니다. 확정한 답변은 서버 저장 전에 IndexedDB에 임시 저장하지만 녹음 중 강제 종료하면 현재 답변이 유실될 수 있습니다.

공개 저장소에는 소스와 일반 문서만 올립니다. [Git 제외 목록](.gitignore)에 있는 `data/`, 환경 설정, 키, 로그, 모델, 음성 파일과 브라우저 검증 출력은 공개하지 않습니다. 이미 추적 중인 파일에는 제외 규칙이 적용되지 않습니다. 실제 녹음이나 세션 JSON은 이슈와 PR에도 첨부하지 마세요.

## 구조와 검증

[현재 상태](STATUS.md)와 [작업 규칙](AGENTS.md)을 확인한 뒤 바꿀 기능에 맞는 검증을 고릅니다. 아래 명령은 저장소 루트 기준입니다.

| 기능 | 소스 |
|---|---|
| 설문과 출제 | [설문](survey.py), [문항 선택](questions.py), [KT](practice_bank.py), [SH](practice_bank_instrument.py) |
| 세 판의 질문 재생 | [브라우저 TTS](static/browser-speech.js) |
| 로컬판 | [화면](static/app.js), [서버 시작](app.py), [세션과 전사 대기열](mock_api.py), [GPU 전사](stt.py) |
| 설치 없는 두 판 | [간단판](simple/), [전달판](portable/), [전달판 첫 화면](pages/index.html) |

[Pages 워크플로](.github/workflows/pages.yml)는 기본적으로 `main` 푸시 때 두 판을 빌드해 배포합니다. 빌드에는 Python 표준 라이브러리만 사용합니다. 전달판 빌드와 검증 명령은 [전달판 안내](docs/PORTABLE.md#빌드와-검증)에 있습니다. 간단판은 아래 순서로 `data/share/simple/index.html`을 만들고 확인합니다. 간단판과 로컬 녹음 복구의 브라우저 검증에는 Node.js, Playwright와 Chrome이 필요합니다.

```powershell
python scripts/build_simple.py
node scripts/verify_simple.cjs
```

로컬판의 설문, 두 문제은행, 연습 모드와 녹음 복구는 다음 명령으로 확인합니다. 연습 모드의 `TestClient`에는 개발 환경에서 쓰는 [httpx](requirements-stt-lock.txt)가 필요합니다. 녹음 복구 검사는 서버 응답과 녹음기를 모의로 대체합니다.

```powershell
.\.venv\Scripts\python.exe -m pip install httpx==0.28.1
.\.venv\Scripts\python.exe scripts/verify_survey.py
.\.venv\Scripts\python.exe scripts/verify_practice_bank.py
.\.venv\Scripts\python.exe scripts/verify_instrument_bank.py
.\.venv\Scripts\python.exe scripts/verify_practice_mode.py
node scripts/verify_recovery.cjs
```

실제 GPU로 확인할 때는 [전사 검사](scripts/verify_stt.py)에 필요한 `jfk.flac`, `jfk.webm`, `silence.wav`를 `data/verification/`에 따로 준비합니다. [서버 통합 검사](scripts/verify_mock.py)는 실행 중인 로컬 서버와 같은 포트 설정에서 `jfk.webm`을 사용하며, 성공하면 생성한 합성 세션만 `data/verification/sessions/`에 보관합니다.
