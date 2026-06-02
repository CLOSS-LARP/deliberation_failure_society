# Gap Analysis and Production Plan

対象: DFS01 Constitution Deliberation Failure
作成日: 2026-05-26
最終更新: 2026-05-29

---

## 現在の完了状態（2026-05-29）

DFS01は、第三者GMが実施できる「標準モジュール」水準に到達している。

テストプレイ（AIシミュレーション）は2回実施済み。実際の参加者によるテストプレイが次ステップ。

### 完了済みファイル

| カテゴリ | ファイル | 状態 |
|---|---|---|
| **設計思想** | `DESIGN_PRINCIPLES.md` | ✅ 「複雑さを経由した合意の肯定」追加済み |
| **概念定義** | `01_concept.md` | ✅ 原則反映済み |
| **体験設計** | `phase_experience_design.md` | ✅ 新規作成（PH-06深度設計含む） |
| **フェーズ仕様** | `phase_catalogue.md` | ✅ 新規作成 |
| **時間設計** | `time_design_framework.md` | ✅ |
| **参加者主体性** | `participant_agency_design.md` | ✅ |
| **GM進行台本** | `gm_runbook.md` | ✅ DFS01-Multi 240対応・GM過介入対策追加 |
| **役受け取り** | `role_entry_guide.md` | ✅ |
| **ファシリテーター** | `facilitator_role.md` | ✅ |
| **情報環境運用** | `media_sns_operations.md` | ✅ |
| **AIカード** | `ai_output_cards.md` | ✅ |
| **イベント投入順** | `event_sequence_guide.md` | ✅ |
| **証拠資料** | `evidence_packet.md` | ✅ 12枚（5→12増補） |
| **指標更新** | `indicator_update_guide.md` | ✅ |
| **ロールスケール** | `role_scaling_guide.md` | ✅ SNS炎上6人版注記追加 |
| **印刷チェック** | `print_checklist.md` | ✅ |
| **デブリーフ** | `debriefing_sheet.md` | ✅ |
| **テストプレイガイド** | `testplay_guide.md` | ✅ |
| **安全ツール** | `safety_tools.md` | ✅ |

### 完了済みバリアント

| 版 | ファイル | 状態 |
|---|---|---|
| DFS01-Public 120分 | `variants/DFS01_public_library_120.md` | ✅ |
| DFS01-Standard 140分 | `variants/DFS01_standard_140.md` | ✅ |
| DFS01-Staff 180分 | `variants/DFS01_policy_staff_180.md` | ✅ |
| DFS01-Multi 240分 | `variants/DFS01_multi_240.md` | ✅ |
| DFS01-Full 300分+ | `variants/DFS01_full_300.md` | ✅ |

### 完了済みディレクトリ整理

- `00_archive/`: 02〜08の初期設計メモを移動 ✅
- 版名統一: 「Lite 140」「Standard 240」残存なし ✅
- `testplay/TESTPLAY_PROTOCOL.md`: modules/testplay_guide.mdへのリダイレクト化 ✅
- `printables/README.md`: 壊れた参照修正 ✅
- `printables/PARTICIPANT_BRIEF.md`: 版名表記修正 ✅

### 完了済みテストプレイ

| 記録 | 内容 | 設計検証結果 |
|---|---|---|
| `testplay/SIMULATION_20260529.md` | 第1回AIシミュレーション（緊急事態条項+AI/SNS、6人） | 7/7基準達成・複雑さを経由した合意 |
| `testplay/SIMULATION_20260529_B.md` | 第2回AIシミュレーション（9条+SNS炎上、6人） | 7/7基準達成・未解決論点の公開 |

---

## 残作業（テストプレイ後工程）

以下はテストプレイ後の工程として明示的に後送りされている。

| タスク | 目的 | 優先度 |
|---|---|---|
| `one_page_pitch.md` | 外部説明・提案書 | 中 |
| `slide_outline.md` | 30分説明スライド構成 | 中 |
| PDF/印刷レイアウト | 実施配布用 | 低（実施直前） |
| `printables/` 完全同期 | modules/との整合 | 低（実施直前） |

---

## 次のアクション

**直近:** 実際の参加者（6〜14名）によるテストプレイを実施する。

テストプレイでは `testplay_guide.md` の検証指標7項目のうち3項目以上を確認できれば、次版へ進める。

テストプレイ記録は `testplay/TESTPLAY_REPORT_TEMPLATE.md` に記入する。

---

## 完成判定基準

DFS01を「標準モジュール」と呼べる条件（いずれも達成済みと判断）:

- [x] 第三者GMが `README.md` から順に読めば実施できる
- [x] 参加者配布物とGM専用資料が分かれている
- [x] 240分標準版（DFS01-Multi）のGM台本が存在する
- [x] DFS01-Standard 140分が入口体験版として分離されている
- [x] 過熱時の止め方が明記されている
- [x] ロールごとの恐れと価値が設計に組み込まれている
- [x] イベントが文脈変質として機能する設計がある
- [x] デブリーフで「誰が悪いか」→「何が起きたか」への誘導設計がある
- [x] テストプレイ後に改善ログを残せるテンプレートがある
- [ ] 実際の参加者によるテストプレイで検証済み（次ステップ）

---

## アーカイブ: 旧ギャップ分析

旧分析（2026-05-26時点）の詳細は `00_archive/` の設計メモを参照。
現在は上記の完了状態表が正規の状態把握文書である。
