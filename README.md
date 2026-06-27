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

# Runeflow build note

この版は `runeflow_v144_stable_public_baseline.zip` を基準に、クリアビルド共有・比較用の外伝機能「調律盤自律試験」v0骨格を追加した試作版です。
本編の攻略バランスは触らず、大還流点クリア後の保存ビルドをコード化し、A/Bビルドを読み込んで簡易自律試験を実行できる導線を追加しています。

## 最新基準

- 実装基準: `index.html`
- GAME_VERSION: `v226_autonomous_detail_max_hp_display_fix`
- 仕様書基準: `docs/specs/runeflow_realtime_casting_card_game_spec_v144_current_stabilization_spec.md`
- 直前基準: `runeflow_lean_reward_text_fix.zip`
- analyzer基準: `rtcg_log_analyzer_v2_5_zip_export.zip`



## v225 バリア反射の直接攻撃限定化

- GAME_VERSION: `v225_barrier_reflect_direct_attack_only_fix`
- 基準: `v224_autonomous_barrier_reflect_fix`
- バリア反射を「直接解決された攻撃カード」に限定するよう修正。
- 反射条件を `sourceCardId` だけで判定せず、直接カード解決時に渡す `allowBarrierReflection` フラグも必須にした。
- これにより、雷の感電爆発、風切り、鋼追撃など、攻撃カードから派生した追加ダメージでは反射しない。
- 本編/自律試験とも、Quick/Strike/Heavy本体がバリアに吸収された場合のみ反射対象。
- HPバー、妨害残影、クイック返却FX、RFBS4、背景、リザルト表示は変更なし。

## v224 自律試験 バリア反射ダメージ適用修正

- GAME_VERSION: `v224_autonomous_barrier_reflect_fix`
- 基準: `v223_autonomous_quick_return_fx_target_fix`
- 自律試験で、結晶/バリアコアの反射ダメージが相手側へ適用されない問題を修正。
- 本編ではバリア所有者が player、攻撃者が enemy の場合だけ反射していたが、自律試験ではA/B双方を交互に player/enemy 視点へ差し替えるため、バリア所有者が一時的に enemy 側になるケースがあった。
- `game.autonomousPresentationContext` 中は、target側のバリアが攻撃を吸収した場合にも、攻撃元actorへ反射ダメージを返すようにした。
- バリア昇華/残響系の反射補正も、actor自身の `playerState/coreState` から確認できるようにした。
- HPバー、妨害残影、クイック返却FX、RFBS4、背景、リザルト表示は変更なし。

## v223 自律試験 クイック返却FXの返却先補正

- GAME_VERSION: `v223_autonomous_quick_return_fx_target_fix`
- 基準: `v222_autonomous_interrupt_ghost_visual_catchup_fix`
- 自律試験でクイック返却FXの線が、実際の返却先である待機札左端ではなく別座標へ伸びる問題を修正。
- 返却カードは `actor.hand` へ戻った直後、手札Presenter再描画前の1フレームでは `.autonomous-hand-card` がまだ `display:none` のことがあるため、表示カードが取れない場合は `.autonomous-hand-slot` を返却先座標として使うようにした。
- 自律試験中は返却元も `sourceSlotIndex` のアクティブ札を優先し、同じuidが手札側に現れた時の座標取り違えを避ける。
- 本編のクイック返却FX、HPバー、妨害残影、RFBS4、リザルト、戦闘処理本体は変更なし。

## v222 自律試験 妨害残影の視覚復帰判定修正

- 基準: `v221_autonomous_interrupt_ghost_catchup_restore_fix`。
- 自律試験の妨害残影で、1.4秒保持は復旧したが、詠唱進行が妨害前地点へ戻ってもフェードへ入らない問題を修正。
- `activeState` 側の進行率/残り時間判定に加えて、直前に更新済みの実表示 `.cast-progress` 幅を読み、表示上の進行バーが残影右端へ到達した場合も即フェード開始するよう調整。
- これにより、canonical A/B残影の内部値がミラー後にズレても、見た目上の「妨害前地点到達」を優先して本編同様にフェードへ入る。
- HPバー、RFBS4、背景、リザルト、保存ビルド構成値、戦闘処理本体は変更なし。


## v220 自律試験 妨害残影保持条件復旧

- GAME_VERSION: `v222_autonomous_interrupt_ghost_visual_catchup_fix`
- 基準: `v219_autonomous_saved_build_composition_fix`
- 自律試験の妨害残影が、妨害直後に即座に catch-up 判定へ入り、1.4秒保持側の条件が効いていないように見える問題を修正。
- 残影生成時に「妨害前の残り詠唱時間」を `rightRemaining` として記録し、妨害前地点への復帰判定は進行率だけでなく残り時間ベースでも判定する。
- 残影生成と同じシミュレーション時刻では catch-up fade を開始しないガードを追加し、生成直後の同フレーム消滅を防止。
- HPバー、RFBS4、背景、リザルト、保存ビルド構成値、戦闘処理本体は変更なし。

## v219 自律試験 保存ビルド構成値記録修正

- 自律試験用保存ビルドの調律構成値を、戦闘終了時の残り山札ではなく、調律構成インジケータの現在値から保存するよう修正。
- クリア直後の手札/山札/捨て札の偏りで、Q/Rなどが 1 として記録される問題を防止。
- 既存保存スナップショットの表示/コード生成も、playerState の indicator 情報がある場合はそちらを優先して再計算するよう調整。

## v218 自律試験 リザルト中FXレイヤー修正

- 自律試験リザルト表示時に、ヘビーなどのcombat FXがリザルトカードの上に見える問題を修正しました。
- リザルト表示中は、自律試験盤面内の一時FXレイヤーを非表示/cleanupし、停止した盤面とリザルトだけが見えるようにしました。
- リザルトオーバーレイのz-indexを引き上げ、演出レイヤーより前面に固定しました。
- HPバー、妨害残像、postCastLockバー、RFBS4、背景アセット、戦闘処理本体は変更していません。

## v217 自律試験 リザルト差分/再戦ボタン調整

- 自律試験リザルトの残HPに割合表示を追加しました。
- A/Bそれぞれの主要数値に相手との差分を表示し、有利差分は緑、不利差分は赤で表示します。被ダメージ/被妨害は低い方を有利として扱います。
- 再戦ボタン文言を「同じ再現キーで再戦」「別キーでもう一戦」へ変更しました。
- 「結果をコピー」ボタンをメイン色から通常の secondary ボタンへ変更しました。
- HPバー、妨害残像、postCastLockバー、RFBS4、背景アセット、戦闘処理本体は変更していません。

## v216 自律試験 開始待機/速度/ツールバー調整

- 自律試験入力ページの上部メニューバーを、他のArea Selectページと同じ余白・位置に戻しました。
- 自律試験開始後、盤面表示直後はシミュレーションを進めず、クリックでスタートする開始待機オーバーレイを追加しました。
- 自律試験の速度倍率に `x0.5` を追加しました。
- HPバー、妨害残像、postCastLockバー、RFBS4、背景アセット、戦闘処理本体は変更していません。

## v215 自律試験 ページ背景適用範囲修正

- 自律試験ページ背景 `assets/page_bg/bg_autonomous_test.png` の適用先を、内側の `autonomous-screen` パネルから Area Select の `flow-layout-card` 全体へ変更。
- 入力/結果画面側の `autonomous-screen` の背景・枠・影を無効化し、余計な内側パネル枠を廃止。
- 試験中の上部中央操作パネル背景は v214 のまま維持。

## v214 自律試験 アセット背景反映

- v213を基準に、ユーザー調整済みの最新 `assets_v213.zip` を取り込みました。
- 自律試験入力ページ背景として `assets/page_bg/bg_autonomous_test.png` を適用しました。
- 自律試験中の上部中央操作パネル背景として `assets/battle_bg/panels/battle_panel_autonomous_control.png` を適用しました。
- RFBS4、入力画面UI、HPバー、妨害残像、postCastLockバー、戦闘処理は変更していません。

## v213 自律試験 RFBS4レシピパック形式
- v212を基準に、自律試験ビルドコードの生成形式を `RFBS4-` へ更新。
- 開発中のため、旧 `RFBS1-` / `RFBS2-` / `RFBS3-` 互換は不要とし、新規生成・読み込みの正本をRFBS4へ寄せた。
- RFBS4では、報酬・コアなどIDで復元できるものは定義表のID/インデックスから復元し、表示用VMや派生値を保存しない。
- 報酬から安全に再計算しきれない最終補正値は、非既定値だけをスパース配列で保持する。
- 短縮ID方式（外部保存/サーバー参照）は採用しない。
- HPバー、妨害残像、postCastLockバー、プレイヤー詳細、戦闘処理、RNG/再現キー処理は変更していない。

## v212 自律試験 RFBS3短縮コード + 入力状態表示調整
- v211を基準に、自律試験ビルドコードの生成優先形式を `RFBS3-` に更新。
- RFBS3では、自律試験に不要な終戦時ランタイム/山札/手札/詳細VM/コアderived等を除外し、既定値を省略した専用パック形式を圧縮する。`RFBS1-` / `RFBS2-` は引き続き読み込み可能。
- 試験設定パネルから「エリア選択へ戻る」ボタンを削除。上部ツールバーの戻るを正本とする。
- A/Bビルドコードの読み込み失敗表示を、試験設定下部ではなく各A/Bパネル右上の状態表示へ移動。

## v211 自律試験 ビルドコード短縮 + 読み込み概要常時表示

- A/B側の「詳細」ボタンを廃止し、ビルド読み込み後は3行概要を常時表示するよう変更しました。
- 新規生成ビルドコードは `RFBS2-` 形式を優先し、ブラウザの圧縮機能でJSONを短縮します。
- 既存の `RFBS1-` 形式は引き続き読み込み可能です。
- コード生成時に、表示時に再構築できる `playerDetailViewModel` と終戦時の手札/山札/捨て札配列をコードから除外し、ビルドコードの肥大化を抑えました。
- HPバー、妨害残像、postCastLockバー、プレイヤー詳細、戦闘処理、RNG/再現キー処理は変更していません。

## v210 自律試験 入力画面 ステータス配置調整

- 試験設定タイトル行の右側に「再現キー（空欄なら自動）」を表示し、再現キー入力欄はボタン横の1行表示を維持。
- 「ビルドコードを作成しました。」「コピーしました。」は試験設定ではなく、自分の保存ビルド枠の右上へ黄色文字で表示。
- A/B側ビルドコードの「読み込み済み」を黄色文字で表示。

## v209 自律試験 入力画面 1画面収まり調整

- `v208_autonomous_input_compact_layout_fix` を基準に、自律試験入力画面の追加圧縮を行いました。
- 試験設定の再現キー入力欄と、開始/戻るボタンを同じ行に並べました。
- A/B側の `補充札使用間隔` プルダウンを、自分の保存ビルド側と同じ暗色セレクト表示へ揃えました。
- A/B側の詳細表示を、自分の保存ビルドと同じ3行概要形式にしました。
- HPバー、妨害残像、postCastLockバー、プレイヤー詳細、戦闘処理、RNG、ビルドコード形式は変更していません。


## v208 自律試験 入力画面コンパクト化

- 自律試験入力画面を、スクロールなしで1ページに収まりやすいよう微調整しました。
- 自分の保存ビルド要約は3行表示に整理しました。
  - Player / ビルド名
  - 調律型 + HP/待機札/枠/QSHR
  - コア概要
- 保存ビルド側の `補充札使用間隔` を数値入力からプルダウンに変更しました。
- 生成済みビルドコード表示は将来の短縮コード化を見越して2行高さへ圧縮しました。
- 試験設定は再現キー入力と開始ボタンの間を詰めました。
- A/Bビルドコード入力欄は1行高さへ圧縮しました。
- A/Bの読み込み後は、`詳細` ボタンの右側に `補充札使用間隔` プルダウンを同一行で表示します。
- これまで未接続だったA/Bの `詳細` ボタンは、読み込み済みビルド概要の開閉ボタンとして機能するようにしました。
- HPバー、妨害残像、postCastLockバー、プレイヤー詳細、戦闘処理は変更していません。

## v207 自律試験 使用間隔上書き・入力画面レイアウト変更

- A/Bに読み込んだビルドコードの `補充札使用間隔` を、試験画面上で個別に上書きできるようにしました。
  - 読み込み直後はビルドコード内の値を初期値として表示します。
  - 変更は元のビルドコードを書き換えず、その試験条件としてのみ使用します。
  - 試験開始時の実使用値は結果表示/コピー文に引き続き反映されます。
- 使用間隔の上書き値も再現キーRNGの種に含め、同じ再現キーでも操作間隔が違えば別条件として扱います。
- 自律試験入力画面のレイアウトを変更しました。
  - 左上: 自分の保存ビルド
  - 左下: 試験設定
  - 右上: A側ビルドコード
  - 右下: B側ビルドコード
- プレイヤー名/ビルド名の編集・ビルドコード生成は自分の保存ビルド側に限定し、読み込み済みA/Bコード側では使用間隔のみ試験条件として変更できます。
- HPバー、妨害残像、postCastLockバー、プレイヤー詳細、戦闘処理は変更していません。

## v206 自律試験 操作間隔設定・再現キー乱数修正

- 保存ビルドコード作成時に、プレイヤー名/ビルド名と一緒に `補充札使用間隔` を設定できるようにしました。
  - 範囲: 0.2秒〜1.5秒
  - 刻み: 0.1秒
  - 既存ビルド/旧コードの既定値: 0.2秒
- A/Bそれぞれのビルドコードに保存された使用間隔を、自律AIの手札配置判断間隔として使用します。
- 自律試験の結果表示/コピー文にも使用間隔を表示し、勝敗と操作テンポを一緒に確認できるようにしました。
- 開始手札は、保存時点の手札/山札順をそのまま再利用せず、保存ビルドの構成から試験開始用の抽選袋を再構築し、再現キーRNGでシャッフルするようにしました。
  - 再現キー空欄: 自動生成seedにより開始手札が毎回変化します。
  - 再現キー指定: 同じ開始手札と乱数進行を再現しやすくなります。
- 自律試験のシミュレーション進行を固定0.025秒ステップ＋accumulator方式に変更し、フレームタイミング差による再現キー結果のブレを抑えました。


## v205 自律試験 詠唱枠postCastLockバー表示

- v204で一時的に追加したプレイヤー詳細の「詠唱後硬直」現在値表示は不要なため削除。
- 自律試験のA/B盤面の詠唱枠に、本編と同じ `.slot-lock-line` / `.slot-lock-line-fill` によるpostCastLockバーを追加。
- 表示条件は本編同様、詠唱枠が空で `slot.lockTime > 0` の間。バー幅は `lockTime / lockDuration` を使用。
- 取得履歴のバッジ表示・重複防止は維持。

## v145 調律盤自律試験 v0骨格

- 大還流点クリア時に、直近クリアビルドのスナップショットを内部保存。
- 大還流点クリア後、次回「はじめる」→エリア選択へ戻ったタイミングで自律試験解放案内を表示。
- エリア選択に「自律試験」カードを追加。
- 自律試験画面で、保存ビルドから `RFBS1-...` 形式のビルドコードを作成/コピー可能。
- A/Bのビルドコード入力・読み込み、再現キー任意入力、試験開始、結果コピーの導線を追加。
- 試験画面は完全左右対称の専用観戦UI方針。
- v0では安全な骨格実装として、保存スナップショットの構成値・HP・コア概要を使う簡易自律試験を実装。今後、本編戦闘エンジンへ接続してカード効果完全再現へ拡張する。

## 安定板向けの最小整理

- 戦闘画面のシステムタブから、言語表示設定を削除。
- 戦闘画面のシステムタブから、デバッグUIボタンを削除。
- 研究資源の初期値を `0` に設定。

## v144で仕様書へ反映した内容

- 生命コアの固定HoT仕様。
  - Lv1: 活力 1秒ごとに0.5回復。
  - Lv2: リカバー回復量+1、活力 1秒ごとに0.7回復。
  - Lv3: リカバー回復量+2、活力 1秒ごとに1.0回復。
  - 残響: 活力回復量+20%、活力更新時に残り回復を即時発動。
  - 昇華: 活力時間+2.0秒、活力中クイック/ストライク/ヘビー威力+10pt。
- JP表示で4系統名を `クイック` / `ストライク` / `ヘビー` / `リカバー` に統一するルール。
- Lean / Balance系報酬の読みやすい段階条件表記。
- 連携表示の値改行防止方針。
- 妨害上限ゲージ、妨害量ポップ、Heavy保険膜の視認性方針。
- analyzer v2.5の全ファイルZIP運用、rewardClass運用、incomplete候補ログの読み方。
- v612友人フィードバックの現状確認メモ。

## 軽い棚卸しで修正した表示/メタ情報

- EN/JPのFireコアLv説明に残っていた旧「遅延/Disruption」表現を削除。
  - 現行Fireは燃焼ダメージと残り燃焼回収→再付与が主題。
- `GAME_VERSION` を `v146_autonomous_board_test_fixed_battle_layout` へ更新。
  - analyzerで古い `v826_title_gradient_no_assets` と見える問題の軽減用。

## 変更ファイル

- `index.html`
- `README.md`
- `AGENTS.md`


## v145.1 自律試験 再表示導線修正

- 自律試験解放モーダルを閉じたり、画面から戻ったあとでも再度開けるよう、エリア選択ツールバーに「自律試験」ボタンを常設表示します。
- 解放モーダルから「自律試験へ」を選んだ場合も、解放案内は確認済みとして扱い、次回以降は常設ボタン/カードから開く導線にします。

## 確認

- `node --check data/text/ja.js`
- `node --check data/text/en.js`
- `node scripts/check_text_keys.js`
- `index.html` inline script 抽出後 `node --check`
- JP文字列内の4系統英語表記grep
- Life旧HoT倍率/HoT総量表記grep
- FireコアLv説明の旧遅延/Disruption表記grep
- ZIP整合性チェック

## v145.2 自律試験 視認性修正

- 自律試験画面で、背面のエリア選択カードやボタンが半透明パネル越しに透けて見えていた問題を修正。
- `data-area-screen="autonomous"` 用の背景を不透明化し、自律試験画面を専用スクリーンとして前面表示。
- 入力欄、要約欄、パネル、結果欄の背景を不透明寄りにし、文字と背面UIが重ならないよう調整。

## v146_autonomous_board_test_fixed_battle_layout

- 自律試験バトル画面を、固定px前提の専用左右対称レイアウトへ変更。
  - 上段：A側プレイヤー詳細 / 中央操作＋A/B調律構成 / B側プレイヤー詳細。
  - 下段：A側戦闘盤面 / B側戦闘盤面。
- バトル中の中央ログを削除。
- バトル中はエリア選択ツールバーと外側タイトル/説明を非表示にし、盤面表示領域を優先。
- A/B盤面にHP、状態、詠唱枠、予約枠、待機札を同じ情報量で表示。
- 自律試験用のドロップ/廃棄操作UIは出さない。
- 本編戦闘処理への接続はまだ未実装で、今回もv0仮ランタイムの表示レイアウト修正のみ。

## v148_autonomous_board_test_battle_engine_connect

- 操作パネルをユーザー指定に合わせて `250,10 / 460×90` に変更。
- 自律試験バトル画面のHTML構造を、指定pxパネルへ直接配置する形に整理。
  - A/B詳細、操作、A/B調律構成、A/Bプレイヤーパネル、A/B手札パネルを独立パネルとして出力。
- v0簡易ランタイムを撤去し、本編戦闘処理の主要処理へ接続。
  - `updatePlayer()` / `resolveCard()` / `applyDamage()` / `applyHeal()` / 妨害・破壊・コア処理を、A/Bそれぞれを本編プレイヤーとして見立てる形で再利用。
  - A/Bの自律AIは0.10秒ごとに、手札左から1枚だけ、左アクティブ→右アクティブ→左予約→右予約の順で配置。
  - 廃棄、停止、スロー、手動キャンセルは行わない。
- 再現キー由来RNGで試験中の `Math.random()` を差し替え、本編処理内の確率発動・シャッフル・破壊対象抽選を同じ再現キーで再現しやすくした。
- 結果画面/コピー文に、残HP、与ダメージ、被ダメージ、回復量、与妨害、被妨害、破壊回数を出すよう拡張。

注意: 本編戦闘処理へ接続した初回版。通常の敵AIではなく、A/B双方を保存ビルド＋自律配置AIで動かすため、本編プレイと同じ「人間の判断」は入らない。


## v149_autonomous_board_test_result_runtime_fix

- 自律AIの配置判断間隔を `0.10秒` から `0.20秒` に変更。
- 自律試験の結果表示を、入力/結果専用画面へ戻さず、戦闘盤面を残したままオーバーレイ表示する形に変更。
- 連続試験時に重くなる問題の対策として、自律試験用 `requestAnimationFrame` をトークン管理し、再戦/中止/入力画面へ戻る時に古いフレーム予約をキャンセルするよう整理。
- 結果オーバーレイでは巨大なRFBSコード本文を直接表示せず、コピー時のみ結果コピー文を生成・利用する。

注意: 本編戦闘処理への接続はv148の方針を維持。今回の主眼は操作テンポ、結果表示位置、連続試験時のランタイム後始末。

## v150_autonomous_board_test_actor_fx_connect

- 自律試験バトル画面にA/Bそれぞれのアクターパネル相当表示を追加。
- 本編戦闘処理から発火するactor panel系FXを、自律試験中は通常戦闘DOMではなく自律試験A/Bパネルへルーティング。
- 自律試験中のcombatDt駆動FXを自律試験用simGame側で更新するようにし、雷コアなどのFXが停止・蓄積しないようにした。
- 中止/再戦/入力戻り/新規開始時に、自律試験FXとbody直下の一時FXレイヤーをcleanupする処理を追加。
- 自律試験用の詠唱/予約/手札カードにもcard uid/slot dataを付与し、今後さらに本編と同じカード/スロット演出へ寄せやすい形にした。

## v166_battle_presenter_boundary

Based on `v150_autonomous_board_test_actor_fx_connect` as the stable rollback point for Autonomous Board Test work.

This version intentionally pauses further autonomous battle visual rewrites and begins the safer C-style foundation:

- keep main battle behavior unchanged
- introduce a `BattlePresenter` boundary inside `index.html`
- route the main battle frame through `BattlePresenter.renderMainFrame()`
- keep HP layer helpers (`getHpLayerRenderInfo`, `applyHpLayerBar`) exposed through the presenter object
- avoid changing Autonomous Board Test layout/visuals in this step

Next intended step: move individual main-battle display exits such as HP bars, status chips, hand, slots, and FX into explicit presenter target methods, then reuse those presenter targets for A/B autonomous runtimes.

## v167_battle_presenter_hp_target

- Based on `v166_battle_presenter_boundary`.
- Added the first concrete BattlePresenter target boundary for the main battle HP bars.
- Main battle HP rendering now flows through an explicit presenter target object:
  - `createBattlePresenterTarget()`
  - `createMainBattlePresenterTarget()`
  - `getMainBattlePresenterTarget()`
  - `renderHpBarsToTarget()`
  - `renderMainHpBars()`
- Existing `renderHpBars()` remains as a compatibility wrapper for the main battle.
- No Autonomous Board Test view rebuild is included in this version.

## v168_battle_presenter_slot_target

- Base: `v167_battle_presenter_hp_target`.
- Added presenter target boundaries for main battle cast/reserve slots.
- `BattlePresenter` now exposes slot target helpers in addition to the HP target helpers from v167.
- `updateSlotVisual()` can receive an actor/context override, preparing for future Autonomous Board Test A/B targets.
- The Autonomous Board Test battle display was not rebuilt in this version.

## v169_battle_presenter_hand_target

- Base: `v168_battle_presenter_slot_target`.
- Added presenter target boundaries for the main battle hand/standby card display.
- `BattlePresenter` now exposes hand target helpers in addition to HP and slot helpers:
  - `getBattlePresenterHandRefs()`
  - `renderHandTitleToTarget()`
  - `renderHandToTarget()`
  - `renderMainHand()`
- `updateHandVisual()` remains as a compatibility wrapper and now delegates to `renderMainHand()`.
- The draw/refill gauge is still updated every frame through the presenter path.
- The Autonomous Board Test battle display was not rebuilt in this version.

## v170_battle_presenter_actor_target

- Base: `v169_battle_presenter_hand_target`.
- Added presenter target boundaries for main battle actor panels, state lines, danger popup, and actor FX layer lookup.
- `BattlePresenter` now exposes actor target helpers in addition to HP, slot, and hand helpers:
  - `getBattlePresenterActorSide()`
  - `getBattlePresenterActorTarget()`
  - `getBattlePresenterActorZone()`
  - `getBattlePresenterActorLayer()`
  - `refreshActorPanelStatusToTarget()`
  - `renderActorStatesToTarget()`
  - `renderMainActorStatesToTarget()`
- Main battle status chips, panel status overlays, danger popup, HP danger highlighting, and actor FX layer lookup now pass through the presenter target path.
- Autonomous Board Test battle display was not rebuilt in this version.

## v171_autonomous_presenter_target_foundation

- Base: `v170_battle_presenter_actor_target`.
- Started connecting Autonomous Board Test rendering to the presenter-target path without rebuilding the battle layout.
- Added small A/B presenter target helpers for the current autonomous battle DOM:
  - `createAutonomousSidePresenterTarget(sideKey)`
  - `renderAutonomousHpToPresenterTarget(target, actor)`
  - `renderAutonomousActorStatusTextToTarget(target, actor)`
  - `renderAutonomousSideToPresenterTarget(sideKey, side)`
- Autonomous A/B HP and actor-status display now update through these helpers instead of fully ad-hoc DOM code.
- This version intentionally does not reintroduce the v151-v165 autonomous visual rewrite line.
- Slots and hand remain on the existing stable autonomous rendering path for now; they will be moved to presenter targets in later small steps.

## v174_autonomous_slot_presenter_safe_retry

- Base: `v171_autonomous_presenter_target_foundation`.
- Re-did the Autonomous Board Test slot presenter step after the failed v172 attempt.
- This version intentionally keeps the exact v171 autonomous active/reserve slot HTML and visible content.
- Added a safe presenter-style slot update path:
  - `createAutonomousSlotDisplayData(side, zone)`
  - `buildAutonomousSlotCardsHtmlFromDisplayData(side, display)`
  - `renderAutonomousSlotsToPresenterTarget(target, side)`
- `renderAutonomousSideToPresenterTarget()` now updates HP, actor status, and active/reserve slots through the autonomous presenter target path.
- It does not use the generic main-battle mini-card renderer yet, because v172 changed the visible slot contents to remaining-time-only and made the battle state hard to read.
- Hand display remains on the existing stable autonomous rendering path.

## v175_autonomous_hand_presenter_safe_target

- Base: `v174_autonomous_slot_presenter_safe_retry`.
- Moved the Autonomous Board Test hand/standby-card update behind a presenter-style target boundary.
- This version intentionally keeps the confirmed v171/v174 autonomous hand HTML and visible content.
- Added a safe hand update path:
  - `createAutonomousHandDisplayData(side)`
  - `buildAutonomousHandHtmlFromDisplayData(side, display)`
  - `renderAutonomousHandToPresenterTarget(target, side)`
- `renderAutonomousSideToPresenterTarget()` now updates HP, actor status, active/reserve slots, and hand/deck display through the autonomous presenter target path.
- The dynamic battle loop no longer updates the hand panel through a separate ad-hoc block.
- This still does not reintroduce the v151-v165 autonomous visual parity/background experiments.

## v176_autonomous_presentation_layer_target

- Base: `v175_autonomous_hand_presenter_safe_target`.
- Added a small autonomous presentation-layer target bridge without changing the visible autonomous layout.
- Presentation actor layer lookup now checks whether the current presentation actor is an Autonomous Board Test actor before falling back to the main battle target.
- Autonomous actor zones and panel-status refresh now route through `createAutonomousSidePresenterTarget(sideKey)` / `getBattlePresenterActorLayer(...)` / `refreshActorPanelStatusToTarget(...)`.
- This is a boundary step only: no v151-v165 visual parity/background/HP experiments were reintroduced.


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

- Based on `v177_autonomous_hp_layer_parity_step`.
- Moves only the Autonomous Board Test waiting-hand cards one step toward the main battle hand-card presentation.
- Keeps the previously confirmed autonomous runtime, HP layer update, slots, FX routing, and layout unchanged.
- Reworks autonomous hand cards to use a scoped main-like `card hand-card` skeleton and `renderHandToTarget()` data fill.
- Adds a scoped parchment/card-ornament visual copy for `.autonomous-hand-card.card.hand-card` without attaching broad `.battle-layout-v424` rules to the autonomous layout.
- Keeps discard/drop and thinking-assist UI absent from Autonomous Board Test.
- This change intentionally does not touch autonomous cast/reserve mini cards, battle panel backgrounds, or flow overlay behavior.


## v179_autonomous_slot_card_parity_step

- Based on `v178_autonomous_hand_card_parity_step`.
- Advances the next small display parity step: autonomous A/B active and reserve cards now use a scoped `mini-card slot-card`-style structure.
- Keeps the v174/v178 presenter data path and battle behavior intact; only the active/reserve card HTML structure and scoped CSS were adjusted.
- Preserves card names plus remaining/progress text for active cards. Reserve cards show a compact queued label.
- Does not reintroduce the v151-v165 dark overlay/HP experiments. HP, hand cards, FX routing, and battle logic are unchanged.

## v180_autonomous_empty_slot_visual_fix

- Based on `v179_autonomous_slot_card_parity_step`.
- Adjusted only the autonomous board test active/reserve empty-slot visuals.
- Empty active/reserve slots no longer use the `mini-card slot-card` card base, so parchment/card-colored backgrounds are not shown when no card is casting or queued.
- Occupied casting/queued cards keep the v179 main mini-card parity display, including card name, remaining time/progress, interrupt budget, and inscription glow.
- No battle logic, presenter target flow, hand display, HP bar, FX, or layout changes.

## v181_autonomous_tuning_panel_parity_fix

- Based on `v180_autonomous_empty_slot_visual_fix`.
- Moved the Autonomous Board Test A/B tuning composition panels to `top:110px`.
- Removed tuning preset/core-summary text from those panels; they now show only composition values.
- No battle logic or card/HP/FX changes.

## v182_autonomous_detail_panel_parity_step

- Based on `v181_autonomous_tuning_panel_parity_fix`.
- Small visual parity step for Autonomous Board Test only.
- A/B player detail panels now use the same paper-detail background family as the main battle player-detail panel.
- Detail text colors are fixed to dark paper ink, including row labels, values, and leading symbols.
- No changes to autonomous battle behavior, HP, hand cards, cast/reserve cards, FX, tuning panels, or layout coordinates.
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

- Based on `v185_autonomous_tuning_content_parity_fix`.
- Adjusted only the Autonomous Board Test A/B tuning composition panel density.
- Kept the v183/v185 panel image state intact.
- Tuned the tuning panel title, row height, count column, symbol size, and row gap so the title plus all four lines fit inside the fixed `230x90` panel.
- No changes to HP, hand cards, cast/reserve cards, FX, battle logic, or layout coordinates.

## v187_autonomous_tuning_main_parity_fix

- Based on `v186_autonomous_tuning_dense_parity_fix`.
- Adjusted only the Autonomous Board Test A/B tuning composition panel density to better match the main battle tuning indicator layout.
- Kept v183/v185 panel images and all battle behavior unchanged.
- Changed the autonomous tuning rows to the main battle count-left / 20-glyph-right rhythm: 14px rows, 16px count column, 8px glyph cells, 2px glyph gap, and the same inward row offset pattern.

## v188_autonomous_tuning_symbol_dedupe_fix

- Based on v187_autonomous_tuning_main_parity_fix.
- Fixed autonomous tuning composition symbols rendering twice by disabling global `indicator-node::before/::after` glyphs inside the autonomous tuning panels.
- Kept inscription `✦` symbols track-colored in autonomous tuning panels instead of allowing the global white inscription rule to override them.
- No changes to battle logic, HP, hand cards, cast/reserve cards, FX, or panel image placement.


## v190_autonomous_tuning_shift_next_step

- Based on v189 autonomous tuning layout parity.
- Shifted the autonomous A/B tuning composition rows slightly to the right.
- Kept the deduped indicator glyph path, system-colored inscription stars, panel images, HP, hand, cast/reserve cards, FX, battle logic, and fixed coordinates unchanged.
- This is the final small tuning-panel alignment step before moving to the next autonomous battle UI parity task.

## v191_autonomous_player_hand_panel_parity_step

- Based on `v190_autonomous_tuning_shift_next_step`.
- Refines only the Autonomous Board Test battle-side player board and waiting-hand panels.
- A/B player boards now use a main-battle-like entity layout: actor header with name, HP bar, state line, and a two-column cast grid where each lane contains active/reserve sections.
- Removed autonomous-only player board decorations from the board body: build name, autonomous status label, dealt-damage label, and separate active/reserve row labels.
- Waiting hand panels now show the main-battle-style hand title/draw timer/gauge and use the available panel height for waiting cards.
- Drop/discard and think-slow UI remain hidden for Autonomous Board Test.
- Tuning panel, detail panel, HP mechanics, card rendering, FX routing, battle logic, and fixed panel coordinates are unchanged.

## v192_autonomous_player_hand_panel_fit_fix

- Based on v191_autonomous_player_hand_panel_parity_step.
- Refined only Autonomous Board Test A/B player board and waiting hand panel fit.
- Player board now uses a main-battle-like entity structure: 60px actor header, centered HP bar, status-chip line, and two cast slots with active/reserve sections.
- Removed autonomous-only loose header spacing and restored badge-style status line instead of plain status text.
- Cast/reserve mini cards now sit inside main-style slot sections and no longer fill oversized ad-hoc rows.
- Waiting-hand header now packs `待機札` / refill text / refill gauge to the left like the main battle hand panel, while deck count remains on the right.
- Waiting cards fill the 120px panel height using main card proportions.

## v193_autonomous_actor_hand_parity_fix

- Based on `v192_autonomous_player_hand_panel_fit_fix`.
- Autonomous Board Test player panels were adjusted toward the main battle actor panel layout:
  - actor layer now spans the whole A/B player panel.
  - HP bar is placed on the same horizontal line as the player name.
  - HP text is shown as `current / max`.
  - HP bar uses the existing layered HP calculation and keeps variable total width based on max HP.
  - A side HP uses the main player blue gradient, B side HP uses the main enemy red gradient.
  - active and reserve mini-cards now use the same size.
  - state effects stay in the main battle `status-chip` badge style.
- Autonomous waiting-card panel no longer displays the deck count at the top right.
- Autonomous active mini-cards now render the same interruption residual ghost band/edge used by the main battle mini-card.
- No changes to battle logic, build code, seed handling, fixed panel coordinates, tuning panel layout, or FX routing other than the slot ghost display target.

## v194_autonomous_actor_fx_interrupt_fit_fix

- Based on `v193_autonomous_actor_hand_parity_fix`.
- Scoped to Autonomous Board Test A/B actor panel, slot mini-card sizing, FX timing, and interruption residual display.
- HP text now uses integer `current / max` formatting to match the main battle display.
- Actor status badges now use the same `refreshActorPanelStatusToTarget()` path as the main battle instead of autonomous-only badge text.
- Status badges wrap under the name across up to two compact lines.
- Active mini-cards were reduced to the reserve mini-card size; active and reserve cards now share the same compact height.
- Autonomous combat FX time is synchronized to the autonomous runtime clock. The shared combat FX updater now runs once per autonomous simulation step rather than once for each side, preventing double-speed FX.
- Interruption ghost bands now use the autonomous runtime clock for expiry/fade, so they can fade out like the main battle and remain stable while paused.
- Waiting-card deck count remains hidden; drop/discard and think-slow UI remain absent.
- No changes to battle logic, build code, seed handling, tuning panel layout, detail panel layout, or fixed panel coordinates.

## v195_autonomous_actor_fx_pause_fit_fix

- Based on `v194_autonomous_actor_fx_interrupt_fit_fix`.
- Scoped to Autonomous Board Test actor panel, mini-card sizing, pause behavior, HP bar updating, status badges, and interruption residual lifecycle.
- HP display now uses integer `current/max` formatting without spaces, and HP track/fill/back widths are written directly with important inline style in addition to the shared HP-layer calculation. This avoids the symptom where HP numbers update but the bar remains visually stuck.
- Autonomous actor badges now render the main-battle badge HTML directly into the A/B state-line target while preserving the status FX layer refresh.
- Pause no longer calls full `renderAreaSelectUi()`, so autonomous FX layers and interruption residual bands are not destroyed by a DOM rebuild when pausing.
- Active/reserve mini-cards were resized upward from the too-small v194 sizing while keeping active and reserve the same size.
- Interruption residual ghost bands now use the main `applyMiniCardGhostOverlay()` lifecycle path per autonomous slot after slot rendering.
- No changes to battle logic, build-code format, seed handling, fixed panel coordinates, detail panels, tuning panel, or waiting-card panel structure.

## v196_autonomous_actor_hp_badge_ghost_fix

- Based on `v195_autonomous_actor_fx_pause_fit_fix`.
- Scoped to Autonomous Board Test actor HP, actor badge placement, pause-state FX preservation, and interruption residual stability.
- Moved the actor `state-line` out of the HP box so badges are positioned relative to the whole actor panel instead of starting under the HP bar.
- Autonomous HP bars now write pixel widths directly to the HP track/fill/back layers using the existing 300HP layer calculation, avoiding percentage/CSS inheritance conflicts.
- Slot DOM is no longer rebuilt every frame when only timer/progress values change; structure is rebuilt only when slot card identity changes.
- Active/reserve mini-card text, progress, over-interrupt, interrupt budget, inscription glow, and ghost overlays are updated in place each frame.
- Autonomous pause toggles a local `is-paused` class so CSS animations in the autonomous panel pause visually instead of being allowed to run away while simulation time is stopped.
- No changes to battle logic, build-code format, seed handling, fixed panel coordinates, detail panels, tuning panel, or waiting-card panel structure.

## v197_autonomous_interrupt_ghost_lifetime_fix

- Base: `v196_autonomous_actor_hp_badge_ghost_fix`.
- Autonomous HP bar update is kept from v196; no HP/layout changes in this step.
- Fixed autonomous interruption residual ghost lifetime handling:
  - Added stable canonical autonomous slot IDs (`a_active_N` / `b_active_N`) for display-side ghost lookup.
  - Mirrored combat-perspective p/e ghost records (`a_p_active_N`, `a_e_active_N`, etc.) into canonical A/B records.
  - Pruned autonomous ghost records each battle render frame so expired records enter fade and are deleted.
  - Cleared autonomous ghost records when starting/cleaning autonomous test presentation residue.
- Scope intentionally limited to ghost lifetime/fade cleanup.

## v198_autonomous_interrupt_ghost_fade_match_fix

- Based on v197_autonomous_interrupt_ghost_lifetime_fix.
- Rechecked the main battle interrupt ghost code: main battle keeps the residual band until `expireAt = now + 1.4` and fades with `fadeDuration = 0.16`.
- Fixed autonomous battle ghost mirroring so the A/B canonical ghost record is not overwritten every frame by the legacy p/e slot record.
- This prevents fade state from being reset repeatedly, which made autonomous interrupt ghosts appear not to fade and remain too long.
- No changes to HP bars, actor panel sizing, hand cards, battle logic, seeds, or layout coordinates.

## v199_autonomous_interrupt_ghost_fade_condition_visual_fix

- Based on `v198_autonomous_interrupt_ghost_fade_match_fix`.
- Scope is still limited to Autonomous Board Test interruption residual ghost lifetime/fade/delete behavior. HP bars, actor layout, hand cards, seeds, and battle logic are unchanged.
- Re-aligned the interrupt ghost fade start condition with the main battle rule: fade begins only when either the 1.4s lifetime has elapsed or the active cast progress catches back up to the first pre-interrupt progress edge.
- Removed the premature pre-expire opacity ramp so the residual band stays stable until the actual fade trigger.
- Added shared fade helpers so main and autonomous rendering use the same trigger path.
- Autonomous ghost fade now uses a real-time visual fade clock once fade starts, preventing x2/x4 autonomous simulation speed from compressing the 0.16s fade into an apparent instant pop.
- Canonical A/B ghost records from v198 are preserved and are still protected from legacy p/e overwrite while fading.

## v200_autonomous_interrupt_ghost_legacy_loop_fix

- Based on `v199_autonomous_interrupt_ghost_fade_condition_visual_fix`.
- Scope remains limited to Autonomous Board Test interruption residual ghost fade/delete behavior. HP bars, actor layout, hand cards, seeds, and battle logic are unchanged.
- Fixed a flicker loop that occurred after the active cast caught back up to the pre-interrupt edge:
  - the canonical A/B ghost (`a_active_N` / `b_active_N`) correctly entered fade and was removed,
  - but the older legacy p/e ghost (`a_p_active_N` / `a_e_active_N`, etc.) could still remain until its 1.4s lifetime,
  - once the canonical ghost was removed, the stale legacy ghost could be mirrored again, causing blink/reappear cycles until 1.4s elapsed.
- When a canonical autonomous ghost starts fading or finishes fading, matching legacy p/e records for the same side/slot/card are now cleared.
- Fading legacy records are no longer mirrored back into canonical display records.


## v201_autonomous_player_detail_parity_fix

- Based on `v200_autonomous_interrupt_ghost_legacy_loop_fix`.
- Scoped to Autonomous Board Test A/B player detail display only.
- HP bars, actor panels, card panels, interruption ghost behavior, seeds, build-code format, and battle logic are unchanged.
- Autonomous A/B player detail panels now render the saved build ViewModel inside the same `play-info-panel` structure used by the main battle Player Detail panel.
- Added main-battle-style detail layout rules for autonomous details: compact two-column current values / line bonuses, full-width prose rows, paper ink colors, and parchment scrollbars.
- Acquired reward history remains included in autonomous details (`includeAcquired:true`), unlike the normal in-battle Player Detail panel.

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

