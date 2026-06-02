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

- 緊急事態条項（Issue 1）— 最初の見本。`emergency_clause/` フォルダに pl/gm 分離で6ファイル：
  - PL（参加者）配布物 `emergency_clause/pl/`:
    - [pre_read.md](emergency_clause/pl/pre_read.md): 事前配布の中立読み物（全参加者・必須）
    - [issue_map.md](emergency_clause/pl/issue_map.md): 当日卓上の論点分岐マップ（参加者・任意）
    - [role_injections.md](emergency_clause/pl/role_injections.md): 態度インジェクション14枚（本体ロールカードに重ねる・本人のみ／緊急事態条項版の恐れ・主張・本音・達成状態）
    - [debrief_reference.md](emergency_clause/pl/debrief_reference.md): デブリーフ参考資料（全参加者・プレイ後配布／現実との接続）
  - GM配布物 `emergency_clause/gm/`（**参加者に渡さない**）:
    - [gm_companion.md](emergency_clause/gm/gm_companion.md): GM進行コンパニオン（キャスティング・投入順・介入）
    - [event_scripts.md](emergency_clause/gm/event_scripts.md): GMイベント文集（世論調査・見出し・SNS炎上・速報・偽情報・AI要約・有権者疲労の本文）
  - 現実接地の確認用（GM・設計者向け、当日プレイには持ち込まない）：`../../../00_research/emergency_clause_official_status.md`（実在の憲法審査会の現状を出典付きで整理。実施前に一次情報で再確認する）
- 憲法9条（Issue 6・追加モジュール）— 二択化の引力が最も強い議案。`article_9/` フォルダに pl/gm 分離で6ファイル：
  - PL（参加者）配布物 `article_9/pl/`:
    - [pre_read.md](article_9/pl/pre_read.md): 事前配布の中立読み物（全参加者・必須）
    - [issue_map.md](article_9/pl/issue_map.md): 当日卓上の論点分岐マップ（参加者・任意。改正か護憲かに潰れないよう枝を細分）
    - [role_injections.md](article_9/pl/role_injections.md): 態度インジェクション14枚（本体ロールカードに重ねる・本人のみ／9条版。13条・加憲・専守防衛を織込み。実在他国は出さない）
    - [debrief_reference.md](article_9/pl/debrief_reference.md): デブリーフ参考資料（全参加者・プレイ後配布／現実との接続）
  - GM配布物 `article_9/gm/`（**参加者に渡さない**）:
    - [gm_companion.md](article_9/gm/gm_companion.md): GM進行コンパニオン（キャスティング・Evidence転用・二択化／象徴語への介入）
    - [event_scripts.md](article_9/gm/event_scripts.md): GMイベント文集（9条固有の本文。実在他国・事件は持ち込まない）
  - 現実接地の確認用（GM・設計者向け、当日プレイには持ち込まない）：`../../../00_research/article_9_official_status.md`（自衛隊明記の加憲案・2項維持/削除論・改正手続きの現状を出典付きで整理。実施前に一次情報で再確認する）
- AIと思想良心の自由（Issue 2）— 脅かす主体が国家と私的プラットフォームにまたがる議案。`ai_thought_freedom/` フォルダに pl/gm 分離で6ファイル：
  - PL（参加者）配布物 `ai_thought_freedom/pl/`:
    - [pre_read.md](ai_thought_freedom/pl/pre_read.md): 事前配布の中立読み物（全参加者・必須）
    - [issue_map.md](ai_thought_freedom/pl/issue_map.md): 当日卓上の論点分岐マップ（参加者・任意。規制か自由かに潰れないよう枝を細分）
    - [role_injections.md](ai_thought_freedom/pl/role_injections.md): 態度インジェクション14枚（本体ロールカードに重ねる・本人のみ／AI版。19条の私人間効力・「自由＝情報の多さか操作されないことか」を織込み。実在企業・製品・SNSは出さない）
    - [debrief_reference.md](ai_thought_freedom/pl/debrief_reference.md): デブリーフ参考資料（全参加者・プレイ後配布／現実との接続）
  - GM配布物 `ai_thought_freedom/gm/`（**参加者に渡さない**）:
    - [gm_companion.md](ai_thought_freedom/gm/gm_companion.md): GM進行コンパニオン（キャスティング・Evidence 11/12転用・二択化／技術論への争点ずらし／私人間効力への介入）
    - [event_scripts.md](ai_thought_freedom/gm/event_scripts.md): GMイベント文集（AI固有の本文。実在企業・製品・SNS・事件は持ち込まない）
  - 現実接地の確認用（GM・設計者向け、当日プレイには持ち込まない）：`../../../00_research/ai_thought_freedom_official_status.md`（19条の私人間効力・既存法/ソフトローの現状・「操作されない自由」の論点を出典付きで整理。実施前に一次情報で再確認する）
- 参議院の合区解消・地方公共団体（Issue 7・追加モジュール）— 「都市 vs 地方」の地域対立への圧縮の引力が強い議案。`regional_representation/` フォルダに pl/gm 分離で6ファイル：
  - PL（参加者）配布物 `regional_representation/pl/`:
    - [pre_read.md](regional_representation/pl/pre_read.md): 事前配布の中立読み物（全参加者・必須）
    - [issue_map.md](regional_representation/pl/issue_map.md): 当日卓上の論点分岐マップ（参加者・任意。合区解消か維持かに潰れないよう枝を細分）
    - [role_injections.md](regional_representation/pl/role_injections.md): 態度インジェクション14枚（本体ロールカードに重ねる・本人のみ／合区版。43条「全国民の代表」vs地域代表・「代表＝一票の重さか声の届きやすさか」を織込み。実在の都道府県名/合区の組み合わせは出さない）
    - [debrief_reference.md](regional_representation/pl/debrief_reference.md): デブリーフ参考資料（全参加者・プレイ後配布／現実との接続）
  - GM配布物 `regional_representation/gm/`（**参加者に渡さない**）:
    - [gm_companion.md](regional_representation/gm/gm_companion.md): GM進行コンパニオン（キャスティング・Evidence転用・二択化／地域対立への圧縮／43条の混同への介入）
    - [event_scripts.md](regional_representation/gm/event_scripts.md): GMイベント文集（合区固有の本文。実在の都道府県名・合区の組み合わせ・定数訴訟の固有名は持ち込まない）
  - 現実接地の確認用（GM・設計者向け、当日プレイには持ち込まない）：`../../../00_research/regional_representation_official_status.md`（合区導入の経緯・47条/92条改正案・投票価値の平等との整合・改正手続きの現状を出典付きで整理。実施前に一次情報で再確認する）
- 教育充実（Issue 8・追加モジュール）— 「教育充実 賛成か反対か」の踏み絵化（誰も反対しない総論への圧縮）の引力が全議案で最も強い議案。Issue 4（憲法事項か法律事項か）の最も具体的な実例でもある。`education/` フォルダに pl/gm 分離で6ファイル：
  - PL（参加者）配布物 `education/pl/`:
    - [pre_read.md](education/pl/pre_read.md): 事前配布の中立読み物（全参加者・必須）
    - [issue_map.md](education/pl/issue_map.md): 当日卓上の論点分岐マップ（参加者・任意。「賛成して当然」の総論に潰れないよう枝を細分）
    - [role_injections.md](education/pl/role_injections.md): 態度インジェクション14枚（本体ロールカードに重ねる・本人のみ／教育版。憲法事項vs法律事項・教育権の所在[国家か国民か]・「充実＝機会の平等か内容への関与か」を織込み。実在の学校名/無償化・支援制度/判例の固有名は出さない）
    - [debrief_reference.md](education/pl/debrief_reference.md): デブリーフ参考資料（全参加者・プレイ後配布／現実との接続）
  - GM配布物 `education/gm/`（**参加者に渡さない**）:
    - [gm_companion.md](education/gm/gm_companion.md): GM進行コンパニオン（キャスティング・Evidence転用・踏み絵化／各論への争点ずらし／教育権の所在の混同への介入）
    - [event_scripts.md](education/gm/event_scripts.md): GMイベント文集（教育固有の本文。実在の学校名・無償化や支援制度の固有名・判例の固有名は持ち込まない）
  - 現実接地の確認用（GM・設計者向け、当日プレイには持ち込まない）：`../../../00_research/education_official_status.md`（26条の現状・国の責務型/無償化権利型の改正案・教育権の所在・憲法事項か法律事項かの切り分け・改正手続きの現状を出典付きで整理。実施前に一次情報で再確認する）
- 環境権・新しい人権（Issue 9・追加モジュール）— 「環境保護 賛成か反対か」の踏み絵化（誰も反対しない総論への圧縮）の引力が強い議案。Issue 4（憲法事項か法律事項か）の具体例であり、私人間効力の点で Issue 2（AIと思想良心の自由）と論点を共有する。`environmental_rights/` フォルダに pl/gm 分離で6ファイル：
  - PL（参加者）配布物 `environmental_rights/pl/`:
    - [pre_read.md](environmental_rights/pl/pre_read.md): 事前配布の中立読み物（全参加者・必須）
    - [issue_map.md](environmental_rights/pl/issue_map.md): 当日卓上の論点分岐マップ（参加者・任意。「賛成して当然」の総論に潰れないよう枝を細分）
    - [role_injections.md](environmental_rights/pl/role_injections.md): 態度インジェクション14枚（本体ロールカードに重ねる・本人のみ／環境権版。憲法事項vs法律事項・権利か責務か・誰の/誰に対する権利か[個人か将来世代か・国家か私的主体か＝私人間効力]・「環境か経済活動の自由か」を織込み。実在の公害事件・環境訴訟の固有名・特定の地名/企業/環境問題は出さない）
    - [debrief_reference.md](environmental_rights/pl/debrief_reference.md): デブリーフ参考資料（全参加者・プレイ後配布／現実との接続）
  - GM配布物 `environmental_rights/gm/`（**参加者に渡さない**）:
    - [gm_companion.md](environmental_rights/gm/gm_companion.md): GM進行コンパニオン（キャスティング・Evidence転用・踏み絵化／環境データ・規制技術への争点ずらし／権利の所在・私人間効力の混同への介入）
    - [event_scripts.md](environmental_rights/gm/event_scripts.md): GMイベント文集（環境権固有の本文。実在の公害事件・環境訴訟の固有名・特定の地名/企業/環境問題は持ち込まない）
  - 現実接地の確認用（GM・設計者向け、当日プレイには持ち込まない）：`../../../00_research/environmental_rights_official_status.md`（13条系の現状・国の保全責務型/環境権を権利型の改正案・権利の所在/私人間効力・29条財産権との衝突・憲法事項か法律事項かの切り分け・改正手続きの現状を出典付きで整理。実施前に一次情報で再確認する）
- 家族と婚姻（Issue 10・追加モジュール）— 「賛成か反対か」「差別か否か」「家族を守るか壊すか」への圧縮が全議案で最も強く、かつその圧縮が**人の人格・存在・尊厳への攻撃に転じうる**最高感度の議案。(i) 同性間の婚姻と (ii) 夫婦の氏の**構造の違う二つの問い**を核に持ち、Issue 4（憲法事項か法律事項か）の極めて鋭い実例でもある。`family_marriage/` フォルダに pl/gm 分離で6ファイル：
  - PL（参加者）配布物 `family_marriage/pl/`:
    - [pre_read.md](family_marriage/pl/pre_read.md): 事前配布の中立読み物（全参加者・必須。冒頭で「特定の人々の存在・尊厳を賛否の対象にしない」一線を宣言）
    - [issue_map.md](family_marriage/pl/issue_map.md): 当日卓上の論点分岐マップ（参加者・任意。「賛否」「差別か否か」に潰れないよう枝を細分。Q0で (i)/(ii) を分ける）
    - [role_injections.md](family_marriage/pl/role_injections.md): 態度インジェクション14枚（本体ロールカードに重ねる・本人のみ／家族と婚姻版。(i)/(ii) の構造差・「両性の合意」の解釈・「家族を守る」の中身・憲法事項vs法律事項を織込み。慎重極を「差別主義者」に・推進極を「家族の破壊者」にしない双方向の踏み絵化対策を内蔵。実在の当事者・原告・訴訟・団体・自治体パートナーシップ制度の固有名は出さない）
    - [debrief_reference.md](family_marriage/pl/debrief_reference.md): デブリーフ参考資料（全参加者・プレイ後配布／現実との接続。「尊厳の一線が守られたか」を含む）
  - GM配布物 `family_marriage/gm/`（**参加者に渡さない**）:
    - [gm_companion.md](family_marriage/gm/gm_companion.md): GM進行コンパニオン（キャスティング・Evidence転用・踏み絵化／(i)/(ii)混同／象徴語の空転への介入。**§6「尊厳の一線とフリーズ運用」を全進行に優先する最重要セクションとして内蔵**）
    - [event_scripts.md](family_marriage/gm/event_scripts.md): GMイベント文集（家族と婚姻固有の本文。すべて人格・存在への攻撃の手前で止める設計。実在の当事者・原告・訴訟・団体・自治体パートナーシップ制度の固有名は持ち込まない）
  - 現実接地の確認用（GM・設計者向け、当日プレイには持ち込まない）：`../../../00_research/family_marriage_official_status.md`（24条1項「両性の合意」の現状・(i) 同性婚の司法判断状況/憲法改正必要論と法律対応論・(ii) 夫婦の氏の最高裁の立法事項整理・「家族/婚姻」の定義の所在・憲法事項か法律事項かの切り分け・改正手続きの現状を出典付きで整理。実施前に一次情報で再確認する）
- 発議の緩和（Issue 11・追加モジュール）— 最もメタな議案（「何を変えるか」ではなく「変えやすさのルール＝発議要件をどう設計するか」）。「緩和賛成＝改憲／反対＝護憲」の手続き＝立場の踏み絵化と、緩和の賛否が個別の改正項目を通したい/阻みたいかの代理戦争にすり替わる**争点ずらし**の引力が強い。Issue 4（憲法事項か法律事項か）の特殊形で、国民投票法（Issue 12）と隣接。`amendment_initiation/` フォルダに pl/gm 分離で6ファイル：
  - PL（参加者）配布物 `amendment_initiation/pl/`:
    - [pre_read.md](amendment_initiation/pl/pre_read.md): 事前配布の中立読み物（全参加者・必須。「個別の改正項目への賛否は持ち込まない」一線を宣言）
    - [issue_map.md](amendment_initiation/pl/issue_map.md): 当日卓上の論点分岐マップ（参加者・任意。緩和賛否・改憲護憲に潰れないよう枝を細分。Q0で中身とルールを分離）
    - [role_injections.md](amendment_initiation/pl/role_injections.md): 態度インジェクション14枚（本体ロールカードに重ねる・本人のみ／発議の緩和版。民主主義[多数の決定権]vs立憲主義[少数者保護・基本法の安定]・発議と国民投票の関門の区別・硬性の意義を織込み。個別項目への賛否を態度に作り込まない争点ずらし対策を内蔵。実在の政党・政治家・国名比較は出さない）
    - [debrief_reference.md](amendment_initiation/pl/debrief_reference.md): デブリーフ参考資料（全参加者・プレイ後配布／現実との接続。「争点ずらしが起きた瞬間とそれを止めたもの」を含む）
  - GM配布物 `amendment_initiation/gm/`（**参加者に渡さない**）:
    - [gm_companion.md](amendment_initiation/gm/gm_companion.md): GM進行コンパニオン（キャスティング・Evidence転用・踏み絵化／争点ずらし[個別項目の代理戦争]／象徴語の空転／関門の混同への介入。争点ずらし遮断役の必置を内蔵）
    - [event_scripts.md](amendment_initiation/gm/event_scripts.md): GMイベント文集（発議の緩和固有の本文。個別の改正項目の固有名・実在の国名比較は持ち込まない）
  - 現実接地の確認用（GM・設計者向け、当日プレイには持ち込まない）：`../../../00_research/amendment_initiation_official_status.md`（96条の現状・硬性憲法の趣旨・発議と国民投票の関門・「先行論」・改正要件変更の再帰構造・改正手続きの現状を出典付きで整理。実施前に一次情報で再確認する）
- 国民投票法（Issue 12・追加モジュール）— 「中立であるべき手続き」に最も価値が詰まった議案。全員が「公正にしたい」と言うのに公正の中身が正反対で**合意が成立しない**こと、CMの時間や最低投票率の％など**数値・制度の細部に沈んで本質が消える技術論への退避**、規制の賛否が個別の改正項目を通したい/阻みたいかの代理戦争にすり替わる**争点ずらし**の引力が強い。Issue 4（憲法事項か法律事項か）の具体例（法律で過半数で改正できるが最終関門を規律する）で、発議の緩和（Issue 11）と隣接し、情報環境メタ（Issue 2/3/5）の結節点。`referendum_law/` フォルダに pl/gm 分離で6ファイル：
  - PL（参加者）配布物 `referendum_law/pl/`:
    - [pre_read.md](referendum_law/pl/pre_read.md): 事前配布の中立読み物（全参加者・必須。「個別の改正項目への賛否は持ち込まない」「実在の放送局・SNS・企業名は出さない」二つの一線を宣言）
    - [issue_map.md](referendum_law/pl/issue_map.md): 当日卓上の論点分岐マップ（参加者・任意。規制賛否・技術論の細部に潰れないよう枝を細分。Q1で「その設計はどちらの結論に傾くか」を立てる）
    - [role_injections.md](referendum_law/pl/role_injections.md): 態度インジェクション14枚（本体ロールカードに重ねる・本人のみ／国民投票法版。公正さvs投票の機会・規制と自由・規制の射程[テレビ/ネット]・最低投票率の両副作用・情報環境を織込み。個別項目への賛否を態度に作り込まない争点ずらし対策を内蔵。実在の放送局・SNS・企業・投票事例は出さない）
    - [debrief_reference.md](referendum_law/pl/debrief_reference.md): デブリーフ参考資料（全参加者・プレイ後配布／現実との接続。「技術論に沈んだ瞬間と引き戻し」「争点ずらしが起きた瞬間とそれを止めたもの」を含む）
  - GM配布物 `referendum_law/gm/`（**参加者に渡さない**）:
    - [gm_companion.md](referendum_law/gm/gm_companion.md): GM進行コンパニオン（キャスティング・Evidence転用・公正という語の踏み絵化／技術論への退避の引き上げ／争点ずらし／規制対自由の単純二択への介入。技術論退避＆争点ずらし遮断役の必置を内蔵）
    - [event_scripts.md](referendum_law/gm/event_scripts.md): GMイベント文集（国民投票法固有の本文。個別の改正項目の固有名・実在の放送局/SNS/企業名・国内外の投票事例は持ち込まない）
  - 現実接地の確認用（GM・設計者向け、当日プレイには持ち込まない）：`../../../00_research/referendum_law_official_status.md`（国民投票法が「法律」である重み・投票年齢18歳/有効投票の過半数/最低投票率なし・国民投票広報協議会・CM/ネット広告規制論・最低投票率の両副作用・改正手続きの現状を出典付きで整理。実施前に一次情報で再確認する）
- 参議院議員の年代別枠（Issue 13・追加モジュール）— 「多様な世代を反映する」という反対しにくい目的と、「年齢という属性で議席を配分する」手段の合憲性が**別の問い**であること。「世代の反映はよいことか」という総論に圧縮され手段の合憲性の議論が飛ぶ**目的の踏み絵化**と、「代表の設計」の問いが「若者と高齢者のどっちが得か」の**世代間ゼロサム対立**にすり替わる引力が強い。regional_representation（Issue 7）と同型（属性別代表＝地域か年代か／43条「全国民の代表」vs属性の代表）、Issue 4（憲法事項か法律事項か）の具体例（47条で法律改正か、14条・43条で憲法改正か）、education（Issue 8）・environmental_rights（Issue 9）と踏み絵化で同型。`councillors_age_quota/` フォルダに pl/gm 分離で6ファイル：
  - PL（参加者）配布物 `councillors_age_quota/pl/`:
    - [pre_read.md](councillors_age_quota/pl/pre_read.md): 事前配布の中立読み物（全参加者・必須。「目的と手段は別の問い」「若者vs高齢者の議席取り合いではない＝代表のあり方の設計」二つの一線を宣言）
    - [issue_map.md](councillors_age_quota/pl/issue_map.md): 当日卓上の論点分岐マップ（参加者・任意。目的の総論・世代間の損得に潰れないよう枝を細分。Q0で目的と手段を分離）
    - [role_injections.md](councillors_age_quota/pl/role_injections.md): 態度インジェクション14枚（本体ロールカードに重ねる・本人のみ／年代別枠版。多様な世代の反映vs平等選挙・「代表」の二義[全国民の代表か世代の代弁者か]・議席枠か別手段か・憲法事項vs法律事項を織込み。目的の総論を態度の核にしない・世代間の損得を作り込まない踏み絵化／ゼロサム対策を内蔵。実在の選挙結果・年代別投票率の数値・実在国のクォータ制度・実在の定数訴訟は出さない）
    - [debrief_reference.md](councillors_age_quota/pl/debrief_reference.md): デブリーフ参考資料（全参加者・プレイ後配布／現実との接続。「目的の総論に圧縮された瞬間と引き戻し」「世代間の損得に流れた瞬間とそれを止めたもの」を含む）
  - GM配布物 `councillors_age_quota/gm/`（**参加者に渡さない**）:
    - [gm_companion.md](councillors_age_quota/gm/gm_companion.md): GM進行コンパニオン（キャスティング・Evidence転用・目的の踏み絵化の引き上げ／世代間ゼロサム圧縮の遮断／「代表」という語の空転／憲法事項か法律事項かの混同への介入。目的踏み絵化＆世代間ゼロサム遮断役の必置を内蔵）
    - [event_scripts.md](councillors_age_quota/gm/event_scripts.md): GMイベント文集（年代別枠固有の本文。実在の選挙結果・年代別投票率の数値・実在国のクォータ制度・実在の定数訴訟の固有名は持ち込まない）
  - 現実接地の確認用（GM・設計者向け、当日プレイには持ち込まない）：`../../../00_research/councillors_age_quota_official_status.md`（43条「全国民の代表」・14条/44条の平等選挙と差別禁止・47条で選挙事項は法律・「シルバー民主主義」論と将来世代の代表・目的と手段の切り分け・憲法事項か法律事項かの切り分け・改正手続きの現状を出典付きで整理。実施前に一次情報で再確認する）
- 統治機構（解散権・臨時国会召集）（Issue 14・追加モジュール）— 内閣と国会の権力をどう抑制し合うように設計するかを問う議案。権力設計の議論が「いまの与党と野党のどっちが得か」の**党派的損得に圧縮される**こと（引き戻しの軸は**無知のヴェール**＝自分が将来逆の側に回っても同じ評価か）と、向きの違う二問題——解散権（7条/69条＝内閣の裁量を**絞る**）と臨時国会召集（53条＝内閣に期限の義務を**課す**）——が「内閣 vs 国会」の一束に**混線する**引力が強い。amendment_initiation（Issue 11）と同型（中身でなく権力・手続きのルールの設計／党派の代理戦争の引力）、Issue 4（憲法事項か法律事項か）の具体例（53条召集期限を憲法明記か国会法か）、「民意」の象徴語の空転は regional_representation（Issue 7）・councillors_age_quota（Issue 13）の「代表」と同型。`governance_structure/` フォルダに pl/gm 分離で6ファイル：
  - PL（参加者）配布物 `governance_structure/pl/`:
    - [pre_read.md](governance_structure/pl/pre_read.md): 事前配布の中立読み物（全参加者・必須。「党派の損得でなく権力設計＝無知のヴェール」「解散権と召集は向きの違う別問題」二つの一線を宣言）
    - [issue_map.md](governance_structure/pl/issue_map.md): 当日卓上の論点分岐マップ（参加者・任意。党派の損得・二問題の混線に潰れないよう枝を細分。Q0で解散権と召集を分離）
    - [role_injections.md](governance_structure/pl/role_injections.md): 態度インジェクション14枚（本体ロールカードに重ねる・本人のみ／統治機構版。統治の機動性vs権力の抑制・少数派の権利・「民意」の二義[民意を問う行為か民意が歪められることか]・憲法事項vs法律事項を織込み。いまの立場の損得を態度の核にしない・解散権と召集を一束にしない党派的圧縮／混線対策を内蔵。実在の内閣・首相・政党・解散の通称・召集遅延事例は出さない）
    - [debrief_reference.md](governance_structure/pl/debrief_reference.md): デブリーフ参考資料（全参加者・プレイ後配布／現実との接続。「党派の損得に流れた瞬間と引き戻し」「解散権と召集が混線した瞬間とそれを止めたもの」を含む）
  - GM配布物 `governance_structure/gm/`（**参加者に渡さない**）:
    - [gm_companion.md](governance_structure/gm/gm_companion.md): GM進行コンパニオン（キャスティング・Evidence転用・党派的損得への圧縮の引き戻し[無知のヴェール]／解散権と召集の混線の遮断／「民意」という語の空転／憲法事項か法律事項かの混同への介入。党派的圧縮＆二問題混線の遮断役の必置を内蔵）
    - [event_scripts.md](governance_structure/gm/event_scripts.md): GMイベント文集（統治機構固有の本文。実在の内閣・首相・政党・特定の解散の通称・実在の召集遅延事例は持ち込まない）
  - 現実接地の確認用（GM・設計者向け、当日プレイには持ち込まない）：`../../../00_research/governance_structure_official_status.md`（7条解散/69条解散・53条の召集要求[4分の1]と期限の不明記・54条の総選挙/特別会・解散権の限定論と召集期限の明文化論・「民意」の二義・党派的損得への圧縮と無知のヴェール・憲法事項か法律事項かの切り分け・改正手続きの現状を出典付きで整理。実施前に一次情報で再確認する）
