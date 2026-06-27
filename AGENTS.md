# v238_autonomous_heavy_guard_state_source_fix
- GAME_VERSION: `v238_autonomous_heavy_guard_state_source_fix`
- Based on `v236_autonomous_valga_guard_display_fix`.
- Fixes Legendary Heavy Guard / slot break insurance in Autonomous Test when the protected build is the target-side actor temporarily represented as `enemy` by the reused main battle engine.
- Heavy Guard now nullifies direct Heavy damage and the Heavy break for autonomous target-side actors with restored `playerState`/guard charges, matching main battle behavior.
- Leaves Valga display/passive restore, RFBS4, interrupt ghost, Quick return FX, result display, and battle balance unchanged.

## v235 自律試験 調律型パッシブ復元修正

- GAME_VERSION: `v236_autonomous_valga_guard_display_fix`
- 基準: `v234_autonomous_start_gate_scroll_pass_fix`
- 自律試験でミラゼル等の調律型パッシブ互換スキルが適用されない問題を修正。
- 自律試験actor生成時、復元済み `playerState.runtime.compatSkills` / `characterPresetKey` を actor 側へ先に反映する。
- これにより `syncPlayerStateRuntimeFromBattle()` が空の `actor.compatSkills` でミラゼルの思考加速などを消してしまう問題を防ぐ。
- HPバー、妨害残像、クイック返却FX、戦闘バランス、RFBS4形式は変更なし。

## v227 自律試験待機札文字サイズの本編寄せ

- GAME_VERSION: `v234_autonomous_start_gate_scroll_pass_fix`
- 基準: `v226_autonomous_detail_max_hp_display_fix`
- 自律試験の待機札カード文字が本編手札カードより小さく見えていたため、待機札のカード名/基本情報/特殊情報の文字サイズ・行間・余白を本編 `battle-layout-v424` の手札カードに合わせた。
- カード枠サイズ、待機札パネル位置、戦闘処理、HPバー、妨害残影、クイック返却FX、RFBS4、リザルト、背景は変更なし。

## v226 自律試験プレイヤー詳細の最大HP表示修正

- GAME_VERSION: `v226_autonomous_detail_max_hp_display_fix`
- 自律試験のプレイヤー詳細で最大HPが実際のプレイヤーパネルHPより大きく表示される問題を修正。
- RFBS4/自律試験では summary.maxHp が最終最大HP、permanent.maxHpFlat が最大HP加算として残るため、詳細ViewModel再構築時に baseMaxHp を finalMaxHp - maxHpFlat へ正規化して二重加算を防止。
- 戦闘中actor.maxHpは従来通り summary.maxHp を正として使用。

# AGENTS.md

このファイルは、ChatGPT / Codex / その他AI支援ツールが Runeflow を編集・レビューする際に守る開発ルールです。


## v225 バリア反射の直接攻撃限定化

- GAME_VERSION: `v226_autonomous_detail_max_hp_display_fix`
- 基準: `v224_autonomous_barrier_reflect_fix`
- バリア反射を「直接解決された攻撃カード」に限定するよう修正。
- 反射条件を `sourceCardId` だけで判定せず、直接カード解決時に渡す `allowBarrierReflection` フラグも必須にした。
- これにより、雷の感電爆発、風切り、鋼追撃など、攻撃カードから派生した追加ダメージでは反射しない。
- 本編/自律試験とも、Quick/Strike/Heavy本体がバリアに吸収された場合のみ反射対象。
- HPバー、妨害残影、クイック返却FX、RFBS4、背景、リザルト表示は変更なし。

## v224 自律試験 バリア反射ダメージ適用修正

- GAME_VERSION: `v225_barrier_reflect_direct_attack_only_fix`
- 基準: `v223_autonomous_quick_return_fx_target_fix`
- 自律試験で結晶/バリアコアの反射ダメージが適用されない問題を修正。
- 自律試験はA/B双方を交互に `player`/`enemy` 視点へ差し替えるため、バリア所有者が一時的に `enemy` として扱われる。その場合も `game.autonomousPresentationContext` 中なら攻撃元actorへ反射を返す。
- 反射設定はactor自身の `playerState/coreState` からも補正を参照する。
- HPバー、妨害残影、クイック返却FX、RFBS4、背景、リザルト表示は変更なし。

## v223 自律試験 クイック返却FXの返却先補正

- GAME_VERSION: `v223_autonomous_quick_return_fx_target_fix`
- 基準: `v222_autonomous_interrupt_ghost_visual_catchup_fix`
- 自律試験のクイック返却FXで、返却先カードが待機札左端なのに線だけ別座標へ伸びる問題を修正。
- 原因は、返却直後・手札Presenter再描画前に対象 `.autonomous-hand-card` が `display:none` で、座標取得に失敗して本編手札側へfallbackしていたこと。
- 自律試験では表示カード座標が取れない場合、同indexの `.autonomous-hand-slot` を返却先として使う。返却元も `sourceSlotIndex` のactive cardを優先する。


## 正本

- 現在の実装基準は `index.html`。
- 現在の仕様書基準は `docs/specs/runeflow_realtime_casting_card_game_spec_v144_current_stabilization_spec.md`。
- 現在の実装には「調律盤自律試験」v0骨格が含まれる。正式名は `調律盤自律試験`、メニュー名は `自律試験`、英名は `Autonomous Board Test`。
- 世界観・用語・物語ルールは `docs/world/` 配下の資料を参照する。
- 仕様書、世界観資料、実装が食い違う場合は、勝手に判断せずユーザー確認を優先する。

## 変更方針

- 既存挙動を壊さない。
- 変更範囲は最小にする。
- 大規模リファクタは段階的に行う。
- 1回の作業で複数の大きな目的を混ぜない。
- UI調整、文言修正、データ外部化、JS分割は別作業として扱う。
- 画像アセットのパスやファイル名は、明示がない限り勝手に変更しない。
- セーブデータ構造に影響する変更は、必ず事前に確認する。

## 戻してはいけないこと

- 旧コア発動マーク `●` を復活させない。
- `✦` は刻印カード専用表示として扱う。
- 手札カード右上の刻印表示仕様を崩さない。
- 危険域コア個体戦前告知モーダルを大型シナリオ画面風に戻さない。
- 調律所準備背景を成果選択背景と混同しない。
- エピローグ表示はゲーム画面内の全画面背景として扱う。
- エピローグモーダルは v876 時点の小さめ幅、やや下寄せ、暗色スクロールバー方針を維持する。
- 戦闘開始前モーダルは v878 時点の `タイプ` + `保持コア` バッジ表示を維持する。
- 探索手記内で `調律印` を独立項目として復活させない。
- 危険域の説明で `必要なコア情報` や `接近条件` のような旧表現を復活させない。
- 調律盤が自動で記録・判断・場所提示するような表現を追加しない。
- 生命Lv2/Lv3のリカバー回復量+1/+2を消さない。HoTに統合しない。
- 生命HoTをRecover Heal倍率へ戻さない。
- 被ダメージ/被妨害軽減をUIで旧マイナス表記へ戻さない。
- JPの軽減系報酬で `軽減` と数値を詰めない。
- ENのReduction系報酬で `Reduction` と数値を詰めない。

## 表示ルール

- 被ダメージ / Damage Taken と被妨害 / Disruption Taken は、内部計算ではマイナス値を維持し、UI表示では軽減表記に変換する。
- JP報酬表示では `被ダメージ軽減 8%` / `被妨害軽減 20%` のように、`軽減` と数値の間にスペースを入れる。
- EN報酬表示では `Damage Taken Reduction 8%` / `Disruption Taken Reduction 20%` のように、`Reduction` と数値の間にスペースを入れる。
- JP表示では、4系統名は原則として `クイック` / `ストライク` / `ヘビー` / `リカバー` を使い、表示文中に `Quick` / `Strike` / `Heavy` / `Recover` を混ぜない。EN表示、内部ID、CSSクラス、ログIDはこの対象外。
- Lean / Balance系報酬は、条件と効果段階が一目で分かる表現にする。例: `合計構成値20以下で、与ダメージ +6% / 被妨害軽減 10%。合計12以下で効果2倍`。
- 生命コアの活力HoTはRecover回復量倍率ではなく固定tickで表示する。`HoT倍率` / `HoT総量=リカバー回復量×...` の旧表記を戻さない。
- Fire燃焼は現行ではダメージと残り燃焼回収→再付与が主題。旧仕様の遅延/与妨害説明を表示に戻さない。
- Player Details系では `軽減` や `↓` を値側ではなく項目名側に持たせ、値は正の数値だけにする。表示有無の判定は表示文字列ではなくraw値で行う。
- 詠唱時間、補充間隔、廃棄CD、構成値、Crystalの `Heal -50%`、Staggerの `Disruption against enemy +xxpt` は軽減表示変換の対象にしない。

## 文言・世界観ルール

- 手記はゲーム的説明を長く書かず、世界観上の観測・理解として書く。
- 地脈そのものが地表に露出して光るような表現は避ける。
- 地脈は、土地の内側を流れ、その滞留や偏りが土地や魔法生態に現れるものとして扱う。
- 完全調律は単純な悪ではなく、人間にとっては合理的な安全確保として扱う。
- 共生調律は完全な安全ではなく、危険を残したまま理解・調律し続ける道として扱う。
- `還流晶の反応体` は人格を持つ敵ではなく、意識未満の反応が調律盤越しに意味として返ってくる存在として扱う。

## 調律盤自律試験ルール

- 自律試験解放後は、解放モーダルを閉じても再表示できるよう、エリア選択ツールバーの「自律試験」ボタンを常設入口として扱う。


- 調律盤自律試験は公平なPvPではなく、保存ビルド同士の反応を見る研究所の試験機能として扱う。
- 解放タイミングは大還流点クリア後。エピローグ直後に割り込まず、次回エリア選択へ戻った時に解放案内を表示する。
- ビルドコードは開発中の正本として `RFBS4-...` 形式。IDで復元できる報酬/コア等はIDから復元し、再計算だけでは安全でない最終補正値は差分保持する。
- ビルドコードに演武seed/再現キーは含めない。再現キーは試験側の入力/結果に持たせる。
- 調律型・枠構造・構成値・カード構成は保存時点のものを尊重し、基本型限定にしない。
- ヘビー破壊など本編でランダムなものは、将来的に試験用RNGで再現する。破壊対象優先度は追加しない。
- 自律処理は賢くしすぎない。手札を待機順に見て、置ける札を空き枠に置く最低限の処理を基本とする。
- v0の自律試験は骨格/簡易試験であり、今後カード効果完全再現へ段階的に拡張する。
- 自律試験のプレイヤー詳細は保存済み `playerDetailViewModel` を正本にせず、表示時に `playerState` から再構築する。取得履歴は表示する。詠唱後硬直は詳細の現在値ではなく、盤面の詠唱枠postCastLockバーとして表示する。

- 自律試験入力/結果ページ背景は `assets/page_bg/bg_autonomous_test.png` を Area Select の `flow-layout-card` 全体へ敷く。内側の `autonomous-screen` には追加の背景枠を置かない。
- 自律試験中の上部中央操作パネル背景は `assets/battle_bg/panels/battle_panel_autonomous_control.png` を使う。
- 自律試験は入力画面の開始ボタン後、盤面を表示してからクリックでスタートする。速度倍率は `x0.5 / x1 / x2 / x4` を用意する。
- 自律試験リザルト表示中は盤面を残すが、一時的な戦闘FX（Heavy/Quick/Core/Status/破壊/カード/ダメージポップ等）はリザルトオーバーレイの前面に出さない。

## ログ/analyzer運用

- analyzer基準は `rtcg_log_analyzer_v2_5_zip_export.zip`。分析依頼時は `全ファイルZIP` で `rtcg_analysis_export.zip` を出す運用を基本にする。
- `endedAt` が空で `battleCount == battleWinCount` のようなランは、実敗北ではなくincomplete候補として読む。
- 低pick率だけで `niche` / `build` 報酬を弱いと断定しない。

## 実装チェック

変更後は、最低限以下を確認する。

- HTML / JS の構文エラーがないこと。
- タイトルから開始できること。
- エリア選択画面が正常に表示されること。
- 戦闘開始前モーダルが正常に表示されること。
- 探索手記が開けること。
- 危険域コア個体戦前告知が正常に表示されること。
- 大還流点調査後、共生 / 完全エピローグが正常に表示されること。
- エピローグを閉じた後、エリア選択へ正常に戻れること。

## リファクタ方針

ファイル分割は以下の順で進める。

1. GitHubで安定版を固定する。
2. 文字情報を段階的に外部化する。
3. 探索手記テキストを外部化する。
4. シナリオ / チュートリアル / エピローグ文言を外部化する。
5. UIラベルを外部化する。
6. CSSを分離する。
7. データ定義を分離する。
8. JSロジックを段階的に分割する。

最初から全体を大規模分割しない。


## 最新作業メモ（v217）

- 最新作業版は `v217_autonomous_result_delta_buttons_fix`。
- 自律試験リザルトに残HP割合とA/B差分表示を追加。
- 差分色は、有利=緑、不利=赤。被ダメージ/被妨害は低い方を有利として扱う。
- 再戦ボタンは「同じ再現キーで再戦」「別キーでもう一戦」。結果コピーはsecondary扱い。
- 戦闘処理、RFBS4、背景、HPバー、妨害残像、postCastLockには触れていない。

## 安定板向けメモ

- 戦闘画面システムタブでは、公開不要の言語表示設定とデバッグUIボタンを表示しない。
- 研究資源初期値は0を正とする。
- GAME_VERSIONは `v217_autonomous_result_delta_buttons_fix`。

- v146_autonomous_board_test_fixed_battle_layout: 自律試験バトル画面を専用の左右対称固定レイアウトに変更。上段はA/Bプレイヤー詳細＋中央操作/調律構成、下段はA/B盤面。中央ログとバトル中ツールバーは表示しない。本編戦闘処理接続は未実装。

- v145_autonomous_board_test_scroll_layout_fix: 自律試験トップ画面は縦スクロール前提とし、ビルドコード作成後のコード欄、A/B読み込み欄、試験開始/戻るボタンをすべて表示できるようにする。

- v148_autonomous_board_test_battle_engine_connect: 自律試験の操作パネルは `250,10 / 460×90`。バトル画面は指定pxパネルへ直接配置する。自律試験ランタイムは簡易DPS計算ではなく、本編の `updatePlayer` / `resolveCard` / `applyDamage` / `applyHeal` 等をA/B双方に差し替え適用する。双方とも本編プレイヤー処理として扱い、操作だけを自律AIに置き換える。試験中の乱数は再現キー由来RNGで `Math.random()` を一時差し替えする。


- v149_autonomous_board_test_result_runtime_fix: 自律AIの判断間隔は `0.20秒`。自律試験結果は戦闘画面上のオーバーレイとして表示し、盤面を残す。連続試験で重くなることを防ぐため、自律試験の `requestAnimationFrame` はトークンとIDで管理し、再戦/中止/入力戻り時にキャンセルする。結果コピー文はコピー時に生成し、結果オーバーレイには巨大なRFBSコード全文を常時表示しない。
- v150_autonomous_board_test_actor_fx_connect: 自律試験バトル画面にA/Bアクターパネル相当表示を追加。自律試験中の本編presentation/actor panel FXは通常戦闘DOMではなく自律試験A/B actor zoneへ流す。自律試験simGame側のheavyCombatEffectsを試験フレームで更新し、中止/再戦/入力戻り/開始時にFX残骸をcleanupする。今後の方針は、自律試験も最終的に本編と同じ表示方法へ寄せること。

## v166_battle_presenter_boundary handoff

Rollback base: `v150_autonomous_board_test_actor_fx_connect`.

Do not continue the v151-v165 visual patch line. It produced persistent dark-overlay/HP-bar update issues. From v166 onward, proceed by creating a presenter boundary first:

1. Main battle display exits should be gathered under `BattlePresenter`.
2. Main battle must remain visually/behaviorally unchanged after each presenter step.
3. Autonomous Board Test visual rebuilding should wait until presenter target methods exist.
4. Keep Autonomous Board Test-specific state isolated; do not add more broad CSS overrides to make it resemble the main battle screen.

v166 only introduces the first no-behavior-change presenter boundary and updates `GAME_VERSION`.

## v167_battle_presenter_hp_target

- Keep this version focused on presenter boundary work only.
- Do not reintroduce the v151-v165 autonomous battle display experiments.
- HP bar DOM updates for the main battle now use an explicit BattlePresenter target. Use this as the pattern before adding A/B autonomous presenter targets.

## v168_battle_presenter_slot_target

- Continue from `v167_battle_presenter_hp_target`.
- Keep Autonomous Board Test visual rebuilding stopped; do not reintroduce v151-v165 display experiments.
- Main battle cast/reserve lane updates now have presenter target helpers:
  - `createBattlePresenterSlotSource()`
  - `getBattlePresenterSlotRefs()`
  - `renderSlotsStructureToTarget()`
  - `renderMainSlotsStructure()`
  - `renderSlotTimersToTarget()`
  - `renderMainSlotTimers()`
- `updateSlotVisual()` accepts an actor/context override so later A/B presenter targets can render a non-global actor without directly borrowing `game.player` / `game.enemy`.
- Main battle behavior should remain unchanged; this is presenter-boundary work only.

## v169_battle_presenter_hand_target

- Continue from `v168_battle_presenter_slot_target`.
- Keep Autonomous Board Test visual rebuilding stopped; do not reintroduce v151-v165 display experiments.
- Main battle hand/standby-card rendering now has presenter target helpers:
  - `getBattlePresenterHandRefs()`
  - `renderHandTitleToTarget()`
  - `renderHandToTarget()`
  - `renderMainHand()`
- `updateHandVisual()` is now a compatibility wrapper over `renderMainHand()`.
- Main battle behavior should remain unchanged; this is presenter-boundary work only.

## v170_battle_presenter_actor_target

- Continue from `v169_battle_presenter_hand_target`.
- Keep Autonomous Board Test visual rebuilding stopped; do not reintroduce v151-v165 display experiments.
- Main battle actor/status/FX lookup now has presenter target helpers:
  - `getBattlePresenterActorSide()`
  - `getBattlePresenterActorTarget()`
  - `getBattlePresenterActorZone()`
  - `getBattlePresenterActorLayer()`
  - `refreshActorPanelStatusToTarget()`
  - `renderActorStatesToTarget()`
  - `renderMainActorStatesToTarget()`
- `renderDangerAndStates()` remains as a compatibility wrapper but now delegates to the presenter target path.
- Main battle behavior should remain unchanged; this is presenter-boundary work only.

## v171_autonomous_presenter_target_foundation

- Continue from `v170_battle_presenter_actor_target`.
- Do not reintroduce the v151-v165 autonomous visual experiments.
- Autonomous Board Test now has an initial A/B presenter target bridge for HP and actor status using the current stable v150-style DOM.
- Keep future Autonomous Board Test presenter work incremental:
  1. HP/status bridge (this version)
  2. slot target bridge
  3. hand target bridge
  4. only then revisit visual parity/background work

## v174_autonomous_slot_presenter_safe_retry

- Continue from `v171_autonomous_presenter_target_foundation`, not from v172/v173.
- v172 slot targetization was rejected because it changed autonomous slot cards into an unclear remaining-time-focused display.
- The safe retry keeps the exact v171 slot HTML and moves the update behind presenter-style helper functions instead of changing the visual renderer.
- Do not switch autonomous active/reserve slots to the generic main-battle slot renderer until the slot display data contract is verified against the current autonomous DOM.
- Next safe step: hand target bridge, or refine slot data tests, but do not reintroduce v151-v165 visual parity experiments.

## v175_autonomous_hand_presenter_safe_target

- Continue from `v174_autonomous_slot_presenter_safe_retry`.
- Autonomous Board Test hand/standby-card rendering now has a safe presenter target bridge.
- Keep the exact v171/v174 hand visual HTML for now; this is a boundary step, not a visual rewrite.
- New helpers:
  - `createAutonomousHandDisplayData(side)`
  - `buildAutonomousHandHtmlFromDisplayData(side, display)`
  - `renderAutonomousHandToPresenterTarget(target, side)`
- `renderAutonomousSideToPresenterTarget()` owns HP/status/slot/hand updates for each side.
- Do not reintroduce v151-v165 display experiments. Visual parity/background work should wait until the presenter target boundary is stable.

## v176_autonomous_presentation_layer_target

- Continue from `v175_autonomous_hand_presenter_safe_target`.
- Autonomous presentation actor-layer lookup now prioritizes the autonomous side presenter target when `game.player` / `game.enemy` is temporarily bound to an Autonomous Board Test actor.
- This keeps FX/status lookup on the presenter-target path and avoids falling back to the main battle player/enemy layers during autonomous simulation.
- No visual rewrite was performed. Keep future steps incremental and do not reintroduce the v151-v165 visual patch line.


## v177_autonomous_hp_layer_parity_step

- Base: `v176_autonomous_presentation_layer_target`.
- First small visual parity step after the presenter-target boundary proved stable.
- Autonomous Board Test A/B actor HP bars now use a layered HP structure closer to the main battle bar:
  - `bar` / `bar-fill`
  - `hp-layer-back`
  - `hp-num`
  - autonomous scoped data attributes for target lookup.
- `createAutonomousSidePresenterTarget()` now provides the autonomous HP back layer to `applyHpLayerBarTarget()`.
- No slot/hand/background visual rewrite was performed; v151-v165 display experiments remain excluded.

## v178_autonomous_hand_card_parity_step

- Baseline: `v177_autonomous_hp_layer_parity_step`.
- Autonomous Board Test hand/waiting cards are now updated through the existing presenter hand target path using a scoped main-like hand-card DOM skeleton.
- Use `renderHandToTarget(target, actor, { side: 'autonomous-a/b', cardClassExtra: 'autonomous-hand-card' })` for A/B waiting card fill.
- The scoped CSS copies only the main hand-card material needed for autonomous waiting cards. Do not reintroduce broad `.battle-layout-v424` inheritance on the autonomous battle layout.
- HP, slots, actor state, FX routing, battle logic, and fixed panel coordinates are unchanged from v177.
- Next safe step should be another small parity step, preferably cast/reserve mini-card visual data preparation before changing visible mini-card structure.


## v179_autonomous_slot_card_parity_step

- Based on `v178_autonomous_hand_card_parity_step`.
- Advances the next small display parity step: autonomous A/B active and reserve cards now use a scoped `mini-card slot-card`-style structure.
- Keeps the v174/v178 presenter data path and battle behavior intact; only the active/reserve card HTML structure and scoped CSS were adjusted.
- Preserves card names plus remaining/progress text for active cards. Reserve cards show a compact queued label.
- Does not reintroduce the v151-v165 dark overlay/HP experiments. HP, hand cards, FX routing, and battle logic are unchanged.

## v180_autonomous_empty_slot_visual_fix

- Based on `v179_autonomous_slot_card_parity_step`.
- Only autonomous board test active/reserve empty-slot visuals changed.
- Empty slots now render as `autonomous-slot-empty` instead of `mini-card slot-card`, avoiding card-colored parchment backgrounds in empty casting/queue cells.
- Occupied slot mini-card parity display and battle behavior are unchanged.

## v181_autonomous_tuning_panel_parity_fix

- Based on `v180_autonomous_empty_slot_visual_fix`.
- Small Autonomous Board Test display parity step for only the tuning composition panels.
- A/B tuning panels are moved back to the requested fixed coordinates: `245,110 / 230x90` and `485,110 / 230x90`.
- The panels no longer show tuning preset names or acquired core summaries; they show only the composition title and track values, matching the user's earlier requirement.
- No battle logic, HP, hand, slot, FX, or background changes.

## v182_autonomous_detail_panel_parity_step

- Continue from `v181_autonomous_tuning_panel_parity_fix`.
- Changed only Autonomous Board Test A/B player detail panel styling.
- Use `assets/battle_bg/panels/battle_panel_player_detail.png` directly on `.autonomous-battle-detail`.
- Keep all autonomous presenter target logic and battle behavior unchanged.
- Do not reintroduce v151-v165 broad layout/background/HP experiments.
## v183_autonomous_board_panel_bg_parity_step

- Based on `v182_autonomous_detail_panel_parity_step`.
- Small visual parity step for only the Autonomous Board Test outer A/B battle-board and waiting-card panel surfaces.
- A-side board now uses `assets/battle_bg/panels/battle_panel_player.png`.
- B-side board now uses `assets/battle_bg/panels/battle_panel_enemy.png`.
- A/B waiting-card panels now use `assets/battle_bg/panels/battle_panel_hand.png`.
- No battle logic, presenter target path, HP, slots, hand card rendering, FX routing, detail panel, or tuning panel changes.
- This intentionally avoids broad main-battle layout class inheritance and keeps the v151-v165 dark-overlay/HP experiments excluded.



## v185_autonomous_tuning_content_parity_fix

- Based on the confirmed v183 panel-background state.
- Restored the v182/v183 autonomous detail, A/B board, and hand panel background image parity that was accidentally lost in v184.
- Updated the autonomous A/B tuning composition panels to use the main battle composition-symbol style: four track rows, count, 20 symbols, tier glyphs, and inscription ✦ coloring.
- Kept HP, cards, slot behavior, FX, battle logic, and fixed layout unchanged.

## v186_autonomous_tuning_dense_parity_fix

- Continue from `v185_autonomous_tuning_content_parity_fix`.
- Only the Autonomous Board Test tuning composition panel density was changed.
- Keep the v183/v185 image parity and do not reintroduce v184's missing-panel-image issue.
- The A/B tuning panels remain fixed at `245,110 / 230x90` and `485,110 / 230x90`.
- The tuning panel should show the title plus all four composition rows within the panel, using compact main-battle-like row spacing.

## v187_autonomous_tuning_main_parity_fix

- Latest work continues from `v186_autonomous_tuning_dense_parity_fix`.
- The autonomous tuning composition panel now follows the main battle indicator rhythm more closely instead of using the overly-compressed v186 row.
- Scope intentionally limited to tuning panel CSS density/spacing. Do not reintroduce v151-v165 autonomous display experiments.

## v188_autonomous_tuning_symbol_dedupe_fix

- Autonomous tuning panel symbol cleanup only.
- Cause: autonomous tuning rows render real `.indicator-glyph` text, while global `.indicator-node::before` glyph rules still applied, making symbols look doubled.
- Fix: scoped autonomous tuning panels disable pseudo glyphs and override inscription `✦` color per track.


## v190_autonomous_tuning_shift_next_step

- Based on v189 autonomous tuning layout parity.
- Shifted the autonomous A/B tuning composition rows slightly to the right.
- Kept the deduped indicator glyph path, system-colored inscription stars, panel images, HP, hand, cast/reserve cards, FX, battle logic, and fixed coordinates unchanged.
- This is the final small tuning-panel alignment step before moving to the next autonomous battle UI parity task.

## v191_autonomous_player_hand_panel_parity_step notes

- Use `runeflow_autonomous_tuning_shift_next_step.zip` / `v190_autonomous_tuning_shift_next_step` as the base.
- v191 changes are intentionally scoped to Autonomous Board Test player board and waiting-hand panel presentation.
- Do not reintroduce the broad v151-v165 dark-overlay/HP experiments.
- A/B player boards should avoid autonomous-only labels in the board body; keep the layout close to the main battle player panel, but keep it scoped to autonomous CSS/DOM.
- Waiting hand panels should show draw remaining + gauge and fill the 465x120 panel height; drop/discard and think-slow remain absent.

## v192_autonomous_player_hand_panel_fit_fix

Autonomous Board Test display refinement based on v191. Only the A/B player board and waiting hand panel were adjusted. Keep the fixed panel coordinates and all presenter/engine behavior unchanged. The player board should be treated as a main-battle-style entity panel with a 60px actor header and cast slots below; the hand panel should keep draw timer/gauge tightly grouped on the left.

## v193_autonomous_actor_hand_parity_fix

- Continue from `v192_autonomous_player_hand_panel_fit_fix`.
- Scope of this step is only the Autonomous Board Test player panel and waiting-card panel parity pass.
- The actor layer must cover the entire A/B player panel, not just the top strip.
- HP must follow the main battle rule: name-line placement, `current / max` text, variable max-HP width, blue for A/player side, red for B/enemy side.
- Active and reserve mini-cards must be the same size.
- Waiting-card panel must not show the deck count.
- Autonomous active mini-cards should display the main battle interruption residual ghost band/edge.
- Do not reintroduce the v151-v165 dark overlay / HP experiments.

## v194_autonomous_actor_fx_interrupt_fit_fix

- Continue from `v193_autonomous_actor_hand_parity_fix`.
- This step is scoped to Autonomous Board Test actor panel fit and FX/interrupt presentation timing.
- HP text should be integer `current / max`, not decimal.
- Use main battle status badge generation via `refreshActorPanelStatusToTarget()` for autonomous actor state lines; do not maintain a separate autonomous badge text implementation.
- Actor status badges should start directly under the name and wrap compactly across two lines.
- Active and reserve mini-cards should share the compact reserve-card height; do not enlarge reserve cards to active-card size.
- Autonomous combat FX should advance on the autonomous runtime clock and be updated once per simulation step, not once per A/B side update.
- Interruption residual ghost bands should expire/fade using the same lifecycle as main battle, with autonomous runtime time as the clock.
- Keep deck count hidden in the waiting-card panel; do not reintroduce drop/discard or think-slow UI.
- Do not reintroduce v151-v165 dark overlay / HP experiments.

## v195_autonomous_actor_fx_pause_fit_fix

- Continue from `v194_autonomous_actor_fx_interrupt_fit_fix`.
- Keep the scope narrow: Autonomous Board Test actor panel HP/badges, active/reserve mini-card size, pause behavior, and interruption residual ghost lifecycle only.
- Do not call `renderAreaSelectUi()` when toggling autonomous pause; update the pause/resume button text in place to preserve FX DOM.
- HP bars must update both number and visual width every frame. Use the shared HP layer calculation, but also write track/fill/back widths directly to the autonomous presenter target.
- Autonomous badges should appear as main-battle `status-chip` HTML in the state-line under the name. Render A and B actors as player-style panels for badge generation because actor.kind is temporarily swapped during A/B battle-engine calls.
- Active and reserve mini cards should remain the same size, but should not be as small as v194.
- Interruption residual ghost/fade should use the main `applyMiniCardGhostOverlay()` lifecycle after slot rendering.
- Do not reintroduce v151-v165 dark overlay / HP experiments.

## v196_autonomous_actor_hp_badge_ghost_fix

- Continue from `v195_autonomous_actor_fx_pause_fit_fix`.
- Keep the scope narrow: Autonomous Board Test actor HP visual update, badge placement, and interruption ghost lifecycle stability.
- The actor status line must be a sibling of the HP box, not nested inside it; otherwise absolute positioning starts from the HP box and badges drift toward the center.
- Autonomous HP bars should use the shared 300HP layer calculation but write concrete pixel widths to the A/B HP track/fill/back elements.
- Avoid rebuilding the autonomous slot DOM every frame just because remaining seconds/progress changed. Rebuild only when slot structure/card identity changes, then update progress and text in place.
- Pause should not rebuild the autonomous screen. It may toggle a local paused class to pause visual CSS animations while runtime time is stopped.
- Do not reintroduce v151-v165 dark overlay / HP experiments.

## v197_autonomous_interrupt_ghost_lifetime_fix

- Continue from `v196_autonomous_actor_hp_badge_ghost_fix`.
- HP bars are confirmed OK by the user; do not change HP behavior in this step.
- Autonomous interruption residual ghosts now use stable display-side canonical IDs (`a_active_N` / `b_active_N`) instead of relying on p/e perspective slot IDs during rendering.
- Keep mirroring from combat-side p/e slot IDs into canonical A/B IDs when `rememberCastInterruptGhost()` records/refreshes a ghost.
- Prune autonomous ghost records on each autonomous render frame and clear them on autonomous presentation cleanup/start.
- Scope is only interruption ghost lifetime/fade/delete behavior. Avoid reintroducing broad display/CSS experiments.

## v198_autonomous_interrupt_ghost_fade_match_fix

- Based on v197_autonomous_interrupt_ghost_lifetime_fix.
- Main battle interrupt ghost behavior was confirmed in code: record lifetime `now + 1.4`, fade duration `0.16`.
- Autonomous ghost canonicalization now treats the A/B canonical slot ID as the display source of truth once created.
- Legacy p/e ghost records are only mirrored into A/B canonical records when no canonical record exists or the source record is genuinely newer.
- This avoids repeatedly overwriting a fading canonical record with a non-fading legacy record.

## v199_autonomous_interrupt_ghost_fade_condition_visual_fix

- Continue from `v198_autonomous_interrupt_ghost_fade_match_fix`.
- Keep scope strictly on Autonomous Board Test interruption residual ghosts; do not touch HP bars, actor panel coordinates, hand cards, seeds, or battle logic.
- Main rule to preserve: residual fade starts when either `expireAt = now + 1.4` is reached or current cast progress reaches the first pre-interrupt edge (`rightProgress`). Do not start fading at `expireAt - fadeDuration`.
- Fade duration remains `0.16`, but autonomous visual fade uses real elapsed display time after fade begins so speed controls do not make the fade look like an instant delete.
- Keep v198 canonical A/B slot IDs (`a_active_N` / `b_active_N`) as the display source of truth and avoid legacy p/e records overwriting a fading canonical record.

## v200_autonomous_interrupt_ghost_legacy_loop_fix

- Continue from `v199_autonomous_interrupt_ghost_fade_condition_visual_fix`.
- Keep scope strictly on Autonomous Board Test interruption residual ghosts; do not touch HP bars, actor panel coordinates, hand cards, seeds, or battle logic.
- Preserve the main rule: fade starts when either `expireAt = now + 1.4` is reached or current cast progress reaches the first pre-interrupt edge (`rightProgress`).
- Canonical A/B ghost records remain the display source of truth.
- When a canonical A/B ghost begins or completes fade, clear matching legacy p/e records so stale legacy ghosts cannot be re-mirrored after canonical deletion.
- Do not mirror legacy records that are already fading.


## v201_autonomous_player_detail_parity_fix

- Continue from `v200_autonomous_interrupt_ghost_legacy_loop_fix`.
- Scope is only the Autonomous Board Test A/B player detail display. Do not change HP bars, actor panel placement, card panels, seeds, build-code serialization, battle logic, or interruption ghost lifecycle.
- A/B player detail should reuse the same Player Detail ViewModel renderer path as the main battle and add the `play-info-panel` structure so current values / line bonuses use the same compact two-column layout.
- Keep acquired reward history visible in autonomous details by preserving `includeAcquired:true` for build snapshots and loaded build detail rendering.
- Keep the parchment detail-panel look and main-battle paper ink/readability rules.

## v202_autonomous_acquired_history_badge_dedupe_fix

- Based on `v201_autonomous_player_detail_parity_fix`.
- Scope is limited to Autonomous Board Test A/B player detail acquired-history display.
- HP bars, actor panels, card panels, interruption ghosts, seeds, build-code serialization, and battle logic are unchanged.
- Core Echo / Core Ascension acquired-history rows are deduped as ownership-style findings, preventing the same core finding from appearing twice when compatibility tracking contains duplicate ids.
- Acquired-history rows now use main-battle-style rarity badges instead of the generic `取得` / `Acquired` label, while keeping the acquired-history section visible in autonomous details.

## v203_autonomous_detail_vm_rebuild_fix

- Based on v202_autonomous_acquired_history_badge_dedupe_fix.
- Autonomous battle player-detail panels now rebuild the detail ViewModel from the saved playerState at render time instead of trusting cached playerDetailViewModel data embedded in old build snapshots/build codes.
- This makes display-only acquired-history fixes apply to existing saved builds without requiring the user to re-save the build.
- Keeps the v202 acquired-history changes: Core Echo / Core Ascension display dedupe and rarity-badge labels instead of the generic acquired label.
- No HP bar, interrupt ghost, actor panel, card display, tuning composition, seed/build-code format, or battle-engine changes.


## v204_autonomous_post_cast_lock_detail_fix

- Based on v203_autonomous_detail_vm_rebuild_fix.
- Superseded by v205: the temporary Player Detail current-value row for post-cast lock is no longer desired.

## v205_autonomous_post_cast_lock_bar_fix

- Based on v204_autonomous_post_cast_lock_detail_fix.
- User clarification: do not show post-cast lock in Player Detail current values.
- Autonomous Board Test active cast lanes now include the same `.slot-lock-line` / `.slot-lock-line-fill` post-cast lock bar used by main battle lanes.
- The lock bar is shown only when a slot has no active card and `slot.lockTime > 0`, with width based on `lockTime / lockDuration`.
- Keep acquired-history dedupe/badges and player-detail parity from v202/v203.
- No HP bar, interruption ghost, hand card, build-code, seed, or battle-engine changes.


## v206_autonomous_ai_interval_rng_fix

- Based on `v205_autonomous_post_cast_lock_bar_fix`.
- Autonomous Board Test build codes now include an optional per-build `aiDecisionInterval` setting for the autonomous hand-card placement attempt interval.
- The saved-build code creation UI exposes `補充札使用間隔 / Card Use Interval` as a number input from 0.2s to 1.5s in 0.1s steps. Existing builds default to 0.2s.
- A/B runtime sides use their own saved interval for `autonomousRunAiForSide()` instead of the old global fixed 0.20s interval.
- Result summaries/copy text include the interval so match outcomes can be interpreted with the operation tempo visible.
- Autonomous opening hands no longer reuse the exact saved hand/deck order from the cleared run. The test rebuilds the opening bag from the saved build construction and shuffles it under the replay RNG.
- Blank replay keys therefore produce varied opening hands; explicit replay keys reproduce the same opening hand and combat RNG sequence more reliably.
- The autonomous simulation frame loop now advances combat using a fixed 0.025s simulation step with an accumulator, reducing frame-rate/timing drift in replay-key results.
- No HP bar, interruption ghost, post-cast lock bar, player-detail, or main battle logic changes.


## v207_autonomous_ai_interval_override_layout_fix

- Based on `v206_autonomous_ai_interval_rng_fix`.
- Autonomous Board Test loaded A/B build-code panels now expose a per-side `補充札使用間隔 / Card Use Interval` selector.
  - Loading a code initializes the selector from the code's `meta.aiDecisionInterval`.
  - Changing it overrides only the current test condition; it does not mutate or regenerate the loaded build code.
  - The actual interval used at start is stored in the runtime/result summary as before.
- The replay RNG seed basis now includes the active A/B interval override values, so the same replay key with different operation intervals is treated as a distinct condition.
- The Autonomous Board Test input layout is now two columns: left column = saved build over test settings; right column = A build code over B build code.
- Player name/build name editing and build-code generation remain limited to the saved-build panel. A/B loaded-code panels only allow the operation interval test override.
- No HP bar, interruption ghost, post-cast lock bar, player detail, card-panel, or battle-engine changes.


## v210_autonomous_input_status_layout_fix

- Based on `v208_autonomous_input_compact_layout_fix`.
- Scope is limited to Autonomous Board Test input/setup UI compaction.
- Replay key input and Start/Back actions in the Test Settings panel now share one row to reduce vertical height.
- A/B Card Use Interval selectors now use the same dark select styling as the saved-build interval selector.
- A/B Detail summaries now use the same compact three-line format as the saved-build summary.
- No HP bar, interruption ghost, postCastLock bar, player detail, battle panel, RNG, build-code schema, or battle-engine changes.


## v208_autonomous_input_compact_layout_fix

- Based on `v207_autonomous_ai_interval_override_layout_fix`.
- Scope is limited to Autonomous Board Test input/setup UI compaction.
- Saved-build summary is compressed to three lines: player/build, tuning form + HP/hand/slots/QSHR, and cores.
- Saved-build `補充札使用間隔 / Card Use Interval` is now a select dropdown instead of a free number input.
- Generated build code is displayed in a compact 2-line readonly textarea.
- A/B build-code inputs are 1-line textareas.
- A/B loaded-code controls keep Load, Detail, and Card Use Interval on a single row; the interval selector remains a current-test-only override and does not mutate the build code.
- A/B Detail buttons are now functional: they toggle a compact loaded-build summary below the row.
- Test settings spacing is compacted by moving actions directly below the replay-key field and status text below the buttons.
- No HP bar, interruption ghost, postCastLock bar, player detail, battle panel, RNG, build-code schema, or battle-engine changes.


## v213_autonomous_build_code_v4_recipe_pack_fix

- Based on `v212_autonomous_build_code_v3_status_fix`.
- Scope is limited to Autonomous Board Test build-code size.
- Newly generated build codes use `RFBS4-`, a recipe-pack payload designed for the current development version.
- Old `RFBS1-` / `RFBS2-` / `RFBS3-` compatibility is not maintained in this development artifact.
- RFBS4 stores ids/material values only where possible: reward/core ids are encoded through current definition tables, rendered display data and derived core state are omitted, and final non-recomputable modifier totals are kept as sparse non-default paths.
- No short external ID/server-storage scheme is used.
- No HP bar, interruption ghost, postCastLock bar, player detail, battle panel, RNG/replay-key, or battle-engine changes.

## v212_autonomous_build_code_v3_status_fix

- Based on `v210_autonomous_input_status_layout_fix`.
- Scope is limited to Autonomous Board Test input/setup usability and build-code size.
- A/B loaded build summaries are now always visible after loading; the redundant Detail toggle button has been removed.
- Newly generated build codes prefer compact `RFBS2-` format using browser-native deflate compression. Existing `RFBS1-` codes remain readable.
- Build-code payload generation removes rendered `playerDetailViewModel`, `pickedRewardLabels`, and stale end-of-run card collection arrays because they are reconstructed or not used by Autonomous Test startup.
- No HP bar, interruption ghost, postCastLock bar, player detail, battle panel, RNG/replay-key, or battle-engine changes.


### v219 自律試験 保存ビルド構成値記録修正
- 自律試験保存ビルドの構成値は、終了時の deck/hand 状態ではなく `playerState.indicators.current` を正とする。
- `getAutonomousTrackCountsFromPlayerState` は indicators が存在する場合、`collections.deck` で上書きしない。
- 保存済みスナップショット表示とRFBS4生成も、playerState側の構成値を優先する。

### v220 自律試験 妨害残影保持条件復旧

- GAME_VERSION: `v223_autonomous_quick_return_fx_target_fix`
- v219を基準に、自律試験の妨害残影が生成直後に消える/1.4秒保持側が効かないように見える問題を修正。
- `rememberCastInterruptGhost` で妨害前の残り詠唱時間を `rightRemaining` として保存し、残影の catch-up 判定を残り時間ベースでも行う。
- 生成と同一シミュレーション時刻では catch-up fade を開始しないガードを追加。
- HPバー、RFBS4、背景、リザルト、保存ビルド構成値、戦闘処理本体は変更なし。

