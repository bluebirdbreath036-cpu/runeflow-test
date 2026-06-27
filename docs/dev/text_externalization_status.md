# Text Externalization Status

Updated: 2026-06-15

## 1. Purpose

This document tracks the current state of Runeflow text externalization after the Japanese text consolidation and cleanup passes.

It is meant to answer four questions quickly:

1. What is the current Japanese runtime text source?
2. What cleanup has already been completed?
3. What remaining Japanese is intentionally kept as fallback/internal text?
4. What is the next safe step before creating `data/text/en.js`?

## 2. Current source of truth

- Main Japanese runtime text source: `data/text/ja.js`
- Runtime helper entry points in `index.html`:
  - `getText(...)`
  - `getTextObject(...)`
  - `getTextValue(...)`
  - `getUiText(...)`
  - `getCombatUiText(...)`
  - `getFlowText(...)`
- Verification script:
  - `scripts/check_text_keys.js`

Run the verification script from the repository root:

```bash
node scripts/check_text_keys.js .
```

A passing result means direct string-literal text key references were resolved against `data/text/ja.js` and `UI_TEXT.ja`. Dynamic template keys are reported as skipped and should be checked when those ID spaces change.

## 3. Completed areas

### 3.1 Externalization foundation

| Area | Status | Notes |
|---|---:|---|
| Text externalization foundation | Done | `data/text/ja.js` is loaded as `RUNEFLOW_TEXT_JA` / `RUNEFLOW_TEXTS.ja`. |
| Core text access helpers | Done | `getText`, `getTextObject`, `getTextValue` remain fallback-safe. |
| Common UI labels | Done | Common labels such as close/next/details/none/total are under `ui.common`. |
| Screen titles/navigation | Done | Major screen labels and menu navigation have been moved under `ui.*`. |

### 3.2 Story, tutorial, help, journal

| Area | Status | Notes |
|---|---:|---|
| Exploration journal | Done | Journal entries are in `journalEntries`. |
| Scenario/prologue/epilogue | Done | Story text is in `story`. |
| Story/system modal fixed labels | Done | Labels and complete tuning confirmation text are under `ui.areaHub.storyModal`. |
| Tutorial wording | Done | Current tutorial wording is kept in external text. Old tutorial remnants were separately cleaned up. |
| Help / How to Play | Done | Help manual text is under `help` / `ui.screens.howToPlay`. Legacy quick-help text was cleaned in the final audit pass. |

### 3.3 Area hub / research / flow

| Area | Status | Notes |
|---|---:|---|
| Area hub home / mastery / preset / base region display | Done | Moved under `ui.areaHub.*` / `ui.indicator.*`. |
| Tutorial entry in area hub | Done | `ui.areaHub.tutorial.*`. |
| Research resource labels | Done | `ui.areaHub.researchLab.title/description/points`, plus run result badge. |
| Research lock labels | Done | `ui.areaHub.researchLab.locked.*`. |
| Research prep flow | Done | `ui.areaHub.researchPrep.*`. |
| Research item title/description | Done | `ui.areaHub.researchLab.items.<id>.title/desc`. IDs, costs, effects, unlock logic remain in code. |
| Flow UI text maps | Done | `ui.flow.*`, `ui.flowRunSummary.*`, `ui.finalGate.*`, `ui.flowScene.*`. |

### 3.4 Game display names and battle UI

| Area | Status | Notes |
|---|---:|---|
| Card names/descriptions | Done | `game.cards.<cardId>.name/desc`, with old local fields retained only as compatibility fallback. |
| Starter preset labels | Done | `game.starterPresets.<presetKey>.label`. |
| Enemy type display labels | Done | `game.enemyTypes.<enemyType>.label`. Enemy AI/stats are untouched. |
| Theme/core display labels | Done | `game.themes.*`, `game.cores.*`. |
| Area stage role labels | Done | `game.areaStageRoles.*`. |
| Battle fixed labels | Done | `ui.battle.*` and `ui.combat.*` cover hand/discard/slots/badges/enemy state display. |
| Complete tuning stop button | Done | `ui.battle.completeTuning.*`. |
| Player status row labels | Done | `ui.status.rows.*`. |
| Play info/detail text maps | Done | `ui.playInfo.*` and related generated text helpers. |

### 3.5 Reward/core text

| Area | Status | Notes |
|---|---:|---|
| Reward names | Done | `rewards.byId.<rewardId>.name`. Old `label_jp` / `label_en` fields were removed from `REWARD_TABLE`. |
| Reward headings/effects | Done | `rewards.byId.<rewardId>.heading/effect`. Old `custom_heading_*` / `custom_effect_*` fields were removed from `REWARD_TABLE`. |
| Reward text holes | Done | All 80 rewards have `name` / `heading` / `effect`. |
| Reward lookup labels | Done | `ui.rewardText.tracks/targets/headings`. |
| Reward effect text maps | Done | `ui.rewardEffect.*`. Reward application logic is untouched. |
| Reward type labels | Done | `ui.rewardTypes.*`. |
| Reward UI / flow labels | Done | `ui.rewardUi.*` and `ui.rewardSystem.*`. |
| Reward meta fields | Done | `*_v2` reward meta fields were renamed to stable names such as `reward_effect_kind`, `reward_target_scope`, and `reward_condition`. |
| Core control/acquire labels | Done | `ui.areaHub.coreInfo.*`, `ui.battle.completeTuning.*`, `game.area.baseAreaLabel`. |
| Core acquire effect rows | Done | `ui.areaHub.coreInfo.acquire.effectRows.*`. Core values/effect logic are untouched. |
| Core ability description maps | Done | `ui.coreAbility.*`. Core definitions and numerical effects are untouched. |
| Inscription effect labels | Done | `game.inscriptions.effects.*`. |

### 3.6 Dev/internal UI text maps

| Area | Status | Notes |
|---|---:|---|
| Dev/test/internal UI labels | Mostly done | `ui.internal.*`, `ui.analytics.*`, `ui.meta.*`, `ui.test.*`, and toolbar dev labels were externalized. Remaining dev/test text is not a player-facing blocker. |

## 4. Cleanup completed during externalization

| Cleanup | Status | Notes |
|---|---:|---|
| Legacy battle log layer removal | Done | Old log pane/functions were removed earlier. Analytics/play log and reward history remain. |
| Legacy tutorial remnants | Done | Old tutorial routes/remnants were removed earlier. |
| Legacy result overlay removal | Done | Old `#overlay` / `resultHint` layer and related functions were removed. Current `flowOverlay` result flow remains. |
| Reward English text fields removal | Done | `label_en`, `custom_heading_en`, `custom_effect_en` were removed from `REWARD_TABLE`. English text will be created later in `data/text/en.js`. |
| Reward notes removal | Done | Reward `notes` fields were removed instead of migrated. |
| Reward Japanese fallback fields removal | Done | `label_jp`, `custom_heading_ja`, `custom_effect_ja` were removed after `rewards.byId` became complete. |
| Reward v2 meta cleanup | Done | Reward `*_v2` meta fields were renamed to stable internal field names. |
| Enemy meta/internal notes cleanup | Done | `ENEMY_META_TEXT`, enemy profile internal notes, hammer internal notes, and unused enemy meta display remnants were removed. |
| Legacy help quick-guide cleanup | Done | Old non-rendered quick-help point/mocks were removed from `UI_TEXT`. Active help manual text remains in `data/text/ja.js`. |
| English text source initial pass | Done | `data/text/en.js` was added and registered as `RUNEFLOW_TEXTS.en`. Runtime text lookup can now read direct text keys from the selected locale. English wording is an initial draft and should be reviewed in follow-up passes. |

## 5. Intentional fallback / local text still present

The following inline or data-local text fields may still exist intentionally. Do not treat them as automatically wrong.

| Field / Pattern | Why it remains |
|---|---|
| `getText(..., 'Japanese fallback')` and related helper fallbacks | Safety net if external text fails to load. |
| Initial DOM Japanese text | Initial fallback before runtime text application. |
| Card/preset/enemy/theme local display fields | Compatibility fallback while code remains single-file. |
| Research item `titleJa` / `descJa` | Data-local fallback; text source exists under `ui.areaHub.researchLab.items`. |
| Tutorial select fallback object | Fallback for `ui.areaHub.tutorial.*`. |
| Complete tuning confirmation fallback body | Fallback for `ui.areaHub.storyModal.completeTuningConfirm.*`. |
| Generated reward/play-info/core descriptor fragments | Fallback/generation helpers. Optional future cleanup, not a blocker. |
| Comments / docs / internal maintenance notes | Not runtime player-facing text. |
| Dev/debug/test UI text | Not a player-facing blocker; can be cleaned separately if dev UI policy changes. |

## 6. Current verification result

Latest check performed after adding the English text source:

```text
node --check data/text/ja.js
node --check data/text/en.js
node --check scripts/check_text_keys.js
inline script extraction from index.html -> node --check
node scripts/check_text_keys.js .
```

Result:

```text
missing direct getText refs: 0
missing UI refs: 0
rewards.byId name/heading/effect holes: 0
legacy reward text fields: 0
enemy meta text remnants: 0
```

Additional audit output:

```text
docs/dev/final_ja_text_audit_after_enemy_cleanup.md
docs/dev/final_ja_text_remaining_index_lines.csv
```

## 7. Remaining / future work

### 7.1 Recommended next work

1. Review the initial English wording in `data/text/en.js`, especially story/journal/reward prose.
2. Manually check the EN display path from the title language selector and battle toolbar selector.
3. Keep `scripts/check_text_keys.js` in the review checklist.
4. Avoid deriving future English text from old inline fallback fields.

### 7.2 Optional cleanup after `en.js`

| Area | Reason |
|---|---|
| Generated reward/play-info/core fallback fragments | Could be moved to structured text maps if translation maintenance becomes painful. |
| Dev/debug UI text | Depends on whether dev UI remains supported. |
| File/module splitting | Useful later, but higher-risk than text consolidation. |
| Local data display fallback fields | Can be revisited after text modules and data modules are split. |

## 8. Suggested commit

```text
branch: feature/add-en-text-source
commit: Add English text source and locale lookup support
```
