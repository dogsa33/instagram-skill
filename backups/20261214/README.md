# 골드브래드 제작 프로젝트 복원

2026년 12월 14일에 보관한 파일 3,385개입니다. 공개 저장소에 고객 후기 원본과 내부 작업 자료가 노출되지 않도록 백업을 AES-256-GCM으로 암호화했습니다. **복원 키는 이 저장소에 없습니다.** 원래 PC의 `output/github-migration-20261214/goldbread-20261214.key` 파일을 USB 등으로 별도 전달하세요. 키를 GitHub에 커밋하지 마세요.

## 새 PC에서 진행할 순서

Git, Node.js 18 이상, Python 3.10 이상이 필요합니다. Windows에서는 `python`, macOS와 Linux에서는 `python3` 명령을 사용합니다. 복원과 작업용 복사본을 위해 디스크 여유 공간을 15GB 이상 확보하는 것을 권장합니다.

1. 아래와 같이 저장소를 복제하고 해당 폴더로 이동하세요.

```sh
git clone --depth 1 https://github.com/dogsa33/instagram-skill.git
cd instagram-skill
```

2. 키 파일 경로를 실제 위치로 바꾸고 새 폴더에 복원하세요. 다음은 Windows 예시입니다.

```powershell
node backups/20261214/restore.cjs "E:\goldbread-20261214.key" "../goldbread-snapshot"
```

복원 프로그램이 393개 조각의 해시와 인증 태그, 전체 압축 파일과 개별 파일의 SHA-256을 검사합니다. 기존 폴더에는 덮어쓰지 않습니다. 검증만 하려면 명령 끝에 `--verify-only`를 추가하세요.

3. Codex에서 복원된 `goldbread-snapshot` 폴더를 열고 아래 요청을 전달하세요.

> handoff/README.md와 handoff/CURRENT-STATE.md, handoff/MEDIA-INDEX.md를 먼저 읽어줘. handoff/restore_project.py로 projects/goldbread를 새 작업 폴더에 복원하고 skills/instagram-automation을 설치해줘. 머랭롤 기존 게시본과 설탕 투입 순서를 바로잡은 새 음성을 구분해줘. 연결된 서비스는 계정만 확인하고 새 생성이나 게시는 하지 마.

로그인 정보와 인증 키, Codex 대화 및 예약 설정은 이전되지 않습니다. 미리캔버스 원본 편집은 해당 서비스에서 로그인 후 진행합니다.
