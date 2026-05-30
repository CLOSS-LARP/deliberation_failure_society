# DFS01 Constitution Deliberation Failure

表示名: 熟議不能社会: 憲法論議はなぜ噛み合わないのか

憲法改正論議、SNS、AI、メディア、国会制度、世論形成が絡み合う状況で、なぜ人々が熟議できなくなるのかを体験するモジュール。

このモジュールを改稿・実施する前に、親プロジェクトの [DESIGN_PRINCIPLES.md](../../DESIGN_PRINCIPLES.md) を確認する。DFS01の中心体験は、熟議不能を起こすことではなく、複雑さを保持することである。

版名一覧: DFS01-Public 120 / **DFS01-Standard 140**（最小完全版） / DFS01-Staff 180 / **DFS01-Multi 240**（本番標準） / DFS01-Full 300+

## 使い方

- DFS01-Multi 240: 本番標準版テストプレイ
- DFS01-Standard 140: 入口体験・最小完全版
- DFS01-Public 120: 図書館・公共教養版
- DFS01-Staff 180: 政策スタッフ研修版

## 標準ファイル

- [overview.md](overview.md): モジュール概要
- [gm_runbook.md](gm_runbook.md): GM進行台本
- [time_design_framework.md](time_design_framework.md): 時間設計の考え方
- [participant_agency_design.md](participant_agency_design.md): 参加者主体性・発言機会の設計
- [issue_map_template.md](issue_map_template.md): 論点マップ（主成果物テンプレート）
- [player_briefing.md](player_briefing.md): 着席者向け説明（着席/周縁モードを含む）
- [role_entry_guide.md](role_entry_guide.md): ロールの安全な受け取り・参加形態のグラデーション
- [observer_briefing.md](observer_briefing.md): 傍聴者向け説明（傍聴の道具箱）
- [viewer_briefing.md](viewer_briefing.md): 視聴者向け説明（圧縮を測る計器）
- [insertion_cards.md](insertion_cards.md): 差し入れカード（傍聴者用・用意カード＋白紙テンプレ）
- [safety_tools.md](safety_tools.md): 安全コマンドとロール離脱
- [role_cards.md](role_cards.md): ロールカード
- [issue_cards.md](issue_cards.md): 初回論点カード
- [event_cards.md](event_cards.md): イベントカード
- [evidence_packet.md](evidence_packet.md): 参加者が読み比べる不完全資料群
- [final_public_explanation_template.md](final_public_explanation_template.md): 公開説明案テンプレート（論点マップの派生成果物）
- [debriefing_sheet.md](debriefing_sheet.md): デブリーフィングシート
- [print_checklist.md](print_checklist.md): 印刷・準備チェック
- [testplay_guide.md](testplay_guide.md): 初回テストプレイ実施ガイド
- [GAP_ANALYSIS_AND_PRODUCTION_PLAN.md](GAP_ANALYSIS_AND_PRODUCTION_PLAN.md): 不足探索と制作計画

## 上級GM向け・研究用オプション

以下のファイルは標準実施では必須ではない。上級GM、研究者、サブGM付きの実施、またはデブリーフを深めたい場合に参照する。

- [council_driven_meeting_framework.md](council_driven_meeting_framework.md): 評議会型進行ルール（上級GM向け）
- [turn_and_artifact_tracker.md](turn_and_artifact_tracker.md): 手番・成果物関与の詳細記録シート（上級GM向け）
- [social_indicator_board.md](social_indicator_board.md): 社会指標ボード（研究用・デブリーフ補助）
- [indicator_update_guide.md](indicator_update_guide.md): 社会指標の随時更新ルール（社会指標使用時のみ）
- [indicator_mode_test_plan.md](indicator_mode_test_plan.md): 社会指標モード比較検証（研究用）

## 議案版（事前配布物）

議案を1つに絞って実施する場合の、その議案専用の配布物。`variants/` が時間軸の版を分けるのに対し、`motions/` は議案軸を分ける。各議案は1フォルダにまとめ、`pl/`（参加者配布物）と `gm/`（GMのみ・参加者に渡さない）に分ける。

- [motions/README.md](motions/README.md): 議案版の使い方・命名規約・1議案あたりのファイル構成（pl/gm分離）・単一情報源の規律
- 緊急事態条項（Issue 1）の議案パック（`motions/emergency_clause/`・pl/gm分離で6ファイル）:
  - PL配布物 `pl/`:
    - [motions/emergency_clause/pl/pre_read.md](motions/emergency_clause/pl/pre_read.md): 事前配布の中立読み物（全参加者・必須）
    - [motions/emergency_clause/pl/issue_map.md](motions/emergency_clause/pl/issue_map.md): 当日卓上の論点分岐マップ（参加者・任意）
    - [motions/emergency_clause/pl/role_injections.md](motions/emergency_clause/pl/role_injections.md): 態度インジェクション14枚（本体ロールカードに重ねる・本人のみ／緊急事態条項版の恐れ・主張・本音・達成状態）
    - [motions/emergency_clause/pl/debrief_reference.md](motions/emergency_clause/pl/debrief_reference.md): デブリーフ参考資料（全参加者・プレイ後／現実との接続）
  - GM配布物 `gm/`（参加者に渡さない）:
    - [motions/emergency_clause/gm/gm_companion.md](motions/emergency_clause/gm/gm_companion.md): GM進行コンパニオン（キャスティング・投入順・介入）
    - [motions/emergency_clause/gm/event_scripts.md](motions/emergency_clause/gm/event_scripts.md): GMイベント文集（SNS炎上・見出し・速報などの本文）
- 憲法9条（Issue 6・追加モジュール）の議案パック（`motions/article_9/`・pl/gm分離で6ファイル。二択化の引力が最も強い）:
  - PL配布物 `pl/`:
    - [motions/article_9/pl/pre_read.md](motions/article_9/pl/pre_read.md): 事前配布の中立読み物（全参加者・必須）
    - [motions/article_9/pl/issue_map.md](motions/article_9/pl/issue_map.md): 当日卓上の論点分岐マップ（参加者・任意・枝を細分）
    - [motions/article_9/pl/role_injections.md](motions/article_9/pl/role_injections.md): 態度インジェクション14枚（本体ロールカードに重ねる・本人のみ／9条版・13条/加憲/専守防衛を織込み・実在他国は出さない）
    - [motions/article_9/pl/debrief_reference.md](motions/article_9/pl/debrief_reference.md): デブリーフ参考資料（全参加者・プレイ後／現実との接続）
  - GM配布物 `gm/`（参加者に渡さない）:
    - [motions/article_9/gm/gm_companion.md](motions/article_9/gm/gm_companion.md): GM進行コンパニオン（キャスティング・Evidence転用・二択化／象徴語介入）
    - [motions/article_9/gm/event_scripts.md](motions/article_9/gm/event_scripts.md): GMイベント文集（9条固有の本文・実在他国/事件は持ち込まない）

## 実施バリアント

- [variants/DFS01_public_library_120.md](variants/DFS01_public_library_120.md): 図書館・公共教養版
- [variants/DFS01_standard_140.md](variants/DFS01_standard_140.md): 入口体験・最小完全版（DFS01-Standard）
- [variants/DFS01_policy_staff_180.md](variants/DFS01_policy_staff_180.md): 政策スタッフ版（DFS01-Staff）
- [variants/DFS01_multi_240.md](variants/DFS01_multi_240.md): 熟議体験の本番標準版（DFS01-Multi）
- [variants/DFS01_full_300.md](variants/DFS01_full_300.md): 半日版

## 実施上の注意

- 改憲賛成・反対の正解判定をしない。
- 実在政党をロールにしない。
- 参加者本人の政治信条を問わない。
- 生の文字起こしや長い引用は配布しない。
- 未解決論点を残すことも成果として扱う。
- DFS01-Multi 240では、自由討論だけで進めず、議題告示、ロビー活動、全体提案、成果物更新、評決/記録の会議サイクルを使う。
- 社会指標は必須ルールではない。指標なし、軽量ログ、フル指標のどれでも、手番と成果物関与は必ず記録する。
