# Print Checklist

このファイルは**配布物の正典（単一情報源）**である。印刷物の内容の原本はすべて当 `modules/` 内のファイルにあり、`../../printables/` は組版・出力の置き場にすぎない（`../../printables/README.md`）。プレイヤー向けに新しい配布物が必要になったら、まず当 `modules/` に原本を作り、ここに登録する。printables 側に内容を二重に持たない。

## 参加形態別の配布パック（配布の起点）

参加者は3つの参加形態に分かれうる（`participant_agency_design.md`「参加形態のグラデーション」）。配布は形態ごとのパックで考える。昇降（途中で形態を変える）に備え、当日は隣接形態のパックも予備を用意する。

| パック | 渡す相手 | 含む資料 |
|---|---|---|
| 着席者パック | テーブルで役を負う熟議者 | `player_briefing.md`＋`role_entry_guide.md`＋本人のロールカード（`role_cards.md` から1枚）＋`safety_tools.md`＋`debriefing_sheet.md` |
| 傍聴者パック | 傍聴しつつ道具箱を使う参加者 | `observer_briefing.md`＋差し入れカード（`insertion_cards.md`）＋`safety_tools.md`＋`debriefing_sheet.md` |
| 視聴者パック | 観るのみの参加者・配信視聴者 | `viewer_briefing.md`＋`debriefing_sheet.md`（計器版の問いを含む） |
| GMパック | GM・サブGM（参加者に見せない） | 下記「GM専用資料」一式 |

短時間版・配信版では傍聴/視聴パックの比重が上がり、長時間の標準・本番版では着席者パックが中心になる。

## 事前配布物（議案を1つに絞る場合）

配布物はタイミングで3層に分かれる：**事前配布**（当日前に読む・中立）／当日配布（セッション中・偏り）／振り返り（事後）。下記の各パックは「当日配布」が中心だが、**議案を1つに絞って実施する場合は、その議案の事前配布物を当日までに全参加者へ配る**（着席・傍聴・視聴の別を問わず全員）。

- [ ] `motions/<議案>/pl/pre_read.md` — 全参加者へ**事前配布**（例：`motions/emergency_clause/pl/pre_read.md`）。中立読み物。必須。
- [ ] `motions/<議案>/pl/issue_map.md` — **当日・卓上**に1-2部（例：`motions/emergency_clause/pl/issue_map.md`）。論点分岐マップ。単一議案で深く回す場合に使う。任意。
- [ ] `motions/<議案>/pl/role_injections.md` — **当日・立場表明**に、各ロールの該当カードを**汎用ロールカード本体に重ねて本人へ**（例：`motions/emergency_clause/pl/role_injections.md`）。この議案版の態度（恐れ・主張・本音・達成状態）。本体は議案非依存、ここが議案ごとの方向づけ。14ロール分。
- [ ] `motions/<議案>/pl/debrief_reference.md` — **振り返り時**に全参加者へ（例：`motions/emergency_clause/pl/debrief_reference.md`）。プレイ後に配り、体験を現実の議論に重ねる。当日プレイ中には配らない。
- [ ] `motions/<議案>/gm/gm_companion.md` — **GMのみ**（例：`motions/emergency_clause/gm/gm_companion.md`）。**参加者に渡さない**。キャスティング・Evidence投入順・介入の編成メモ。
- [ ] `motions/<議案>/gm/event_scripts.md` — **GMのみ**（例：`motions/emergency_clause/gm/event_scripts.md`）。**参加者に渡さない**。当日そのまま読み上げる／卓上に出すイベント本文（SNS炎上・見出し・速報・偽情報・AI要約・有権者疲労）。
- 用意済みの議案パックは**全11件**（各 `<議案>/` フォルダ＝`pl/` 4ファイル〔pre_read・issue_map・role_injections・debrief_reference〕＋`gm/` 2ファイル〔gm_companion・event_scripts〕）。**各議案の使い方・固有禁則の正典は `motions/README.md`。**

  | Issue | 議案フォルダ | 実施前に特に注意する固有の安全事項 |
  |---|---|---|
  | 1 | `emergency_clause/` | — |
  | 2 | `ai_thought_freedom/` | 実在の企業・製品・SNS・事件を出さない |
  | 6 | `article_9/` | **安全保障に触れる。実在の他国名・事件・部隊や作戦・紛争を当日プレイにも振り返りにも持ち込まない**（抽象的な「安全保障環境の変化」として扱う） |
  | 7 | `regional_representation/` | 実在の都道府県名・合区の組み合わせ・定数訴訟の固有名を出さない |
  | 8 | `education/` | 実在の学校名・無償化/支援制度・判例の固有名を出さない |
  | 9 | `environmental_rights/` | 実在の公害事件・環境訴訟の固有名・特定の地名/企業を出さない |
  | 10 | `family_marriage/` | **最高感度議案。`gm/gm_companion.md` §6「尊厳の一線とフリーズ運用」を必ず事前に読み、SNS系ロールを入れる卓はフリーズ台本を手元に置く。特定の人々の存在・尊厳を賛否の対象にしない。実在の当事者・訴訟・団体・自治体パートナーシップ制度の固有名を出さない** |
  | 11 | `amendment_initiation/` | 個別改正項目の中身への賛否を持ち込ませない・実在国の改正回数比較を弾にしない |
  | 12 | `referendum_law/` | 個別改正項目の賛否を持ち込ませない・実在の放送局/新聞/SNS/プラットフォーム/広告会社/投票事例を出さない |
  | 13 | `councillors_age_quota/` | 実在の選挙結果・年代別投票率・実在国のクォータ制度・定数訴訟の固有名を出さない |
  | 14 | `governance_structure/` | 実在の内閣・首相・政党・解散の通称・召集遅延事例を出さない |
- 性質と作り方の正典：`motions/README.md`（1議案あたりのファイル構成・pl/gm分離を参照）。`pl/` は参加者配布物、`gm/` は参加者に渡さない。事前配布の `pl/pre_read.md` は当日配布のevidence_packetと目的が真逆（中立 vs 偏り）なので混同しない。`gm/` 各ファイルと `pl/debrief_reference.md` の現実情報は流動的なので、実施前に一次情報で再確認する。

## バージョン別の印刷物一覧

| 資料 | Public 120 | Standard 140 | Staff 180 | Multi 240 | Full 300+ |
|---|:---:|:---:|:---:|:---:|:---:|
| player_briefing | ○ | ○ | ○ | ○ | ○ |
| safety_tools | ○ | ○ | ○ | ○ | ○ |
| role_entry_guide | ○ | ○ | ○ | ○ | ○ |
| role_cards（個人用） | ○ | ○ | ○ | ○ | ○ |
| observer_briefing（傍聴者用） | 任意 | 任意 | 任意 | ○ | ○ |
| insertion_cards（差し入れ用） | 任意 | 任意 | 任意 | ○ | ○ |
| viewer_briefing（視聴者用） | 任意 | — | — | — | 任意 |
| debriefing_sheet | ○ | ○ | ○ | ○ | ○ |
| issue_cards（卓上） | ○ | ○ | ○ | ○ | ○ |
| evidence_packet | 1-2枚 | 2-3枚 | 3-5枚 | 5-8枚 | 全枚数 |
| event_cards（GM用） | 1-2枚 | 2-3枚 | 3-4枚 | 4-5枚 | 全枚数 |
| final_public_explanation_template | — | ○ | ○ | ○ | ○ |
| ai_output_cards（GM用） | — | — | 任意 | ○ | ○ |
| issue_map_template（卓上） | — | ○ | ○ | ○ | ○ |
| gm_runbook（GM専用） | ○ | ○ | ○ | ○ | ○ |
| facilitator_role（GM専用） | ○ | ○ | ○ | ○ | ○ |
| event_sequence_guide（GM専用） | — | ○ | ○ | ○ | ○ |
| media_sns_operations（GM専用） | — | 任意 | ○ | ○ | ○ |
| social_indicator_board（GM専用） | — | — | 任意 | 任意 | 任意 |

---

## 参加者配布物（人数分印刷）

- [ ] `player_briefing.md` — 参加者人数分
- [ ] `safety_tools.md` — 参加者人数分（または卓上に3-4部）
- [ ] `role_entry_guide.md` — 参加者人数分
- [ ] `role_cards.md` — **ロールごとに切り分けて1枚ずつ配布**
  - 公開プロフィールのみを他者に見せてよい
  - 内心の恐れ・本音・達成したい状態は本人のみが読む
  - 余分な印刷をしない（他ロールの情報漏えい防止）
- [ ] `debriefing_sheet.md` — 参加者人数分

### 傍聴者・視聴者がいる場合（参加形態のグラデーション使用時）

- [ ] `observer_briefing.md` — 傍聴者人数分
- [ ] `insertion_cards.md` — 差し入れ用カード（傍聴者が書き込めるよう余白多めに、人数×数枚）
- [ ] `viewer_briefing.md` — 視聴者人数分（配信版・短時間版）
- [ ] `debriefing_sheet.md` — 傍聴者・視聴者にも配る（視聴者には計器版の問いを使う）

---

## 卓上配置物

- [ ] `issue_cards.md` — 卓上に1-2部（全員が参照できる位置）
- [ ] `issue_map_template.md` — 卓上に1部（記入用）
- [ ] `evidence_packet.md` — 卓上に2-3部（参加者が自由に参照できる）
  - GMは使用するEvidenceのみを事前に分離しておく
  - 一度に全枚数を出さない（タイミングで追加投入する）
- [ ] `final_public_explanation_template.md` — 卓上に1-2部（Standard以上）

---

## GM専用資料（参加者に見せない）

- [ ] `gm_runbook.md`
- [ ] `facilitator_role.md`
- [ ] `event_cards.md` — 使用予定のカードを事前に選別しておく
- [ ] `event_sequence_guide.md`
- [ ] `ai_output_cards.md`
- [ ] `media_sns_operations.md`
- [ ] `social_indicator_board.md`（使用する場合）
- [ ] `testplay_guide.md`

---

## 会場設営チェック

### 座席配置

- [ ] 全員がお互いの顔を見られる配置（円形・コの字・方形）
- [ ] GMが全員の状態を観察できる位置に立てる
- [ ] タイムアウト時に退避できるスペース（部屋の外か隅）が確保できる
- [ ] 必要に応じて、SNS/メディアロール用の「斜め後方席」を用意する（情報発信者として少し外側に位置づける）

### 卓上ツール

- [ ] ホワイトボードまたは大きな紙（論点マップ用）
- [ ] タイマー（参加者全員から見える位置）
- [ ] 筆記具（参加者用・GM用）
- [ ] 論点マップ記入用の付箋（色別推奨: 立場別または論点別）
- [ ] 指標マーカー（社会指標使用時のみ）

### 安全ツール

- [ ] 休憩・退避できる場所の確認と参加者への説明
- [ ] GMが安全コマンドを練習できる時間（導入5分）
- [ ] 飲み物・軽食（長時間の場合）

---

## 実施前確認

### 必須確認項目

- [ ] 実在政党名・実在政治家名を使わない方針を説明する
- [ ] ロールと本人を分ける説明をする（role_entry_guide参照）
- [ ] 安全コマンドを全員で声に出して練習する（タイムアウト・ブレーキ！・クロスハンド）
- [ ] デブリーフ時間を削らないことをGMが心に刻む（最低20分）
- [ ] GMが政治的中立を保てることを自己確認する

### 印刷物の最終確認

- [ ] ロールカードが正しく切り分けられている（他ロールの情報が混入していない）
- [ ] GMメモ入りの資料（event_cards・gm_runbook等）が参加者配布物と混入していない
- [ ] EvidenceのGMメモ部分を、参加者配布用コピーから削除している（または折って隠している）

### 参加者人数の確認

- [ ] 実参加人数を確認し、`role_scaling_guide.md` でロール割当を決定済み
- [ ] 余分なロールカードを除いてある
- [ ] 人数が多い場合、追加ロールのカードを用意してある

---

## セッション後の片付け

- [ ] ロールカードを参加者から回収する（または確実に手元で廃棄）
  - ロール情報が外部に流れると、次回実施時の体験が損なわれる
- [ ] 論点マップ（ホワイトボード・紙）を写真撮影して記録する
- [ ] テストプレイの場合、`testplay/TESTPLAY_REPORT_TEMPLATE.md` に記録する
