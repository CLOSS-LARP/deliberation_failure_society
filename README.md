# 熟議不能社会

directory: `10_deliberation_failure_society`
parent project: `Constitution_Deliberation_LARP`

## 最初に読むこと

- [DESIGN_PRINCIPLES.md](DESIGN_PRINCIPLES.md)

`DESIGN_PRINCIPLES.md` は、このプロジェクトの最上位設計指針である。以後の設計、改稿、モジュール追加、テストプレイ改善では、まずこの文書を確認する。

「熟議不能社会」は、憲法改正議論、SNS、AI、メディア、政党政治、国会制度、世論形成が絡み合う現代社会で、複数の価値・恐れ・制度レイヤーを同時に見つめながら、すぐに賛成/反対・善/悪へ単純化しない体験をするLARP／社会シミュレーション企画である。

この企画は、改憲賛成・反対、護憲・創憲、特定政党や特定政治思想へ参加者を誘導するものではない。

中心体験は「複雑さを保持すること」である。参加者は、どの複雑さを保持できたか、どこで二択化したか、どの立場の恐れを見落としたかを持ち帰る。共存条件が見つかってもよい。見つからなくてもよい。

## リポジトリ構成

```text
10_deliberation_failure_society/
  README.md
  DESIGN_PRINCIPLES.md
  core/
    README.md
  themes/
    constitution/
      README.md
  00_research/
    research_brief.md
    evidence_map.md
    rhetoric_and_claim_formation_notes.md
    trust_distrust_map.md
    time_horizon_map.md
    protected_subject_map.md
    crisis_imagination_matrix.md
    message_distortion_analysis.md
    safeguard_comparison.md
    legislative_fact_map.md
    existing_system_sufficiency_table.md
    citizen_image_comparison.md
    deliberation_venue_design_notes.md
  01_concept.md
  02_game_design.md
  03_roles.md
  04_issue_modules.md
  05_event_cards.md
  06_system.md
  07_facilitation.md
  08_debrief.md
  09_public_library_version.md
  10_political_staff_version.md
  assets/
    README.md
  printables/
    README.md
  testplay/
    README.md
```

## CDLARP内での位置づけ

このプロジェクトは、`Constitution_Deliberation_LARP` の下位プロトタイプとして配置する。

ただし、これは「憲法専用シナリオに閉じる」という意味ではない。現時点では、憲法改正論議を最初のテーマ実装として使い、熟議不能の一般構造を抽出していく。

- `core/`: 熟議不能を起こす一般構造、場の設計、情報歪曲、信頼/不信、主張形成などを整理する。
- `themes/constitution/`: 憲法論議を題材にしたテーマ固有の素材を整理する。
- 既存の `00_research/` と `01_concept.md` 以降の設計資料は、当面は憲法テーマを起点にした試作資料として扱う。

将来的にAIガバナンス、災害対応、地方政治、教育、メディア不信などを扱う場合は、`themes/` 以下に新しいテーマを追加する。

## 現在のステータス

status: prototype draft

DFS01の標準実施時間は240分とする。従来の140分版は、標準版ではなく入口体験・圧縮デモ版として扱う。後続で、図書館向け公共教養版、大学授業向けアクティブラーニング版、政治家インターン・秘書向け研修版、市民参加型タウンミーティング版へ展開する。

## 完成ロードマップ

- `PROJECT_COMPLETION_ROADMAP.md`

当面の目標は、Markdownベースで印刷して回せる140分テストプレイ可能版を作ることである。

## モジュールライブラリ

- `modules/README.md`
- `modules/DFS01_constitution_deliberation_failure/`

DFSは、今後テーマを増やせるように、M01型の実施可能モジュール構造で管理する。

最初の標準モジュールは `DFS01_constitution_deliberation_failure/` であり、憲法論議を題材にした240分版として作成する。140分版は `variants/DFS01_lite_140.md` に分離する。

## 参照すべき共通ナレッジ

- `../../../00_common/KNOWLEDGE/00_INDEX.md`
- `../../../00_common/KNOWLEDGE/LARP_MODULAR_DESIGN_PRINCIPLE.md`
- `../../../00_common/KNOWLEDGE/GAME_DESIGN_LOG.md`
- `../../../00_common/KNOWLEDGE/AI_COMMUNICATION.md`
- `../../../00_common/KNOWLEDGE/JAPAN_CONSTITUTION_FULL_TEXT.md`

憲法条文を参照・引用・要約する場合は、記憶ではなく `JAPAN_CONSTITUTION_FULL_TEXT.md` またはe-Gov原文を確認する。

## 設計上の基本姿勢

- 悪役を作らない。
- 正解を設定しない。
- 支持率を勝敗にしない。
- 相手の立場にも合理性があると感じられる構造にする。
- 複雑さを保持する助けになる道具（論点マップ、価値と恐れの分離、立場の翻訳）を使う。
- 振り返りで「どの複雑さを保持できたか、どこで二択化したか」を問う。
