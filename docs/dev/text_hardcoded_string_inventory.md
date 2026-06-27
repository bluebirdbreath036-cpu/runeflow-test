# Text Hardcoded String Inventory

Updated: 2026-06-15

## 1. Purpose

This document is a current lightweight inventory of Japanese text remaining after the recent `data/text/ja.js` consolidation work.

The previous inventory was created before many externalization commits. Most categories from that inventory are now completed, so this document focuses on what remains actionable and what should be treated as intentional fallback or out of scope.

## 2. Current state summary

Most player-facing runtime text that was previously spread across `index.html` has now been moved to `data/text/ja.js`.

Major completed groups include:

- Title/settings/data-management labels
- Toolbar/workspace labels
- Battle fixed labels and combat UI labels
- Result/flow UI labels
- Area hub, mastery, preset, base region labels
- Story/system modal labels
- Research resource, research lock, research item title/description, research prep text
- Card/preset/enemy/theme/core display names
- Reward names, headings, effects, lookup labels, effect text maps, type labels
- Core acquire/control text and effect row templates
- Player info/status/generated display text maps
- Dev/internal/test UI text maps

## 3. Current automated check

Use:

```bash
node scripts/check_text_keys.js
```

The script checks direct string-literal references for:

- `getText(...)`
- `getTextObject(...)`
- `getTextValue(...)`
- `getUiText(...)`
- `getCombatUiText(...)`
- `getFlowText(...)`

Latest result:

```text
missing direct getText refs: 0
missing UI refs: 0
```

Dynamic template paths are reported as skipped. These are expected because the concrete IDs are supplied at runtime.

Examples:

```text
rewards.byId.${rewardId}.name
game.cards.${entry.id}.name
ui.areaHub.researchLab.items.${item.id}.title
missions.short.${missionId}.title
```

These dynamic spaces should be checked when adding new IDs.

## 4. Remaining categories

### A. Likely intentional fallback / compatibility text

| Location / pattern | Treatment |
|---|---|
| `getText('key', '日本語fallback')` | Keep unless there is a specific reason to remove fallback. |
| `UI_TEXT.en` | Keep for now. No `data/text/en.js` exists yet. |
| `REWARD_TABLE[].label_jp` | Keep as fallback for reward names. |
| `REWARD_TABLE[].custom_heading_ja` / `custom_effect_ja` | Keep as fallback for reward heading/effect. |
| Old display fields in card/preset/enemy/theme/core definitions | Keep as compatibility fallback until module/data splitting policy is decided. |

### B. Possible cleanup candidates

| Area | Notes | Recommendation |
|---|---|---|
| Fallback field removal | Possible later, but not urgent. | Wait until key checker and manual checks are stable across several updates. |
| Duplicate label maps | Some maps may now just bridge old code to external text. | Cleanup only when the surrounding code is refactored. |
| Unused old helpers | Re-check with grep before deleting. | Treat as cleanup tasks, not externalization tasks. |

### C. Areas to avoid for now

| Area | Reason |
|---|---|
| CSS `content` strings | Requires a display/CSS approach change. |
| Debug/test UI removal | Decide support policy first. |
| `data/text/en.js` | Needs translation and fallback policy. |
| Large file/module splitting | Higher risk; better after text consolidation stabilizes. |

## 5. Suggested review checklist for future text work

Before committing future text changes:

```bash
node --check data/text/ja.js
node scripts/check_text_keys.js
```

For `index.html` syntax, use the existing inline-script extraction check used in previous updates.

Also manually check:

- Any UI where a new text key was introduced
- Reward selection if reward text was touched
- Core acquire/activation modal if core text was touched
- Battle screen if `ui.combat` / `ui.battle` was touched
- Flow/result screen if `ui.flow` / `ui.runResult` was touched

## 6. Suggested next steps

1. Commit the key checker and updated docs.
2. Keep using the checker after every text-map update.
3. If the next work is implementation, prefer cleanup of verified unused text/helpers over more externalization.
4. Revisit CSS `content` and fallback-field removal only after a separate design decision.
