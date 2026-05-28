# DFS Completion Roadmap

作成日: 2026-05-26
対象: `10_deliberation_failure_society`
表示名: 熟議不能社会
略称: DFS

## 目的

DFSを、資料整理段階から「実際に用途別に回せるLARP/体験型社会シミュレーション」へ進める。

最初の完成目標は、豪華な印刷物やWeb版ではなく、Markdownベースで印刷・配布できるテストプレイ可能版である。標準版は240分、140分はLite入口体験として扱う。

## 現在の到達点

| 領域 | 状態 | 評価 |
|---|---|---|
| コンセプト | `01_concept.md` に整理済み | 実用可能 |
| 基本ゲーム設計 | `02_game_design.md` に240分標準版あり | 実用可能。用途別バリアントとの整合確認が必要 |
| ロール | `03_roles.md` に13ロールあり | カード化が必要 |
| 論点モジュール | `04_issue_modules.md` に11モジュールあり | 初回セットへの絞り込みが必要 |
| イベント | `05_event_cards.md` に20枚あり | カード化・投入順ガイドが必要 |
| システム | `06_system.md` に指標・行動・合意種別あり | 記録シートが必要 |
| ファシリテーション | `07_facilitation.md` あり | 読み上げ台本・介入早見表が必要 |
| デブリーフ | `08_debrief.md` あり | 参加者用振り返りシートが必要 |
| 図書館版 | `09_public_library_version.md` あり | 後段 |
| 政策スタッフ版 | `10_political_staff_version.md` あり | 後段 |
| 印刷物 | `printables/` は空に近い | 最優先 |
| テストプレイ | `testplay/` は記録テンプレのみ | 最優先 |

## 完成までの段階

### Phase 1: テストプレイ可能版

目的: Public 120、Staff 180、Multi 240のいずれかで1回回せる。DFS01-Standardは入口体験を兼ねた最小完全版である。

作るもの:

- GM進行台本
- 時間設計フレーム
- 用途別バリアント
- 参加者向け導入シート
- ロールカード13枚
- 初回推奨の論点カード5枚
- イベントカード推奨セット8枚
- 社会指標ボード
- 行動選択カード
- 公開説明案ワークシート
- 未解決論点リスト
- デブリーフシート
- テストプレイ記録テンプレート

完了条件:

- GMが既存設計ファイルを読み込まなくても、当日進行できる。
- 参加者が政治的前提知識なしでもロールに入れる。
- 最低10人、標準14-18人で回せる。
- 140分を標準版と誤読しない。

### Phase 2: 調整版

目的: 初回テストプレイの結果を受けて、過熱、停滞、理解不足を修正する。

作るもの:

- ロール数別運用表
- GM介入例の増補
- 指標更新ルールの簡略版
- イベント投入順の調整
- 用途別時間設計の調整ルール

完了条件:

- 2回目以降のテストで、参加者が「熟議不能になった構造」を言語化できる。
- 安全面の問題が管理可能である。

### Phase 3: 用途別パッケージ

目的: 利用先ごとに表現と強度を調整する。

候補:

- 図書館・公共教養版
- 大学・高校授業版
- 政策スタッフ研修版
- 市民参加タウンミーティング版
- Lite入口体験版

完了条件:

- 対象別に告知文、進行表、使用ロール、使用イベント、デブリーフが分かれている。

### Phase 4: 共有・営業可能版

目的: 外部組織へ見せられる。

作るもの:

- 1枚企画書
- 30分説明スライド
- 実施要件表
- リスク管理表
- 体験後レポート雛形
- 法務・著作権・引用リスク整理

完了条件:

- 企画意図、実施方法、期待成果、注意点が第三者に伝わる。

## 優先順位

1. `modules/DFS01_constitution_deliberation_failure/time_design_framework.md`
2. `modules/DFS01_constitution_deliberation_failure/variants/`
3. `modules/DFS01_constitution_deliberation_failure/gm_runbook.md`
4. `modules/DFS01_constitution_deliberation_failure/indicator_update_guide.md`
5. `printables/PARTICIPANT_BRIEF.md`
6. `printables/ROLE_CARDS.md`
7. `printables/ISSUE_CARDS_INITIAL_SET.md`
8. `printables/EVENT_CARDS_INITIAL_SET.md`
9. `printables/SOCIAL_INDICATOR_BOARD.md`
10. `printables/WORKSHEETS.md`
11. `testplay/TESTPLAY_PROTOCOL.md`
12. `testplay/TESTPLAY_REPORT_TEMPLATE.md`

## 設計上の判断

- 初回版は、全20イベント・全11論点を使わない。
- 初回版の推奨論点は、緊急事態条項、AIと思想良心の自由、SNSと認識形成、法律/憲法の切り分け、メディア二択化の5つ。
- 9条は重要だが、初回版では過熱しやすいため、参加者層に応じて追加モジュールにする。
- 勝敗は設定しない。社会指標と未解決論点が成果である。
- 実在政党名は使わない。現実の発言構造を抽象ロールに変換する。

## モジュール化方針

DFSは、`modules/` 以下に実施可能モジュールとして整理する。

最初のモジュールは `modules/DFS01_constitution_deliberation_failure/` とし、今後別テーマを扱う場合も同じ構造を使う。

標準構造:

- `README.md`
- `overview.md`
- `gm_runbook.md`
- `time_design_framework.md`
- `indicator_update_guide.md`
- `player_briefing.md`
- `safety_tools.md`
- `role_cards.md`
- `issue_cards.md`
- `event_cards.md`
- `evidence_packet.md`
- `social_indicator_board.md`
- `final_public_explanation_template.md`
- `debriefing_sheet.md`
- `print_checklist.md`
- `testplay_guide.md`
- `variants/`
