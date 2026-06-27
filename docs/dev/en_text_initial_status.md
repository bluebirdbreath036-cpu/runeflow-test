# English Text Source Initial Status

This pass adds the first `data/text/en.js` source and connects direct text lookup to the selected display locale.

## Scope

- Added `data/text/en.js` and registered it as `RUNEFLOW_TEXTS.en` / `RUNEFLOW_TEXT_EN`.
- Added `data/text/en.js` loading after `data/text/ja.js`.
- Updated direct text helpers so `getText(...)` / `getTextObject(...)` can read a specified locale.
- Updated reward display text lookup to use the current display locale.
- Updated mission title lookup to use the current display locale.
- Updated story/journal boot data to use the saved display locale at startup.

## Translation status

The English source is an initial draft. UI and core gameplay text are intended to be usable for display checks. Long-form story/journal text and some generated helper labels should be reviewed in follow-up wording passes.

The generated `en.js` currently contains no Japanese characters in string values, but some fallback-derived labels are intentionally conservative and may read mechanically.

## Not changed

- Battle logic
- Reward effect logic
- Reward lottery logic
- Core effect logic
- Save data schema
- Japanese text source structure

## Suggested follow-up

1. Manual title screen language switch check.
2. Manual battle toolbar language switch check.
3. Reward choice / reward history EN wording review.
4. Story, journal, and epilogue prose review.
5. Decide whether old `UI_TEXT.en` inline map should eventually be migrated into `data/text/en.js` fully.
