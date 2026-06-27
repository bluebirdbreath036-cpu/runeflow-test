# Reward Text Field Cleanup Report
## 1. 目的
`REWARD_TABLE` に残っている表示文言系フィールドと、`data/text/ja.js` の `rewards.byId` へ移行済みの文言の対応を確認し、今後削除・維持・移設するフィールドを判断するための棚卸しです。今回は調査資料の作成のみで、実装変更は行っていません。
## 2. 調査対象
- `index.html` の `REWARD_TABLE` 80件
- `data/text/ja.js` の `rewards.byId` 80件
- `label_jp` / `label_en`
- `custom_heading_ja` / `custom_heading_en`
- `custom_effect_ja` / `custom_effect_en`
- `effect_type_v2` / `target_scope_v2` / `condition_v2` / `calc_stage_v2` / `modifier_path_v2` / `summary_group_v2`
- `notes`
## 3. 件数サマリー
| フィールド | 定義件数 | 値あり | 空欄/null | 判定 |
|---|---:|---:|---:|---|
| `label_jp` | 80 | 80 | 0 | 表示文言。`rewards.byId.*.name` に移行済み。削除候補だが fallback 参照整理後。 |
| `label_en` | 34 | 34 | 0 | 英語表示文言。件数が少なく不完全。`data/text/en.js` を作らないなら削除候補。 |
| `custom_heading_ja` | 42 | 42 | 0 | 表示文言。`rewards.byId.*.heading` に移行済み。削除候補。 |
| `custom_heading_en` | 42 | 42 | 0 | 英語表示文言。英語対応方針決定まで保留か削除候補。 |
| `custom_effect_ja` | 56 | 56 | 0 | 表示文言。`rewards.byId.*.effect` に移行済み。削除候補。 |
| `custom_effect_en` | 56 | 56 | 0 | 英語表示文言。英語対応方針決定まで保留か削除候補。 |
| `effect_type_v2` | 80 | 80 | 0 | 表示文言ではなく正規化メタ。削除前に自動生成値との一致検証が必要。 |
| `target_scope_v2` | 80 | 80 | 0 | 表示文言ではなく正規化メタ。削除前に自動生成値との一致検証が必要。 |
| `condition_v2` | 80 | 80 | 0 | 表示文言ではなく正規化メタ。削除前に自動生成値との一致検証が必要。 |
| `calc_stage_v2` | 80 | 80 | 0 | 表示文言ではなく正規化メタ。削除前に自動生成値との一致検証が必要。 |
| `modifier_path_v2` | 80 | 80 | 0 | 表示文言ではなく正規化メタ。現在参照あり。削除は別タスク。 |
| `summary_group_v2` | 80 | 80 | 0 | 表示文言ではなく正規化メタ。現在参照あり。削除は別タスク。 |
| `notes` | 61 | 49 | 12 | 内部メモ。プレイヤー表示ではない。残すなら開発メモ、消すなら仕様書/CSVへ退避。 |

## 4. `data/text/ja.js` への移行状況
- `rewards.byId.*.name`: 80 / 80 件
- `rewards.byId.*.heading`: 42 / 80 件
- `rewards.byId.*.effect`: 56 / 80 件
- `REWARD_TABLE.label_jp` と `rewards.byId.*.name` の不一致: 0 件
- `custom_heading_ja` と `rewards.byId.*.heading` の不一致: 0 件
- `custom_effect_ja` と `rewards.byId.*.effect` の不一致: 0 件

不一致はありません。

## 5. 参照状況
`REWARD_TABLE` 定義本体の中を除き、対象フィールドが参照されている箇所です。

### `label_jp`
- L11790: `const labelFallback = hasRewardObject ? (rewardOrId.label_jp || fallback) : fallback;`
- L11797: `if(rewardDef?.label_jp) return rewardDef.label_jp;`
- L11797: `if(rewardDef?.label_jp) return rewardDef.label_jp;`
- L20771: `labelJp: getRewardDisplayName(rewardDef, rewardDef?.label_jp || ''),`
- L21367: `return generated?.effectText || getRewardDisplayName(rewardDef, rewardDef?.label_jp || '') || '';`
- L21372: `const effectText = generated?.effectText || getRewardDisplayName(rewardDef, rewardDef?.label_jp || '') || '';`
- L21393: `const effect = generated?.effectText || getRewardDisplayName(rewardDef, rewardDef?.label_jp || '') || '';`
- L21477: `labelJa: String(generatedJa?.headingText || getRewardDisplayName(rewardDef, rewardDef?.label_jp || '') || item?.title || choiceId || ''),`
- L21742: `: (rewardDef?.id || rewardDef?.label_jp || null);`
- L22940: `return getRewardHeadingText(def, REWARD_TEXT_LOCALE) || getRewardDisplayHeading(def, def.custom_heading_ja || '') || getRewardDisplayName(def, def.label_jp || '') || rewardId;`
- L35570: `const fallbackTitle = escapeHtml(title || getRewardDisplayName(reward, reward?.label_jp || '') || '');`
- L37831: `title:generated?.headingText || getRewardDisplayName(def, def.label_jp || ''),`
- L37832: `sub:generated?.effectText || getRewardDisplayName(def, def.label_jp || '') || getRewardDescription(def, REWARD_TEXT_LOCALE),`
- L40090: `const label = getRewardHeadingText(rewardDef, locale) || getRewardDisplayHeading(rewardDef, rewardDef.custom_heading_ja || '') || getRewardDisplayName(rewardDef, rewardDef.label_jp`

### `label_en`
- L21478: `labelEn: String(generatedEn?.headingText || rewardDef?.label_en || item?.title || choiceId || ''),`

### `custom_heading_ja`
- L11805: `const headingFallback = hasRewardObject ? (rewardOrId.custom_heading_ja || fallback) : fallback;`
- L11812: `if(rewardDef?.custom_heading_ja) return rewardDef.custom_heading_ja;`
- L11812: `if(rewardDef?.custom_heading_ja) return rewardDef.custom_heading_ja;`
- L20772: `customHeadingJa: getRewardDisplayHeading(rewardDef, rewardDef?.custom_heading_ja || ''),`
- L21373: `const headingText = generated?.headingText || getRewardDisplayHeading(rewardDef, rewardDef?.custom_heading_ja || '') || rewardDef?.custom_heading_en || '';`
- L22940: `return getRewardHeadingText(def, REWARD_TEXT_LOCALE) || getRewardDisplayHeading(def, def.custom_heading_ja || '') || getRewardDisplayName(def, def.label_jp || '') || rewardId;`
- L40090: `const label = getRewardHeadingText(rewardDef, locale) || getRewardDisplayHeading(rewardDef, rewardDef.custom_heading_ja || '') || getRewardDisplayName(rewardDef, rewardDef.label_jp`

### `custom_heading_en`
- L20773: `customHeadingEn: rewardDef?.custom_heading_en || '',`
- L21373: `const headingText = generated?.headingText || getRewardDisplayHeading(rewardDef, rewardDef?.custom_heading_ja || '') || rewardDef?.custom_heading_en || '';`

### `custom_effect_ja`
- L11820: `const effectFallback = hasRewardObject ? (rewardOrId.custom_effect_ja || fallback) : fallback;`
- L11827: `if(rewardDef?.custom_effect_ja) return rewardDef.custom_effect_ja;`
- L11827: `if(rewardDef?.custom_effect_ja) return rewardDef.custom_effect_ja;`
- L20774: `customEffectJa: getRewardDisplayEffect(rewardDef, rewardDef?.custom_effect_ja || ''),`

### `custom_effect_en`
- L20775: `customEffectEn: rewardDef?.custom_effect_en || ''`

### `effect_type_v2`
- L19511: `effect_type_v2: effectType,`
- L19521: `meta.effect_type_v2 = 'indicator_add';`
- L19528: `meta.effect_type_v2 = 'indicator_shift';`
- L19535: `meta.effect_type_v2 = 'power_flat';`
- L19542: `meta.effect_type_v2 = 'heal_flat';`
- L19549: `meta.effect_type_v2 = target==='all' ? 'damage_dealt_pct' : 'power_pct';`
- L19556: `meta.effect_type_v2 = 'damage_dealt_pct';`
- L19564: `meta.effect_type_v2 = 'damage_taken_pct';`
- L19572: `meta.effect_type_v2 = 'cast_time_pct';`
- L19580: `meta.effect_type_v2 = 'next_draw_interval_flat';`
- L19588: `meta.effect_type_v2 = 'next_draw_interval_flat';`
- L19596: `meta.effect_type_v2 = 'interrupt_taken_pct';`
- L19604: `meta.effect_type_v2 = 'proc_buff';`
- L19612: `meta.effect_type_v2 = 'proc_buff';`
- L19620: `meta.effect_type_v2 = 'proc_buff';`
- L19628: `meta.effect_type_v2 = 'proc_buff';`
- L19636: `meta.effect_type_v2 = target==='self' ? 'interrupt_taken_flat' : 'interrupt_given_flat';`
- L19644: `meta.effect_type_v2 = 'interrupt_taken_pct';`
- L19650: `meta.effect_type_v2 = 'interrupt_taken_pct';`
- L19657: `meta.effect_type_v2 = 'interrupt_given_pct';`
- L19664: `meta.effect_type_v2 = 'interrupt_taken_pct';`
- L19671: `meta.effect_type_v2 = 'interrupt_given_pct';`
- L19679: `meta.effect_type_v2 = 'interrupt_base_flat';`
- L19686: `meta.effect_type_v2 = 'interrupt_guard_open';`
- L19693: `meta.effect_type_v2 = 'draw_interval_flat';`
- ほか 6 件

### `target_scope_v2`
- L19512: `target_scope_v2:'direct',`
- L19522: `meta.target_scope_v2 = target==='any' ? 'choice_track' : 'track';`
- L19529: `meta.target_scope_v2 = target==='any' ? 'choice_track_pair' : 'fixed_track_pair';`
- L19536: `meta.target_scope_v2 = target==='all' ? 'all' : 'track';`
- L19543: `meta.target_scope_v2 = target==='all' ? 'all' : 'track';`
- L19550: `meta.target_scope_v2 = target==='all' ? 'all' : 'track';`
- L19557: `meta.target_scope_v2 = 'condition';`
- L19565: `meta.target_scope_v2 = target==='all' ? 'all' : 'condition';`
- L19573: `meta.target_scope_v2 = ['all','quick','strike','heavy','recover'].includes(target) ? (target==='all' ? 'all' : 'track') : 'condition';`
- L19581: `meta.target_scope_v2 = 'condition';`
- L19589: `meta.target_scope_v2 = 'condition';`
- L19597: `meta.target_scope_v2 = 'condition';`
- L19605: `meta.target_scope_v2 = 'condition';`
- L19613: `meta.target_scope_v2 = 'condition';`
- L19621: `meta.target_scope_v2 = 'condition';`
- L19629: `meta.target_scope_v2 = 'condition';`
- L19637: `meta.target_scope_v2 = target==='self' ? 'self' : 'track';`
- L19645: `meta.target_scope_v2 = 'self';`
- L19651: `meta.target_scope_v2 = 'condition';`
- L19658: `meta.target_scope_v2 = 'condition';`
- L19665: `meta.target_scope_v2 = 'condition';`
- L19672: `meta.target_scope_v2 = 'track';`
- L19680: `meta.target_scope_v2 = 'all';`
- L19687: `meta.target_scope_v2 = 'self';`
- L19694: `meta.target_scope_v2 = 'system';`
- ほか 6 件

### `condition_v2`
- L19513: `condition_v2:'none',`
- L19558: `meta.condition_v2 = target;`
- L19566: `if(target!=='all') meta.condition_v2 = target;`
- L19574: `if(!['all','quick','strike','heavy','recover'].includes(target)) meta.condition_v2 = target;`
- L19582: `meta.condition_v2 = 'quick_complete';`
- L19590: `meta.condition_v2 = 'discard';`
- L19598: `meta.condition_v2 = 'next_after_discard';`
- L19606: `meta.condition_v2 = 'quick_complete';`
- L19614: `meta.condition_v2 = 'strike_complete';`
- L19622: `meta.condition_v2 = 'heavy_complete';`
- L19630: `meta.condition_v2 = 'recover_complete';`
- L19652: `meta.condition_v2 = 'heavy_casting';`
- L19659: `meta.condition_v2 = 'discard_cd';`
- L19666: `meta.condition_v2 = 'discard_cd';`
- L19709: `meta.condition_v2 = 'discard';`
- L19717: `meta.condition_v2 = 'discard';`

### `calc_stage_v2`
- L19514: `calc_stage_v2:'system',`
- L19523: `meta.calc_stage_v2 = 'indicator';`
- L19530: `meta.calc_stage_v2 = 'indicator';`
- L19537: `meta.calc_stage_v2 = 'card_power';`
- L19544: `meta.calc_stage_v2 = 'card_power';`
- L19551: `meta.calc_stage_v2 = target==='all' ? 'final_damage' : 'card_power';`
- L19559: `meta.calc_stage_v2 = 'final_damage';`
- L19567: `meta.calc_stage_v2 = 'final_damage_taken';`
- L19575: `meta.calc_stage_v2 = 'cast_time';`
- L19583: `meta.calc_stage_v2 = 'system';`
- L19591: `meta.calc_stage_v2 = 'system';`
- L19599: `meta.calc_stage_v2 = 'interrupt_receive';`
- L19607: `meta.calc_stage_v2 = 'cast_time';`
- L19615: `meta.calc_stage_v2 = 'interrupt_receive';`
- L19623: `meta.calc_stage_v2 = 'cast_time';`
- L19631: `meta.calc_stage_v2 = 'heal';`
- L19638: `meta.calc_stage_v2 = target==='self' ? 'interrupt_receive' : 'interrupt_base';`
- L19646: `meta.calc_stage_v2 = 'interrupt_receive';`
- L19653: `meta.calc_stage_v2 = 'interrupt_receive';`
- L19660: `meta.calc_stage_v2 = 'interrupt_base';`
- L19667: `meta.calc_stage_v2 = 'interrupt_receive';`
- L19673: `meta.calc_stage_v2 = 'interrupt_base';`
- L19681: `meta.calc_stage_v2 = 'interrupt_base';`
- L19688: `meta.calc_stage_v2 = 'interrupt_receive';`
- L19695: `meta.calc_stage_v2 = 'system';`
- ほか 6 件

### `modifier_path_v2`
- L19515: `modifier_path_v2:'none',`
- L19524: `meta.modifier_path_v2 = 'indicator';`
- L19531: `meta.modifier_path_v2 = 'indicator';`
- L19538: `meta.modifier_path_v2 = ´powerFlat.${target}´;`
- L19545: `meta.modifier_path_v2 = ´healFlat.${target}´;`
- L19552: `meta.modifier_path_v2 = target==='all' ? 'damageDealtPct.all' : ´powerPct.${target}´;`
- L19560: `meta.modifier_path_v2 = ´damageDealtPct.${target}´;`
- L19568: `meta.modifier_path_v2 = ´damageTakenPct.${target}´;`
- L19576: `meta.modifier_path_v2 = target==='next_after_discard' ? 'discardNextCastPct' : (target==='discard_cd' ? 'discardCdCastTimePct' : ´castTimePct.${target}´);`
- L19584: `meta.modifier_path_v2 = 'quickCompleteNextDrawIntervalFlat';`
- L19592: `meta.modifier_path_v2 = 'discardNextDrawIntervalFlat';`
- L19600: `meta.modifier_path_v2 = 'discardNextInterruptTakenPct';`
- L19608: `meta.modifier_path_v2 = 'procBuff.quickToStrikeCastTime';`
- L19616: `meta.modifier_path_v2 = 'procBuff.strikeToHeavyInterrupt';`
- L19624: `meta.modifier_path_v2 = 'procBuff.heavyToRecoverCast';`
- L19632: `meta.modifier_path_v2 = 'procBuff.recoverToQuick';`
- L19639: `meta.modifier_path_v2 = target==='self' ? 'interruptTakenFlat.all' : ´interruptGivenFlat.${target}´;`
- L19647: `meta.modifier_path_v2 = 'interruptTakenPct.all';`
- L19654: `meta.modifier_path_v2 = 'interruptTakenPct.heavy';`
- L19661: `meta.modifier_path_v2 = 'discardCdInterruptGivenPct';`
- L19668: `meta.modifier_path_v2 = 'discardCdInterruptTakenPct';`
- L19674: `meta.modifier_path_v2 = ´interruptGivenPct.${target}´;`
- L19682: `meta.modifier_path_v2 = 'interruptGivenFlat.all';`
- L19689: `meta.modifier_path_v2 = 'interruptGuardOpen';`
- L19696: `meta.modifier_path_v2 = 'drawIntervalFlat';`
- ほか 7 件

### `summary_group_v2`
- L19516: `summary_group_v2:'system'`
- L19525: `meta.summary_group_v2 = 'indicator';`
- L19532: `meta.summary_group_v2 = 'indicator';`
- L19539: `meta.summary_group_v2 = 'power';`
- L19546: `meta.summary_group_v2 = 'heal';`
- L19553: `meta.summary_group_v2 = 'power';`
- L19561: `meta.summary_group_v2 = 'power';`
- L19569: `meta.summary_group_v2 = 'defense';`
- L19577: `meta.summary_group_v2 = 'tempo';`
- L19585: `meta.summary_group_v2 = 'tempo';`
- L19593: `meta.summary_group_v2 = 'tempo';`
- L19601: `meta.summary_group_v2 = 'defense';`
- L19609: `meta.summary_group_v2 = 'tempo';`
- L19617: `meta.summary_group_v2 = 'defense';`
- L19625: `meta.summary_group_v2 = 'heal';`
- L19633: `meta.summary_group_v2 = 'heal';`
- L19640: `meta.summary_group_v2 = target==='self' ? 'defense' : 'interrupt';`
- L19648: `meta.summary_group_v2 = 'defense';`
- L19655: `meta.summary_group_v2 = 'defense';`
- L19662: `meta.summary_group_v2 = 'interrupt';`
- L19669: `meta.summary_group_v2 = 'defense';`
- L19675: `meta.summary_group_v2 = 'interrupt';`
- L19683: `meta.summary_group_v2 = 'interrupt';`
- L19690: `meta.summary_group_v2 = 'interrupt';`
- L19697: `meta.summary_group_v2 = 'tempo';`
- ほか 8 件

### `notes`
- L11855: `// reflected in the spec/handoff notes as well, because many UI strings and`
- L12208: `const noteJa = src.noteJa || src.note || src.notes || '';`
- L25097: `notes: [],`
- L25235: `bridge.notes = [];`
- L25380: `bridge.notes.push("conditionalOwned.damageDealtPct.(strike/heavy/recover) は compat cache 側へ lossless に反映していない");`
- L25386: `bridge.notes.push("conditionalOwned.damageTakenPct.(strike/heavy/recover) は compat cache 側へ lossless に反映していない");`
- L25392: `bridge.notes.push("conditionalOwned.castTimePct.(strike/heavy/recover) は compat cache 側へ lossless に反映していない");`
- L25398: `bridge.notes.push("conditionalOwned.interruptTakenPct.(strike/heavy/recover) は compat cache 側へ lossless に反映していない");`
- L38185: `// wide. Keep core-boss instant activation presentation in sync with v117 notes.`

## 6. フィールド別の推奨対応
### 6.1 すぐ整理候補
- `label_en` / `custom_heading_en` / `custom_effect_en`: `data/text/en.js` が未作成で、件数も不完全です。英語対応を当面しないなら削除候補です。英語対応するなら `data/text/en.js` へ移設してから削除します。
- `notes`: プレイヤー表示ではない内部メモです。ゲーム定義から消すなら、必要なものだけ `docs/dev/reward_text_field_inventory.csv` または仕様資料へ退避します。

### 6.2 fallback整理後に削除候補
- `label_jp`: 全80件が `rewards.byId.*.name` に移行済みです。ただし helper fallback と一部表示処理で参照が残るため、先に `getRewardDisplayName(..., rewardDef?.label_jp || "")` などを `getRewardDisplayName(..., "")` へ整理します。
- `custom_heading_ja`: 42件が `rewards.byId.*.heading` に移行済みです。fallback参照整理後に削除候補です。
- `custom_effect_ja`: 56件が `rewards.byId.*.effect` に移行済みです。fallback参照整理後に削除候補です。

### 6.3 今回は削除しない
- `*_v2`: 表示文言ではなく、報酬正規化・分析・詳細表示のメタデータです。`summary_group_v2` / `modifier_path_v2` は現行コードで参照があります。削除する場合は、`buildRewardMetaV2(rewardDef)` の生成結果と定義値が完全一致することを検証し、参照側を生成メタへ統一してからにします。

## 7. 推奨する実装順
1. `reward_text_field_inventory.csv` を同時にコミットし、現状スナップショットを残す。
2. `label_en` / `custom_heading_en` / `custom_effect_en` の方針を決める。現時点では削除寄り。
3. `notes` を削除するか、開発資料へ退避してから削除する。
4. `label_jp` / `custom_heading_ja` / `custom_effect_ja` の direct fallback 参照を `data/text/ja.js` 正本へ寄せる。
5. `REWARD_TABLE` から表示文言フィールドを削除する。
6. `*_v2` は別タスクで、生成メタとの一致検証スクリプトを作ってから判断する。

## 8. 次回作業案
### 案A: 安全な cleanup
`label_en` / `custom_heading_en` / `custom_effect_en` と空欄/内部メモの整理を先に行う。日本語表示には影響しにくいです。

### 案B: 日本語表示フィールド削除準備
helper fallback を `data/text/ja.js` 正本に寄せ、`label_jp` / `custom_heading_ja` / `custom_effect_ja` を削除できる状態にする。

### 案C: v2メタ検証
`REWARD_TABLE` の `*_v2` と `buildRewardMetaV2(rewardDef)` の生成結果を比較し、v2フィールドを定義から消せるか判定する。
