# 연결 도구 확인 기록

**2026-12-16 적용** [통합 제작 기준](goldbread-standard.md)을 먼저 읽는다. 충돌하는 아래 과거 예시는 적용하지 않는다. Nano Banana 3와 Seedance 2.0 Mini의 현재 설정을 확인한다. 인물·손·반사 인물 금지, 장비 고정, 실제 발화에 맞춘 신규 본문 씬만 사용한다. 기존 홍보 배경은 유지한다. 표지와 도입은 주제에 맞게 구분하고 질문 횟수를 강제하지 않는다.

초기 확인: 2026-11-25–26, 미리캔버스 전환: 2026-12-03, 최신 제작·게시 사례: 2026-12-07 (Asia/Seoul). 본 문서는 Instagram Automation Skill의 참고 자료다. 도구와 계정 권한은 변경될 수 있으므로 실제 실행 시 최신 스키마를 확인한다.

현재 운영은 승인된 지식형 릴스와 카드뉴스, 같은 콘텐츠의 Threads 배포, 요청된 YouTube 숏츠를 제작·게시하고 성과를 확인하는 흐름이다. 현재 경로와 실제 게시 사례는 [채널 분담과 게시 절차](social-publishing.md)를 따른다. [운영 루프](content-cycle.md)와 [카드뉴스 제작법](carousel-production.md)을 따른다. 아래 기능 목록은 승인 없는 형식 확장·새 게시 지시가 아니다. Skill 문서 자체는 매일 실행되는 백그라운드 서비스가 아니다.

## 확인된 지원 범위

| 업무 | 확인된 도구 | 조건 |
|---|---|---|
| 카드뉴스 편집 | MiriCanvas 사용자 PDF/PPTX 등록, 구조 조회·후편집·미리보기·내보내기 | 2026-12-07 맞춤 10페이지를 저장하고 편집 가능한 텍스트·사진 구조, 한 문장 타이포 수정, 전체 미리보기와 실제 JPG 내보내기를 확인했다. 현재 카드뉴스 기준을 적용한다. |
| 모델 확인 | Higgsfield models_search, models_get | 조회만 하며 작업을 생성하지 않는다. |
| 비용 견적 | estimate_image_cost, estimate_video_cost | 생성 제출 없이 견적. HTTPS 참조를 넣으면 보관함 가져오기가 발생할 수 있다. |
| 제품 사진 기반 생성 | generate_image, generate_video | 승인 후에만 사용. 실제 생성 품질과 제품 보존은 이번 구축에서 시험하지 않았다. |
| 작업 상태·결과 | jobs_wait | 일반 생성 job ID, 최대 8개·15초. Ads Studio run ID에는 사용하지 않는다. |
| 계정 확인 | WoopSocial social_accounts_list; Metricool 도구 또는 웹 연결 화면 | Instagram·Threads의 CONNECTED와 Metricool YouTube 오븐짱 TV를 확인했다. 실제 대상 ID는 실행 시 조회한다. |
| 미디어 조회·첨부 가져오기 | media_list, media_import | 첨부 가져오기는 채팅 첨부 전용이며 절대 경로 입력. 일반 디스크 파일 및 원격 URL 직접 가져오기 도구로 해석하지 않는다. |
| 업로드 세션 | media_uploads_create_session, complete_session, get_session | 세션만으로 전송되지 않는다. 별도 바이트 PUT이 필요하다. |
| 게시 검증 | posts_validate | 게시 생성 없이 내용·계정·미디어를 검사한다. |
| Instagram·Threads 게시·예약 | WoopSocial posts_create, posts_get, social_account_posts_list | Instagram POST·REEL, Threads 영상·10장 이미지 게시를 실제 완료했다. 서비스와 플랫폼에 맞는 입력으로 검증한다. |
| YouTube 숏츠 게시 | Metricool 현재 도구 또는 웹 Planning | 2026-12-02 웹 Short·From URL·Publish now로 기존 영상을 게시하고 Published와 Shorts URL을 확인했다. MCP 게시 호출 성공으로 표현하지 않는다. |
| 예약 전 수정 | social_account_posts_update | NOT_STARTED인 대상 게시물만 수정. 필드 전체 대체 의미에 유의한다. |
| 성과 | social_account_posts_list_analytics, social_accounts_get_analytics | 실제 반환 지표와 수집 시각만 사용한다. 게시별 분석은 WoopSocial이 추적하는 게시물 범위, 계정 분석은 계정 전체 활동이다. |

## 미리캔버스 카드뉴스 운영

2026-12-03 새 카드뉴스는 Canva 대신 미리캔버스로 편집한다. [카드뉴스 제작 기준](carousel-production.md)의 현재 절차를 따른다. 사용 가능한 유료 사진·요소·템플릿은 실제 tier와 미리보기를 확인해 활용하며 추가 AI 생성·별도 유료 자산까지 무제한 무료라고 가정하지 않는다. 기존 Higgsfield 생성 모델과 ElevenLabs Hyuk, 게시 서비스는 이번 전환으로 바꾸지 않는다.

현재 도구에는 템플릿 검색·구조·원본 미리보기, 계획 개요·레이아웃, plan 검증·디자인 생성·후편집, 사용자 이미지 등록, 브랜드 키트·폰트 등록, PNG/JPG/PDF/PPTX/MP4/GIF 내보내기가 노출된다. 각 작업은 해당 단계의 현재 `get_miricanvas_guide`와 실제 스키마를 확인한다. 도구가 있다는 사실은 모든 비율·글꼴·유료 자산의 적용 성공 증거가 아니다.

사진 카드뉴스 내보내기는 실제 PNG/JPG 개별 페이지(mergePages=false)로 한다. 성공한 designId·저장 워크스페이스·모든 페이지 미리보기·다운로드 준비와 최종 파일을 확인한다. 과거 Canva HTML ZIP 가져오기 성공을 미리캔버스 지원으로 확대하지 않는다. 연결·도구 확인과 실제 새 디자인 생성 검증을 구분한다.

2026-12-07에는 스톡 템플릿 선택 없이 직접 구성한 사진·텍스트 PDF를 기존 브랜드 키트에 등록했다. 10페이지 모두 저장됐고 각 텍스트와 사진이 편집 요소임을 확인한 뒤 같은 디자인에서 제목·부연 설명을 페이지당 한 문장으로 바꿨다. 현재 도구에 빈 디자인 생성이 없을 때 쓸 수 있는 확인된 경로이며 모든 PDF·폰트·페이지 변환을 보장하는 것은 아니다. 내부 1920×2400 JPG 10장을 실제 내려받아 같은 비율의 1080×1350으로 축소했고 Instagram·Threads에 게시했다. [최신 참고본](carousel-production.md)을 따른다.

## 모델 선택 시 참고

현재 이미지 운영 기본값과 광고 촬영 프롬프트·제품 보존 기준은 [이미지 제작·요금제 기준](image-production.md)에 있다. 사용자는 월간 Plus에서 이미지도 Higgsfield 플러그인으로 생성하도록 지정했다. 비용 절약 기본값은 GPT Image 2.6의 1K·Medium·PNG·프롬프트당 1장이며 릴스는 9:16, 카드뉴스는 4:5다. 단순 광고의 초기 영상 테스트는 Kling 3.0 std·15초·9:16·1편이었고 지식형 전체 영상의 길이·클립 수는 승인된 콘티를 따른다. 2026-11-26 해당 무생성 견적은 이미지 1크레딧, sound on 15초 영상 30크레딧이었다. 예전 1K·Low와 이전 2K·Medium을 현재 기본값으로 돌리지 않는다. Nano Banana Pro 2K는 승인받은 비교 대안이며 웹 무제한과 MCP 크레딧을 구분하고 새 작업은 실제 재견적한다.

확인된 기본 영상 ID는 `kling3_0`(Kling v3.0)이다. 9:16·16:9·1:1, 정수 3–15초, mode std/pro/4k, sound on/off, start_image/end_image 역할을 제공했다. 기본 mode는 std, sound는 on이었다. std/pro를 특정 픽셀 해상도와 동일하다고 가정하지 않는다. 실제 파일의 해상도를 별도로 확인한다.

검색어 “Kling 3.0”은 Turbo만 반환했지만 넓은 검색어 “kling”에서는 기본 `kling3_0`을 찾았다. 검색 결과 하나를 기본 모델이라고 단정하지 않는다. 기본 3.0이 없으면 사용자 동의 없이 Turbo·4.0으로 바꾸지 않는다.

이미지 도구 기본 모델 `gpt_image_2_6`은 참조 이미지와 4:5·9:16 등을 지원했다. 모델 카탈로그의 참조 역할 표기와 공통 generate 매개변수 enum이 다르면 실제 generate/estimate 스키마가 허용하는 역할을 확인한다. 매개변수를 추측해 제출하지 않는다.

## 자동화의 제약

- **플러그인 간 미디어 전달:** media_import를 일반 원격 URL 가져오기로 해석하지 않는다. 실행 환경에서 승인된 생성 결과를 다운로드하고 실제 바이트를 PUT할 수 있다면 media_uploads_create_session → 모든 파트 HTTP 200 → complete_session의 READY 확인으로 직접 전달할 수 있다. 2026-12-02 카드뉴스 10장에 이 경로를 실제 사용했다. 실행 환경이 지원하는데 사용자에게 불필요한 다운로드·재첨부를 요구하지 않는다. 반대로 바이트 전송 없이 세션만 만들고 업로드 완료라고 하지 않는다.
- **한국어 자막:** 한국어 원고·장면별 문구는 작성 가능하다. 정확한 한글 자막 합성·폰트 배치·타이밍·전 프레임 검증을 보장하는 도구는 확인되지 않았다. 생성된 한글은 실제 결과 검수가 필요하다.
- **영상 편집:** Editing Room의 trim/timeline/render/export 도구는 존재한다. 모든 영상·텍스트 오버레이·자막을 처리하는 범용 편집기로 간주하지 않는다. 사용 시 현재 입력 조건과 `/editing-room` 안내를 확인한다. Katana는 별도 로컬 편집기 연결이 필요할 수 있어 이 Skill의 필수 경로가 아니다.
- **고급 프리셋:** UGC·faceless·Ad Multiplier를 일반 자연어 요청에서 자동 실행하지 않는다. 사용자가 명시적으로 프리셋을 요청할 때 Higgsfield의 현재 라우팅 지침을 따른다.
- **Ads Studio:** 제품 광고 이미지 도구와 견적 도구가 별도로 있지만 기본 Kling 3.0 영상 경로와 다르다. 사용할 때 현재 ads-studio 안내·견적·승인 절차를 읽는다. run 상태 조회는 일반 jobs_wait 흐름과 다르며 도구의 조회 제한을 따른다.
- **광고 집행:** 콘텐츠 게시·예약을 Meta 캠페인 생성, 광고비 집행, 타기팅 설정으로 표현하지 않는다.
- **품질 확인:** 초기 무비용 구축에서는 최종 생성·게시를 시험하지 않았다. 이후 지식형 릴스와 캐러셀 실제 완료 사례가 추가됐다. 과거 사례의 성공을 새 결과의 제품 일관성·음성·자막·모든 움직임 검증으로 대신하지 않는다.
- **일정·중복:** WoopSocial은 Instagram·Threads, Metricool은 YouTube의 확인 가능한 계정·예약·게시 상태를 현지 날짜로 비교한다. 앱에서 직접 게시한 콘텐츠까지 모두 조회된다고 보장하지 않으며 전역 중복 잠금 기능을 구현한 것은 아니다.
- **기록:** Instagram·Threads는 WoopSocial, YouTube는 Metricool의 확인 가능한 게시·일정·상태·지표를 기준으로 삼는다. 광고 콘셉트·승인 근거·개선 메모는 현재 대화에서 연결한다. 임의 메모 저장·시점별 영구 지표 기록·과거 스냅샷 복원은 지원이 확인되지 않았다.
- **최신 스키마 반영:** NOT_STARTED 대상의 내용·일정 수정, 생성 시 Instagram isAiGeneratedContent, 미디어의 altText 필드가 확인됐다. altText는 대상별 적용·경고를 확인한다. 저장소의 과거 제약을 현재 기능보다 우선하지 않는다.

## 실제 운영으로 확인한 추가 사항 (2026-12-02)

- GPT Image 2.6, 1K·Medium·4:5·각 1장으로 서로 다른 배경 9장을 생성했다. 실제 결과는 모두 896×1120이며 같은 4:5 비율의 1080×1350 카드에 크롭 없이 배치했다. 당시 각 1크레딧, 합계 9크레딧은 과거 견적이고 새 작업에는 재견적한다.
- Canva HTML ZIP 가져오기로 10장과 편집 가능한 글자·사진을 저장했다. 가져오기에서 줄바꿈이 합쳐질 수 있어 한 줄씩 독립 요소를 사용했고, 파일 용량 제한에는 픽셀·구도를 유지한 JPEG 사본을 묶어 대응했다. 실제 장 수·규격·저장본을 검수한다.
- WoopSocial은 같은 프로젝트의 READY 이미지 10장을 한 content의 media 배열에 넣고 Instagram `postType: POST`로 캐러셀 게시했다. 게시 검증은 오류·경고 없이 통과했고 SENDING 뒤 PUBLISHED와 실제 URL을 확인했다. 사례와 파일은 [카드뉴스 참고본](carousel-production.md)에 있다.
- 확인한 Instagram target에는 `isAiGeneratedContent`가 있었고 사진 캐러셀 BGM 지정 필드는 없었다. TikTok의 `autoAddMusic`이나 Reel의 오디오 이름을 Instagram 사진 음악 선택 기능으로 보내지 않는다. 앱의 음악 기능과 API 게시를 구분하고 최신 스키마를 우선한다.
- `Could not start MCP server codex_apps` 같은 도구 서버 시작 오류는 Instagram 계정 해제·권한 부족·크레딧 부족을 입증하지 않는다. 복구 후 읽기 조회에서 CONNECTED가 확인되면 기존 승인으로 이어간다. 서로 독립인 읽기 조회로 상태를 구분하고, 같은 실패를 짧게 두 번 확인해도 복구되지 않으면 오류를 설명하고 준비한 작업을 보존한다. 게시 요청이 이미 제출됐다면 상태를 먼저 조회하고 재제출하지 않는다. 사용자에게 복구를 요청할 때는 실제로 필요한 연결·로그인 단계만 남긴다.

추가로 WoopSocial에서 Threads 영상과 이미지 10장 게시, Metricool 웹에서 YouTube 숏츠 재게시를 실제 완료했다. 현재 플랫폼별 입력·본문·미디어 재사용과 제한, 최신 링크는 [채널 분담과 게시 절차](social-publishing.md)에 모았다.

## 초기 무비용 검증 기록

모델 상세 조회, 계정 상태 조회, 미디어 목록 조회, 게시 입력 스키마 조회를 실행했다. 미디어 보관함은 비어 있어 실제 미디어의 검증 통과나 게시 성공을 시험하지 않았다.

| 검증 | 실제 관찰 결과 |
|---|---|
| 기본 영상 견적 | kling3_0, 9:16, 5초, count 1, mode std, sound off → 7.5크레딧. job 미제출. |
| 기본 이미지 견적 | gpt_image_2_6, 4:5, count 1, batch_size 1, quality low, resolution 1k, png → 0.75크레딧. job 미제출. |
| 미디어 누락 차단 | 연결된 Instagram 계정으로 영상 없는 REEL 요청을 posts_validate에 전달 → isValid false, MEDIA 오류 “Instagram posts require at least one media item”. 게시물 미생성. |
| 파일 구조·메타데이터 | skill-creator의 bundled quick_validate.py → “Skill is valid!”. Python은 작성 시 검증에만 사용했으며 이 Skill의 실행 의존성이 아니다. |
| 승인 흐름 검토 | 기획 요청만으로 유료 생성 금지, 견적 승인 후 해당 생성만 허용, 수정 시 추가 견적·승인, 실제 미디어 없는 게시 차단, 변경된 최종본의 게시 재승인을 지침에 명시했다. 이는 정적 검토이며 실제 생성·게시의 종단 간 시험은 아니다. |

견적은 위 설정과 확인 시점에 한정된다. 제품 참조·영상 오디오·길이·품질·수량이 바뀌면 현재 도구로 다시 견적을 구한다. 실제 유료·무료 생성, 미디어 업로드, 초안 생성, 예약, 게시, 기존 콘텐츠 수정·삭제는 실행하지 않았다.

2026-11-26 운영 범위를 Kling 릴스 하루 한 편으로 정리한 수정본도 bundled quick_validate.py와 UI 메타데이터 검증을 통과했다. 승인된 날짜별 최종본만 예약, 기존 전송 상태 확인 후 중복 제출 방지, 실패일 자동 보충 금지, 제공되지 않는 도달·전환 및 과거 지표 복원 금지를 지침으로 검토했다. 이는 정적 검토이며 실제 생성·게시나 일일 무인 실행의 검증은 아니다.
