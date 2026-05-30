# Motions（議案版・事前配布物）

議案を1つに絞って実施する場合の、その議案専用の**事前配布物**を置く。

`variants/` が時間軸の版（120〜300分）を分けるのに対し、`motions/` は**議案軸**を分ける。

## 1議案あたりのファイル構成（pl/gm 分離）

1議案は1つのフォルダ `<議案>/` にまとめ、その中を**配布先で2つに分ける**。

- `<議案>/pl/` … 参加者（PL）に渡る配布物。
- `<議案>/gm/` … GMのみ。**参加者に渡さない**編成・運用メモ。

この分離は、GM用メモが参加者配布物に混入する事故を構造で防ぐためのもの（`../print_checklist.md` の実施前確認と同じ趣旨）。配布の3タイミング（事前／当日／振り返り）にも対応する。

| ファイル | フォルダ | タイミング | 渡す相手 | 性質 |
|---|---|---|---|---|
| `pre_read.md` | `pl/` | 事前 | 全参加者 | **中立・共有・必須**。土台を作る読み物 |
| `issue_map.md` | `pl/` | 当日・卓上 | 参加者 | 中立。論点カード（`../../../issue_cards.md`）を当該議案用に決定ツリーへ**展開**した派生物。新しい事実は足さない |
| `role_injections.md` | `pl/` | 当日・立場表明 | 各参加者（本人のみ） | 汎用ロールカード本体（`../../../role_cards.md`）に**重ねて配る**、この議案版の態度の方向づけ（恐れ・表向きの主張・本音・達成したい状態）。インジェクション層（トリガー＝立場表明、エフェクト＝態度表明の方向づけ）。GM注記は本体側 |
| `debrief_reference.md` | `pl/` | 振り返り | 全参加者（プレイ後） | 体験したすれ違いを**現実の議論に重ねる**。答え合わせにしない。事実は研究層（`../../../../../00_research/`）に紐づけ平易化した派生物 |
| `gm_companion.md` | `gm/` | 当日 | **GMのみ** | キャスティング・Evidence投入順・介入の編成メモ。汎用ファイルを**番号で参照**し複製しない |
| `event_scripts.md` | `gm/` | 当日 | **GMのみ** | この議案版の「そのまま読み上げる／卓上に出す」イベント本文（世論調査・見出し・SNS炎上・速報・偽情報・AI要約・有権者疲労）。仕掛けは `../event_cards.md`、手順は `../media_sns_operations.md` を**参照**し複製しない |

`pl/pre_read.md` だけでも実施できる。残りは、その議案1本で深く回したいときに足す。`gm/` の各ファイルと `pl/debrief_reference.md` の現実情報は流動的なので、実施のたびに研究層と一次資料で再確認する。

## 事前配布物とは（位置づけ）

DFS01の配布物は、配布タイミングで3層ある。

| タイミング | 例 | 性質 |
|---|---|---|
| **事前配布（この層）** | `motions/<議案>.md` | 当日来る前に読む。**中立・共有・網羅的**。1議案について「最低限ここまでは全員が共有している」土台を作る |
| 当日配布 | `role_cards.md` / `evidence_packet.md` | セッション中。**わざと不完全・偏り・小出し**。評価不能感や立場のずれを体験させる |
| 振り返り | `debriefing_sheet.md` | 事後 |

事前配布物は当日のevidence_packetと**目的が真逆**である。evidenceは複雑さを失わせる体験のために偏らせる。事前配布物は議論の土台を上げるために中立にする。両者を混同しない。

## 何を入れて、何を入れないか

入れる（中立・事実・選択肢の提示）:

- 議案の確定文（何を1つ決めるか。誘導しない言い方で）
- 共有の事実ベースライン（現行制度で今どうなっているか）
- 対立する価値の軸（解決しないまま並べる）
- 設計オプションのメニュー（安全装置等を、誰に安全に見え誰に不十分に見えるか込みで中立に）
- 憲法事項／法律事項の切り分け
- 既知の未解決論点

入れない:

- ロールの秘密・本音・GMの答え
- 特定の結論への誘導
- 実在政党名・実在政治家名（抽象的な立場として書く）

**注意：事前配布は読ませすぎると立場を先に固め、当日の発見体験と中立性を損なう。** 事実とオプション提示に徹し、説得・ロール素材とは厳密に分離する。

## 単一情報源の規律

議案ファイルは、共有資料を**複製しない**（`../../printables/README.md` で解消した二重管理を再発させない）。

- 当日の論点・evidenceは複製せず**参照する**：`issue_cards.md` の該当Issue、`evidence_packet.md` の該当Evidence番号を指す。
- 事実の出典は `../../00_research/` のソースノートに紐付け、追跡可能にする。
- 議案ファイルに新たに書くのは「中立ベースライン＋オプションの散文」だけ。

## 命名規約

- 議案フォルダ名は英小文字・スネークケースの議案スラッグ：`emergency_clause/`、`ai_thought_freedom/`、`sns_cognition/` など。
- フォルダ内のファイル名は役割で固定する：`pl/pre_read.md`・`pl/issue_map.md`・`pl/debrief_reference.md`・`gm/gm_companion.md`・`gm/event_scripts.md`。
- 各議案は `issue_cards.md` のIssueに対応づける（例：emergency_clause ↔ Issue 1）。

## 現在の議案

- 緊急事態条項（Issue 1）— 最初の見本。`emergency_clause/` フォルダに pl/gm 分離で5ファイル：
  - PL（参加者）配布物 `emergency_clause/pl/`:
    - [pre_read.md](emergency_clause/pl/pre_read.md): 事前配布の中立読み物（全参加者・必須）
    - [issue_map.md](emergency_clause/pl/issue_map.md): 当日卓上の論点分岐マップ（参加者・任意）
    - [role_injections.md](emergency_clause/pl/role_injections.md): 態度インジェクション14枚（本体ロールカードに重ねる・本人のみ／緊急事態条項版の恐れ・主張・本音・達成状態）
    - [debrief_reference.md](emergency_clause/pl/debrief_reference.md): デブリーフ参考資料（全参加者・プレイ後配布／現実との接続）
  - GM配布物 `emergency_clause/gm/`（**参加者に渡さない**）:
    - [gm_companion.md](emergency_clause/gm/gm_companion.md): GM進行コンパニオン（キャスティング・投入順・介入）
    - [event_scripts.md](emergency_clause/gm/event_scripts.md): GMイベント文集（世論調査・見出し・SNS炎上・速報・偽情報・AI要約・有権者疲労の本文）
  - 現実接地の確認用（GM・設計者向け、当日プレイには持ち込まない）：`../../../00_research/emergency_clause_official_status.md`（実在の憲法審査会の現状を出典付きで整理。実施前に一次情報で再確認する）
- 憲法9条（Issue 6・追加モジュール）— 二択化の引力が最も強い議案。`article_9/` フォルダに pl/gm 分離で5ファイル：
  - PL（参加者）配布物 `article_9/pl/`:
    - [pre_read.md](article_9/pl/pre_read.md): 事前配布の中立読み物（全参加者・必須）
    - [issue_map.md](article_9/pl/issue_map.md): 当日卓上の論点分岐マップ（参加者・任意。改正か護憲かに潰れないよう枝を細分）
    - [role_injections.md](article_9/pl/role_injections.md): 態度インジェクション14枚（本体ロールカードに重ねる・本人のみ／9条版。13条・加憲・専守防衛を織込み。実在他国は出さない）
    - [debrief_reference.md](article_9/pl/debrief_reference.md): デブリーフ参考資料（全参加者・プレイ後配布／現実との接続）
  - GM配布物 `article_9/gm/`（**参加者に渡さない**）:
    - [gm_companion.md](article_9/gm/gm_companion.md): GM進行コンパニオン（キャスティング・Evidence転用・二択化／象徴語への介入）
    - [event_scripts.md](article_9/gm/event_scripts.md): GMイベント文集（9条固有の本文。実在他国・事件は持ち込まない）
  - 現実接地の確認用（GM・設計者向け、当日プレイには持ち込まない）：`../../../00_research/article_9_official_status.md`（自衛隊明記の加憲案・2項維持/削除論・改正手続きの現状を出典付きで整理。実施前に一次情報で再確認する）
- AIと思想良心の自由（Issue 2）— 脅かす主体が国家と私的プラットフォームにまたがる議案。`ai_thought_freedom/` フォルダに pl/gm 分離で5ファイル：
  - PL（参加者）配布物 `ai_thought_freedom/pl/`:
    - [pre_read.md](ai_thought_freedom/pl/pre_read.md): 事前配布の中立読み物（全参加者・必須）
    - [issue_map.md](ai_thought_freedom/pl/issue_map.md): 当日卓上の論点分岐マップ（参加者・任意。規制か自由かに潰れないよう枝を細分）
    - [role_injections.md](ai_thought_freedom/pl/role_injections.md): 態度インジェクション14枚（本体ロールカードに重ねる・本人のみ／AI版。19条の私人間効力・「自由＝情報の多さか操作されないことか」を織込み。実在企業・製品・SNSは出さない）
    - [debrief_reference.md](ai_thought_freedom/pl/debrief_reference.md): デブリーフ参考資料（全参加者・プレイ後配布／現実との接続）
  - GM配布物 `ai_thought_freedom/gm/`（**参加者に渡さない**）:
    - [gm_companion.md](ai_thought_freedom/gm/gm_companion.md): GM進行コンパニオン（キャスティング・Evidence 11/12転用・二択化／技術論への争点ずらし／私人間効力への介入）
    - [event_scripts.md](ai_thought_freedom/gm/event_scripts.md): GMイベント文集（AI固有の本文。実在企業・製品・SNS・事件は持ち込まない）
  - 現実接地の確認用（GM・設計者向け、当日プレイには持ち込まない）：`../../../00_research/ai_thought_freedom_official_status.md`（19条の私人間効力・既存法/ソフトローの現状・「操作されない自由」の論点を出典付きで整理。実施前に一次情報で再確認する）
- 参議院の合区解消・地方公共団体（Issue 7・追加モジュール）— 「都市 vs 地方」の地域対立への圧縮の引力が強い議案。`regional_representation/` フォルダに pl/gm 分離で5ファイル：
  - PL（参加者）配布物 `regional_representation/pl/`:
    - [pre_read.md](regional_representation/pl/pre_read.md): 事前配布の中立読み物（全参加者・必須）
    - [issue_map.md](regional_representation/pl/issue_map.md): 当日卓上の論点分岐マップ（参加者・任意。合区解消か維持かに潰れないよう枝を細分）
    - [role_injections.md](regional_representation/pl/role_injections.md): 態度インジェクション14枚（本体ロールカードに重ねる・本人のみ／合区版。43条「全国民の代表」vs地域代表・「代表＝一票の重さか声の届きやすさか」を織込み。実在の都道府県名/合区の組み合わせは出さない）
    - [debrief_reference.md](regional_representation/pl/debrief_reference.md): デブリーフ参考資料（全参加者・プレイ後配布／現実との接続）
  - GM配布物 `regional_representation/gm/`（**参加者に渡さない**）:
    - [gm_companion.md](regional_representation/gm/gm_companion.md): GM進行コンパニオン（キャスティング・Evidence転用・二択化／地域対立への圧縮／43条の混同への介入）
    - [event_scripts.md](regional_representation/gm/event_scripts.md): GMイベント文集（合区固有の本文。実在の都道府県名・合区の組み合わせ・定数訴訟の固有名は持ち込まない）
  - 現実接地の確認用（GM・設計者向け、当日プレイには持ち込まない）：`../../../00_research/regional_representation_official_status.md`（合区導入の経緯・47条/92条改正案・投票価値の平等との整合・改正手続きの現状を出典付きで整理。実施前に一次情報で再確認する）
