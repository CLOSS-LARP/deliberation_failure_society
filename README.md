# 熟議不能社会

directory: `10_deliberation_failure_society`
parent project: `Constitution_Deliberation_LARP`

## 最初に読むこと

**実施定義の権威は `modules/DFS01_constitution_deliberation_failure/` にある。**
ルートレベルのファイルは設計思想層（上位原則）または概念・アーカイブ層であり、実施時に参照すべき唯一の場所はmodules/である。

- [DESIGN_PRINCIPLES.md](DESIGN_PRINCIPLES.md) — 最上位設計指針（全設計・改稿・モジュール追加の前に確認）

「熟議不能社会」は、憲法改正議論、SNS、AI、メディア、政党政治、国会制度、世論形成が絡み合う現代社会で、複数の価値・恐れ・制度レイヤーを同時に見つめながら、議論が賛成/反対・善/悪へ単純化される瞬間も観察するLARP／社会シミュレーション企画である。

中心体験は「複雑さが保持される瞬間と、二択化される瞬間の両方を観察すること」である。参加者は、どの複雑さを保持できたか、どこで二択化したか、二択化で何が見えやすくなり何が見えなくなったか、どの立場の恐れを見落としたかを持ち帰る。複雑さを経由した合意も積極的な成果として扱う。

## ディレクトリ構成

核は3層（設計思想層・概念アーカイブ層・実施運用層）。これに調査研究層・印刷出力層・記録層が付随し、テーマ非依存化に向けた将来用スキャフォルド（現在 README のみ）と外部発信用モックアップが加わる。**実施時に参照すべき唯一の権威は実施・運用層（modules/）である。**

```text
10_deliberation_failure_society/
│
├── 【設計思想層】（最上位・権威文書）
│   ├── DESIGN_PRINCIPLES.md       ← 全設計の最上位指針
│   ├── README.md                  ← このファイル
│   ├── PROJECT_COMPLETION_ROADMAP.md
│   └── 01_concept.md              ← 思想的前提（設計思想層に残す）
│
├── 【概念・提案アーカイブ層】
│   ├── 09_public_library_version.md  ← 外部提案メモ（参考）
│   ├── 10_political_staff_version.md ← 外部提案メモ（参考）
│   └── 00_archive/                ← 初期設計メモ（02〜08の移動先）
│       ├── README.md              ← 「実施時に参照しない」旨を明記
│       └── （02〜08の設計メモ）
│
├── 【実施・運用層】（唯一の権威）
│   └── modules/DFS01_constitution_deliberation_failure/
│       ├── README.md              ← モジュール案内
│       ├── overview.md
│       ├── DESIGN_PRINCIPLES.md（本文書へのリンク参照）
│       ├── phase_catalogue.md     ← フェーズ仕様正典
│       ├── phase_experience_design.md ← 体験設計意図
│       ├── gm_runbook.md          ← GM進行台本（DFS01-Multi 240）
│       ├── role_cards.md
│       ├── issue_cards.md
│       ├── event_cards.md
│       ├── evidence_packet.md
│       ├── facilitator_role.md
│       ├── role_scaling_guide.md
│       ├── time_design_framework.md
│       ├── participant_agency_design.md
│       ├── debriefing_sheet.md
│       ├── variants/             ← 時間軸の版
│       │   ├── DFS01_public_library_120.md  （DFS01-Public）
│       │   ├── DFS01_standard_140.md        （DFS01-Standard）
│       │   ├── DFS01_policy_staff_180.md    （DFS01-Staff）
│       │   ├── DFS01_multi_240.md           （DFS01-Multi）
│       │   └── DFS01_full_300.md            （DFS01-Full）
│       └── motions/              ← 議案軸の版（全11議案・各 pl/gm 分離）
│           ├── README.md         ← 議案版の索引（権威ソース）
│           └── <議案名>/pl・gm   （emergency_clause / article_9 / … / governance_structure）
│
├── 【印刷出力層】
│   └── printables/
│       ├── README.md
│       └── （印刷用Markdown資料）
│
├── 【記録層】
│   └── testplay/
│       ├── TESTPLAY_PROTOCOL.md   ← modules/testplay_guide.mdへのリダイレクト
│       ├── TESTPLAY_REPORT_TEMPLATE.md
│       └── （テストプレイ・シミュレーション記録）
│
├── 【調査・研究層】
│   └── 00_research/              ← 議案ごとの official_status.md＋構造メモ（GM・設計者向け・卓に持ち込まない）
│       └── source_notes/         ← 実在政党の構造メモ（リサーチ専用・実名を含む）
│
├── 【将来用スキャフォルド】（現在は README のみ・テーマ非依存化に向けた足場）
│   ├── core/                    ← 熟議不能の一般構造（テーマ非依存層・未充填）
│   ├── themes/constitution/     ← 憲法テーマ固有層（未充填）
│   └── assets/                  ← 画像・カードデザイン等（未作成）
│
├── 【共同開発・外部共有】
│   └── collaboration/           ← 研究者・教育関係者など相手先別の共有資料
│
└── 【外部発信用】
    └── web_mockup/              ← 紹介用Webサイトのモックアップ（HTML/CSS/JS・実施物ではない）
```

## 版名一覧

| 版 | 正式名称 | ファイル | 対象 |
|---|---|---|---|
| 120分 | DFS01-Public | `DFS01_public_library_120.md` | 図書館・公共教養 |
| 140分 | DFS01-Standard | `DFS01_standard_140.md` | 入口体験・最小完全版 |
| 180分 | DFS01-Staff | `DFS01_policy_staff_180.md` | 政策スタッフ研修 |
| 240分 | DFS01-Multi | `DFS01_multi_240.md` | 標準本番版 |
| 300分+ | DFS01-Full | `DFS01_full_300.md` | 拡張・研究用 |

## 現在のステータス

- テストプレイ: AIシミュレーション多数実施済み（条件別シミュレーション＋実行プロセスレポート。`testplay/` を参照）
- 実装完了: 全ファイル構成・体験設計・フェーズ設計・時間軸バリアント5版（variants/）・議案軸の議案パック全11件（motions/・各 pl/gm 分離）
- 次工程: 実際の参加者によるテストプレイ → one_page_pitch.md / slide_outline.md → PDF印刷レイアウト

## 完成ロードマップ

- `PROJECT_COMPLETION_ROADMAP.md`
- `modules/DFS01_constitution_deliberation_failure/GAP_ANALYSIS_AND_PRODUCTION_PLAN.md`

## 参照すべき共通ナレッジ

- `../../../00_common/KNOWLEDGE/00_INDEX.md`
- `../../../00_common/KNOWLEDGE/LARP_MODULAR_DESIGN_PRINCIPLE.md`
- `../../../00_common/KNOWLEDGE/JAPAN_CONSTITUTION_FULL_TEXT.md`

憲法条文を参照・引用する場合は、記憶ではなく `JAPAN_CONSTITUTION_FULL_TEXT.md` またはe-Gov原文を確認する。

## 設計上の基本姿勢

- 悪役を作らない。
- 正解を設定しない。
- 支持率を勝敗にしない。
- 相手の立場にも合理性があると感じられる構造にする。
- 複雑さを保持する助けになる道具（論点マップ、価値と恐れの分離、立場の翻訳）を使う。
- 二択化、単純化、強い賛否表明をプレイヤーの禁忌にしない。ロール上自然に起きた行動として観察する。
- 振り返りで「どの複雑さを保持できたか、どこで二択化したか、そこで何が見えやすく/見えにくくなったか」を問う。
- 複雑さを経由した合意は積極的に正とする。
