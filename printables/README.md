# Printables

印刷・組版・配布の出力置き場。**ここには内容の原本を置かない。**

## 単一情報源の原則

すべての配布物の**内容の原本は `../modules/DFS01_constitution_deliberation_failure/` にある**。このディレクトリは、そのモジュール正典を印刷・組版した出力（PDF、カード裁断レイアウト等）の置き場にすぎない。

- **何を・誰に配るか**の正典 → `../modules/DFS01_constitution_deliberation_failure/print_checklist.md`（参加形態別の配布パック、バージョン別マトリクス、配布区分）
- **配布物の中身**の正典 → 同 `modules/` 内の各ファイル（`player_briefing.md`、`role_cards.md`、`observer_briefing.md` 等）

内容を printables 側に複製すると、modules 側と二重管理になり必ずドリフトする（過去にこれが起きた。下記参照）。新しい配布物が要るときは、まず `modules/` に原本を作り `print_checklist.md` に登録してから、ここで組版する。

## 配布パック（要約）

正典は `print_checklist.md`。概要のみ再掲する。

| パック | 中身（原本は modules/） |
|---|---|
| 着席者パック | player_briefing＋role_entry_guide＋本人のロールカード＋safety_tools＋debriefing_sheet |
| 傍聴者パック | observer_briefing＋insertion_cards（差し入れ）＋safety_tools＋debriefing_sheet |
| 視聴者パック | viewer_briefing＋debriefing_sheet（計器版） |
| GMパック | gm_runbook＋facilitator_role＋event_cards 他（参加者に見せない） |

## 旧コピー（廃止・参照しない）

以下は modules 正典が整う前に作られた印刷用コピーで、内容が古く（旧14ロース・旧安全コマンド・グラデーション未反映）、現在は**使わない**。各ファイルは正典への案内スタブに置き換え済み。物理削除は安全のため保留しているので、不要と判断したら削除してよい。

- `PARTICIPANT_BRIEF.md` → `modules/player_briefing.md`
- `ROLE_CARDS.md` → `modules/role_cards.md`
- `ISSUE_CARDS_INITIAL_SET.md` → `modules/issue_cards.md`
- `EVENT_CARDS_INITIAL_SET.md` → `modules/event_cards.md`
- `SOCIAL_INDICATOR_BOARD.md` → `modules/social_indicator_board.md`
- `WORKSHEETS.md` → `modules/issue_map_template.md` ほか卓上記入物

## 次に作る出力

- 配布パック単位の印刷レイアウト調整
- PDF化（ロールカードの裁断トンボ、差し入れカードの枠など）
