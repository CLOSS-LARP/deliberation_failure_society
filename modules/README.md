# DFS Module Library

このディレクトリは、「熟議不能社会」シリーズの実施可能モジュールを管理する。

各モジュールは、同じ文書構造で作成する。テーマが変わっても、GM、参加者、外部協力者が同じ読み方で把握できるようにする。

## モジュール命名規則

```text
DFS01_constitution_deliberation_failure/
DFS02_ai_governance_deliberation_failure/
DFS03_disaster_response_deliberation_failure/
```

番号は作成順。英語ディレクトリ名を使い、表示名は各READMEに記載する。

## 標準ファイル構成

```text
DFSxx_theme_name/
  README.md
  overview.md
  gm_runbook.md
  time_design_framework.md
  participant_agency_design.md
  indicator_update_guide.md
  player_briefing.md
  safety_tools.md
  role_cards.md
  issue_cards.md
  event_cards.md
  evidence_packet.md
  social_indicator_board.md
  final_public_explanation_template.md
  debriefing_sheet.md
  print_checklist.md
  testplay_guide.md
  variants/
    DFSxx_public_library_120.md
    DFSxx_lite_140.md
    DFSxx_policy_staff_180.md
    DFSxx_standard_240.md
    DFSxx_full_300.md
```

## 作成原則

- テーマ固有の争点を扱うが、熟議不能の一般構造は共通化する。
- 実在人物・実在政党を直接ロールにしない。
- 賛否の正解を設定しない。
- 勝敗ではなく、社会指標、未解決論点、振り返りを成果にする。
- 生の出典資料や長い引用を再配布しない。
- 発言・資料は、必要に応じて要約、抽象化、架空化する。

## 生成ルール

新しいテーマでモジュールを作る場合は、次の順で行う。

1. `overview.md` で体験の狙いと主な問いを定義する。
2. `evidence_packet.md` で参加者が読み比べる不完全資料群を作る。
3. `role_cards.md` で守りたい価値と内心の恐れを持つロールを作る。
4. `issue_cards.md` で論点を3-5個に絞る。
5. `event_cards.md` で熟議を揺らす圧力イベントを作る。
6. `time_design_framework.md` と `variants/` で用途別時間設計を定義する。
7. `participant_agency_design.md` で参加者全員の主体的な行動機会を定義する。
8. `gm_runbook.md` で標準版の時間進行と介入方法を定義する。
9. `indicator_update_guide.md` で社会指標の随時更新を定義する。
10. `social_indicator_board.md` と `debriefing_sheet.md` で成果を測る。
11. `print_checklist.md` と `testplay_guide.md` で実施可能状態にする。

## 現在のモジュール

- `DFS01_constitution_deliberation_failure/`: 憲法論議、AI、SNS、メディア、国会制度を題材にした初回標準240分モジュール。
