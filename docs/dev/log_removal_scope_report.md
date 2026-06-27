# ログ削除影響範囲調査レポート

## 1. 調査概要

### 調査したファイル

- `index.html`
  - ログ定義、ログ関数、ログ履歴状態、ログ表示UI、ログ呼び出し、取得履歴、報酬履歴、ミッション、リザルト、`presentation.emit(...)` 周辺を確認。
- `data/text/ja.js`
  - 外部化済みUI文言のうち、ミッション達成ログ、データ管理の「ログ」表現、シナリオ/通知/エピローグがログ削除対象と混同されないかを確認。
- `docs/dev/text_externalization_plan.md`
  - 戦闘ログ/システムログが高注意領域として扱われている前提を確認。
- `docs/dev/text_logic_dependency_report.md`
  - テキストとロジック依存の既存整理を確認。
- `docs/dev/text_externalization_architecture.md`
  - `LOG_TEXT` / `getLogText(...)` / `logKey(...)` / `logUiKey(...)` / `localizeLogMessage(...)` の外部化方針とログ分類案を確認。

### 調査した範囲

- `log(...)` / `logKey(...)` / `logUiKey(...)` / `getLogText(...)` / `LOG_TEXT` / `localizeLogMessage(...)` の定義と呼び出し。
- `game.logs`、`ui.lastLogCount`、`ui.needsLogAppend`、`queueLog()`、`renderLogs()`、`dom.log` などのログ履歴・描画状態。
- 戦闘ログ表示UI、ワークスペースタブ、取得履歴タブ、システムタブ、プレイログ/analytics UI。
- ミッション達成、報酬選択、コア取得、リザルト集計、ラン最終リザルト、取得履歴、`presentation.emit(...)` 周辺。
- セーブ/ローカルストレージについて、今回の調査範囲では `game.logs` が永続保存されている経路は確認できなかった。一方、analytics の「プレイログ」は別系統の永続/書き出しデータであり、削除対象に含めない。

### 実装変更について

- 今回は調査ドキュメント作成のみ。
- `index.html`、`data/text/ja.js`、CSS、戦闘処理、セーブデータ構造、assets、既存文言、ログ呼び出し、ログ関数、`LOG_TEXT` は変更していない。

---

## 2. 現在のログ機能の全体像

### ログ関数の一覧

| 関数 | 定義位置 | 現在の役割 | 備考 |
|---|---:|---|---|
| `getLogText(key, params={}, locale=REWARD_TEXT_LOCALE)` | `index.html` | `LOG_TEXT` からログテンプレートを取り出し、パラメータ置換済み文字列を返す。 | `logKey(...)` の解決口。`presentation.emit('battle.end_lose', ...)` の text にも使用される。 |
| `localizeLogMessage(msg, locale=REWARD_TEXT_LOCALE)` | `index.html` | 直接 `log(text)` された旧日本語ログを英語locale向けに簡易変換する互換処理。 | 構造化ログ入力では基本的に通らない。 |
| `isStructuredLogInput(msg)` | `index.html` | `{ __kind:'logKey' }` / `{ __kind:'uiKey' }` を判定する。 | `log(...)` の内部補助。 |
| `resolveLogInput(msg)` | `index.html` | 構造化ログを `getLogText(...)` または `getUiText(...)` で完成文に解決する。 | `LOG_TEXT` と `ui.*` の両方を扱う。 |
| `logKey(key, params={})` | `index.html` | `LOG_TEXT` キーを `log(...)` に渡す。 | チュートリアル中の `enemyWatching` / `enemyIdlePause` 抑制条件を持つ。 |
| `logUiKey(key, params={})` | `index.html` | `ui.*` キーを `log(...)` に渡す。 | 主にツールバー、検証/メタ/analytics操作などのシステム系表示。 |
| `log(msg)` | `index.html` | 完成文を `game.logs` 先頭に追加し、最大80件に丸め、`queueLog()` する。 | 現状の「ログ履歴」本体。副作用は `game.logs` 更新とログ再描画予約。 |
| `queueLog()` | `index.html` | `ui.needsLogAppend = true` にする。 | 描画キューの一種。 |
| `renderLogs()` | `index.html` | `game.logs` を `#log` DOMへ描画する。 | ログペインが非表示でも描画処理は残っている。 |
| `sanitizeLogHtml(text)` | `index.html` | ログ内の `<b>` だけ許可する簡易整形。 | ログ表示専用。 |

### ログ定義の一覧

`LOG_TEXT` は `index.html` 内にあり、調査時点で 87 キーを確認した。大分類は以下。

| 分類 | 主なキー | 備考 |
|---|---|---|
| 戦闘/カード操作 | `virtualDeckReset`, `queueCardSlot`, `startCastCardSlot`, `discardCard`, `cancelReserve`, `returnReserveToHand`, `moveReserveToHand`, `queueSwap`, `promoteReserveToCast` | 戦闘中のプレイヤー操作や内部状態の表示ログ。 |
| ダメージ/回復/状態異常/バリア | `damageToTarget`, `healToTarget`, `barrierApply`, `barrierAbsorb`, `barrierCleared`, `shockBurst`, `shockStacks`, `freezeStacks`, `freezeTrigger`, `burnApply`, `burnTick` | 数値・状態確認は画面/リザルト/状態表示で代替可能な見込み。ただしリザルト集計や `presentation.emit(...)` とは別物として切り分ける必要がある。 |
| コア/連携発動 | `comboSuccessQuickStrike`, `comboSuccessStrikeHeavy`, `comboSuccessHeavyRecover`, `comboSuccessRecoverQuick`, `comboTriggerDraw`, `coreTriggerQuickStreakDraw`, `coreTriggerQuickReturned` | 表示ログのみの可能性が高いが、`comboTriggerHeal` の呼び出しに対して `LOG_TEXT` キーが見当たらないため追加確認が必要。 |
| 敵行動 | `enemyUseCard`, `enemyReserveCard`, `enemyQuickInterrupt`, `enemyHoldQuick`, `enemyHeavyPunish`, `enemyBurstTelegraph`, `enemyBurstStart`, `enemyBurstShot`, `enemyBurstRecovery`, `enemyBurstRecoveryEnd`, `enemyThemeAction`, `enemyWatching`, `enemyIdlePause`, ほか | AI/行動そのものではなく説明表示ログ。ただし敵行動関数内に散在するため削除時は挙動変更を混ぜない。 |
| フロー/システム | `testModeIntro`, `titleStartHint`, `areaSelectInitial`, `areaSelectTutorialOnly`, `areaSelectToolbar`, `areaSelectDefeat`, `battleStart`, `tutorialBattleStart`, `tutorialBattleIntro`, `tutorialBattleTip`, `areaDeparture`, `starterRunBegin`, `resumeFromArea`, `starterAppliedBegin`, `areaRoleStart` | 現在の主要導線は画面UI/モーダル側。ログだけに頼る通知が残っていないか確認してから削除。 |
| リザルト/報酬/コア取得 | `resultVictory`, `resultDefeat`, `resultDraw`, `rewardSkipAwaken`, `rewardSkipExpand`, `rewardSkipLevelUp`, `rewardAwakened`, `rewardExpanded`, `rewardLeveledUp`, `unsupportedReward`, `coreUnlocked`, `coreSkillObtained` | 報酬履歴・取得履歴・リザルトとは別に、ログへ補助表示しているもの。報酬処理や履歴処理は削除不可。 |

### ログ表示UIの有無

- `#log` と `#logBoxTitle` を含むログペインは存在する。
- ただしワークスペースのタブボタンは `history` と `system` の2つのみで、`data-v424-tab="log"` のタブボタンはHTML上に存在しない。
- ログペイン側には `data-v424-pane="log"` が残っているが、対応タブがないため通常操作でプレイヤーが開く経路は見当たらない。
- `applyStaticLocaleTexts()` には `data-v424-tab="log"` のラベル更新処理が残っているが、対象DOMが存在しないため実質的に空振りする。

### ログが保存/蓄積されている状態名

| 状態/DOM | 種別 | 内容 |
|---|---|---|
| `game.logs` | ランタイム配列 | `log(...)` が完成文を `unshift` し、最大80件に丸める。 |
| `ui.lastLogCount` | 描画最適化状態 | `renderLogs()` の再描画判定に使う。 |
| `ui.needsLogAppend` | 描画キュー状態 | `queueLog()` で立てられ、`renderLogs()` 後に false へ戻る。 |
| `ui.maxLogsOnDom` | UI設定らしき値 | 80が設定されているが、調査範囲では実使用は確認できなかった。 |
| `dom.log` / `#log` | DOM | `renderLogs()` の描画先。 |
| `analyticsState.store.runs/battles/rewardPicks` | analytics/プレイログ | 戦闘ログとは別系統。戦闘終了・成果選択ごとの集計/書き出し対象なので削除不可。 |

### ログが現在プレイヤーに見える経路があるか

- 通常のワークスペースタブには「取得履歴」「システム」しかなく、ログタブは表示されていない。
- `data-v424-pane="log"` は残っているがタブ遷移の入口がないため、通常プレイヤー導線では見えない可能性が高い。
- ただしDOM自体は存在し、開発者ツールや将来のタブ復活、CSS/JS変更で再表示される余地はある。
- `log(...)` は現在も多くの戦闘処理から呼ばれており、見えない履歴へ完成文を蓄積し続けている。

---

## 3. 削除してよさそうなもの

| 対象 | 種別 | 使用箇所 | 現在の役割 | 削除可否 | 削除時の注意 | 推奨対応 |
|---|---|---|---|---|---|---|
| `data-v424-pane="log"` のログペイン | 表示UI | ワークスペース内の非activeペイン、`renderLogs()` の描画先 | 現状は対応タブがなく通常導線では表示されないログ表示枠 | 高 | `dom.log` 参照と `renderLogs()` を同時に整理するか、先に非表示ペイン削除のみでDOM参照エラーが出ないようにする。 | 削除 |
| `#logBoxTitle` | 表示UI | ログペイン見出し、`applyStaticLocaleTexts()` | ログペインのタイトル | 高 | `setUiTextById('logBoxTitle', ...)` は存在しないIDなら空振りする設計に見えるが、念のため確認。 | 削除 |
| `.play-log`, `.log`, `.log-item` のログ表示CSS | 表示UI/CSS | ログペイン表示 | ログ表示専用 | 中 | 今回はCSS変更対象外。別ブランチでログDOM削除後に未使用確認する。 | 後回し |
| `renderLogs()` | 描画処理 | フレーム描画内から呼ばれる想定 | `game.logs` をDOMへ描画 | 中 | 呼び出し元の描画ループ確認が必要。先にno-op化し、DOM依存を外すと安全。 | no-op化→削除 |
| `sanitizeLogHtml()` | 表示補助 | `renderLogs()` のみ | ログHTMLの整形 | 高 | `renderLogs()` 削除後に未使用なら削除可能。 | 削除 |
| `ui.lastLogCount` | UI状態 | `renderLogs()` | ログ描画差分判定 | 中 | `renderLogs()` no-op化後に不要。 | 後回し |
| `ui.needsLogAppend` | UI状態 | `queueLog()` / `renderLogs()` | ログ再描画予約 | 中 | `queueLog()` no-op化後に不要。 | 後回し |
| `ui.maxLogsOnDom` | UI状態 | 初期値のみの可能性 | ログDOM件数上限の名残 | 高 | 実使用がないことを機械的に再確認する。 | 削除 |
| 完成文を蓄積する `game.logs` | ランタイム履歴 | `initGame()` 初期化、`log(...)`、`renderLogs()`、一部安全ガード | 非表示に近い戦闘/システムログ履歴 | 中 | セーブ対象ではなさそうだが、`if(game?.logs && typeof log === 'function') log(text);` のようなガードがあるため段階的に。 | no-op化→削除 |
| 戦闘中のダメージ/回復/状態異常ログキー | 表示ログ | `applyDamage`、回復、状態異常、バリア処理周辺 | 非主要UIの数値説明 | 中 | 数値集計、浮遊テキスト、`presentation.emit(...)` と混同しない。ログ呼び出しだけを対象にする。 | no-op化→段階削除 |
| 敵行動ログキー | 表示ログ | enemy AI / burst / feint / theme action 周辺 | 敵行動の補助説明 | 中 | AI分岐・タイマー・カード配置は触らない。チュートリアル中の抑制条件も削除前に確認。 | no-op化→段階削除 |
| カード操作ログキー | 表示ログ | 手札投入、予約、廃棄、差し替え、詠唱開始 | 操作履歴の補助説明 | 中 | 実操作の `queueStructure()` / `queueMeta()` / スロット更新とは別。 | no-op化→段階削除 |
| `localizeLogMessage(...)` | 互換処理 | 直接 `log(text)` のみ | 旧日本語ログの英語locale互換 | 中 | 直接 `log(...)` が残る間は影響確認が必要。ログ履歴を廃止/no-op化した後なら削除しやすい。 | 後回し |
| `LOG_TEXT` の純戦闘ログキー | 定義 | `logKey(...)` から参照 | 表示ログテンプレート | 中 | `getLogText('resultDefeat')` のように `presentation.emit(...)` へ渡るキーと混在するため、一括削除は不可。 | 後回し |
| `getLogText(...)` | 互換ヘルパー | `resolveLogInput()`、敗北presentation、チュートリアルfallback | `LOG_TEXT` テキスト取得 | 低〜中 | `presentation.emit('battle.end_lose', { text:getLogText('resultDefeat') })` が残るため、先に代替文言取得へ移す必要。 | 後回し |
| `logKey(...)` / `logUiKey(...)` | ログ入口 | 多数 | ログ呼び出しのラッパー | 低〜中 | 呼び出しが広範囲。まず `log(...)` no-op化で挙動確認する方が安全。 | no-op化→後回し |

---

## 4. 削除してはいけないもの

| 対象 | 種別 | 使用箇所 | 残す理由 | ログ削除時に混同しないための注意 |
|---|---|---|---|---|
| 取得履歴 `workspaceRewardHistoryPanel` / `renderWorkspaceRewardHistory()` 周辺 | 取得履歴UI | ワークスペース `history` タブ | プレイヤーが成果取得状況を確認する主要UI。 | ログペイン削除と履歴タブ削除を混同しない。 |
| `playerState.run.acquiredRewards` / `acquiredRewardOrder` | 取得履歴/ラン状態 | 報酬取得処理、履歴表示 | 取得済み成果の状態と表示順に関わる。 | `game.logs` とは別のラン状態。 |
| `playerState.run.rewardSummary` | 報酬履歴/リザルト | ラン最終リザルト/取得一覧 | ラン最終リザルトや成果まとめに必要。 | 「ログ」という名称ではないが履歴データなので残す。 |
| analytics/プレイログ `analyticsState.store.runs/battles/rewardPicks` | リザルト集計/書き出し | 戦闘終了、成果選択、JSON書き出し | 戦闘ログ表示とは別系統の分析・プレイログ。 | UIに「ログ書き出し」「ログ消去」と出るが削除対象外。名称だけで判断しない。 |
| `analyticsStartBattle()` / `analyticsFinalizeBattle()` / `analyticsCommitRewardPick()` | リザルト集計 | 戦闘開始/終了、報酬選択 | 通常リザルト・ラン最終リザルト・分析データの基盤。 | `log(...)` と無関係に動く集計処理。 |
| `presentation.emit(...)` | UI更新/演出イベント | 戦闘、状態異常、報酬、コア、ミッション、バースト等 | 浮遊テキスト、演出、通知、UI同期のイベント。 | ログ文字列と同じ近辺にあっても削除不可。 |
| `presentation.emit('mission.complete', ...)` | ミッション達成表示 | `updateShortMission()` | 達成演出/通知に必要。 | 直後の `log(getUiText('mission.logComplete', ...))` だけが削除候補。 |
| `game.shortMission` / `updateShortMission()` / `finalizeShortMission()` | ミッション状態/報酬 | 戦闘中、リザルト | ミッション達成判定、報酬付与、リザルト表示に必要。 | 達成ログだけ削除しても、判定・報酬・表示は残す。 |
| `showBattleIntro` / 戦闘開始前告知関連 | 戦闘開始前告知 | 戦闘遷移 | 戦闘前モーダルは現行UI要件。 | `battleStart` ログと混同しない。 |
| 危険域コア個体戦前告知 | シナリオ/告知 | `data/text/ja.js` story系、flow overlay | 主要演出/告知。 | 敵行動ログや `LOG_TEXT` とは別。 |
| 最終戦前告知 | シナリオ/告知 | `data/text/ja.js` story系、flow overlay | 最終戦導線に必要。 | ログ削除対象外。 |
| エピローグ表示 | シナリオ/エピローグ | `data/text/ja.js` story/epilogue、flow overlay | クリア後表示に必要。 | 旧ログ表示とは無関係。 |
| リザルト詳細・通常リザルト | リザルトUI | `finishBattle()`、overlay summary | 戦闘結果、与ダメ、被ダメ、回復、妨害などの確認先。 | `resultVictory` ログとは別に残す。 |
| ラン最終リザルト | ラン集計UI | run summary / final result | 探索全体の成果確認先。 | analyticsやrewardSummaryを削除しない。 |
| 実績カード/コア解放表示 | 報酬/実績UI | コア取得、機能解放、成果表示 | プレイヤーの進行確認に必要。 | `coreUnlocked` ログとは別。 |
| `saveMetaProgress(...)` / `metaProgress` | セーブデータ | 進行保存/読み込み | チュートリアル進行、エリア解放、コア進行に必要。 | `clear logs` 表記や `logUiKey` と混同しない。 |
| `data/text/ja.js` のシナリオ/通知/エピローグ本文 | 外部テキスト | 主要画面/モーダル | 既に外部化済みの主要表示文言。 | 戦闘ログ削除とは別作業。 |

---

## 5. no-op化できそうなもの

実装はしない前提で、差分を小さく検証できそうな候補を整理する。

| 対象 | no-op化案 | 期待効果 | 注意点 |
|---|---|---|---|
| `log(...)` | `resolveLogInput(...)` や `localizeLogMessage(...)` を呼ばず、即returnする。 | 既存の多数の `logKey(...)` / `logUiKey(...)` / `log(...)` 呼び出しを残したまま、履歴蓄積と描画予約を止められる。 | `game.logs` の件数に依存する未知の処理がないか最終確認する。ミッション達成ログなども表示されなくなるため、代替UI確認が必要。 |
| `queueLog()` | `ui.needsLogAppend` を立てずにreturnする。 | 描画予約だけ止める。 | `game.logs` への蓄積は続くため、削除効果は限定的。 |
| `renderLogs()` | 即returnする。 | DOM描画だけ止める。 | `game.logs` は増え続ける。ログペインがない状態の安全確認に使える。 |
| `logKey(...)` のチュートリアル抑制以外 | `log(...)` 呼び出しを止める。 | `LOG_TEXT` 系ログを一括停止できる。 | `logUiKey(...)` と直接 `log(...)` は残る。`getLogText(...)` 直参照は止まらない。 |
| `logUiKey(...)` | `log(...)` 呼び出しを止める。 | メタ/ツールバー/analytics操作ログを停止できる。 | システム操作のフィードバックがログ以外に存在するか確認が必要。 |
| `localizeLogMessage(...)` | 直接 `log(text)` が残る間は呼ばずにrawを返す。 | 英語locale向けの旧ログ互換処理を停止できる。 | ログ表示自体を残す場合は英語表示品質が下がる。ログ削除後なら影響はほぼ消える。 |

最も安全な検証順は、`renderLogs()` no-op化 → `log(...)` no-op化 → 未使用化した状態/DOM/定義の削除、の順と考える。ただし今回は実装しない。

---

## 6. 削除前に追加確認が必要なもの

| 確認対象 | 追加確認が必要な理由 | 推奨確認方法 |
|---|---|---|
| チュートリアル進行 | `logKey('tutorialBattleStart')`、`tutorialBattleIntro`、`tutorialBattleTip` があり、チュートリアル説明がログに頼っていないか確認が必要。 | チュートリアル1戦目〜訓練完了まで、ログペインなしで操作説明が画面上に出るか確認。 |
| チュートリアル中の敵待機ログ抑制 | `logKey(...)` 内に `enemyWatching` / `enemyIdlePause` をガイド中だけ抑制する特殊条件がある。 | `logKey(...)` 削除時はこの条件ごと消えても問題ない段階か確認。no-op化なら影響は少ない。 |
| `comboTriggerHeal` | 呼び出しは確認できるが、今回の機械抽出では `LOG_TEXT` キー一覧に見当たらなかった。 | 実行時に空文字/キー不足になっていないか、関連コンボ処理とテストで確認。 |
| ミッション達成表示 | 達成時に `presentation.emit('mission.complete', ...)` と `log(getUiText('mission.logComplete', ...))` が並ぶ。 | ログを止めてもミッション達成演出・状態・報酬付与・リザルト行が残るか確認。 |
| 報酬履歴/取得履歴 | 報酬取得ログと、`acquiredRewards` / `rewardSummary` / `presentation.emit('reward.picked')` が近い処理にある。 | ログ呼び出しだけ削除し、履歴配列・集計・イベントを触っていないかレビュー。 |
| UI更新イベント | `presentation.emit(...)` がログ呼び出し近辺に多数ある。 | 削除差分レビュー時に `presentation.emit(...)` を含む行を削除していないか確認。 |
| リザルト集計 | `game.stats`、analytics、run summary はログと別に数値確認先になっている。 | 通常リザルト、ラン最終リザルト、analytics summary を確認。 |
| `getLogText('resultDefeat')` | 敗北時の `presentation.emit('battle.end_lose', ...)` に text として使われる。 | `getLogText(...)` 削除前に `getUiText(...)` など別系統へ移す必要があるか確認。 |
| `logUiKey('analytics.exportDone')` / `analytics.clearDone` | analyticsの操作完了通知がログだけの場合、ログ削除でフィードバックが消える。 | analytics UIに別の完了表示が必要か確認。analytics本体は削除しない。 |
| セーブデータ互換性 | `game.logs` は永続保存されていなさそうだが、analyticsやmetaProgressはlocalStorageを使う。 | `localStorage` キーごとにログ履歴とプレイログを分けて確認。 |
| データ管理画面の「ログ消去」 | 文言上「ログ」だが、analytics/保存済みログの可能性がある。 | 対象データが `game.logs` ではなくanalytics等であることを確認してから名称/機能を扱う。 |

---

## 7. 推奨削除順

1. **使われていないログ表示UI/ログタブ残骸の削除**
   - `data-v424-pane="log"`、`#log`、`#logBoxTitle`、ログペイン専用DOMから始める。
   - 対応するログタブボタンは現状HTMLにないため、最も安全な入口。

2. **`renderLogs()` の no-op化または呼び出し停止**
   - DOM削除でエラーが出ないよう、描画処理を先に止めるか、DOM存在チェックを明確にする。
   - CSS削除は別作業に回す。

3. **プレイヤーに表示されない戦闘ログ文言の no-op化**
   - `log(...)` をno-op化して、戦闘・報酬・ミッション・リザルト・エピローグが動くか確認する。
   - この段階では呼び出し行を大量削除しない。

4. **直接 `log(...)` に渡しているログの整理**
   - ミッション達成ログ、還流晶の反応体の直接文、`if(game?.logs && typeof log === 'function') log(text)` のような互換呼び出しを分類。
   - 必要な通知は `presentation.emit(...)` や専用UIに残す。

5. **戦闘中の `logKey(...)` 呼び出し削除**
   - ダメージ/回復/妨害/破壊/ドロー/廃棄/敵行動など、表示ログ専用と確認できたものから小分けで削除。
   - AI処理、ステータス処理、`game.stats`、`presentation.emit(...)` は触らない。

6. **フロー/システム系 `logKey(...)` / `logUiKey(...)` の整理**
   - タイトル、エリア選択、戦闘開始、ツールバー、メタ/検証操作、analytics操作完了など。
   - ログ以外のフィードバックがないものは、必要なら専用UI通知を別タスクで検討。

7. **`LOG_TEXT` / `getLogText(...)` の削除可否をキー単位で判定**
   - `getLogText('resultDefeat')` やチュートリアルfallbackのようなログ外参照を先に移す。
   - 未参照キーから削除し、最後に `getLogText(...)` を削除する。

8. **`localizeLogMessage(...)` と legacy 変換関数群の削除**
   - 直接 `log(text)` がなくなり、ログ表示も廃止済みになってから削除。

9. **ログ履歴状態 `game.logs` / `ui.lastLogCount` / `ui.needsLogAppend` / `queueLog()` の削除**
   - セーブ互換性に影響しないことを確認後、初期化オブジェクトから除去。
   - `game?.logs` を存在確認に使う箇所を整理する。

10. **セーブ互換性が必要な場合の後処理**
    - `game.logs` が保存対象でないことを再確認。
    - analyticsの「ログ」は別機能として残し、必要なら名称を「プレイ記録」等へ変える作業を別ブランチで検討。

---

## 8. 最小実装ブランチ案

### 案1: `remove/unused-log-pane`

- **目的**
  - 通常導線から開けないログ表示ペインと描画経路を最小削除する。
- **変更範囲**
  - `data-v424-pane="log"` のDOM、`#log` / `#logBoxTitle` 参照、`renderLogs()` の扱い、ログ表示専用CSSの未使用確認。
- **触らない範囲**
  - `log(...)` / `logKey(...)` / `logUiKey(...)` / `LOG_TEXT`。
  - 戦闘処理、報酬処理、ミッション処理、analytics、取得履歴、リザルト。
- **手動確認ポイント**
  - タイトル、エリア選択、通常戦闘、取得履歴タブ、システムタブ、報酬選択、リザルト。
- **リスク**
  - 描画ループが `dom.log` の存在を前提にしている場合、DOM削除でエラーになる可能性。先に `renderLogs()` のDOM存在チェック/no-opが必要。

### 案2: `refactor/log-noop-hidden-battle-messages`

- **目的**
  - ログ呼び出しを大量削除せず、非表示に近い戦闘ログの蓄積・描画を停止できるか検証する。
- **変更範囲**
  - `log(...)` または `renderLogs()` のno-op化、必要最小限のガード追加。
- **触らない範囲**
  - 各 `logKey(...)` 呼び出し行、`LOG_TEXT`、報酬/ミッション/リザルト/analytics本体、セーブデータ構造。
- **手動確認ポイント**
  - 戦闘中エラーなし、状態異常/バリア/回復/ダメージ表示、ミッション達成、報酬選択、通常/最終リザルト。
- **リスク**
  - ログだけが唯一の完了通知だった開発/システム操作でフィードバックが消える可能性。

### 案3: `remove/log-text-legacy-layer-after-noop`

- **目的**
  - no-op化で安全確認後、未使用になった `LOG_TEXT`、`getLogText(...)`、`localizeLogMessage(...)` 互換レイヤーを段階削除する。
- **変更範囲**
  - 未参照の `LOG_TEXT` キー、`localizeLogMessage(...)` と legacy 変換関数群、最終的に `getLogText(...)`。
- **触らない範囲**
  - `presentation.emit(...)`、analytics、取得履歴、報酬履歴、ミッション判定/報酬、戦闘開始前告知、危険域/最終戦/エピローグ。
- **手動確認ポイント**
  - 敗北時の `battle.end_lose` 演出、チュートリアル導線、英語locale切替、メタ/検証操作、データ管理。
- **リスク**
  - `getLogText(...)` がログ以外の `presentation.emit(...)` text に使われているため、先に代替先を設計しないと演出文が欠落する可能性。

---

## 9. 手動確認ポイント

ログ削除作業後は、少なくとも以下を確認する。

- タイトルから開始できる。
- エリア選択が開ける。
- 通常戦闘が開始できる。
- 戦闘中にエラーが出ない。
- ダメージ、回復、妨害、破壊、ドロー、廃棄に関係する画面表示が破綻しない。
- 報酬選択が表示される。
- 取得履歴が残る。
- システム表示が必要な箇所で残る。
- ミッション達成/未達成が表示される。
- ミッション報酬が付与される。
- 通常リザルトが表示される。
- ラン最終リザルトが表示される。
- 実績カード/コア取得表示が壊れていない。
- 戦闘開始前告知が表示される。
- 危険域コア個体戦前告知が表示される。
- 最終戦前告知が表示される。
- エピローグが表示される。
- エピローグを閉じた後、エリア選択へ戻れる。
- `presentation.emit(...)` による浮遊テキスト、通知、報酬/コア演出が残る。
- analytics/プレイログの戦闘終了・成果選択記録が壊れていない。
- セーブ/ロードが壊れていない。
- データ管理の進行データ初期化、ログ消去、全消去の対象が意図通りである。

---

## 10. レポート要約

- 現在のログ履歴本体は `game.logs` で、`log(...)` が完成文を最大80件まで蓄積し、`renderLogs()` が `#log` へ描画する。
- ログペインDOMは残っているが、対応するログタブボタンは見当たらず、通常プレイヤー導線で戦闘ログを開く経路は確認できなかった。
- 戦闘ログ文言の多くは、ダメージ/回復/状態異常/敵行動/カード操作の補助表示であり、主要な数値確認や状態確認は別UIへ移っている前提なら削除・no-op化候補になりうる。
- 一方で、取得履歴、報酬履歴、ミッション状態/報酬、リザルト集計、ラン最終リザルト、analytics/プレイログ、シナリオ通知、機能解放通知、戦闘開始前告知、危険域/最終戦/エピローグ、`presentation.emit(...)` はログ削除と混同してはいけない。
- 安全な次手は、ログペイン残骸の削除または `renderLogs()` / `log(...)` のno-op化から始め、挙動確認後に呼び出し・定義・互換レイヤーを段階削除すること。

---

## 11. 調査漏れの可能性がある箇所

- フレーム描画ループ内の `renderLogs()` 呼び出し位置は、今回の調査ではログ関連grepを中心に確認した。実削除前には呼び出し元の全経路を再確認する必要がある。
- `game.logs` がセーブデータに含まれていないように見えるが、保存/復元処理全体を専用に追跡したわけではないため、削除前にlocalStorageキー単位で再確認すること。
- `data-v424-tab="log"` のタブボタンはHTML上見当たらなかったが、動的生成や将来差分で復活する可能性は再確認すること。
- `comboTriggerHeal` は呼び出しに対する `LOG_TEXT` キーが見当たらないため、既存のキー欠落/未表示の可能性がある。ログ削除とは別に確認候補。
- `logUiKey(...)` によるメタ/検証/analytics操作完了ログは、ログ以外のフィードバックが不足している可能性がある。削除時はユーザー向け通知が必要か判断すること。
- `analytics` の「ログ」表記は戦闘ログ表示とは別系統のプレイ記録であるため、名称変更や削除対象の判断は別タスクに分けること。
