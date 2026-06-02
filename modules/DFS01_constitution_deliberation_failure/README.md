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

議案を1つに絞って実施する場合の、その議案専用の配布物。`variants/` が時間軸の版を分けるのに対し、`motions/` は議案軸を分ける。各議案は1フォルダにまとめ、`pl/`（参加者配布物）と `gm/`（GMのみ・参加者に渡さない）に分け、**1議案あたり6ファイル（pl 4＋gm 2）＋研究層 `../../00_research/<議案>_official_status.md`** で構成する。

**各議案の使い方・ファイルリンク・固有禁則・単一情報源の規律は [motions/README.md](motions/README.md) を権威ソースとする。** 以下は実装済み全11議案の一覧（番号 = Issue番号。作成順とは一致しない）。

| Issue | 議案フォルダ | 議案名 |
|---|---|---|
| 1 | [`motions/emergency_clause/`](motions/emergency_clause/) | 緊急事態条項 |
| 2 | [`motions/ai_thought_freedom/`](motions/ai_thought_freedom/) | AIと思想・良心の自由 |
| 6 | [`motions/article_9/`](motions/article_9/) | 憲法9条（二択化の引力が最も強い） |
| 7 | [`motions/regional_representation/`](motions/regional_representation/) | 参議院の合区解消・地方公共団体 |
| 8 | [`motions/education/`](motions/education/) | 教育充実 |
| 9 | [`motions/environmental_rights/`](motions/environmental_rights/) | 環境権・新しい人権 |
| 10 | [`motions/family_marriage/`](motions/family_marriage/) | 家族と婚姻（24条・最高感度議案） |
| 11 | [`motions/amendment_initiation/`](motions/amendment_initiation/) | 発議の緩和（96条） |
| 12 | [`motions/referendum_law/`](motions/referendum_law/) | 国民投票法 |
| 13 | [`motions/councillors_age_quota/`](motions/councillors_age_quota/) | 参院議員の年代別枠 |
| 14 | [`motions/governance_structure/`](motions/governance_structure/) | 統治機構（解散権・臨時国会召集） |

各議案フォルダの中身（共通）: `pl/pre_read.md`（事前配布の中立読み物・必須）／`pl/issue_map.md`（論点分岐マップ）／`pl/role_injections.md`（態度インジェクション14枚）／`pl/debrief_reference.md`（デブリーフ参考）／`gm/gm_companion.md`（GM進行コンパニオン）／`gm/event_scripts.md`（GMイベント文集）。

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
