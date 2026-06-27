# 報酬テキスト依存一覧

## 1. 調査概要

### 調査したファイル

- `index.html`
  - `REWARD_TABLE`
  - `REWARD_HEADING_TEXT`
  - `REWARD_EFFECT_TEXT`
  - `getRewardDef(...)`
  - `normalizeRewardForText(...)`
  - `buildRewardTextParts(...)`
  - `getRewardGeneratedText(...)`
  - 報酬候補表示、取得履歴、ラン最終リザルトの表示参照
- `data/text/ja.js`
  - 既存の外部化済み `ui.*` / `missions.short` などと、今後追加する `rewards.*` の置き場を確認。
- `docs/dev/text_externalization_plan.md`
- `docs/dev/text_logic_dependency_report.md`
- `docs/dev/text_externalization_architecture.md`

### 調査した範囲

- `REWARD_TABLE` に含まれる 80 件の報酬定義。
- 表示文言フィールド：`label_jp` / `custom_heading_ja` / `custom_heading_en` / `custom_effect_ja` / `custom_effect_en`。
- 内部キー：`id` / `effect_type` / `target` / `category` / `rarity` / `availability` / `primary_track` / `secondary_track` / `effect_type_v2` / `summary_group_v2` など。
- 報酬表示生成経路：`normalizeRewardForText(...)` → `buildRewardTextParts(...)` → `getRewardGeneratedText(...)` → 各UI表示。

### 実装変更について

- 今回は調査ドキュメント作成のみ。
- `index.html` は変更していない。
- `data/text/ja.js` は変更していない。
- CSS、戦闘処理、報酬抽選/適用処理、セーブデータ構造、`assets/` 配下も変更していない。

## 2. 報酬テキスト構造の現状

### 2.1 `REWARD_TABLE` の表示文言フィールド

`REWARD_TABLE` は報酬の内部データと表示用文言が同じオブジェクトに混在している。

確認できた件数：

| 項目 | 件数 |
|---|---:|
| 報酬定義総数 | 80 |
| `label_jp` を持つ報酬 | 80 |
| `custom_heading_ja` を持つ報酬 | 42 |
| `custom_effect_ja` を持つ報酬 | 56 |
| `buildRewardTextParts(...)` が対応済みの effect_type | 49 |
| `custom_effect_ja` / fallback 依存が中心の報酬 | 31 |

表示文言フィールドの役割：

- `label_jp`
  - 報酬名相当。
  - `getRewardGeneratedText(...)` が構造化生成できない時や、表示fallbackとして参照される。
  - 調査範囲では、報酬適用や抽選の判定キーとしては使われていない。
- `custom_heading_ja`
  - 報酬カードの見出し相当。
  - `getRewardHeadingText(...)` で最優先される。
  - コア残響/昇華、Legend、Technique、条件付き報酬などで重要。
- `custom_effect_ja`
  - 報酬効果文の固有文/フォールバック相当。
  - `buildRewardTextParts(...)` が成功する場合は構造化生成結果が優先され、失敗または非対応の場合に使われる。
  - Core Special、コア残響/昇華、複合Legend、Technique、Stable系では主表示として重要。

### 2.2 `REWARD_HEADING_TEXT`

`REWARD_HEADING_TEXT` は、`effect_type` から見出しカテゴリを生成するための辞書である。

例：

- `heading_indicator_gain` → `構成値増加`
- `heading_power_up` → `威力`
- `heading_damage_reduction` → `被ダメージ`
- `heading_core_awaken` → `コア覚醒`

`custom_heading_ja` がある場合は、`REWARD_HEADING_TEXT` よりも `custom_heading_ja` が優先される。

外部化方針：

- `REWARD_HEADING_TEXT` は `text.rewards.headings.*` に移しやすい。
- ただし、`custom_heading_ja` を持つ報酬は `text.rewards.byId[rewardId].heading` を優先する方が安全。

### 2.3 `REWARD_EFFECT_TEXT`

`REWARD_EFFECT_TEXT` は、`buildRewardTextParts(...)` 内の構造化生成で使われる断片テキスト群である。

例：

- `powerLabel`
- `damageLabel`
- `damageTakenLabel`
- `drawIntervalLabel`
- `coreAwakenEffect`
- `coreExpandEffect`
- `coreLevelUpEffect`

外部化方針：

- これは `text.rewards.effects.*` または `text.rewards.fragments.*` へ移しやすい。
- ただし、`buildRewardTextParts(...)` 内にはまだ日本語リテラルが残っているため、`REWARD_EFFECT_TEXT` だけ移しても完全な外部化にはならない。

### 2.4 報酬表示生成関数の関係

現在の主な流れ：

```text
REWARD_TABLE[rewardId]
↓
normalizeRewardForText(rewardDef)
↓
getRewardHeadingText(normalized)
↓
buildRewardTextParts(normalized)
↓
getRewardGeneratedText(rewardDef)
↓
報酬候補 / 取得履歴 / ラン最終リザルト / デバッグ表示
```

重要な点：

- `id` は `getRewardDef(rewardId)`、取得済み判定、報酬履歴、ラン集計の正本。
- `effect_type` / `target` / `category` / `rarity` / `primary_track` / `secondary_track` は内部キー。
- `label_jp` / `custom_heading_ja` / `custom_effect_ja` は表示用またはfallback用。
- Core Echo / Core Ascension は履歴表示で `headingText / effectText` を両方使う特殊処理がある。

### 2.5 表示経路別の注意

| 表示箇所 | 主な参照 | 注意 |
|---|---|---|
| 報酬候補カード | `getRewardGeneratedText(...)` | 構造化生成成功時は `custom_effect_ja` より生成結果が優先される。 |
| 取得履歴 | `getRewardHistoryLabel(...)` | Core Echo / Ascension は見出しと効果文を `/` で併記する特殊処理あり。 |
| ラン最終リザルト | `getRewardGeneratedText(...)` 系 | `rewardId` と取得順序が正本。表示テキストだけ外部化する。 |
| デバッグ/詳細表示 | `getRewardDebugLabel(...)` | 見出しと効果文を組み合わせる。 |

## 3. 報酬一覧

| rewardId | label_jp | custom_heading_ja | custom_effect_ja | effect_type | target | category | rarity | primary/secondary | 構造化生成 | 固有文 | 難度 | 注意 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ind_quick_p2 | クイック構成値+2 |  | クイック構成値+2 / 補充間隔-0.02秒 | `indicator_add` | `quick` | `indicator` | `common` | `quick` / `none` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| ind_strike_p2 | ストライク構成値+2 |  | ストライク構成値+2 / 最大HP+4 | `indicator_add` | `strike` | `indicator` | `common` | `strike` / `none` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| ind_heavy_p2 | ヘビー構成値+2 |  | ヘビー構成値+2 / 被妨害時間-6% | `indicator_add` | `heavy` | `indicator` | `common` | `heavy` / `none` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| ind_recover_p2 | リカバー構成値+2 |  | リカバー構成値+2 / 被ダメージ-4% | `indicator_add` | `recover` | `indicator` | `common` | `recover` / `none` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| ind_quick_p3 | クイック構成値+3 |  | クイック構成値+3 / 補充間隔-0.03秒 | `indicator_add` | `quick` | `indicator` | `rare` | `quick` / `none` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| ind_strike_p3 | ストライク構成値+3 |  | ストライク構成値+3 / 最大HP+6 | `indicator_add` | `strike` | `indicator` | `rare` | `strike` / `none` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| ind_heavy_p3 | ヘビー構成値+3 |  | ヘビー構成値+3 / 被妨害時間-9% | `indicator_add` | `heavy` | `indicator` | `rare` | `heavy` / `none` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| ind_recover_p3 | リカバー構成値+3 |  | リカバー構成値+3 / 被ダメージ-6% | `indicator_add` | `recover` | `indicator` | `rare` | `recover` / `none` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| ind_all_p1 | 4系統の構成値+1 |  |  | `indicator_add` | `all` | `indicator` | `common` | `all` / `none` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| ind_all_p2 | 4系統の構成値+2 |  |  | `indicator_add` | `all` | `indicator` | `rare` | `all` / `none` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| pow_quick_add1 | クイック基礎威力+1 | クイック基礎威力 |  | `power_add` | `quick` | `instant` | `unique` | `quick` / `none` | はい | 見出しのみ候補 | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| pow_strike_add2 | ストライク基礎威力+2 | ストライク基礎威力 |  | `power_add` | `strike` | `instant` | `unique` | `strike` / `none` | はい | 見出しのみ候補 | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| pow_heavy_add4 | ヘビー基礎威力+4 | ヘビー基礎威力 |  | `power_add` | `heavy` | `instant` | `unique` | `heavy` / `none` | はい | 見出しのみ候補 | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| dmg_quick_p10 | クイック威力+10% |  |  | `damage_percent` | `quick` | `instant` | `common` | `quick` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| dmg_strike_p10 | ストライク威力+10% |  |  | `damage_percent` | `strike` | `instant` | `common` | `strike` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| dmg_heavy_p10 | ヘビー威力+10% |  |  | `damage_percent` | `heavy` | `instant` | `common` | `heavy` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| dmg_quick_p15 | クイック威力+15% |  |  | `damage_percent` | `quick` | `instant` | `rare` | `quick` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| dmg_strike_p15 | ストライク威力+15% |  |  | `damage_percent` | `strike` | `instant` | `rare` | `strike` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| dmg_heavy_p15 | ヘビー威力+15% |  |  | `damage_percent` | `heavy` | `instant` | `rare` | `heavy` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| dmg_all_p5 | 与ダメージ+6% |  |  | `damage_percent` | `all` | `instant` | `common` | `all` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| dmg_all_p10 | 与ダメージ+9% |  |  | `damage_percent` | `all` | `instant` | `rare` | `all` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| sp_interrupt_mul_m10 | 被妨害時間-60% |  | 被妨害時間-60% | `interrupt_mul_mod` | `self` | `legend` | `legend` | `none` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| sp_cast_all_m10 | 全詠唱時間-20% |  | 全詠唱時間-20% | `cast_time_mul` | `all` | `legend` | `legend` | `none` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| ind_any_p4 | 任意1系統+4 |  | 任意1系統+4 | `indicator_add` | `any` | `special` | `unique` | `choose_any` / `none` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| ind_reforge_any_p3_m2 | 任意1系統+4 / 別1系統-2 | 調律構成転換 | 任意1系統+4 / 別1系統-2 | `indicator_shift` | `any` | `swap` | `unique` | `choose_any` / `choose_any` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| sp_draw_interval_m01 | 補充間隔-0.3秒 |  | 補充間隔-0.3秒 | `draw_interval_flat` | `system` | `legend` | `legend` | `none` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| sp_quick_complete_strike_cast_m10_2s | クイック命中後0.40秒以内に次に詠唱開始したカードがストライク → 詠唱時間-60%、与ダメージ+20% |  | クイック命中後0.40秒以内に次に詠唱開始したカードがストライク → 詠唱時間-60%、与ダメージ+20% | `quick_complete_strike_cast_time_buff` | `strike` | `special` | `unique` | `quick` / `strike` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| sp_strike_complete_heavy_interrupt_m10_3s | ストライク命中後0.40秒以内に次に詠唱開始したカードがヘビー → 詠唱時間-40%、与ダメージ+35% |  | ストライク命中後0.40秒以内に次に詠唱開始したカードがヘビー → 詠唱時間-40%、与ダメージ+35% | `strike_complete_heavy_interrupt_resist_buff` | `heavy` | `special` | `unique` | `strike` / `heavy` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| sp_heavy_complete_recover_cast_m15_3s | ヘビー命中後0.40秒以内に次に詠唱開始したカードがリカバー → 詠唱時間-50%、回復量+4 |  | ヘビー命中後0.40秒以内に次に詠唱開始したカードがリカバー → 詠唱時間-50%、回復量+4 | `heavy_complete_recover_cast_time_buff` | `recover` | `special` | `unique` | `heavy` / `recover` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| sp_recover_complete_quick_interrupt_p10_3s | リカバー完了後0.40秒以内に次に詠唱開始したカードがクイック → 補充まで-1.0秒、HP3回復 |  | リカバー完了後0.40秒以内に次に詠唱開始したカードがクイック → 補充まで-1.0秒、HPを3回復 | `recover_complete_quick_next_draw_heal_buff` | `quick` | `special` | `unique` | `recover` / `quick` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| sp_discard_attack | ディスカード アタック | ディスカード アタック | 廃棄時、次に詠唱開始した攻撃カードの与ダメージ+25% | `discard_bundle` | `discard` | `technique` | `rare` | `none` / `discard` | いいえ | はい | 高 | buildRewardTextParts 非対応または複合効果。custom_* を固有文として扱う候補。 |
| sp_discard_shift | ディスカードシフト | ディスカードシフト（廃止） | 廃止済み（候補には出現しない） | `discard_bundle` | `discard` | `technique` | `rare` | `none` / `discard` | いいえ | はい | 高 | buildRewardTextParts 非対応または複合効果。custom_* を固有文として扱う候補。 |
| sp_discard_jam | ディスカード ジャムリロード | ディスカード ジャムリロード | 廃棄時、補充短縮-0.5秒。最も完了に近い敵詠唱カードへ基礎遅延+1.0秒。廃棄CD-1.0秒 | `discard_bundle` | `discard` | `technique` | `rare` | `none` / `discard` | いいえ | はい | 高 | buildRewardTextParts 非対応または複合効果。custom_* を固有文として扱う候補。 |
| sp_post_cast_lock_m50 | 詠唱後硬直を0にする |  | 詠唱後硬直を0にする | `post_cast_lock_mul` | `system` | `legend` | `legend` | `none` / `none` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| core_any_lv1 | コア強化 |  |  | `core_level_up` | `any_unlocked_core` | `special` | `unique` | `choose_any` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| core_expand | コア拡張 |  |  | `core_expand` | `any_branch` | `special` | `unique` | `choose_any` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| core_awaken | コア覚醒 |  |  | `core_awaken` | `any_core_lv1` | `special` | `unique` | `choose_any` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| hp_max_p8 | 最大HP+10 |  |  | `max_hp_add` | `all` | `special` | `common` | `none` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| hp_max_p12 | 最大HP+15 |  |  | `max_hp_add` | `all` | `special` | `rare` | `none` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| sp_dmg_taken_m05 | 被ダメージ-8% |  |  | `damage_taken_mul` | `all` | `special` | `common` | `none` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| sp_dmg_taken_m08 | 被ダメージ-12% |  |  | `damage_taken_mul` | `all` | `special` | `rare` | `none` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| sp_dmg_taken_casting_m10 | 詠唱中の被ダメージ-12% |  |  | `damage_taken_mul` | `casting` | `special` | `common` | `none` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| sp_dmg_taken_casting_m15 | 詠唱中の被ダメージ-18% |  |  | `damage_taken_mul` | `casting` | `special` | `rare` | `none` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| sp_dmg_taken_idle_m10 | 待機中の被ダメージ-16% |  |  | `damage_taken_mul` | `idle` | `special` | `common` | `none` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| sp_dmg_taken_idle_m15 | 待機中の被ダメージ-24% |  |  | `damage_taken_mul` | `idle` | `special` | `rare` | `none` / `none` | はい | いいえ | 低 | effect_type/target/value から構造化生成可能。label_jp は fallback として残す候補。 |
| sp_dmg_taken_flat_m1 | 最終被ダメージ-2 | 耐久 | 最終被ダメージ-2 | `damage_taken_flat` | `all` | `legend` | `legend` | `none` / `none` | いいえ | はい | 中 | buildRewardTextParts 非対応または複合効果。custom_* を固有文として扱う候補。 |
| sp_slot_break_guard_p1 | 各バトル、初回の敵ヘビーを完全無効化。無効化するまで被ダメージ-15% | ヘビー保険 | 各バトル、初回の敵ヘビーを完全無効化。無効化するまで被ダメージ-15% | `slot_break_guard` | `self` | `legend` | `legend` | `none` / `none` | いいえ | はい | 高 | buildRewardTextParts 非対応または複合効果。custom_* を固有文として扱う候補。 |
| trim_quick_offense | 調律構成圧縮 | 調律構成圧縮 | クイック構成値-2、与ダメージ+5%、被妨害時間-8% | `indicator_trim` | `quick` | `swap` | `rare` | `quick` / `trim` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| trim_strike_offense | 調律構成圧縮 | 調律構成圧縮 | ストライク構成値-2、与ダメージ+5%、被妨害時間-8% | `indicator_trim` | `strike` | `swap` | `rare` | `strike` / `trim` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| trim_heavy_offense | 調律構成圧縮 | 調律構成圧縮 | ヘビー構成値-2、与ダメージ+5%、被妨害時間-8% | `indicator_trim` | `heavy` | `swap` | `rare` | `heavy` / `trim` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| trim_recover_offense | 調律構成圧縮 | 調律構成圧縮 | リカバー構成値-2、与ダメージ+5%、被妨害時間-8% | `indicator_trim` | `recover` | `swap` | `rare` | `recover` / `trim` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| ind_reforge_any_p3_m3 | 任意1系統+3 / 別1系統-3 | 調律構成転換 | 任意1系統+3 / 別1系統-3 | `indicator_shift` | `any` | `swap` | `unique` | `choose_any` / `choose_any` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| legend_inscription_plus1 | 発動中コアの刻印対象+1 | 刻印増幅 | 発動中コアの刻印対象+1 | `legend_inscription_plus` | `active_core_tracks` | `legend` | `legend` | `all` / `inscription` | いいえ | はい | 高 | buildRewardTextParts 非対応または複合効果。custom_* を固有文として扱う候補。 |
| legend_attack_recover_power | 攻撃カード威力+30%、リカバー回復量+3 | 総合火力 | 攻撃カード威力+30%、リカバー回復量+3 | `legend_attack_recover_power` | `all` | `legend` | `legend` | `all` / `power` | いいえ | はい | 高 | buildRewardTextParts 非対応または複合効果。custom_* を固有文として扱う候補。 |
| legend_hp_damage_guard | 最大HP+30、被ダメージ-20% | 総合耐久 | 最大HP+30、被ダメージ-20% | `legend_hp_damage_guard` | `self` | `legend` | `legend` | `none` / `defense` | いいえ | はい | 高 | buildRewardTextParts 非対応または複合効果。custom_* を固有文として扱う候補。 |
| track_threshold_quick_draw | クイック構成値7/11/15以上で、クイック完了後補充短縮 | プラン：クイック | クイック構成値7/11/15以上で、クイック完了後補充短縮-0.1秒 / -0.15秒 / -0.2秒 | `track_threshold_buff` | `quick` | `policy` | `unique` | `quick` / `threshold` | いいえ | はい | 高 | buildRewardTextParts 非対応または複合効果。custom_* を固有文として扱う候補。 |
| track_threshold_strike_damage | ストライク構成値7/11/15以上で、ストライク威力上昇 | プラン：ストライク | ストライク構成値7/11/15以上で、ストライク威力+10% / +15% / +20% | `track_threshold_buff` | `strike` | `policy` | `unique` | `strike` / `threshold` | いいえ | はい | 高 | buildRewardTextParts 非対応または複合効果。custom_* を固有文として扱う候補。 |
| track_threshold_heavy_cast | ヘビー構成値7/11/15以上で、ヘビー詠唱時間短縮 | プラン：ヘビー | ヘビー構成値7/11/15以上で、ヘビー詠唱時間-6% / -9% / -12% | `track_threshold_buff` | `heavy` | `policy` | `unique` | `heavy` / `threshold` | いいえ | はい | 高 | buildRewardTextParts 非対応または複合効果。custom_* を固有文として扱う候補。 |
| track_threshold_recover_heal | リカバー構成値7/11/15以上で、リカバー回復量上昇 | プラン：リカバー | リカバー構成値7/11/15以上で、リカバー回復量+2 / +3 / +4 | `track_threshold_buff` | `recover` | `policy` | `unique` | `recover` / `threshold` | いいえ | はい | 高 | buildRewardTextParts 非対応または複合効果。custom_* を固有文として扱う候補。 |
| core_resonance_knife_quick_draw | コア残響：風 / 速攻の詠唱時間短縮+5pt / クイック追加妨害割合+5pt | コア残響：風 | 速攻の詠唱時間短縮+5pt / クイック追加妨害割合+5pt | `core_unique_reward` | `core_knife` | `core_echo` | `core_special` | `quick` / `core_echo` | いいえ | はい | 高 | コア残響/昇華系。報酬処理とコア表示の両方に接続するため byId 固有文候補。 |
| core_resonance_sword_stack | コア昇華：鋼 / ストライク完了時、25%で鋼スタック+1 | コア昇華：鋼 | ストライク完了時、25%で鋼スタック+1 | `core_unique_reward` | `core_sword` | `core_ascension` | `core_special` | `strike` / `core_ascension` | いいえ | はい | 高 | コア残響/昇華系。報酬処理とコア表示の両方に接続するため byId 固有文候補。 |
| core_resonance_hammer_break_lock | コア残響：岩 / ヘビーで詠唱中カード破壊時、進行率に応じて5〜10ダメージ | コア残響：岩 | ヘビーで詠唱中カード破壊時、進行率に応じて5〜10ダメージ | `core_unique_reward` | `core_hammer` | `core_echo` | `core_special` | `heavy` / `core_echo` | いいえ | はい | 高 | コア残響/昇華系。報酬処理とコア表示の両方に接続するため byId 固有文候補。 |
| core_resonance_lightning_burst_damage | コア残響：雷 / 感電爆発ダメージ+25% | コア残響：雷 | 感電爆発ダメージ+25% | `core_unique_reward` | `core_lightning` | `core_echo` | `core_special` | `quick` / `core_echo` | いいえ | はい | 高 | コア残響/昇華系。報酬処理とコア表示の両方に接続するため byId 固有文候補。 |
| core_resonance_ice_freeze_time | コア残響：氷 / 凍結時間+0.2秒 | コア残響：氷 | 凍結時間+0.2秒 | `core_unique_reward` | `core_ice` | `core_echo` | `core_special` | `strike` / `core_echo` | いいえ | はい | 高 | コア残響/昇華系。報酬処理とコア表示の両方に接続するため byId 固有文候補。 |
| core_resonance_fire_burn_damage | コア残響：炎 / 燃焼時間+2.0秒 | コア残響：炎 | 燃焼時間+2.0秒 | `core_unique_reward` | `core_fire` | `core_echo` | `core_special` | `heavy` / `core_echo` | いいえ | はい | 高 | コア残響/昇華系。報酬処理とコア表示の両方に接続するため byId 固有文候補。 |
| core_resonance_heal_regen_time | コア残響：生命 / 再生時間+1.0秒 | コア残響：生命 | 再生時間+1.0秒 | `core_unique_reward` | `core_heal` | `core_echo` | `core_special` | `recover` / `core_echo` | いいえ | はい | 高 | コア残響/昇華系。報酬処理とコア表示の両方に接続するため byId 固有文候補。 |
| core_resonance_barrier_amount | コア残響：結晶 / バリア耐久+30% | コア残響：結晶 | バリア耐久+30% | `core_unique_reward` | `core_barrier` | `core_echo` | `core_special` | `recover` / `core_echo` | いいえ | はい | 高 | コア残響/昇華系。報酬処理とコア表示の両方に接続するため byId 固有文候補。 |
| core_unique_knife_interrupt_draw | コア昇華：風 / クイック完了時のクイック返却率+15pt | コア昇華：風 | クイック完了時のクイック返却率+15pt | `core_unique_reward` | `core_knife` | `core_ascension` | `core_special` | `quick` / `core_ascension` | いいえ | はい | 高 | コア残響/昇華系。報酬処理とコア表示の両方に接続するため byId 固有文候補。 |
| core_unique_sword_followup_power | コア残響：鋼 / 鋼追撃威力+30pt | コア残響：鋼 | 鋼追撃威力+30pt | `core_unique_reward` | `core_sword` | `core_echo` | `core_special` | `strike` / `core_echo` | いいえ | はい | 高 | コア残響/昇華系。報酬処理とコア表示の両方に接続するため byId 固有文候補。 |
| core_unique_hammer_break_momentum | コア昇華：岩 / 破壊対象選定時、ヘビー＞リカバー＞ストライク＞クイック の順に優先する | コア昇華：岩 | 破壊対象選定時、ヘビー＞リカバー＞ストライク＞クイック の順に優先する | `core_unique_reward` | `core_hammer` | `core_ascension` | `core_special` | `heavy` / `core_ascension` | いいえ | はい | 高 | コア残響/昇華系。報酬処理とコア表示の両方に接続するため byId 固有文候補。 |
| core_unique_lightning_extra_stack | コア昇華：雷 / クイック完了時の追加感電スタック率+50pt | コア昇華：雷 | クイック完了時の追加感電スタック率+50pt | `core_unique_reward` | `core_lightning` | `core_ascension` | `core_special` | `quick` / `core_ascension` | いいえ | はい | 高 | コア残響/昇華系。報酬処理とコア表示の両方に接続するため byId 固有文候補。 |
| core_unique_ice_shatter_bonus | コア昇華：氷 / 脆化中の敵への与ダメージ+10pt、脆化時間+1.0秒 | コア昇華：氷 | 脆化中の敵への与ダメージ+10pt、脆化時間+1.0秒 | `core_unique_reward` | `core_ice` | `core_ascension` | `core_special` | `strike` / `core_ascension` | いいえ | はい | 高 | コア残響/昇華系。報酬処理とコア表示の両方に接続するため byId 固有文候補。 |
| core_unique_fire_burst | コア昇華：炎 / 燃焼回収ダメージ+30% | コア昇華：炎 | 燃焼回収ダメージ+30% | `core_unique_reward` | `core_fire` | `core_ascension` | `core_special` | `heavy` / `core_ascension` | いいえ | はい | 高 | コア残響/昇華系。報酬処理とコア表示の両方に接続するため byId 固有文候補。 |
| core_unique_heal_hot_guard | コア昇華：生命 / 再生中、被ダメージ-20%。再生中にダメージを受けた時、再生1tick分の回復を即時発動する | コア昇華：生命 | 再生中、被ダメージ-20%。再生中にダメージを受けた時、再生1tick分の回復を即時発動する | `core_unique_reward` | `core_heal` | `core_ascension` | `core_special` | `recover` / `core_ascension` | いいえ | はい | 高 | コア残響/昇華系。報酬処理とコア表示の両方に接続するため byId 固有文候補。 |
| core_unique_barrier_thickened_wall | コア昇華：結晶 / 新しいバリアを付与時、残っているバリア耐久の80%を加算する | コア昇華：結晶 | 新しいバリアを付与時、残っているバリア耐久の80%を加算する | `core_unique_reward` | `core_barrier` | `core_ascension` | `core_special` | `recover` / `core_ascension` | いいえ | はい | 高 | コア残響/昇華系。報酬処理とコア表示の両方に接続するため byId 固有文候補。 |
| sp_mid_band_offense | バランス | バランス | 構成値3〜6の系統1つごとに、全体与ダメージ+3%、被妨害-5% | `indicator_band_offense` | `all` | `special` | `unique` | `all` / `balance` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| sp_low_total_offense | リーン | リーン | 合計構成値20以下の間、全体与ダメージ+6%、被妨害-10%。12以下なら効果2倍 | `indicator_total_offense` | `all` | `special` | `unique` | `all` / `lean` | はい | 一部 | 中 | 構造化生成済みだが builder 内の日本語リテラル/複合表現が残る。テンプレート化時に注意。 |
| unique_stable_hp_guard | 堅実耐久：最大HP+8 / 被ダメージ-6% | 堅実耐久 | 最大HP+8 / 被ダメージ-6% | `stable_composite` | `all` | `stable` | `unique` | `all` / `stable` | いいえ | はい | 中 | buildRewardTextParts 非対応または複合効果。custom_* を固有文として扱う候補。 |
| unique_stable_attack_guard | 堅実攻防：与ダメージ+5% / 被ダメージ-6% | 堅実攻防 | 与ダメージ+5% / 被ダメージ-6% | `stable_composite` | `all` | `stable` | `unique` | `all` / `stable` | いいえ | はい | 中 | buildRewardTextParts 非対応または複合効果。custom_* を固有文として扱う候補。 |
| unique_stable_hp_attack | 堅実成長：最大HP+8 / 与ダメージ+5% | 堅実成長 | 最大HP+8 / 与ダメージ+5% | `stable_composite` | `all` | `stable` | `unique` | `all` / `stable` | いいえ | はい | 中 | buildRewardTextParts 非対応または複合効果。custom_* を固有文として扱う候補。 |

## 4. 構造化生成できそうな報酬

`buildRewardTextParts(...)` が対応している報酬は、原則として `effect_type` / `target` / `value_main` / `value_sub` / `value_aux` / `primary_track` / `secondary_track` からテンプレート化できる。ただし、一部は builder 内に日本語リテラルや複合文が残るため、外部化時は断片テンプレートの追加が必要。

### 4.1 分類別一覧

| 分類 | 該当 rewardId | 将来テンプレート案 | 注意 |
|---|---|---|---|
| 構成値増加/変換/圧縮 | `ind_quick_p2`, `ind_strike_p2`, `ind_heavy_p2`, `ind_recover_p2`, `ind_quick_p3`, `ind_strike_p3`, `ind_heavy_p3`, `ind_recover_p3`, `ind_all_p1`, `ind_all_p2`, `ind_any_p4`, `ind_reforge_any_p3_m2`, `trim_quick_offense`, `trim_strike_offense`, `trim_heavy_offense`, `trim_recover_offense`, `ind_reforge_any_p3_m3` | `text.rewards.effects.indicatorAdd = "{track}構成値 {value}"` / `indicatorShift` / `indicatorTrim` | 構成値+補助効果の併記あり。`getIndicatorAddDefenseBonus(...)` / trim bonus と接続。 |
| 威力/与ダメージ | `pow_quick_add1`, `pow_strike_add2`, `pow_heavy_add4`, `dmg_quick_p10`, `dmg_strike_p10`, `dmg_heavy_p10`, `dmg_quick_p15`, `dmg_strike_p15`, `dmg_heavy_p15`, `dmg_all_p5`, `dmg_all_p10` | `powerAdd`, `damagePercent`, `allDamagePercent` | `target=all` とカード系統別で表示ラベルが変わる。 |
| 詠唱/補充/硬直 | `sp_cast_all_m10`, `sp_draw_interval_m01`, `sp_post_cast_lock_m50` | `castTime`, `drawInterval`, `postCastLock` | `post_cast_lock_mul` は value<=-1 の例外文がある。 |
| 被ダメージ/最大HP | `hp_max_p8`, `hp_max_p12`, `sp_dmg_taken_m05`, `sp_dmg_taken_m08`, `sp_dmg_taken_casting_m10`, `sp_dmg_taken_casting_m15`, `sp_dmg_taken_idle_m10`, `sp_dmg_taken_idle_m15` | `damageTaken`, `maxHp` | `target=casting/idle/all` などターゲット名の外部化が必要。 |
| 連携系 | `sp_quick_complete_strike_cast_m10_2s`, `sp_strike_complete_heavy_interrupt_m10_3s`, `sp_heavy_complete_recover_cast_m15_3s`, `sp_recover_complete_quick_interrupt_p10_3s` | `combo.quickToStrike`, `combo.strikeToHeavy`, `combo.heavyToRecover`, `combo.recoverToQuick` | 現在は複合文。テンプレートは by effect_type で分ける方が安全。 |
| コア強化/拡張/覚醒 | `core_any_lv1`, `core_expand`, `core_awaken` | `coreLevelUp`, `coreExpand`, `coreAwaken` | 報酬効果というよりシステム選択文に近い。 |
| 条件付き構成値 | `sp_mid_band_offense`, `sp_low_total_offense` | `indicatorBandOffense`, `indicatorTotalOffense` | `Balance / Lean` 系。条件値と倍率のパラメータ化が必要。 |

### 4.2 構造化生成テンプレート案

```js
text.rewards.effects = {
  indicatorAdd: "{track}構成値 {value}",
  indicatorAddAll: "4系統の構成値 {value}",
  indicatorAddAny: "任意1系統の構成値 {value}",
  indicatorShiftAny: "任意1系統の構成値 {gain}、別1系統の構成値 {loss}",
  indicatorTrim: "{track}構成値 {value}、{bonus1}、{bonus2}",
  powerAdd: "{track}基礎威力 {value}",
  trackPowerPercent: "{track}威力 {value}",
  allDamagePercent: "与ダメージ {value}",
  damageTaken: "{target} 被ダメージ {value}",
  castTime: "{target} 詠唱時間 {value}",
  drawInterval: "補充間隔 {value}",
  maxHp: "最大HP {value}",
  postCastLockZero: "詠唱後硬直を0にする"
}
```

注意：上記はキー案であり、現時点で実装するものではない。

## 5. rewardIdごとの固有文が必要そうな報酬

構造化生成よりも `rewardId` 単位で管理した方が安全なものは以下。

### 5.1 分類別一覧

| 分類 | 該当 rewardId | 理由 | 推奨キー |
|---|---|---|---|
| 廃棄/Technique | `sp_discard_attack`, `sp_discard_shift`, `sp_discard_jam` | 複数の一時効果、廃止済み候補、敵詠唱への遅延などが混在。 | `text.rewards.byId.<rewardId>` |
| Legend複合/保険 | `sp_dmg_taken_flat_m1`, `sp_slot_break_guard_p1`, `legend_inscription_plus1`, `legend_attack_recover_power`, `legend_hp_damage_guard` | 複合効果・保険効果・刻印対象増加などで一般テンプレートにしづらい。 | `text.rewards.byId.<rewardId>` |
| 構成値しきい値プラン | `track_threshold_quick_draw`, `track_threshold_strike_damage`, `track_threshold_heavy_cast`, `track_threshold_recover_heal` | 7/11/15 の段階条件と複数値が絡む。 | `text.rewards.byId.<rewardId>` または `text.rewards.effects.trackThreshold.*` |
| コア残響/昇華/Core Special | `core_resonance_knife_quick_draw`, `core_resonance_sword_stack`, `core_resonance_hammer_break_lock`, `core_resonance_lightning_burst_damage`, `core_resonance_ice_freeze_time`, `core_resonance_fire_burn_damage`, `core_resonance_heal_regen_time`, `core_resonance_barrier_amount`, `core_unique_knife_interrupt_draw`, `core_unique_sword_followup_power`, `core_unique_hammer_break_momentum`, `core_unique_lightning_extra_stack`, `core_unique_ice_shatter_bonus`, `core_unique_fire_burst`, `core_unique_heal_hot_guard`, `core_unique_barrier_thickened_wall` | 報酬表示とコア効果表示の接続点。世界観名と内部branch名の混同を避ける必要あり。 | `text.rewards.byId.<rewardId>.heading/effect` |
| 堅実複合 | `unique_stable_hp_guard`, `unique_stable_attack_guard`, `unique_stable_hp_attack` | 小さな複合効果。構造化可能だが、報酬名としては固有文管理でもよい。 | `text.rewards.byId.<rewardId>` |

### 5.2 推奨キー構造案

```js
text.rewards = {
  byId: {
    sp_discard_attack: {
      name: "ディスカード アタック",
      heading: "ディスカード アタック",
      effect: "廃棄時、次に詠唱開始した攻撃カードの与ダメージ+25%"
    },
    core_resonance_knife_quick_draw: {
      name: "コア残響：風 / 速攻の詠唱時間短縮+5pt / クイック追加妨害割合+5pt",
      heading: "コア残響：風",
      effect: "速攻の詠唱時間短縮+5pt / クイック追加妨害割合+5pt"
    }
  }
}
```

方針：

- `name` は `label_jp` の移行先。
- `heading` は `custom_heading_ja` の移行先。
- `effect` は `custom_effect_ja` の移行先。
- 既存 `label_jp` / `custom_*_ja` はすぐ削除せず fallback として残す。

## 6. 外部化時に触ってはいけない内部キー

以下は翻訳対象にしない。

| 内部キー | 用途 | 注意 |
|---|---|---|
| `id` / `rewardId` | 報酬定義参照、取得済み判定、履歴、リザルト | 正本。変更不可。 |
| `effect_type` | 効果適用、表示生成、分類 | 翻訳不可。 |
| `target` | 効果対象、表示生成 | 翻訳不可。表示名は別途 `target label` として扱う。 |
| `category` | 抽選/表示/特殊処理分類 | 翻訳不可。 |
| `rarity` | 抽選・表示ランク・CSS | キーは翻訳不可。表示名だけ外部化可。 |
| `availability` | 出現条件 | 翻訳不可。 |
| `primary_track` / `secondary_track` | 系統/条件/表示生成 | 翻訳不可。 |
| `effect_type_v2` / `target_scope_v2` / `condition_v2` / `calc_stage_v2` / `modifier_path_v2` / `summary_group_v2` | v2分類・補正経路・集計 | 翻訳不可。 |
| `individual_weight` | 抽選重み | 翻訳不可。 |
| `value_main` / `value_sub` / `value_aux` / `value_extra` | 効果値 | 翻訳不可。表示時に整形してテンプレートへ渡す。 |

## 7. 外部化の推奨順

安全な順に以下を推奨する。

1. **報酬見出し辞書の外部化**
   - 対象：`REWARD_HEADING_TEXT`
   - 理由：表示専用のカテゴリ見出し。内部キーはそのまま。
2. **報酬効果断片辞書の外部化**
   - 対象：`REWARD_EFFECT_TEXT`
   - 理由：構造化生成で使う表示断片。まだ builder 内の直接日本語は残す。
3. **レアリティ表示名の外部化**
   - 対象：`getRewardDisplayRarityLabel(...)` の表示名。
   - 理由：内部 `rarity` キーを維持したまま表示名だけ外へ出せる。
4. **構造化生成済みの通常報酬の `label_jp` 外部化**
   - 対象：`effect_type` が `buildRewardTextParts(...)` 対応済みで、固有文依存が低い報酬。
   - 理由：効果文は構造化生成、名称のみ `byId` 化できる。
5. **`custom_heading_ja` の外部化**
   - 対象：見出しが固有名の報酬。
   - 理由：履歴やカード見出しで重要。`byId[rewardId].heading` に移す。
6. **`custom_effect_ja` の外部化**
   - 対象：Technique / Legend / Stable / 条件付き報酬。
   - 理由：fallback維持しながら `byId[rewardId].effect` へ移す。
7. **Core Special / コア残響 / コア昇華系**
   - 対象：`core_unique_reward` / `core_echo` / `core_ascension`。
   - 理由：コア表示設計と接続するため、報酬だけで単純外部化しない。
8. **`buildRewardTextParts(...)` 内の直接日本語リテラル外部化**
   - 対象：構成値/条件付き/連携系の直接文字列。
   - 理由：一番壊れやすいので、テンプレート設計後に行う。

## 8. 次回Codex作業案

### 案1: `externalize/reward-heading-text`

- 目的：`REWARD_HEADING_TEXT` を `data/text/ja.js` の `rewards.headings` へ移す。
- 変更範囲：`data/text/ja.js` / `index.html`。
- 触らない範囲：`REWARD_TABLE`、報酬適用/抽選、`custom_*_ja`、`buildRewardTextParts(...)` 本体。
- リスク：低。表示カテゴリ見出しのみ。

### 案2: `externalize/reward-effect-fragments`

- 目的：`REWARD_EFFECT_TEXT` を `data/text/ja.js` の `rewards.fragments` または `rewards.effects` へ移す。
- 変更範囲：`data/text/ja.js` / `index.html`。
- 触らない範囲：`REWARD_TABLE`、個別報酬文、効果適用処理。
- リスク：低〜中。構造化報酬表示全般に影響するため、報酬候補/履歴/リザルト確認が必要。

### 案3: `externalize/reward-rarity-labels`

- 目的：報酬レアリティの表示名だけを外部化する。
- 変更範囲：`data/text/ja.js` / `index.html`。
- 触らない範囲：内部 `rarity` キー、CSSクラス、抽選重み。
- リスク：低。内部キーと表示名を分ける練習にもなる。

### 案4: `externalize/reward-by-id-names-safe`

- 目的：構造化生成済み通常報酬の `label_jp` を `rewards.byId[rewardId].name` へ移す。
- 変更範囲：`data/text/ja.js` / `index.html`。
- 対象候補：`damage_percent`、`power_add`、`max_hp_add`、`damage_taken_mul`、`core_level_up`、`core_expand`、`core_awaken`。
- リスク：中。fallback設計を厚くする必要あり。

## 9. 調査漏れの可能性がある箇所

- `buildRewardMetaV2(...)` / `applyRewardEffect(...)` 側で表示文言を参照している箇所は、今回のgrep中心調査では主に内部キー利用として見た。実装前には対象rewardId単位で再確認する。
- `REWARD_EFFECT_TEXT` 以外にも、`buildRewardTextParts(...)` 内に直接日本語リテラルが残っている。これは報酬効果断片の外部化だけでは解消されない。
- `custom_effect_ja` を持つが構造化生成が優先される報酬がある。外部化後の表示優先順位を変えないこと。
- Core Special / コア残響 / コア昇華は、報酬側とコア側の設計が接続する。報酬文言だけ先に動かすと世界観名/内部branch名の不整合が出る可能性がある。
- 取得履歴では Core Echo / Ascension の heading/effect 併記が特別扱いされている。`custom_heading_ja` 外部化時に壊しやすい。
- `label_jp` は一部デバッグ/analytics/表示fallbackにも使われる。外部化時はいきなり削除しない。
