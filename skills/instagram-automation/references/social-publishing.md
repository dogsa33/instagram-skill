# 채널 분담과 게시 절차

**2026-12-16 적용** [통합 제작 기준](goldbread-standard.md)을 먼저 읽는다. 충돌하는 아래 과거 예시는 적용하지 않는다. Nano Banana 3와 Seedance 2.0 Mini의 현재 설정을 확인한다. 인물·손·반사 인물 금지, 장비 고정, 실제 발화에 맞춘 신규 본문 씬만 사용한다. 기존 홍보 배경은 유지한다. 표지와 도입은 주제에 맞게 구분하고 질문 횟수를 강제하지 않는다.

2026-12-07 카드뉴스 두 채널 게시까지 확인한 경로다. 계정명은 대상을 찾는 기준이며 계정 ID·권한·연결 상태·요금 한도는 실행 시 현재 도구에서 확인한다. 저장된 링크와 과거 승인만으로 새 게시를 시작하지 않는다.

## 채널과 서비스

| 서비스 | 현재 대상 | 사용할 형식 |
|---|---|---|
| WoopSocial | Instagram @unoxmall | 릴스와 같은 주제의 사진 카드뉴스 |
| WoopSocial | Threads @unoxmall | 같은 최종 영상과 순서가 확인된 카드뉴스 이미지 묶음, 각각 별도 게시물 |
| Metricool | YouTube 오븐짱 TV (@ovenjang) | 승인된 최종 영상의 Short |

처음 제안했던 Metricool Threads / WoopSocial YouTube 배치는 현재 설정이 아니다. 사용자 지정 서비스에 게시하고, 특정 채널만 요청했으면 다른 채널에는 게시하지 않는다. 예를 들어 “인스타에 올라간 릴스와 카드뉴스를 쓰레드에”는 Threads 두 게시물이며 Instagram 재게시가 아니다. “전체 루프로 게시”라는 명시 요청은 승인된 최종 콘텐츠와 캡션·형식·계정 범위에서 위 채널에 배포하되, Skill을 저장하거나 연결 확인만 하는 요청은 게시 승인이 아니다. 자동 삭제·추가 복제·스토리는 추가하지 않는다.

## 게시 전 공통 확인

- 현재 계정과 최근 게시·예약·전송 중 상태를 확인한다. 사용자가 “동일한 것 하나 더”를 명시하면 해당 수량의 재게시를 허용하되 같은 요청을 두 번 제출하지 않는다. 기존 게시물은 삭제하지 않는다.
- 같은 영상·표지·음성·BGM·카드뉴스 이미지 순서를 재사용한다. 게시를 위해 승인된 원본을 재생성하거나 새 비용을 들이지 않는다. 기존 사진 카드뉴스는 사진 묶음으로 유지한다.
- 실제 게시 플랫폼에서 사용자가 수정한 캡션을 우선한다. 오래된 WoopSocial 기록에 남아 있는 긴 링크·조건 나열을 최신 캡션으로 오인하지 않는다. 현재 게시 화면이나 확인된 최종본과 대조하고, 새 지식 콘텐츠는 간결한 캡션 기준을 따른다.
- 매체별 최종본·대상·즉시/예약·공개 범위가 이미 명확하게 승인됐다면 같은 허가를 반복 요청하지 않는다. 기획 승인·생성 비용 승인과 게시 승인을 구분한다.

## WoopSocial: Instagram과 Threads

1. `social_accounts_list`로 플랫폼·username·CONNECTED·projectId를 확인한다. 하나의 게시 요청에 든 모든 계정과 미디어는 같은 프로젝트여야 한다.
2. `media_list`의 기존 미디어를 재사용한다. Instagram 릴스는 VIDEO 1개와 승인된 표지, 카드뉴스는 IMAGE를 한 content의 media 배열에 순서대로 넣는다. 실제 파일이 없으면 media_uploads 세션과 바이트 전송·READY 확인을 완료한다.
3. 현재 `schema_describe`를 확인한다. Instagram은 `postType: REEL` 또는 `POST`와 `isAiGeneratedContent: false`를 사용한다. Threads는 `platform: THREADS`와 실제 socialAccountId를 사용하며 Instagram 전용 postType·cover·AI 필드를 그대로 보내지 않는다.
4. Threads는 같은 최종 영상 게시물 1개와 카드뉴스 이미지 묶음 게시물 1개로 보낸다. 긴 릴스 본문은 현재 글자 수 제한에 맞춰 질문·핵심 지식·판매처·간결한 출처로 줄인다. 2026-12-02 실제 테스트는 원본 69.75초 영상과 동일 순서 이미지 10장을 각각 하나의 게시물로 검증·게시했다. 이 성공을 영구 플랫폼 상한이나 모든 영상 길이의 보장으로 만들지 않는다.
5. 완성된 요청 그대로 `posts_validate`하고 errors·warnings를 확인한 뒤 승인된 요청을 한 번 생성한다. 현재 Threads content 배열을 답글 연속 게시 기능으로 오해하지 않는다. 여러 content 항목은 현재 스키마에서 Threads용 답글 체인이 아니다.
6. parent post ID와 대상 ID로 `posts_get`을 조회한다. NOT_STARTED·SENDING은 접수·전송 상태이지 실패나 완료가 아니다. 이 상태에서 복제 제출하지 않는다. PUBLISHED와 실제 Threads/Instagram URL이 확인될 때만 완료로 보고한다. 실패면 해당 오류와 미완료 항목을 알리고 성공한 건을 다시 보내지 않는다.

Threads 이미지 게시에 Instagram 앱 음악을 자동 추가했다고 하지 않는다. 실제 지원되는 음악 선택 필드가 없다면 그대로 음악 없는 이미지 묶음으로 게시한다. AI 표시 선호는 끔이지만 실제 지원되는 플랫폼별 필드만 사용하며 자체 라벨 제거를 보장하지 않는다.

## Metricool: YouTube 숏츠

- 설치됨, Metricool 로그인, YouTube 연결, 이 채팅의 MCP 도구 노출, 실제 게시 성공은 각각 다른 확인 항목이다. Metricool 도구가 있으면 그 도구와 현재 스키마를 우선한다. 2026-12-02에는 플러그인 설치와 YouTube 연결을 확인했지만 MCP 도구가 노출되지 않아 웹 화면으로 게시했다. 이를 MCP 게시 성공으로 표현하지 않는다.
- 공식 지원 웹 경로는 Planning → Create post → YouTube → **Short**다. 대상 미리보기의 채널이 오븐짱 TV인지 확인한다. 표준 Video를 자동 선택한 채로 진행하지 않는다.
- 기존 완성 영상을 From computer로 올리거나, 실제 원본 영상 HTTPS URL이 있으면 Video upload → **From URL**로 가져온다. WoopSocial이 반환한 원본 영상 URL로 가져오기·미리보기·Accept 후 게시를 실제 완료했다. media ID를 URL로 추측하거나 파일을 변형하지 않는다. 로컬 파일 접근 권한이 없으면 이를 비용·구독 문제로 오인하지 않고 정상 지원되는 URL 가져오기나 필요한 사용자 단계로 처리한다.
- 제목은 후킹 질문을 활용한다. 설명·해시태그는 승인된 공통 본문을 유지하되 마지막 한 문장은 아래 [채널별 캡션 마무리](#채널별-캡션-마무리)의 YouTube용 CTA로 바꾼다. Instagram 팔로우 문장까지 함께 복사하지 않는다. 과거 게시물을 그대로 재게시하라는 요청이면 사용자가 지정한 기존 캡션을 우선한다.
- 공개 범위는 승인된 Public, 일반 베이킹 콘텐츠는 not made for kids로 설정하고, AI-generated content는 사용자 선호에 따라 실제 지원 옵션에서 끔으로 둔다. 대상이 달라지면 사실에 맞게 설정한다. **Notify subscribers는 기본 끔**으로 두고 사용자가 알림을 별도로 요청한 경우에만 켠다.
- 제목·설명·영상·Short·채널·공개 범위·시청 대상·알림 설정을 확인하고 Publish now 또는 승인 시각으로 한 번 게시한다. List의 **Published와 실제 YouTube Shorts URL**을 확인한다. 응답이 불명확하면 기존 목록에서 상태를 복구하고 재제출하지 않는다. 유튜브 실패를 WoopSocial이나 다른 계정으로 임의 우회하지 않는다.

## 무료 플랜과 정기 실행

2026-12-02 공식 안내 확인 기준 WoopSocial Free는 SNS 2계정과 MCP, Metricool Free는 브랜드 1개·월 게시 20개와 MCP를 제공했다. 두 업체의 한도는 별개이며 “ChatGPT에서 무료 MCP를 2개 제공”하는 정책이 아니다. Metricool API의 유료 조건과 MCP의 무료 지원을 혼동하지 않는다. 월 30개 운영을 무료 20개 한도 안에서 할 수 있다고 약속하지 않고, 정기 운영 전에 계정의 실제 사용량과 최신 요금·한도를 확인한다.

Skill 문서 저장은 실행 가능한 제작·게시 지침을 보존하는 일이다. 예약 게시 기능과 매일 Codex를 자동 실행하는 스케줄러는 별개다. 현재는 건별 승인 테스트이며, 정기 일정을 요청받았을 때만 실제 지원 도구로 기간·빈도·콘텐츠·비용·승인 조건을 설정한다.

## 실제 완료 참고

아래는 같은 최종 영상과 카드뉴스로 경로를 확인한 역사적 사례다. 새 작업에서는 실제 계정·미디어·상태를 조회한다.

- Metricool YouTube Short: https://www.youtube.com/shorts/aXGCEoZjIoM
- WoopSocial Instagram Reel: https://www.instagram.com/reel/Dgbzlt_JaCc/
- WoopSocial Instagram 카드뉴스 10장: https://www.instagram.com/p/DgbzxAAlbaW/
- WoopSocial Threads 영상: https://www.threads.com/@unoxmall/post/Dgb0gTKM6oR
- WoopSocial Threads 이미지 10장: https://www.threads.com/@unoxmall/post/Dgb0y91lQL5

2026-12-07 최신 완료 사례:

- 미리캔버스 한 문장 카드뉴스 10장: Instagram https://www.instagram.com/p/DgoSBu0Gkyk/ 와 Threads https://www.threads.com/@unoxmall/post/DgoSEeeGkA3 에 같은 순서·캡션으로 게시했다. 두 채널의 PUBLISHED와 실제 URL을 확인했으며 Instagram AI 표시는 끔이었다. [보관 참고본](carousel-production.md)을 사용한다.
- 같은 주제의 최종 아이콘 적용 영상: Instagram Trial https://www.instagram.com/reel/DgoMEHeCDk_/ , YouTube https://www.youtube.com/shorts/LLOTPC5ghg8 , Threads https://www.threads.com/@unoxmall/post/DgoMzUXTNoz . 일반 릴스도 게시됐다고 이 기록만으로 추정하지 않는다.
- 로컬 사진은 실제 바이트 전송 후 업로드 세션을 완료해 READY를 확인했고, 각 플랫폼의 이미지 10장 순서를 대조했다. 재개 요청에서는 기존 세션·READY 미디어·parent post 상태를 먼저 복구하고 중복 업로드·게시를 피한다.

기존 [카드뉴스 참고본](carousel-production.md)과 [운영 루프](content-cycle.md)의 제작·디자인·제품 보존 기준은 그대로 적용한다. 게시 경로를 바꾼다고 원본 비율·전문 자막·따뜻한 포인트색·Hyuk·문장 단위 컷·흰색 로고 엔딩을 변경하지 않는다.

## 일반 릴스와 Trial 운영 선호

사용자가 확정한 Instagram 기본 운영은 동일한 최종 영상과 동일한 질문형 대표이미지를 일반 릴스와 Trial에 각각 게시하는 방식이다. 실제 최종본의 게시 승인 범위와 현재 도구·계정의 Trial 자격 및 설정 필드를 확인한다. 특정 모드만 지시하면 그 지시를 우선하고, Trial이 지원되지 않으면 불가한 항목을 알리며 이를 두 번째 일반 릴스로 대체하지 않는다. 같은 요청을 재실행하기 전 일반·Trial 각각의 게시 상태를 확인한다. 이 선호는 별도 후킹 변형의 유료 제작이나 이번 재제작 영상의 게시 승인이 아니다.

캡션은 대상과 고민이 보이는 첫 질문, 짧은 핵심 설명과 판매처 안내, 필요한 출처 이름만 간결하게 구성한다. 출처 URL·자료 목록·불필요한 조건을 길게 나열하지 않고 관련 범용 태그와 우리 브랜드·제품 태그를 섞는다. 채널별 마지막 CTA는 아래 최신 기준으로 교체하며 공통 본문·해시태그는 유지한다. 예전의 “구독과 좋아요는 영상 제작에 큰 힘이 됩니다.”를 새 콘텐츠의 기본값으로 복원하지 않는다.

## 채널별 캡션 마무리

2026-12-11 사용자가 승인하고 머랭롤 세 채널 게시에 적용한 기본 문구다. 새로운 캠페인이나 별도 문구 요청은 그 지시를 우선한다.

- Instagram: **“팔로우하고 베이킹 지식부터 합리적인 장비 선택까지 함께하세요!”**
- YouTube: **“구독과 좋아요로 베이킹 지식부터 합리적인 장비 선택까지 함께하세요!”**
- Threads: 승인된 공통 본문과 해시태그를 사용한다. 사용자 요청 없이 Instagram·YouTube 전용 행동 문장을 함께 붙이지 않는다.

공통 캡션은 실제 음식·행동의 질문, 짧은 유용한 팁, 관련 제품과 확인된 구매 혜택, 필요한 출처 이름만 담는다. 출처 링크를 나열하지 않되 레시피 수치의 적용 범위를 오해할 수 있으면 배합·팬 크기·오븐 방식 등 핵심 조건을 짧게 남긴다. 범용 베이킹 태그와 해당 음식·제품·브랜드 태그를 관련성 있게 조합한다. 확정된 태그를 임의의 기본 개수에 맞춰 삭제하지 않으며 플랫폼의 현재 입력 검증을 따른다.

## 2026-12-11 머랭롤 게시 참고

- [Instagram 일반 릴스](https://www.instagram.com/reel/Dgy9T5OvCXG/), [Threads](https://www.threads.com/@unoxmall/post/Dgy9Tx_gVS1), [YouTube Short](https://www.youtube.com/shorts/6dL9PrAwgzc)의 게시 완료와 실제 URL을 확인했다. 이 편은 사용자 요청대로 Trial 없이 일반 게시만 했다.
- 같은 노란색 자막 최종 영상과 승인된 별도 표지를 사용했다. Instagram과 YouTube는 위 채널별 마지막 문구를, Threads는 공통 본문을 사용했다. 현재 게시 요청 없이 이 사례를 복제 게시하지 않는다.

## 게시 후 정리

2026-12-17 게시 후 정리 기준. 이번 지시만으로 기존 파일을 정리하지 않는다. 앞으로 해당 콘텐츠 최종본에 대한 사용자 승인과 승인 범위의 모든 채널에서 실제 게시 성공을 모두 확인한 후에만 정리한다. 예약 등록·업로드·초안·부분 성공·오류·확인 불가는 정리 조건을 충족하지 않는다. 예약은 실제 발행 여부를 후속 조회할 때까지 보류한다. 게시 ID 또는 URL과 최종 파일을 대조한다.

[보존 범위 및 정리 절차](goldbread-standard.md#게시-후-정리)를 적용한다. 독립적인 정리 작업이나 예약을 만들지 않는다.
