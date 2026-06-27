# Runeflow テキスト外部化アーキテクチャ設計書

## 0. 目的と対象範囲

この文書は、今後の報酬・コア・敵・エリア・ミッションタイトル・ログ文言の外部化に備え、表示文言とゲームロジックを安全に分離するための設計方針をまとめる。

今回の対象は設計のみであり、`index.html`、`data/text/ja.js`、CSS、戦闘処理、セーブデータ構造、`assets/` 配下の変更は行わない。

前提資料は以下とする。

- `docs/dev/text_externalization_plan.md`
- `docs/dev/text_logic_dependency_report.md`
- 必要に応じて `index.html`
- 必要に応じて `data/text/ja.js`

---

## 1. 基本方針

### 1.1 ロジックの正本は表示文字列ではなく内部IDにする

ゲーム挙動、分岐、抽選、セーブ、達成判定、報酬適用、敵行動、エリア進行の正本は、表示名ではなく内部IDにする。

内部IDの例：

- `rewardId`
- `coreSkillId`
- `branchId`
- `enemyType`
- `areaKey`
- `themeKey`
- `missionId`
- `logEventId`

これらは翻訳対象にしない。翻訳対象は、画面に表示する文言、説明文、ラベル、ログテンプレートだけに限定する。

### 1.2 表示名をロジックに使わない

以下のような用途で表示名を使わない。

- `if` / `switch` の条件
- `includes` による断片判定
- `find` / `filter` の検索条件
- `Map` のキー
- `Object` のキー
- セーブデータのキー
- 報酬やコア効果の適用条件

避ける例：

```js
reward.name === "クイック威力 +10%"
core.label === "雷"
reason.includes("破壊")
area.label === "風の調律域"
```

目指す例：

```js
reward.id === "ind_quick_p2"
coreSkillId === "quick1"
reasonId === "broken"
areaKey === "knife"
```

### 1.3 既存セーブデータ互換性を壊さない

既存セーブに保存されている内部キー、進行キー、報酬ID、コアID、エリアキー、ミッション状態は変更しない。

特に以下は既存セーブと結びつく可能性が高いため、表示名へ置き換えない。

- `run.acquiredRewards[rewardId]`
- `run.acquiredRewardOrder[]`
- `metaProgress.areaProgress[themeKey]`
- `coreUnlocks[themeKey]`
- `unlockedAreaKeys[]`
- `game.shortMission.id`
- 各種進行・解放状態のキー

### 1.4 fallbackには現在の日本語文言を残す

外部テキスト参照を実装する場合、キー欠落や外部ファイル読み込み失敗時に画面が壊れないよう、現在の日本語文言を fallback として残す。

例：

```js
getText("ui.common.close", "閉じる")
```

ただし、fallback は表示安全性のための最終防衛線であり、ロジックキーとして使ってはならない。

### 1.5 外部化は段階的に行う

報酬、コア、敵、エリア、ミッション、ログはロジックと絡みやすい。外部化は一括で行わず、以下の順で小さく進める。

1. IDと表示文言の依存関係を調査する。
2. 表示時参照に切り替えるためのテンプレート設計を決める。
3. 互換性確認を行う。
4. 小さい領域から外部化する。
5. ログや戦闘中の動的文言は最後寄りに回す。

---

## 2. 現在の外部テキスト構造

### 2.1 `data/text/ja.js` のトップレベル構造

現在の日本語外部テキストは `window.RUNEFLOW_TEXT_JA` として提供され、主なトップレベルキーは以下である。

- `journalEntries`
- `story`
- `ui`
- `help`

現時点では `rewards` / `cores` / `areas` / `missions` / `logs` のようなゲームデータ由来テキスト専用のトップレベル構造はまだ本格導入されていない。

### 2.2 `journalEntries`

探索手記本文を管理する配列である。

主な性質：

- 各項目は `id` / `chapter` / `order` / `title` / `body` を持つ。
- `id` は手記項目の内部識別子として扱い、翻訳対象にしない。
- `chapter` / `title` / `body` は表示文言であり、翻訳対象になり得る。
- 手記はゲーム的説明よりも世界観上の観測・理解として書く。

### 2.3 `story`

シナリオ系テキストを管理する構造である。

主な領域：

- `prologue`
- `tutorial`
- `unlockNoticeCards`
- `unlockNotices`
- `dangerCoreIntro`
- `finalBossIntro`
- `finalGateClear`
- `masteryClear`
- `finalBossLines`
- `epilogue`

注意点：

- 世界観・用語・物語ルールと密接に関わる。
- 危険域、大還流点調査、還流晶の反応体、共生調律、完全調律に関する文言は、仕様書および `docs/world/` と照合して進める。
- 既に外部化済みの構造を無理に移動・改名しない。

### 2.4 `ui`

表示専用の固定ラベルや短いUI文言を管理する構造である。

現在含まれる主な領域：

- `common`
- `battleIntro`
- `mission`
- `battleResult`
- `runResult`
- `rewardHistory`
- `resultCards`
- `title`
- `menu`
- `screens`

追加済みのリザルト系/ミッション固定ラベル系として、以下のような固定表示領域がここに含まれる。

- 戦闘開始前モーダル固定ラベル
- ミッションの固定ラベル、状態ラベル、報酬ラベル
- 戦闘リザルト固定ラベル
- ラン最終リザルト固定ラベル
- 取得履歴タブ/結果カード周辺の固定ラベル
- タイトル、メニュー、主要画面タイトル系ラベル

設計上の注意：

- `ui.*` は表示専用の固定ラベル向けとする。
- 報酬名、コア名、エリア名、敵名、ミッションタイトル、ログ本文のようなゲームデータ由来文言を、長期的に `ui.*` へ過剰に詰め込まない。
- 今後は `rewards.*` / `cores.*` / `areas.*` / `enemies.*` / `missions.*` / `logs.*` のように、責務別の構造を検討する。
- ただし、既存 `ui.*` の外部化済みキーは移動・改名しない。

### 2.5 `help`

遊び方/ヘルプ本文を管理する構造である。

主な領域：

- `subtitle`
- `footnote`
- `manualSections`

注意点：

- 原則として表示専用文言である。
- ただし、カード名、コア名、ゲーム用語を本文内に直接書く場合、将来的な英語対応時に用語集または共通参照と重複する可能性がある。
- ヘルプ本文の大規模な用語置換は、ゲームデータ外部化とは別作業にする。

### 2.6 参照ヘルパーの使い分け

現在確認できる外部テキスト参照の基本は以下である。

- `getText(path, fallback)`
  - dot path で文字列を取得する。
  - 値が文字列でない場合は fallback を返す。
- `getTextObject(path, fallback)`
  - dot path でオブジェクトまたは配列を取得する。
  - 値がオブジェクトでない場合は fallback を返す。
- `getUiText(path, params, locale)`
  - UI向けテキストマップを取得し、必要に応じてパラメータ置換する。
- `getLogText(key, params, locale)`
  - `LOG_TEXT` 由来のログテンプレートを取得し、パラメータ置換する。
- `logKey(key, params)`
  - `LOG_TEXT` キーを構造化ログ入力として `log(...)` に渡す。
- `logUiKey(key, params)`
  - `ui.*` キーを構造化ログ入力として `log(...)` に渡す。

設計上の注意：

- `getText(...)` / `getTextObject(...)` は `RUNEFLOW_TEXT` の一般参照向けである。
- `getUiText(...)` は固定UIラベル向けであり、ゲームデータ文言の長期的な置き場ではない。
- `getLogText(...)` は既存 `LOG_TEXT` の段階移行の足場として扱う。
- 今後、ゲームデータ由来文言を扱う場合は、用途別の参照関数を用意して参照経路を集約する。

---

## 3. テンプレート置換方針

### 3.1 基本形式

動的文言は `{name}` 形式のプレースホルダを基本とする。

設計例：

```js
formatText("logs.damage.apply", {
  actor: "敵",
  damage: 12
})
```

テンプレート例：

```js
"{actor}に{damage}ダメージ"
```

推奨する関数名候補：

- 汎用：`formatText(key, params, fallback)`
- ログ向け：`formatLogText(eventId, params, fallback)`
- UI向け：既存 `getUiText(path, params, locale)` を継続
- データ表示向け：`getRewardText(...)` / `getCoreText(...)` / `getAreaText(...)` など用途別関数

今回は関数実装は行わない。

### 3.2 値が欠落した時の扱い

欠落時は、以下の順で安全側に倒す。

1. 指定localeのテンプレートを取得する。
2. 指定localeにキーがない場合、`ja` の同一キーへ fallback する。
3. `ja` にもない場合、呼び出し側の fallback 日本語文言を使う。
4. パラメータが欠落している場合、未置換の `{name}` を残すか、空文字にするかを関数仕様として統一する。

推奨は「開発中に欠落が見える」ことを優先し、未置換の `{name}` を残す方針である。ユーザー表示上どうしても不自然な箇所だけ、呼び出し側 fallback を厚めにする。

### 3.3 HTMLを含む文言の扱い

原則として、翻訳文字列にHTMLを含めない。

理由：

- XSS対策とエスケープ方針が複雑になる。
- 翻訳者が構造を壊すリスクがある。
- 表示レイアウトと文言管理の責務が混ざる。

例外を設ける場合：

- 既存表示がHTML断片を前提としている箇所のみ、明示的に `html` 付きキーとして分ける。
- `textContent` で表示できる文言と `innerHTML` が必要な文言を混在させない。
- HTML許可キーはレビュー対象として別リスト化する。

### 3.4 数値・パーセント・秒数・カード名・コア名の扱い

- 数値はロジック側で計算し、テンプレートには表示用に整形済みの値を渡す。
- パーセントは、内部値を直接翻訳ファイルに持たせず、ロジック側で `+10%` のような表示値へ整形して渡す。
- 秒数は、丸め・小数桁・単位の扱いを呼び出し側または共通フォーマッタで統一する。
- カード名はカードIDから表示名を参照する。カード表示名をロジックキーにしない。
- コア名は `coreSkillId` / `branchId` から表示名を参照する。コア表示名をロジックキーにしない。

### 3.5 既存 `getText(key, fallback)` との関係

- `getText(key, fallback)` は、外部テキスト本体から単純な文字列を取得する低レベル参照として継続する。
- テンプレート置換は `getText(...)` の上位関数で行う。
- ゲームデータ由来文言は、直接 `getText("rewards...")` を散在させず、用途別参照関数に集約する。

### 3.6 既存 `LOG_TEXT` / `getLogText` との関係

- 既存 `LOG_TEXT` はログ外部化の暫定テンプレート群として扱う。
- 将来的には `text.logs.*` へ移す案を検討するが、既存キーをいきなり移動・改名しない。
- `getLogText(key, params)` は `LOG_TEXT` 互換の窓口として残し、段階的に `logEventId + params` の設計へ寄せる。

---

## 4. ログ文言の設計

### 4.1 現状認識

現在は以下が混在している。

- 完成済み文字列を `log(text)` に渡す箇所
- `logKey(key, params)` で `LOG_TEXT` を参照する箇所
- `logUiKey(key, params)` で `ui.*` を参照する箇所
- `LOG_TEXT` / `getLogText(...)` によるテンプレート化済み箇所
- 直接日本語文字列を組み立ててからログへ渡す箇所
- 旧ログ文字列を `localizeLogMessage(...)` で変換する互換処理

### 4.2 保存形式の選択肢

ログ履歴の保存形式は、以下の2案がある。

#### 案A：完成済み文字列を保存する

利点：

- 現在の構造に近く、移行が容易。
- 表示時処理が単純。
- 過去ログの表示が壊れにくい。

欠点：

- ログ生成時の言語に固定される。
- locale変更後に過去ログを再翻訳できない。
- 日本語の断片判定が残りやすい。

#### 案B：`eventId + params` を保存する

利点：

- 表示時に現在localeで再生成できる。
- ログ分類、フィルタ、テストがしやすい。
- 表示文言とイベント意味を分離できる。

欠点：

- 既存ログ履歴との互換が必要。
- パラメータのスキーマ管理が必要。
- 保存データ構造へ影響するため、慎重な段階移行が必要。

推奨：短期は完成済み文字列保存を維持し、呼び出し口だけ `logKey(eventId, params)` へ寄せる。長期的に保存構造を変更する場合は、別ブランチでセーブ互換設計を行う。

### 4.3 既存ログ履歴や表示履歴への影響

- 現在のログ履歴は完成済み文字列として扱われているため、既存履歴は言語固定になる。
- 過去ログを自動再翻訳するには `eventId + params` の保存が必要だが、セーブデータ構造へ影響する。
- そのため、今回の外部化では過去ログの再翻訳を要件にしない。
- locale切替を導入する場合も、既存ログは「記録時の言語で表示」と割り切る案を基本とする。

### 4.4 ログ分類案

ログキーは用途別に分類する。

- `logs.battle.*`
  - ダメージ、回復、詠唱、妨害、バリア、カード使用、敵行動
- `logs.system.*`
  - 戦闘開始、デッキ再構築、チュートリアル進行、状態通知
- `logs.enemy.*`
  - 敵の構え、待機、特殊反応、危険域個体の行動
- `logs.reward.*`
  - 報酬獲得、報酬再解析、コア残響、コア昇華
- `logs.mission.*`
  - ミッション開始、進行、達成、失敗、報酬付与

既存 `LOG_TEXT` キーは、移行時にこの分類へ対応表を作る。

### 4.5 まず調査すべきログ呼び出し一覧

最初に以下を機械的に一覧化する。

- `log(` の全呼び出し
- `logKey(` の全呼び出し
- `logUiKey(` の全呼び出し
- `getLogText(` の全呼び出し
- `LOG_TEXT` の全キー
- `localizeLogMessage(...)` 内の置換規則
- 直接日本語テンプレートリテラルを組み立てている箇所
- 報酬取得・コア取得・ミッション達成・敵行動・バリア解除まわりのログ

調査結果には、少なくとも以下を記録する。

- 呼び出し箇所
- 現在の完成文例
- 動的パラメータ
- 分類
- 戦闘中か非戦闘中か
- セーブまたは履歴への影響
- `logKey` 化の難易度

### 4.6 `log(text)` をすぐ全廃しない段階移行方針

`log(text)` はすぐ全廃しない。

段階移行案：

1. 新規ログ追加時は、原則 `logKey(eventId, params)` を使う。
2. 既存 `log(text)` は一覧化し、分類と優先度を付ける。
3. 表示専用で安全なものから `logKey` 化する。
4. 日本語断片判定と絡むものは、先に内部ID化する。
5. 戦闘ログの主要テンプレートは最後寄りにまとめて設計する。

### 4.7 `LOG_TEXT` の既存キーの扱い

- 既存キーは移動・改名しない。
- `LOG_TEXT` は互換レイヤーとして維持する。
- 将来 `data/text/ja.js` の `logs.*` へ移す場合は、旧キーから新キーへの対応表を作る。
- `LOG_TEXT` にあるキーは `logEventId` 候補として扱えるが、命名規則が混在している場合は新体系へ直接移さず、まず対応表を作る。

### 4.8 直接日本語組み立て箇所の移行

直接日本語を組み立てている箇所は、次の順で移行する。

1. 完成文に含まれる変数を洗い出す。
2. 変数が表示値か内部IDかを分ける。
3. 内部IDを表示名に変換する参照関数を用意する。
4. `logKey(eventId, params)` に置き換える。
5. fallbackとして現行日本語文を残す。

### 4.9 過去ログの言語固定問題

短期方針：

- 過去ログは完成済み文字列として扱い、記録時の言語で表示する。
- locale変更時の再翻訳は行わない。

長期検討：

- セーブデータ構造を変更できる段階で、ログエントリを `{ eventId, params, createdAt, localeAtCreation }` のような構造にする案を検討する。
- ただし、これはセーブ互換性に関わるため、テキスト外部化本体とは別タスクにする。

---

## 5. バリア理由のID化方針

### 5.1 問題

現在、バリア解除理由の一部で `reason.includes("破壊")` のような日本語依存判定が使われている。

この構造では、表示文言を変更しただけで以下が壊れる可能性がある。

- バリア破壊と自然消滅の分類
- ログ文言
- 演出イベント
- 将来の英語対応

### 5.2 方針

表示用 `reasonText` と判定用 `reasonId` を分ける。

例：

```js
{
  reasonId: "broken",
  reasonText: "破壊"
}
```

候補ID：

- `broken`
- `expired`
- `consumed`
- `overwritten`
- `unknown`

`reasonId` は内部IDであり翻訳対象にしない。表示文言は `text.battle.barrierReasons[reasonId]` または既存 `ui`/battle UI テキストから取得する。

### 5.3 既存呼び出し元調査

実装前に以下を調査する。

- バリア付与処理
- バリア解除処理
- バリア破壊処理
- `getBarrierReasonLabel(reason)` の呼び出し元
- `reason.includes("破壊")` の全箇所
- `presentation.emit(...)` へ渡している理由文字列
- バリア関連ログキー

### 5.4 互換性維持 fallback

旧形式の `reason` 文字列を受け取った場合は、互換 fallback を挟む。

例：

- `reasonId` があればそれを優先する。
- `reasonId` がなく、旧 `reason` が `破壊` を含む場合は `broken` とみなす。
- それ以外は `expired` または `unknown` とみなす。
- fallback判定は互換レイヤーに閉じ込め、新規コードでは使わない。

### 5.5 実装順の提案

1. バリア理由の呼び出し元一覧を作る。
2. `normalizeBarrierReason(input)` のような変換方針を設計する。
3. 解除処理の内部データに `reasonId` を追加する。
4. 表示箇所は `reasonId` から表示文言を引く。
5. 旧 `reason` 文字列は fallback のみで扱う。
6. 新規ログは `reasonId` を params に渡す。

### 5.6 テスト観点

- バリアが通常時間切れで消える。
- バリアが攻撃で破壊される。
- 破壊ログと自然消滅ログが正しく出る。
- 演出イベントが破壊/消滅で分かれる。
- 旧 `reason` 文字列でも表示が壊れない。
- 英語文言にしても分類が変わらない。
- セーブデータ構造に差分が出ない。

---

## 6. 報酬テキスト設計

### 6.1 正本

報酬の正本は `REWARD_TABLE[].id` とする。

`rewardId` は翻訳対象にしない。

以下は内部キーとして残し、翻訳対象にしない。

- `effect_type`
- `target`
- `category`
- `rarity`
- `primary_track`
- `secondary_track`
- その他、抽選・適用・分類・CSS・履歴判定に使うキー

### 6.2 既存日本語フィールドの扱い

既存の報酬定義には、表示用フィールドとして以下がある。

- `label_jp`
- `custom_heading_ja`
- `custom_effect_ja`

方針：

- いきなり削除しない。
- 外部化後も fallback として当面残す。
- `label_jp` は `text.rewards.byId[rewardId].name` へ段階移行する。
- `custom_heading_ja` は `text.rewards.byId[rewardId].heading` へ段階移行する。
- `custom_effect_ja` は `text.rewards.byId[rewardId].effect` または `text.rewards.effects.*` へ段階移行する。

### 6.3 提案構造

```js
text.rewards = {
  byId: {
    ind_quick_p2: {
      name: "クイック威力 +10%",
      heading: "クイック強化",
      effect: "クイックの威力が上がる。"
    }
  },
  effects: {
    damageUp: "{cardName}の威力 +{value}",
    drawInterval: "補充間隔 {value}秒短縮"
  },
  rarity: {
    common: "通常",
    rare: "希少",
    legend: "伝説"
  }
}
```

### 6.4 構造化生成と固有文の分け方

報酬効果文は、次の2種類に分ける。

#### 構造化生成できる効果文

例：

- 特定カードの威力上昇
- 詠唱時間短縮
- 補充間隔短縮
- 最大HP増加
- 特定条件の倍率上昇

これらは `effect_type` / `target` / `value` などの内部データから、`text.rewards.effects.*` のテンプレートで生成する。

#### 報酬IDごとの固有文

例：

- 複数条件が絡む特殊報酬
- コア残響
- コア昇華
- Core Special 系
- 表示上の補足が報酬IDに強く結びつく文

これらは `text.rewards.byId[rewardId].effect` を優先する。

### 6.5 レアリティ表示名

内部 `rarity` キーと表示名を分ける。

- 内部キー：`rare` / `legend` / `normal` など
- 表示名：`text.rewards.rarity[rarity]`

`rarity` 自体を翻訳しない。

### 6.6 注意領域

以下は報酬処理と深く絡むため、単純な表示外部化だけで触らない。

- コア残響
- コア昇華
- Core Special 系
- `effect_type === "core_unique_reward"` のような特殊分岐
- 報酬履歴や取得済み判定と絡む文言

### 6.7 事前調査

外部化前に `custom_effect_ja` 依存報酬一覧を作る。

一覧に含める項目：

- `rewardId`
- `label_jp`
- `custom_heading_ja`
- `custom_effect_ja`
- `effect_type`
- `category`
- 構造化生成可能か
- 固有文が必要か
- コア/ミッション/ログとの依存有無

---

## 7. コア表示テキスト設計

### 7.1 正本

コア関連の正本は内部IDとする。

翻訳対象にしないもの：

- `coreSkillId`
- `branch`
- `track`
- `tier`
- `abilities[].key`
- `abilities[].type`
- コア取得・適用・派生補正に使うキー

### 7.2 `CORE_SKILL_META[].label` の扱い

`CORE_SKILL_META[].label` は表示専用へ切り出す。

方針：

- いきなり削除しない。
- 外部化後も fallback として残す。
- ロジックは `coreSkillId` / `branch` / `tier` / `abilities[].key` を参照する。
- 表示は `getCoreSkillDisplayLabel(coreSkillId)` のような参照関数に集約する。

### 7.3 提案構造

```js
text.cores = {
  branches: {
    knife: { name: "風" },
    lightning: { name: "雷" }
  },
  levelLabel: "Lv{level}",
  skills: {
    quick1: {
      labelOverride: "風の初動",
      effect: "クイックに関する効果文"
    }
  },
  abilities: {
    quick_return_chance: "クイック使用時、{value}%で手札に戻る"
  }
}
```

### 7.4 `branchId + tier` から表示名を生成する案

コア表示名は以下のどちらかを選ぶ。

#### 案A：`branchId + tier` 生成

例：

- `text.cores.branches.knife.name` = `風`
- `text.cores.levelLabel` = `Lv{level}`
- 表示：`風 Lv1`

利点：

- 重複が少ない。
- branch単位の名称変更に強い。

欠点：

- skillIdごとの固有名を付けにくい。
- 世界観上の名前がtierごとに変わる場合に弱い。

#### 案B：`coreSkillId` ごとのラベル管理

例：

- `text.cores.skills.quick1.labelOverride`
- `text.cores.skills.quick2.labelOverride`

利点：

- 固有名や例外に強い。
- コアごとの表現を細かく調整できる。

欠点：

- テキスト量が増える。
- branch名変更時の重複管理が必要。

推奨：基本は `branchId + tier` 生成とし、例外のみ `labelOverride` を許可する。

### 7.5 効果文設計

効果文は以下の2案を併用する。

- `ability.key` ベースのテンプレート生成
- `coreSkillId` 単位の固有文

方針：

- 数値や条件が構造化されている能力は `abilities[ability.key]` で生成する。
- 複数能力をまとめた説明や世界観寄り説明は `skills[coreSkillId].effect` を使う。
- 効果値そのものは翻訳ファイルへ移さず、ロジック側から params として渡す。

### 7.6 報酬テキストとの接続

コア残響/昇華は報酬処理とコア表示の両方に関わる。

注意：

- 報酬側で `rewardId` を正本にする。
- コア側で `coreSkillId` / `branchId` を正本にする。
- 表示文生成時だけ両者を接続する。
- コア名の世界観上の名前と内部 `branch` 名を混同しない。

---

## 8. 敵 / エリア表示テキスト設計

### 8.1 正本

以下は内部IDとして維持し、翻訳対象にしない。

- `enemyType`
- `areaKey`
- `themeKey`
- `masteryKey`
- `FINAL_GATE_DEF.areaKey`
- 敵プロファイルキー

### 8.2 表示名参照の集約

敵名、敵タイプ名、エリア名は参照関数へ集約する。

候補：

- `getEnemyTypeLabel(enemyType, locale)`
- `getEnemyProfileLabel(profileKey, locale)`
- `getAreaLabel(areaKey, locale)`
- `getThemeLabel(themeKey, locale)`
- `getMasteryAreaLabel(masteryKey, locale)`

直接 `AREA_DEFS[areaKey].label` や `ENEMY_TYPE_TEXT[enemyType].ja` を参照する箇所を段階的に減らす。

### 8.3 `AREA_DEFS[].label` の扱い

`AREA_DEFS[].label` は表示名として使われるが、エリア定義と同じ場所にあるため、外部化時は注意する。

方針：

- `areaKey` は正本として維持する。
- `AREA_DEFS[].label` は fallback 表示名として当面残す。
- 表示時は `getAreaLabel(areaKey)` へ寄せる。
- セーブデータには表示名ではなく `areaKey` を保存する。

### 8.4 `CORE_THEMES[].label` への注意

`CORE_THEMES[].label` は、コア名やエリア名の表示生成に使われている。

注意：

- `CORE_THEMES[].key` は内部IDであり維持する。
- `CORE_THEMES[].label` は表示専用へ切り出す。
- `AREA_DEFS.label` 生成に `CORE_THEMES[].label` が使われているため、単純に削除しない。
- 先に `getThemeLabel(themeKey)` を導入し、表示経路を集約してから外部化する。

### 8.5 戦闘開始前表示のスナップショット

戦闘開始前表示に `areaLabel` / `enemyTypeName` のような表示スナップショットを持つ場合、以下に注意する。

- スナップショットは表示用であり、ロジック判定に使わない。
- セーブまたは状態保存に残る場合、言語固定になる可能性がある。
- 可能であれば、保存するのは `areaKey` / `enemyType` とし、表示時にラベルを引く。
- 既存互換のため表示スナップショットを残す場合は fallback として扱う。

### 8.6 世界観文言との照合

以下は世界観文言と密接に関わるため、仕様書と `docs/world/` を照合して進める。

- 危険域
- 大還流点調査
- 還流晶の反応体
- コア個体
- 共生調律/完全調律に関わるエリア説明

特に危険域の説明で `必要なコア情報` や `接近条件` のような旧表現を復活させない。

---

## 9. ミッションタイトル設計

### 9.1 正本

ミッション達成判定の正本は以下とする。

- `missionId`
- `getProgress`
- `isComplete` などの状態
- 報酬付与に使う内部キー

ミッションタイトルは判定に使わない。

### 9.2 現状の注意点

`SHORT_MISSION_DEFS[].titleJa` / `titleEn` / `title` が存在し、`cloneShortMissionForState()` や `startShortMissionForBattle()` を通じて `game.shortMission` にコピーされる構造がある。

この構造では、以下のリスクがある。

- 状態にコピーされたタイトルが言語固定になる。
- 既存セーブにタイトルが入っている場合、外部化後も古い文言が残る。
- 結果表示、達成ログ、進行中表示で参照元が分散する。

### 9.3 提案構造

表示時に `missionId` からタイトルを引く。

```js
text.missions = {
  short: {
    clean_strike_3: {
      title: "ストライクを3回完了する"
    }
  }
}
```

表示関数候補：

- `getShortMissionTitle(missionId, locale)`
- `getShortMissionText(mission, locale)`

### 9.4 `game.shortMission.title` の扱い

短期：

- `game.shortMission.title` は互換 fallback として残す。
- 表示時は `mission.id` から外部テキストを優先取得する。
- 外部テキストが欠落した場合だけ `game.shortMission.title` / `titleJa` / `titleEn` を使う。

長期：

- 新規状態ではタイトルコピーを不要にする。
- ただし既存セーブ互換を壊さないよう、読み込み時 fallback は残す。

### 9.5 結果表示・達成ログ・進行中表示の参照統一

以下は同じ `getShortMissionTitle(missionId)` を参照する。

- 戦闘開始前ミッション表示
- 戦闘中の進行中表示
- 達成ログ
- 戦闘リザルト
- ラン結果
- 報酬履歴に残るミッション関連表示

これにより、同じミッションが画面ごとに異なるタイトルになることを避ける。

### 9.6 段階移行案

1. `titleJa/titleEn/title` を削除しない。
2. `text.missions.short[missionId].title` の設計を追加する。
3. 表示関数を導入し、表示箇所だけ参照を集約する。
4. `game.shortMission.title` は fallback として残す。
5. セーブ読み込み時の旧タイトルは維持する。
6. すべての表示経路が `missionId` 参照になった後、定義側タイトルの整理を検討する。

---

## 10. ja/en対応方針

### 10.1 localeファイル構成

将来的には以下の構成を想定する。

- `data/text/ja.js`
- `data/text/en.js`

登録形は、複数localeを並べられる構造を目指す。

```js
window.RUNEFLOW_TEXTS = {
  ja: RUNEFLOW_TEXT_JA,
  en: RUNEFLOW_TEXT_EN
}
```

既存互換として `window.RUNEFLOW_TEXT_JA` は当面維持する。

### 10.2 fallback順

推奨fallback順：

1. 現在localeのキー
2. `ja` の同一キー
3. 呼び出し側の日本語 fallback
4. 空文字またはID表示

開発中は欠落キーが見えるよう、必要に応じて `[[missing:key]]` のような表示を検討する。ただし本番表示ではユーザー体験を優先して日本語 fallback を使う。

### 10.3 正本の考え方

`ja` 文言そのものをロジック正本にしない。

正本は以下である。

- データ構造
- 内部ID
- テンプレートキー
- パラメータスキーマ

`ja` は最初の完全な表示文言セットとして扱うが、ロジックやセーブの基準ではない。

### 10.4 EN未翻訳時の日本語fallback

短期方針：EN未翻訳時は日本語fallbackを許可する。

理由：

- 画面崩壊を防げる。
- 段階的翻訳が可能になる。
- 既存の日本語文言を安全網にできる。

長期方針：

- EN対応リリース前に残存日本語チェックを行う。
- 未翻訳キー一覧を生成し、許容する日本語fallbackと修正必須のものを分ける。

### 10.5 残存日本語チェック

将来的に以下を確認する。

- `index.html` の直接日本語文字列
- `LOG_TEXT` の日本語文言
- `REWARD_TABLE` の `label_jp` / `custom_*_ja`
- `CORE_SKILL_META[].label`
- `AREA_DEFS[].label`
- `CORE_THEMES[].label`
- `SHORT_MISSION_DEFS[].titleJa`
- `data/text/en.js` の欠落キー

ただし、内部IDや世界観上あえて日本語に固定する固有名は別リストで管理する。

---

## 11. 実装ロードマップ

### Step 1: 設計書を確定する

- 目的
  - 本書をレビューし、ID正本・fallback・テンプレート・ログ・各領域の分離方針を確定する。
- 変更対象
  - `docs/dev/text_externalization_architecture.md`
- 触ってはいけない範囲
  - `index.html`
  - `data/text/ja.js`
  - CSS
  - 戦闘処理
  - セーブデータ構造
  - `assets/`
- 手動確認ポイント
  - 方針が既存外部化計画と矛盾しない。
  - 禁止事項が明確である。
  - Open Questions が次タスクに落とせる粒度である。
- リスク
  - 方針が抽象的すぎると、実装時に再判断が増える。

### Step 2: ログ呼び出し一覧を作る

- 目的
  - `log(text)` / `logKey(...)` / `logUiKey(...)` / `getLogText(...)` / `LOG_TEXT` の現状を一覧化する。
- 変更対象
  - 新規調査レポートのみ。
- 触ってはいけない範囲
  - ログ処理本体
  - 戦闘処理
  - セーブデータ構造
- 手動確認ポイント
  - 戦闘ログ、システムログ、敵行動ログ、報酬ログ、ミッションログに分類できている。
  - 直接日本語組み立て箇所が漏れていない。
- リスク
  - ログ呼び出しは広範囲のため、機械抽出だけでは分類を誤る可能性がある。

### Step 3: `reason.includes('破壊')` のID化方針を小さく実装する

- 目的
  - 日本語断片判定を減らし、バリア理由を `reasonId` で扱う足場を作る。
- 変更対象
  - バリア理由の正規化関数
  - バリア解除ログ/演出の最小箇所
- 触ってはいけない範囲
  - 報酬処理
  - コア処理
  - セーブデータ構造
  - CSS/レイアウト
- 手動確認ポイント
  - バリア破壊ログが出る。
  - バリア自然消滅ログが出る。
  - 破壊演出と消滅演出が分かれる。
  - 旧 `reason` 文字列でも壊れない。
- リスク
  - バリア解除理由が複数経路から渡されている場合、片方だけ移行して不整合が出る。

### Step 4: ミッションタイトルを `missionId` 表示時参照へ寄せる

- 目的
  - `game.shortMission.title` の言語固定リスクを減らす。
- 変更対象
  - ミッションタイトル参照関数
  - 表示箇所の参照経路
  - 必要なら `data/text/ja.js` の `missions.short.*.title`
- 触ってはいけない範囲
  - 達成判定ロジック
  - 報酬付与ロジック
  - セーブデータ構造
- 手動確認ポイント
  - 戦闘開始前ミッション表示が正しい。
  - 戦闘中表示が正しい。
  - 達成/失敗ログが正しい。
  - リザルト表示が正しい。
  - 既存セーブのタイトルfallbackが効く。
- リスク
  - コピー済みタイトルと表示時参照タイトルが混在し、画面ごとに差が出る。

### Step 5: 報酬 `custom_effect_ja` 依存一覧を作る

- 目的
  - 報酬効果文を構造化生成できるものと固有文が必要なものに分ける。
- 変更対象
  - 新規調査レポートのみ。
- 触ってはいけない範囲
  - `REWARD_TABLE` 本体
  - 報酬適用処理
  - 報酬抽選処理
  - セーブデータ構造
- 手動確認ポイント
  - `label_jp` / `custom_heading_ja` / `custom_effect_ja` が一覧化されている。
  - Core Special、コア残響、コア昇華が別扱いになっている。
- リスク
  - 効果文が表示専用に見えても、報酬分類や履歴表示と絡む可能性がある。

### Step 6: 報酬テキストを段階外部化する

- 目的
  - `rewardId` 正本のまま、報酬表示名・見出し・効果文を外部テキスト化する。
- 変更対象
  - `data/text/ja.js` の `rewards.*`
  - 報酬表示参照関数
  - 表示箇所
- 触ってはいけない範囲
  - `rewardId`
  - `effect_type` / `target` / `category` / `rarity`
  - 報酬適用処理
  - セーブデータ構造
- 手動確認ポイント
  - 報酬候補表示が正しい。
  - 報酬履歴が正しい。
  - リザルト表示が正しい。
  - 外部テキスト欠落時に `label_jp` / `custom_*_ja` fallback が効く。
- リスク
  - 表示文生成と報酬効果適用が同じ定義を参照しているため、不要な変更で効果処理を壊す可能性がある。

### Step 7: コア表示名を外部化する

- 目的
  - `coreSkillId` / `branchId` 正本のまま、コア表示名と効果文を外部化する。
- 変更対象
  - `data/text/ja.js` の `cores.*`
  - コア表示参照関数
  - コア取得/表示画面の参照箇所
- 触ってはいけない範囲
  - `CORE_SKILL_META` の内部キー
  - `abilities[].key`
  - コア取得・適用ロジック
  - 報酬処理
  - セーブデータ構造
- 手動確認ポイント
  - コア取得画面が正しい。
  - コア一覧/効果表示が正しい。
  - コア残響/昇華表示が壊れない。
  - `✦` が刻印以外の意味で使われていない。
- リスク
  - コア表示名と報酬表示文が相互参照するため、片側だけの外部化で文言不整合が出る。

### Step 8: 敵/エリア表示名を外部化する

- 目的
  - `enemyType` / `areaKey` / `themeKey` 正本のまま、敵名・敵タイプ名・エリア名を外部化する。
- 変更対象
  - `data/text/ja.js` の `enemies.*` / `areas.*`
  - 敵/エリア表示参照関数
  - エリア選択、戦闘開始前、リザルト周辺の表示箇所
- 触ってはいけない範囲
  - エリア解放条件
  - 敵行動定義
  - 敵プロファイルキー
  - セーブデータ構造
  - CSS/レイアウト
- 手動確認ポイント
  - タイトルから開始できる。
  - エリア選択画面が正常に表示される。
  - 戦闘開始前モーダルが正常に表示される。
  - 探索手記が開ける。
  - 危険域コア個体戦前告知が正常に表示される。
  - 大還流点調査後、共生/完全エピローグが正常に表示される。
  - エピローグを閉じた後、エリア選択へ戻れる。
- リスク
  - `CORE_THEMES[].label` が `AREA_DEFS.label` 生成にも使われているため、表示分離前に変更するとエリア名生成が崩れる。

### Step 9: 戦闘ログテンプレートを最後寄りに外部化する

- 目的
  - 戦闘中の動的文言を `logEventId + params` に寄せる。
- 変更対象
  - `LOG_TEXT` 互換レイヤー
  - ログテンプレート
  - `logKey` 化対象のログ呼び出し
- 触ってはいけない範囲
  - 戦闘バランス
  - 敵AI
  - 報酬適用
  - セーブデータ構造。ただし保存形式変更を行う場合は別タスクにする。
- 手動確認ポイント
  - 通常戦闘ログが出る。
  - 敵行動ログが出る。
  - 妨害/被妨害ログが出る。
  - 報酬/ミッションログが出る。
  - 旧ログ互換表示が壊れない。
- リスク
  - 戦闘中ログは呼び出し頻度が高く、表示欠落や未置換プレースホルダが目立ちやすい。

---

## 12. 禁止事項

今後の実装で避けるべきことを明記する。

- 表示名をロジックキーに使わない。
- 翻訳文字列をセーブデータキーにしない。
- `reward.name` や `core.label` で分岐しない。
- `includes('破壊')` のような日本語断片判定を増やさない。
- `log()` に完成済み日本語文を無制限に追加しない。
- `category` / `rarity` / `effect_type` などの内部キーを翻訳しない。
- `areaKey` / `themeKey` / `enemyType` を表示名に置き換えない。
- 旧コア発動マーク `●` を復活させない。
- `✦` を刻印以外の意味で使わない。
- CSSやレイアウト調整を、テキスト外部化タスクに混ぜない。
- 既存の外部化済みキーを理由なく移動・改名しない。
- セーブデータ構造に影響する変更を、テキスト外部化のついでに行わない。
- 報酬、コア、敵、エリア、ログを一括で外部化しない。

---

## 13. Open Questions

設計上、次以降の作業前に決めるべき点を列挙する。

1. ログ履歴は長期的に完成文保存のままにするか、`eventId + params` 保存へ移行するか。
2. 既存セーブに `game.shortMission.title` が入っている場合、どの時点まで fallback として残すか。
3. 報酬効果文はテンプレート生成中心にするか、`rewardId` ごとの固有文中心にするか。
4. コア表示名は `branch + tier` 生成を基本にするか、`coreSkillId` ごとのラベル管理を基本にするか。
5. EN未翻訳時に日本語fallbackを本番表示でも許すか、リリース時点で欠落扱いにするか。
6. HTMLを含む既存文言を外部化する場合、HTML許可キーをどの粒度で管理するか。
7. `LOG_TEXT` を将来 `data/text/ja.js` の `logs.*` へ移すか、互換定義として `index.html` 側に残すか。
8. 敵プロファイル名と敵タイプ名を同じ `enemies.*` 配下で扱うか、`types` と `profiles` に分けるか。
9. 危険域/大還流点調査の表示名を `areas.*` に置くか、世界観・シナリオ寄りの `story.*` と分けるか。
10. 残存日本語チェックをどの段階でCIまたは手動チェックに組み込むか。

---

## 14. 次に実装すべき最小ブランチ案

### 案1: `docs/log-callsite-inventory`

- 内容
  - ログ呼び出し一覧を作成する。
  - `log` / `logKey` / `logUiKey` / `getLogText` / `LOG_TEXT` を分類する。
- 変更範囲
  - 調査ドキュメントのみ。
- 理由
  - 戦闘ログテンプレートに入る前の安全確認になる。

### 案2: `refactor/barrier-reason-id`

- 内容
  - `reason.includes('破壊')` の増殖を止めるため、バリア理由ID化を最小実装する。
- 変更範囲
  - バリア理由の正規化と表示参照の最小箇所。
- 理由
  - 日本語断片判定を早めに隔離でき、後続のログ外部化リスクを下げられる。

### 案3: `externalize/short-mission-title-lookup`

- 内容
  - ミッションタイトルを `missionId` から表示時参照する構造へ寄せる。
  - 既存 `titleJa/titleEn/title` は fallback として残す。
- 変更範囲
  - ミッションタイトル参照関数、表示箇所、必要な外部テキストキー。
- 理由
  - 達成判定は既にID中心であり、報酬/コアより小さい範囲で外部化の足場を作れる。
