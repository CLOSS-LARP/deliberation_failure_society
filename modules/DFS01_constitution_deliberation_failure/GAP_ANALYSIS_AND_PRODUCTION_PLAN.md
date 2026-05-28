# Gap Analysis and Production Plan

> **このドキュメントは旧設計フェーズの計画書である。**
> 現行定義は `phase_catalogue.md`（フェーズ定義）および `variants/` 内の各版ファイルを参照すること。
> 特に、「標準版は240分」という旧決定はフェーズ設計の導入により変更されており、現在の標準実施単位は **DFS01-Standard 140（1テーマ）** である。

対象: DFS01 Constitution Deliberation Failure
作成日: 2026-05-26
最終更新: 2026-05-28
目的: テストプレイ可能版から、安定して実施できる標準モジュールへ引き上げる

---

## 完了状況サマリー（2026-05-28 現在）

| Step | 内容 | 状態 |
|---|---|---|
| Step 0 | 時間設計・バリアント | ✅ 完了 |
| Step 0.5 | 参加者主体性設計 | ✅ 完了 |
| Step 1 | 安全と役の受け取り | ✅ 完了 |
| Step 2 | 情報環境の運用 | ✅ 完了 |
| Step 3 | 証拠資料の増補 | ✅ 完了（5枚→12枚） |
| Step 4 | 指標更新・GM判断 | ✅ 完了 |
| Step 5 | テストプレイ準備 | ✅ 完了 |

**残作業（後工程）:**
- `one_page_pitch.md` — 外部説明用1枚企画書（テストプレイ後）
- `slide_outline.md` — 30分説明用スライド構成（テストプレイ後）
- 印刷レイアウト・PDF化（テストプレイ後）
- `printables/` の全ファイル同期（現在は最低限のみ修正済み）

---

## 現状評価

DFS01は、M01型の基本ファイル構成に到達している。

ただし、現時点では「回せる最低限」に近く、「第三者GMが迷わず安全に運営できる完成版」にはまだ不足があった。

最優先の不足は、時間設計の再定義であった。

DFS01-Standard 140を最小完全版とし、図書館版120分、政策スタッフ版180分、複合テーマ版240分、半日版300分以上を用途別に分ける設計に移行した。

---

## M01との比較

| 領域 | M01の状態 | DFS01の状態 | 状況 |
|---|---|---|---|
| overview | 体験の狙い、問い、条件が明確 | 概要あり | ✅ |
| gm_runbook | 詳細な導入、安全、進行、OOC切替あり | 改稿済み | ✅ |
| player_briefing | 参加者が何をすればよいか明確 | あり | ✅ |
| safety_tools | OKチェック、OOC、停止ルールが厚い | 基本コマンドあり | ✅ |
| role_entry_guide | 役を安全に引き受けるガイドあり | ✅ 作成済み | ✅ |
| facilitator_role | GM兼ファシリテーターの役割あり | ✅ 作成済み | ✅ |
| role_cards | 実施可能 | 14ロールあり | ✅ |
| evidence_packet | 厚い不完全資料群 | ✅ 12枚に増補 | ✅ |
| event_cards | 複数の圧力イベントあり | ✅ 解決/悪化条件追加済み | ✅ |
| ai_output_cards | AI出力カードあり | ✅ 作成済み（6枚） | ✅ |
| scoreboard | 判定とゲージ運用あり | 社会指標ボードあり（上級オプション） | ✅ |
| final template | 最終回答テンプレあり | ✅ ワークシート整備済み | ✅ |
| debrief | 深める問いあり | ✅ ロール別・テーマ別問い追加済み | ✅ |
| print_checklist | 実施条件まで具体化 | ✅ 会場配置・人数確認まで整備 | ✅ |
| testplay_guide | 実施メモあり | ✅ あり | ✅ |
| role_scaling_guide | 人数別ロール統合 | ✅ 作成済み（6/10/12/14/16/18人） | ✅ |
| event_sequence_guide | イベント投入順と分岐 | ✅ 作成済み | ✅ |
| media_sns_operations | メディア/SNS/AI運用 | ✅ 作成済み | ✅ |

---

## 不足物一覧

### A. すぐ作るべきファイル（完了）

| 優先 | ファイル | 状態 |
|---:|---|---|
| 0 | `time_design_framework.md` | ✅ 完了 |
| 0 | `participant_agency_design.md` | ✅ 完了 |
| 0 | `variants/DFS01_standard_140.md` | ✅ 完了（旧: DFS01_lite_140.md） |
| 0 | `variants/DFS01_public_library_120.md` | ✅ 完了 |
| 0 | `variants/DFS01_policy_staff_180.md` | ✅ 完了 |
| 0 | `variants/DFS01_multi_240.md` | ✅ 完了（旧: DFS01_standard_240.md） |
| 0 | `variants/DFS01_full_300.md` | ✅ 完了 |
| 0 | `indicator_update_guide.md` | ✅ 完了 |
| 1 | `role_entry_guide.md` | ✅ 完了 |
| 2 | `facilitator_role.md` | ✅ 完了 |
| 3 | `media_sns_operations.md` | ✅ 完了 |
| 4 | `ai_output_cards.md` | ✅ 完了（6枚） |
| 5 | `indicator_update_guide.md` | ✅ 完了 |
| 6 | `testplay_report_template.md` | ✅ `testplay/TESTPLAY_REPORT_TEMPLATE.md` で対応 |
| 7 | `role_scaling_guide.md` | ✅ 完了 |
| 8 | `event_sequence_guide.md` | ✅ 完了 |

### B. 既存ファイルの増補（完了）

| ファイル | 完了内容 |
|---|---|
| `evidence_packet.md` | ✅ 5枚→12枚（矛盾資料、見出し差分、SNSログ、AI要約、法律対応表等追加） |
| `event_cards.md` | ✅ 各イベントに「解決/悪化条件」「関連Evidence」「デブリーフ問い」追加 |
| `gm_runbook.md` | ✅ モード表記・バージョン名を現行化 |
| `debriefing_sheet.md` | ✅ ロール別問い・テーマ別問い追加 |
| `print_checklist.md` | ✅ 版別印刷一覧・会場設営チェック・セッション後片付けまで整備 |

### C. 後段で作るもの（未着手）

| ファイル/成果物 | 目的 | 時期 |
|---|---|---|
| `one_page_pitch.md` | 外部説明用1枚企画書 | テストプレイ後 |
| `slide_outline.md` | 30分説明用スライド構成 | テストプレイ後 |
| PDF/印刷レイアウト | 実施配布用 | テストプレイ後 |
| `printables/` 全ファイル同期 | 現行modules/と完全一致 | テストプレイ後 |

---

## 制作順序（記録）

### Step 0: 時間設計を固定する ✅

作成済み:

- `time_design_framework.md` ✅
- `participant_agency_design.md` ✅
- `variants/DFS01_standard_140.md` ✅（旧: DFS01_lite_140.md）
- `variants/DFS01_public_library_120.md` ✅
- `variants/DFS01_policy_staff_180.md` ✅
- `variants/DFS01_multi_240.md` ✅（旧: DFS01_standard_240.md）
- `variants/DFS01_full_300.md` ✅
- `indicator_update_guide.md` ✅

完了条件確認:
- READMEとoverviewから140分を標準版と誤読できる記述が消えている ✅
- `gm_runbook.md` がMulti 240標準版として読める ✅
- DFS01-Standard 140が最小完全版として `variants/` に定義されている ✅
- 社会指標更新が独立10分フェーズではなく、GMの随時更新として扱われている ✅
- 全員が発言、質問、検証依頼、未解決論点登録、成果物修正のいずれかで場に影響できる手番構造がある ✅

### Step 1: 安全と役の受け取りを固める ✅

作成済み:

- `role_entry_guide.md` ✅
- `facilitator_role.md` ✅

完了条件確認:
- 初参加者が「何を演じればよいか」ではなく「何を一時的に引き受ければよいか」を理解できる ✅
- GMが、政治的対立と安全介入を分けて扱える ✅

### Step 2: 情報環境の運用を具体化する ✅

作成済み:

- `media_sns_operations.md` ✅
- `ai_output_cards.md` ✅
- `event_sequence_guide.md` ✅

完了条件確認:
- GMが即興でSNS炎上を作りすぎず、カード化された反応を安全に投入できる ✅
- AI要約やAI広告が、便利さと危険性の両方を生む ✅

### Step 3: 証拠資料を厚くする ✅

増補済み:

- `evidence_packet.md` ✅ 5枚→12枚

完了条件確認:
- 参加者が「同じ資料を読んでいるのに別の結論へ行く」状態が起きる ✅（資料構成で対応）
- 事実、推測、価値判断、未確認事項を分ける必要が生まれる ✅

### Step 4: 指標更新とGM判断を安定させる ✅

- `indicator_update_guide.md` ✅（Step 0 で作成）

### Step 5: テストプレイを回せる状態にする ✅

作成・増補済み:

- `testplay/TESTPLAY_REPORT_TEMPLATE.md` ✅
- `role_scaling_guide.md` ✅
- `print_checklist.md` ✅ 増補完了

---

## 完成判定

DFS01を「標準モジュール」と呼べる条件:

- ✅ 第三者GMが `README.md` から順に読めば実施できる
- ✅ 参加者配布物とGM専用資料が分かれている（print_checklist.md 参照）
- ✅ DFS01-Standard 140（1テーマ）を最小完全版として実施できる
- ✅ DFS01-Multi 240での複数テーマ実施が定義されている
- ✅ 過熱時の止め方が明記されている（safety_tools.md, facilitator_role.md）
- ✅ ロールごとの恐れと価値が行動に反映される（role_cards.md, role_entry_guide.md）
- ✅ イベントが熟議不能を生み、単なる混乱で終わらない（event_sequence_guide.md）
- ✅ デブリーフで、参加者が「誰が悪いか」ではなく「何が起きたか」を語れる（debriefing_sheet.md）
- ✅ テストプレイ後に改善ログを残せる（TESTPLAY_REPORT_TEMPLATE.md）

**次のステップ: テストプレイを実施し、記録する。**

テストプレイ後の改善候補:
- `printables/` 全ファイル同期
- `one_page_pitch.md`（外部提案用）
- `slide_outline.md`（説明用）
- PDF印刷レイアウト
