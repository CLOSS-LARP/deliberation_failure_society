# 熟議不能社会

directory: `10_deliberation_failure_society`
parent project: `Constitution_Deliberation_LARP`

## 最初に読むこと

- [DESIGN_PRINCIPLES.md](DESIGN_PRINCIPLES.md)

`DESIGN_PRINCIPLES.md` は、このプロジェクトの最上位設計指針である。以後の設計、改稿、モジュール追加、テストプレイ改善では、まずこの文書を確認する。

「熟議不能社会」は、憲法改正議論、SNS、AI、メディア、政党政治、国会制度、世論形成が絡み合う現代社会で、複数の価値・恐れ・制度レイヤーを同時に見つめながら、すぐに賛成/反対・善/悪へ単純化しない体験をするLARP／社会シミュレーション企画である。

この企画は、改憲賛成・反対、護憲・創憲、特定政党や特定政治思想へ参加者を誘導するものではない。

中心体験は「複雑さを保持すること」である。参加者は、どの複雑さを保持できたか、どこで二択化したか、どの立場の恐れを見落としたかを持ち帰る。共存条件が見つかってもよい。見つからなくてもよい。

---

## 実施・運用の権威

**実施に必要な定義はすべて `modules/DFS01_constitution_deliberation_failure/` にある。**

GMとして実施する場合は、このディレクトリのルートレベルファイルを参照しなくてよい。
`modules/DFS01_constitution_deliberation_failure/README.md` から読み始める。

---

## ディレクトリ構成

```text
10_deliberation_failure_society/
├── 【設計思想層】（権威文書）
│   ├── README.md                    ← このファイル
│   ├── DESIGN_PRINCIPLES.md         ← 最上位設計指針
│   └── PROJECT_COMPLETION_ROADMAP.md
│
├── 【概念・提案アーカイブ層】
│   ├── 01_concept.md               ← 思想的前提（上位原則）
│   ├── 09_public_library_version.md ← 外部提案メモ
│   ├── 10_political_staff_version.md ← 外部提案メモ
│   └── 00_archive/                 ← 初期設計メモ（歴史記録）
│       └── README.md               ← アーカイブの説明
│
├── 【実施・運用層】（唯一の権威）
│   └── modules/DFS01_constitution_deliberation_failure/
│       ├── README.md               ← 実施の出発点
│       ├── gm_runbook.md
│       ├── role_cards.md
│       ├── event_cards.md
│       ├── issue_cards.md
│       ├── evidence_packet.md
│       ├── (他の実施定義ファイル)
│       └── variants/               ← 版別タイムテーブル
│           ├── DFS01_public_library_120.md
│           ├── DFS01_standard_140.md
│           ├── DFS01_policy_staff_180.md
│           ├── DFS01_multi_240.md
│           └── DFS01_full_300.md
│
├── 【印刷出力層】
│   └── printables/                 ← 印刷用資料（要同期確認）
│
├── 【記録層】
│   └── testplay/                   ← テストプレイ記録の置き場
│       └── TESTPLAY_REPORT_TEMPLATE.md
│
└── 【研究資料層】
    └── 00_research/                ← 設計参照資料
```

---

## バージョン一覧

| 版 | 正式名称 | 時間 | 向いている用途 |
|---|---|---:|---|
| DFS01-Public | DFS01_public_library_120.md | 120分 | 図書館・公共施設・体験デモ |
| DFS01-Standard | DFS01_standard_140.md | 140分 | 標準実施単位（1テーマ完全版） |
| DFS01-Staff | DFS01_policy_staff_180.md | 180分 | 政策スタッフ・議員インターン研修 |
| DFS01-Multi | DFS01_multi_240.md | 240分 | 複数テーマ・憲法審査会型 |
| DFS01-Full | DFS01_full_300.md | 300分+ | 半日研修・研究会 |

DFS01の標準実施単位は **DFS01-Standard 140（1テーマ）** である。

---

## 00_archive/ について

`00_archive/` には DFS01 初期設計フェーズ（2025〜2026）の設計メモが保管されている。
現行の実施定義はすべて `modules/DFS01_constitution_deliberation_failure/` にある。
実施時にアーカイブを参照する必要はない。

---

## CDLARP内での位置づけ

このプロジェクトは、`Constitution_Deliberation_LARP` の下位プロトタイプとして配置する。

現時点では、憲法改正論議を最初のテーマ実装として使い、熟議不能の一般構造を抽出していく。将来的にAIガバナンス、災害対応、地方政治、教育、メディア不信などを扱う場合は、別モジュールまたは `themes/` 以下に追加する。

---

## 参照すべき共通ナレッジ

- `../../../00_common/KNOWLEDGE/00_INDEX.md`
- `../../../00_common/KNOWLEDGE/LARP_MODULAR_DESIGN_PRINCIPLE.md`
- `../../../00_common/KNOWLEDGE/GAME_DESIGN_LOG.md`
- `../../../00_common/KNOWLEDGE/AI_COMMUNICATION.md`
- `../../../00_common/KNOWLEDGE/JAPAN_CONSTITUTION_FULL_TEXT.md`

憲法条文を参照・引用・要約する場合は、記憶ではなく `JAPAN_CONSTITUTION_FULL_TEXT.md` またはe-Gov原文を確認する。

---

## 設計上の基本姿勢

- 悪役を作らない。
- 正解を設定しない。
- 支持率を勝敗にしない。
- 相手の立場にも合理性があると感じられる構造にする。
- 複雑さを保持する助けになる道具（論点マップ、価値と恐れの分離、立場の翻訳）を使う。
- 振り返りで「どの複雑さを保持できたか、どこで二択化したか」を問う。
