# 表示文字列とゲームロジック依存関係 調査レポート

## 1. 調査概要

### 調査したファイル

- `index.html`
  - 報酬定義、報酬表示生成、報酬抽選/適用、取得履歴、コア、敵/エリア、ミッション、ログ、セーブ/進行管理まわりを調査した。
- `data/text/ja.js`
  - 既存外部化済みテキストの範囲を確認した。
- `docs/dev/text_externalization_plan.md`
  - 既存の外部化方針を確認し、表示専用テキストとロジック関与テキストを分けて調査した。

### 調査した範囲

- 報酬
  - `REWARD_TABLE`
  - `REWARD_HEADING_TEXT`
  - `REWARD_EFFECT_TEXT`
  - 報酬テキスト生成関数
  - 報酬取得履歴/ラン集計/抽選/適用処理
- コア
  - `CORE_THEMES`
  - `THEME_TEXT`
  - `CORE_SKILL_META`
  - コア能力テキスト、コア強化/拡張/覚醒/残響/昇華表示
  - コア能力適用処理
- 敵 / エリア
  - `ENEMY_TYPE_TEXT`
  - `ENEMY_PROFILE_LIBRARY`
  - `AREA_DEFS`
  - `MASTERY_DEFS` / `FINAL_GATE_DEF` 派生領域
  - エリア解放、進行保存、戦闘開始表示生成
- ミッション / リザルト
  - `SHORT_MISSION_DEFS`
  - `ui.mission`
  - ラン最終リザルト、取得履歴、実績カード表示まわり
- ログ
  - `LOG_TEXT`
  - `logKey` / `logUiKey` / `log` 呼び出し
  - 戦闘中の動的ログ、システムログ、敵行動ログ

### 実装変更について

- 今回は調査のみ。
- `index.html` は変更していない。
- `data/text/ja.js` は変更していない。
- CSS、戦闘処理、セーブデータ構造、`assets/` 配下も変更していない。
- 新規作成したファイルは本レポート `docs/dev/text_logic_dependency_report.md` のみ。

## 2. 安全に外部化できそうな領域

### 2.1 既存外部化済みの探索手記 / シナリオ / ヘルプ / 共通UI

`data/text/ja.js` は `journalEntries`、`story`、`ui`、`help` を `RUNEFLOW_TEXT_JA` として公開している。これらは現状、主に表示参照の正本として扱われているため、同じ構造を壊さずに追加する方針は妥当。

推奨キー構造例：

```js
text.ui.result.fixedLabels.win
text.ui.result.fixedLabels.defeat
text.ui.history.empty
text.ui.systemLog.clear
```

理由：

- 既存構造が `journalEntries` / `story` / `ui` / `help` に分離されている。
- 追加する場合も `ui` 配下に「表示専用の固定ラベル」として置ける。
- ゲームデータ定義のIDや効果値に触らずに進められる。

### 2.2 リザルト固定見出し / 固定ラベル

ラン最終リザルトや取得履歴の多くは、数値やIDから表示用行を組み立てる処理になっている。固定見出し、空表示、セクション名は表示専用として切り出しやすい。

推奨キー構造例：

```js
text.ui.runResult.title
text.ui.runResult.sections.overview
text.ui.runResult.sections.rewards
text.ui.runResult.sections.cores
text.ui.runResult.metrics.battles
text.ui.runResult.metrics.duration
text.ui.rewardHistory.empty
```

理由：

- 取得履歴の正本は `rewardId` / `acquiredRewardOrder` / `rewardSummary[].id` であり、表示ラベルは後段で `getRewardHistoryLabel()` から生成される。
- 表示用の見出し・単位・空欄文言は、IDや効果処理に直接使われていない可能性が高い。

注意：

- 行ラベルが `label` として集計オブジェクトに入っている箇所は、表示専用でもテンプレート化対象として扱う。
- `label` をキーに再集計している箇所がないかは、外部化する個別範囲ごとに再確認する。

### 2.3 ミッション固定ラベル

`ui.mission` 相当の固定ラベルは `getUiText('mission...')` 経由で表示に使われている。これは比較的安全。

推奨キー構造例：

```js
text.ui.mission.label
text.ui.mission.statusProgress
text.ui.mission.statusComplete
text.ui.mission.rewardPrefix
text.ui.mission.resultApplied
```

理由：

- ミッション達成判定は `SHORT_MISSION_DEFS[].id` と `getProgress` 関数で行われ、固定ラベル自体は達成判定に使われていない。
- `mission.logComplete` はテンプレートだが、`title` を埋め込む表示生成であり、判定条件ではない。

### 2.4 報酬レアリティの「表示名」

`rarity` 自体は `common` / `rare` / `unique` / `legend` / `core_special` のような内部キーとしてCSSクラス、抽選、表示ランクに使われるため外部化不可。ただし、画面に出す「Common / Rare 相当の表示名」だけなら外部化可能。

推奨キー構造例：

```js
text.rewards.rarity.common
text.rewards.rarity.rare
text.rewards.rarity.unique
text.rewards.rarity.legend
text.rewards.rarity.core_special
```

理由：

- 外部化対象は `rarity` キーそのものではなく、`getRewardDisplayRarityLabel()` が返す表示ラベルに限定する。
- CSSクラス生成は `rarity-${key}` 系の内部キーに依存しているため、キーは変更しない。

## 3. 注意が必要な領域

### 3.1 報酬名 / 報酬効果文

`REWARD_TABLE` には `id`、`effect_type`、`target`、`category`、`rarity`、`primary_track`、`secondary_track`、`custom_effect_ja`、`custom_heading_ja` などが混在している。

関係する主な処理：

- `getRewardDef(rewardId)` による報酬ID参照
- `normalizeRewardForText()` / `buildRewardTextParts()` / `getRewardGeneratedText()` による表示生成
- 報酬抽選時の `rarity` / `availability` / `category` 参照
- 報酬適用時の `effect_type` / `target` / `value_main` / `value_sub` 参照
- 取得履歴の `run.acquiredRewards` / `run.acquiredRewardOrder` / `run.rewardSummary[].id` 参照

外部化前に確認すべきこと：

- `label_jp` / `custom_effect_ja` / `custom_heading_ja` を完全に表示専用として扱えるか。
- `custom_effect_ja` が `buildRewardTextParts()` 非対応時のフォールバックになっているため、外部化後も日本語フォールバックを維持するか。
- `category` / `rarity` は表示名ではなく内部分類キーとして使われているため、翻訳対象にしない。
- `effect_type` / `target` / `primary_track` / `secondary_track` は効果適用と表示生成の両方に使われる内部キーなので、外部化対象にしない。

### 3.2 コア名 / コア効果文

`CORE_SKILL_META` は `quick1` などのスキルIDをキーにし、`label`、`cardId`、`branch`、`track`、`tier`、`abilities` を持つ。`label` は表示名に見えるが、同じ定義内に能力適用に必要な内部キーが密結合している。

関係する主な処理：

- `getCoreSkillMeta(skillId)`
- `getCoreSkillIdByBranchTier(branch, tier)`
- `getSelectedCoreSkillDefs(actor)`
- `recomputeActorCoreDerivedModifiers(actor)`
- `applyPlayerStateCoreSpecialAbility(core, def, ability)`
- コア取得/強化/覚醒/拡張の表示生成

外部化前に確認すべきこと：

- `CORE_SKILL_META[].label` がロジック条件に使われていないか、対象範囲ごとに確認する。
- `branch` / `track` / `tier` / `abilities[].key` は内部IDとして固定する。
- コア効果文は `CORE_ABILITY_TEXT` と能力キーから生成する方式を優先し、`label` 依存を増やさない。
- 「コア残響」「コア昇華」は報酬として `category` / `secondary_track` / `effect_type` と絡むため、報酬テキスト外部化と同時に扱うと危険。

### 3.3 敵名 / 敵タイプ名 / エリア名

敵とエリアは表示名よりも内部キーの利用が進んでいるが、表示名が定義内に混在している。

関係する主な処理：

- `ENEMY_TYPE_TEXT[enemyType]` から敵タイプ表示名を生成
- `AREA_DEFS[areaKey]` / `CORE_THEMES[].key` によるエリア定義
- `metaProgress.areaProgress[themeKey]` / `coreUnlocks[themeKey]` / `unlockedAreaKeys[]` による進行保存
- `getAreaLabel(areaKey)` / `getEnemyTypeLabel(enemyType)` / `buildEncounterDisplayLabels()` による表示名生成

外部化前に確認すべきこと：

- `CORE_THEMES[].label` は `AREA_DEFS` の `label: ${theme.label}エリア` 生成にも使われるため、外部化するなら `AREA_DEFS.label` の扱いを整理する。
- エリア進行は `themeKey` / `areaKey` が正本なので、表示名は保存しない。
- `buildEncounterDisplayLabels()` は `areaLabel` / `enemyTypeName` を戦闘表示向けに保持しているため、保存や履歴に混じる場合は表示スナップショットか内部IDかを区別する。

### 3.4 ログ文言

ログは `LOG_TEXT` に一部テンプレート化済みだが、`log()` に直接日本語文字列を渡す箇所や、動的に文を組み立てる箇所が残っている可能性が高い。

関係する主な処理：

- `getLogText(key, params, locale)`
- `logKey(...)`
- `logUiKey(...)`
- `presentation.emit(...)`
- 戦闘イベント、敵行動、報酬選択、ミッション達成、エリア遷移

外部化前に確認すべきこと：

- ログは「保存対象の履歴」なのか「現在表示のみ」なのかを分類する。
- ログ本文を保存している場合、外部化後に過去ログの言語が固定される可能性がある。
- 動的文言は `{actor}`、`{card}`、`{damage}`、`{amount}`、`{target}`、`{reason}` などのテンプレートへ分離する。
- `getBarrierReasonLabel(reason)` は `reason.includes('破壊')` で日本語文字列を条件判定しているため、優先してID化する。

## 4. 表示文字列がロジックに使われている可能性がある箇所

| 危険度 | 該当箇所 | 文字列またはフィールド名 | 使われ方 | コメント |
| --- | --- | --- | --- | --- |
| 高 | `getBarrierReasonLabel(reason)` | `reason.includes('破壊')` | 日本語断片で分岐し、バリア理由ラベルを選択している | `reason` は `broken` / `expired` などの内部IDに分離すべき。ログ/表示文言を変更すると表示分類が壊れる可能性がある。 |
| 高 | `REWARD_TABLE[].id` | 報酬ID | `run.acquiredRewards[rewardId]`、`acquiredRewardOrder.includes(rewardId)`、`getRewardDef(rewardId)` で使用 | 既に内部IDとして機能しているため、外部化・翻訳対象にしない。 |
| 高 | `REWARD_TABLE[].effect_type` / `target` / `category` / `rarity` | 報酬内部分類 | 抽選、適用、表示ランク、CSSクラス、履歴分類で使用 | 表示名ではなく内部キー。特に `category === 'technique'`、`effect_type === 'core_unique_reward'` などの分岐がある。 |
| 高 | `CORE_SKILL_META` のオブジェクトキー、`branch`、`track`、`tier`、`abilities[].type/key` | コア内部ID/能力ID | コア取得、能力適用、派生補正再計算に使用 | `label` だけ外部化する場合も同じ定義内なので誤変更に注意。 |
| 高 | `CORE_THEMES[].key` / `AREA_DEFS` キー | エリア/コア系統ID | エリア解放、進行保存、コア解放、エリア表示生成に使用 | `knife` / `sword` などは表示名ではなく保存キー。 |
| 高 | `metaProgress.areaProgress[themeKey]` / `coreUnlocks[themeKey]` / `unlockedAreaKeys[]` | エリア進行ID | `localStorage` 保存対象 | エリア表示名ではなく内部IDが保存されている。キー変更はセーブ互換性に影響する。 |
| 中 | `CORE_THEMES[].label` | `風`、`鋼` など | `AREA_DEFS.label` 生成、エリア名表示、コア名表示の元になっている | 現状は主に表示用だが、定義生成に使われるため、外部化前に `label` を表示専用へ切り離すのが安全。 |
| 中 | `ENEMY_TYPE_TEXT` | 敵タイプ表示名 | `getEnemyTypeLabel()` で表示生成 | 内部IDは `enemyType`。表示名自体は安全寄りだが、`enemyTypeName` として戦闘表示スナップショットに入るため保存範囲を確認する。 |
| 中 | `AREA_DEFS[].label` | エリア表示名 | エリア選択や戦闘開始前の表示に使用 | 進行判定は `areaKey` だが、`label` フィールドが残る。外部化時は `getAreaLabel()` 集約が望ましい。 |
| 中 | `SHORT_MISSION_DEFS[].titleJa/titleEn/title` | バトルミッション文言 | `cloneShortMissionForState()` と `startShortMissionForBattle()` で `game.shortMission` にコピー | 達成判定は `id` / `getProgress` だが、タイトルが状態にコピーされる。保存されるなら言語固定の可能性あり。 |
| 中 | `LOG_TEXT` と直接 `log()` 文字列 | ログ文言 | 戦闘・報酬・ミッション・システム表示 | 一部はテンプレート化済み。一括外部化ではなく、イベントIDと表示テンプレートを分ける必要あり。 |
| 低 | `REWARD_TABLE[].label_jp` | 報酬名相当 | 主にフォールバック表示 | 調査範囲では直接条件分岐の主役ではないが、フォールバックとして重要。外部化後も欠落時のフォールバックを残す。 |
| 低 | `REWARD_TABLE[].custom_effect_ja` / `custom_heading_ja` | 報酬効果文/見出し | `getRewardGeneratedText()` の表示フォールバック | 表示専用寄り。ただし構造化生成非対応時に使われるため、キー欠落時の挙動を定義する。 |
| 低 | `CORE_SKILL_META[].label` | コア表示名 | 表示で参照 | 調査範囲では能力適用キーではないが、同一メタ定義内のため外部化時は `coreSkillText[skillId].label` などへ分離する。 |

## 5. 内部IDが確認できた領域

### 5.1 報酬ID

- `REWARD_TABLE[].id`
- `getRewardDef(rewardId)` の引数
- `run.acquiredRewards[rewardId]`
- `run.acquiredRewardOrder[]`
- `run.rewardSummary[].id`

外部化時の正本にできるID例：

```js
text.rewards.byId.ind_quick_p2.name
text.rewards.byId.ind_quick_p2.effect
text.rewards.byId.legend_hp_damage_guard.name
```

### 5.2 コアID

- `CORE_SKILL_META` のキー
  - 例：`quick1`、`quick2`、`quick3`、`quick1b` など
- `branch`
  - 例：`knife`、`lightning`、`sword`、`ice`、`hammer`、`fire`、`heal`、`barrier`
- `track` / `cardId`
  - 例：`quick`、`strike`、`heavy`、`recover`
- `tier`
  - 例：`1`、`2`、`3`
- `abilities[].key`
  - 例：`quick_return_chance`、`shock_on_quick` など

外部化時の正本にできるID例：

```js
text.cores.skills.quick1.label
text.cores.skills.quick1.effectLines
text.cores.branches.knife.name
text.cores.levels.lv1
```

### 5.3 敵ID / 敵タイプID

- `enemyType`
  - 例：`balanced`、`quick`、`heavy`、`knife`、`hammer`、`heal`、`fire`、`ice`、`lightning`、`barrier`、`final_gate`、`sword`、`gladiator`、`sorcerer`、`priest`
- `ENEMY_PROFILE_LIBRARY` のグループ/キー
  - `base` 配下の `knife` など
  - `key:'knife_base'` などのプロファイルキー

外部化時の正本にできるID例：

```js
text.enemies.types.balanced.name
text.enemies.types.final_gate.name
text.enemies.profiles.knife_base.note
```

### 5.4 エリアID

- `AREA_DEFS` のキー
  - `tutorial`
  - `CORE_THEMES[].key` 由来の基本エリア
  - `MASTERY_DEFS[].areaKey` 由来の危険域
  - `FINAL_GATE_DEF.areaKey` 由来の大還流点調査
- `areaKey`
- `themeKey`
- `unlockedAreaKeys[]`
- `areaProgress[themeKey]`
- `masteryProgress[masteryKey]`

外部化時の正本にできるID例：

```js
text.areas.byId.knife.name
text.areas.byId.knife.desc
text.areas.byId.tutorial.name
text.areas.mastery.byId.<masteryKey>.name
text.areas.finalGate.name
```

### 5.5 ミッションID

- `SHORT_MISSION_DEFS[].id`
  - 例：`clean_strike_3`、`heavy_complete_3`、`enemy_cast_break_2`、`recover_complete_5` など
- `game.shortMission.id`

外部化時の正本にできるID例：

```js
text.missions.short.clean_strike_3.title
text.missions.short.heavy_complete_3.title
```

### 5.6 ログID

- `LOG_TEXT` のキー
  - 例：`comboSuccessQuickStrike`、`battleStart`、`resultVictory` など
- `logKey(key, params)` / `logUiKey(key, params)` のキー
- `presentation.emit(eventName, payload)` のイベント名
  - 例：`reward.offered`、`reward.picked`、`battle.end_win` など

外部化時の正本にできるID例：

```js
text.logs.battle.battleStart
text.logs.combo.comboSuccessQuickStrike
text.logs.enemy.enemyHeavyPunish
text.logs.reward.rewardPicked
```

## 6. 内部IDが不足している可能性がある領域

### 6.1 バリア理由

現状、`reason.includes('破壊')` で日本語断片に依存している箇所がある。

追加すべきID案：

```js
reasonId: 'broken'
reasonId: 'expired'
```

推奨：

- 表示文を `reasonText`、判定用を `reasonId` に分ける。
- `getBarrierReasonLabel(reasonId)` はIDだけを見るようにする。

### 6.2 ログイベントの一部

`LOG_TEXT` でキー化済みのものと、直接文字列/組み立てのものが混在している可能性がある。

追加すべきID案：

```js
logEventId: 'card.draw'
logEventId: 'card.discard'
logEventId: 'card.destroy'
logEventId: 'damage.apply'
logEventId: 'heal.apply'
logEventId: 'interrupt.apply'
logEventId: 'enemy.action.reserve'
logEventId: 'enemy.action.cast'
```

推奨：

- `log(text)` へ完成文を渡す経路を段階的に `logKey(eventId, params)` へ寄せる。
- ただし戦闘処理には触れず、まずログ呼び出し一覧を別レポート化するのが安全。

### 6.3 コア表示名

`CORE_SKILL_META[].label` は `quick1` などのスキルIDに従属しているが、コア名、レベル表記、枝名が1つの文字列に結合済み。

追加すべきID/構造案：

```js
coreSkillId: 'quick1'
branchId: 'knife'
tier: 1
text.cores.branches.knife.name = '風'
text.cores.levelLabel = 'Lv{level}'
```

推奨：

- `label:'風のコア Lv1'` を直接外部化するより、`branchId` + `tier` から表示テンプレートを生成する。
- 固有の例外名が必要になった場合だけ `text.cores.skills.quick1.labelOverride` を追加する。

### 6.4 報酬効果文

報酬は `custom_effect_ja` と構造化生成が混在している。IDは十分にあるが、効果文テンプレートの粒度が不足している可能性がある。

追加すべき構造案：

```js
text.rewards.effects.indicator_add = '{track}構成値{value}'
text.rewards.effects.damage_percent = '{track}威力{percent}'
text.rewards.effects.core_echo = 'コア残響：{branch}'
```

推奨：

- まず `custom_effect_ja` 依存の報酬を一覧化する。
- 構造化生成できるものは `effect_type` + `target` + `value_*` からテンプレート化する。
- 固有文が必要な報酬だけ `text.rewards.byId[rewardId].effect` を持たせる。

### 6.5 ミッションタイトル

`SHORT_MISSION_DEFS` は `id` を持つが、`titleJa/titleEn` が `game.shortMission` にコピーされる。

追加すべき構造案：

```js
text.missions.short.clean_strike_3.title = '妨害されずにStrikeを3回完了する'
```

推奨：

- セーブ対象に `titleJa/titleEn/title` を残すか、`id` から表示時に引き直すかを決める。
- 互換性維持のため、既存セーブにタイトルがあっても `id` 優先にする移行方針が安全。

## 7. 外部化の推奨順

安全度の高い順に、以下の作業単位を推奨する。

1. **リザルト固定見出し / 実績カード固定見出し**
   - 対象：ラン最終リザルト、取得履歴、実績カードの固定ラベル。
   - 理由：ID/数値の正本に触らず表示ラベルのみを移せる。

2. **ミッション固定ラベル**
   - 対象：`ui.mission` 相当の `label`、`status`、`rewardPrefix`、`result...`。
   - 理由：達成判定は `SHORT_MISSION_DEFS[].id` と `getProgress` 側にある。

3. **ミッションタイトル**
   - 対象：`SHORT_MISSION_DEFS[].titleJa/titleEn`。
   - 理由：ミッションIDがあるため外部化可能。ただし `game.shortMission` へコピーされるため、表示時参照方式を先に決める。

4. **報酬レアリティ表示名 / 報酬タイプ表示名**
   - 対象：`common` などの内部キーに対応する表示ラベル。
   - 理由：内部キーは維持し、表示名だけ移せる。

5. **報酬表示テキスト**
   - 対象：`label_jp`、`custom_heading_ja`、`custom_effect_ja`。
   - 理由：報酬IDがあるが、構造化生成とフォールバックが混在するため段階的に進める。

6. **コア表示テキスト**
   - 対象：`CORE_SKILL_META[].label`、枝名、レベル表記、コア効果文。
   - 理由：内部IDはあるが、能力定義と同じオブジェクトに表示名が入っているため、ID分離を確認してから進める。

7. **敵 / エリア表示テキスト**
   - 対象：`ENEMY_TYPE_TEXT`、`THEME_TEXT`、`AREA_DEFS[].label`、危険域/大還流点表示名。
   - 理由：進行保存はID中心だが、表示スナップショットに名前が入る経路があるため慎重に進める。

8. **戦闘ログテンプレート**
   - 対象：戦闘ログ、敵行動ログ、ダメージ/回復/妨害/破壊/ドロー/廃棄ログ。
   - 理由：動的文言が多く、イベントIDとテンプレートの分離が必要。

9. **システムログテンプレート**
   - 対象：エリア遷移、保存/リセット、報酬選択、ミッション完了、通知ログ。
   - 理由：`LOG_TEXT` / `ui` / 直接 `log()` が混在している可能性があり、一覧化してからが安全。

## 8. Codex次回作業案

### 推奨ブランチ名

```text
externalize/result-fixed-labels
```

### 対象範囲

- ラン最終リザルトの固定見出し。
- 取得履歴/システム表示の空表示・固定ラベル。
- 実績カード見出しの固定ラベル。

### 作業条件

- `index.html` のロジック分岐、報酬適用、戦闘処理、セーブ構造には触れない。
- `data/text/ja.js` には `ui.runResult` / `ui.rewardHistory` など、表示専用キーだけを追加する。
- 既存日本語文言を `getText(..., fallback)` または既存ヘルパーの fallback として残す。
- 報酬名、コア名、敵名、エリア名、ログ本文は次回範囲に含めない。

### 次点の安全ブランチ案

```text
externalize/mission-fixed-labels
```

対象：

- `ui.mission` の固定ラベル整理。
- `SHORT_MISSION_DEFS[].titleJa/titleEn` は含めない。

理由：

- 達成判定に関わる `getProgress` とミッションIDに触れず、表示固定ラベルだけを移せるため。
