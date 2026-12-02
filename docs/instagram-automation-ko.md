# 골드브래드·우녹스몰 자동화 스킬 설치와 공유

이 저장소의 `skills/instagram-automation/`은 2026-12-02 현재 사용 중인 Codex 설치본의 공유 버전이다. 브랜드 제작 기준과 실제 참고 자료를 다른 PC에서 다시 사용할 수 있게 보관한다.

## 포함한 자료

- `SKILL.md`, `agents/openai.yaml`: 스킬의 업무 범위와 호출 설정.
- `references/`: 콘텐츠 루프, 카드뉴스 제작, 한국어 타이포그래피, 이미지 생성, 비용·게시 승인, 채널별 게시 절차, 성과 해석과 제품 설명.
- `assets/products/`: 골드발효기 SW-1211, 골드오븐 EF-423M의 제품 원본과 적층 구성 사진.
- `assets/references/baking-reel-v9/`: 승인 참고 영상과 파일·장면 정보.
- `assets/references/fermentation-carousel-v4/`: 카드뉴스 10장, 전체 미리보기, 문구·캡션, 참고 정보, HTML·사진·로고·폰트·폰트 라이선스를 담은 편집 원본 ZIP.
- [`파일 목록`](../distribution/instagram-automation-manifest.json): 공유 스킬의 전체 상대 경로, 크기, SHA-256과 설치본 대비 차이.

이미지·영상·로고·제품 자료는 골드브래드·우녹스몰 운영 참고용이다. 저장소를 볼 수 있다는 사실이 제3자에게 브랜드·사진·영상의 모든 사용 권한을 부여하는 것은 아니다. 기존 오픈소스 코드의 라이선스와 폰트의 동봉 라이선스를 보존한다.

## 최신 대본 구조

팁이 두 개인 지식형 영상은 **첫 질문 → 팁 1 → 연결 질문 → 팁 2 → 제품 연결 → 구매 안내**로 구성한다. 연결 질문은 앞 팁을 받아 다음 팁으로 이어지며, 나레이션과 전문 자막으로만 표시한다. 자세한 기준과 예시는 [운영 루프](../skills/instagram-automation/references/content-cycle.md#팁-사이의-연결-질문-후킹)에 있다. 기존 자막 위치·흰색과 골드·문장 단위 전환·첫 질문 대표이미지를 유지한다.

## 다른 PC에 설치

Codex에서 [`dogsa33/instagram-skill`](https://github.com/dogsa33/instagram-skill)의 **`skills/instagram-automation`만 설치**하도록 요청한다. 하위 `references`, `assets`, `agents` 폴더를 모두 포함해야 한다. `SKILL.md`만 복사하면 제품 원본과 승인 참고본을 읽을 수 없다.

```text
https://github.com/dogsa33/instagram-skill 에서
skills/instagram-automation 을 내 Codex 스킬로 설치해줘.
같은 이름의 기존 스킬이 있으면 차이를 확인하고 기존 파일을 백업한 뒤 갱신해줘.
배포 manifest와 파일 해시, 문서의 로컬 링크를 확인해줘.
아직 유료 생성·업로드·게시·예약은 실행하지 마.
```

설치한 스킬이 목록에 나타나지 않으면 새 대화를 열거나 앱을 다시 시작해 확인한다. 이후 `$instagram-automation`을 명시해 원하는 콘텐츠를 요청한다.

## 연결과 작업 상태 복구

1. Higgsfield, ElevenLabs, Canva, WoopSocial, Metricool의 플러그인 제공 여부와 실제 연결 상태를 확인한다. 연결이 필요하면 해당 PC·계정에서 로그인한다. 저장소에는 비밀번호·API 키·브라우저 쿠키·세션 파일을 넣지 않는다.
2. Instagram·Threads는 WoopSocial, YouTube는 Metricool에서 실제 연결 계정을 다시 조회한다. 과거 사례의 계정명·완료 링크가 새 PC의 접근 권한을 증명하지 않는다.
3. ElevenLabs의 Hyuk 음성은 기존 프로젝트와 현재 계정에서 실제 voice ID를 찾아 확인한다. 이름이 비슷한 음성을 임의 선택하지 않는다.
4. 작업을 이어가려면 이전 대화의 확정 대본·승인 범위·최종본·작업 및 게시 ID·다음 할 일을 별도로 전달한다. 스킬 설치만으로 기존 대화 기록이나 미완성 제작물이 복구되지는 않는다.
5. 게시·예약 상태를 서비스에서 확인해 중복 작업을 막는다. 이 저장소를 설치하거나 갱신하는 행위는 새 생성·게시·정기 자동화의 승인이 아니다.

## 기존 instagram-skill과의 관계

`skills/instagram-skill/`의 기존 코드와 자료는 그대로 보존한다. 기존 한국어 확장 작업은 [`feature/seedance-ko-reels`](https://github.com/dogsa33/instagram-skill/tree/feature/seedance-ko-reels) 브랜치에 남아 있다.

현재 브랜드 운영본은 그 스킬의 업무 절차·후킹·캡션·중복 방지·일정·승인·성과 해석 원칙을 선택적으로 반영했다. 실행 코드를 전부 복제하거나 모든 기능을 하나로 합친 것은 아니다. 골드브래드 제작에는 최신 `instagram-automation`의 전체 화면, 한국어 전문 자막, 제품 외형 보존, 비용·게시 승인, 채널별 분담을 적용한다. 옛 스킬의 Seedance·로컬 CLI·레이아웃·게시 기본값을 자동 적용하지 않는다.

## 공유 범위와 갱신

공유본에는 설치본의 45개 파일을 포함한다. 공개 배포에 필요하지 않은 Canva 편집 링크는 안내 문서와 참고 JSON에서 제외하고, 수정 가능한 HTML ZIP은 그대로 포함한다. 실제 변경 파일은 manifest에 기록한다.

Codex 대화 기록·인증 정보·연결 설정·진행 중인 작업·모든 과거 시안과 로컬 `output` 폴더 전체는 포함하지 않는다. 향후 제작 기준을 변경하면 이 저장소의 스킬도 별도로 갱신하고 다른 PC에서 업데이트해야 한다. GitHub는 이 PC에 설치된 스킬을 자동으로 동기화하지 않는다.
