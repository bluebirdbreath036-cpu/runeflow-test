# Final Japanese Text Audit after Enemy Meta Cleanup

Updated: 2026-06-15

## Scope

This audit was run after the enemy meta / internal note cleanup and after reward text field cleanup.

Checked files:

- `index.html`
- `data/text/ja.js`
- `scripts/check_text_keys.js`

Generated inventory:

- `docs/dev/final_ja_text_remaining_index_lines.csv`

## Result

No blocking Japanese text externalization issue was found.

The remaining Japanese in `index.html` is classified as one of the following:

- fallback text for `getText(...)` / `getUiText(...)` / related helpers
- initial DOM fallback that is overwritten during runtime text application
- local data display fallback kept while the app remains a single HTML file
- generated text fallback fragments used by reward/play-info/core display helpers
- comments / maintenance notes
- dev/debug/test UI text

## Verification

```text
node --check data/text/ja.js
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

## Small cleanup included in this pass

The legacy quick-help text inside `UI_TEXT.ja.help` still had an old simplified guide copy that was no longer the active help manual source.

Cleanup:

- `UI_TEXT.ja.help.subtitle` now reads from `help.subtitle` via `getText(...)`.
- `UI_TEXT.ja.help.footnote` now reads from `help.footnote` via `getText(...)`.
- unused old quick-help point labels/descriptions were removed from `UI_TEXT.ja.help` / `UI_TEXT.en.help`.
- no-op runtime assignments for missing legacy help quick-guide DOM nodes were removed.

This does not change the current help manual content, which is generated from `help.manualSections` in `data/text/ja.js`.

## Remaining Japanese line categories

| Category | Count | Decision |
|---|---:|---|
| `helper_fallback_or_generated_template` | 822 | Keep. Fallback/generator safety. |
| `comment_or_dev_memo` | 156 | Keep. Not player-facing runtime text. |
| `initial_dom_or_css_fallback` | 106 | Keep. Initial fallback before JS text application. |
| `local_data_display_fallback` | 90 | Keep. Compatibility fallback while single-file data definitions remain. |
| `reviewed_fallback_or_generated_text` | 80 | Keep for now. Mostly fallback fragments / generated display text. |
| `dev_or_debug_ui` | 2 | Keep. Dev/test only. |

## Confirmed removed / not present

The following are no longer present as reward/enemy text debt:

- `label_jp`
- `label_en`
- `custom_heading_ja`
- `custom_heading_en`
- `custom_effect_ja`
- `custom_effect_en`
- reward `notes`
- reward `*_v2` meta field names
- `ENEMY_META_TEXT`
- `討伐補正`
- `成長HP`
- `成長DHPS`
- `N-3補正`
- enemy internal profile notes
- hammer stage internal notes

## Remaining intentionally local fallback examples

These are not considered blockers for `ja.js` completion:

- card local fallback fields such as `nameJa` / `descJa`
- starter preset fallback labels
- enemy/theme/core display fallback maps
- research item `titleJa` / `descJa`
- tutorial select fallback object
- complete tuning confirmation fallback body
- core acquisition fallback lines
- generated reward/play-info descriptor fallback fragments

## Next recommended step

The Japanese source can be treated as stable enough to begin preparing `data/text/en.js`.

Before translating, use `data/text/ja.js` as the schema source and avoid deriving English text from old inline fallback fields.

Optional future cleanup, not required before `en.js`:

- move remaining generated fallback fragments into structured text maps if they become painful during translation
- split data definitions out of `index.html` after text work stabilizes
