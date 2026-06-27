# チュートリアル残骸整理 影響調査レポート

## 1. 調査目的

現行チュートリアルを、初期状態からタイトル画面の「はじめる」ボタンを押した時に始まる4戦ルートだけに整理する。

現行ルートの定義：

```text
タイトル画面「はじめる」
↓
初回プロローグ（未読時のみ）
↓
出発前確認 `departure_check`
↓
カード基礎 4戦
  1. ストライク基礎
  2. クイック基礎
  3. ヘビー基礎
  4. リカバー基礎
↓
`field_survey_start`
↓
探索域調査 / Base領域へ
```

この現行ルート以外のチュートリアル実装、選択肢、CSS、表示文言、戦闘定義、遷移処理を旧残骸として扱う。

今回の資料は影響調査のみであり、実装変更は行わない。

## 2. 調査したファイル

- `index.html`
  - チュートリアル戦闘定義
  - チュートリアル選択画面
  - タイトル開始導線
  - チュートリアル戦闘後遷移
  - チュートリアル訓練パネル
  - ガイド表示/スポットライト表示
  - エリア選択導線
- `data/text/ja.js`
  - 現行ガイド付き4戦の説明文
  - `departure_check`
  - `field_survey_start`
  - チュートリアル関連外部テキスト

## 3. 現行ルートとして残すもの

### 3.1 タイトル開始導線

残す。

主な関係箇所：

```text
handleTitleStart()
proceedFromTitleStart()
beginSelectedAreaRun('tutorial', 'initialTutorialGuidedChain', {
  tutorialMode: 'guided',
  startBattleIndex: 8,
  endBattleIndex: 11
})
```

現状では、現行4戦は `TUTORIAL_STAGE_DEFS` の 8〜11 番目を使っている。

重要：

- 旧定義を削除する場合、現行4戦を 1〜4 番に再配置する必要がある。
- `startBattleIndex:8` / `endBattleIndex:11` をそのままにして旧定義だけ削除すると、戦闘定義参照・戦闘後遷移・リザルト表示が壊れる。
- 前回の表示崩れは、この「戦闘定義番号」と「チュートリアル後遷移」が噛み合わなくなったことが主因と考えられる。

### 3.2 現行4戦の戦闘定義

残す。

現在の `TUTORIAL_STAGE_DEFS` 内では以下が現行ルートに該当する。

| 現在の番号 | key | 役割 | 残す/削除 |
|---:|---|---|---|
| 8 | `guided_strike_basic` | ストライク基礎 | 残す |
| 9 | `guided_quick_basic` | クイック基礎 | 残す |
| 10 | `guided_heavy_basic` | ヘビー基礎 | 残す |
| 11 | `guided_recover_basic` | リカバー基礎 | 残す |

整理後の理想：

| 整理後番号 | key | 役割 |
|---:|---|---|
| 1 | `guided_strike_basic` | ストライク基礎 |
| 2 | `guided_quick_basic` | クイック基礎 |
| 3 | `guided_heavy_basic` | ヘビー基礎 |
| 4 | `guided_recover_basic` | リカバー基礎 |

### 3.3 現行4戦のガイド表示/演出

残す。

主な関係箇所：

```text
getGuidedTutorialIntroData(...)
buildGuidedTutorialIntroHtml(...)
isGuidedStrikeTutorialBattle()
isGuidedQuickTutorialBattle()
isGuidedHeavyTutorialBattle()
isGuidedRecoverTutorialBattle()
setupGuidedStrikeTutorialState(...)
updateGuidedStrikeTutorial(...)
updateGuidedQuickTutorial(...)
updateGuidedHeavyTutorial(...)
updateGuidedRecoverTutorial(...)
renderGuidedStrikeTutorialHighlights(...)
renderGuidedQuickTutorialHighlights(...)
renderGuidedHeavyTutorialHighlights(...)
renderGuidedRecoverTutorialHighlights(...)
clearGuidedStrikeTutorialHighlights(...)
```

注意：

- これらは現行4戦のUI誘導に必要。
- 「旧個別UI誘導ルート」は削除対象だが、UI誘導演出そのものは現行4戦で使うため削除不可。
- 関数名に `GuidedStrike` などが含まれていても、現行ルートで使用されるものが多い。

### 3.4 現行4戦の外部テキスト

残す。

`data/text/ja.js` の以下は現行4戦で使う。

```text
story.tutorial.guidedIntros.strikeBasic
story.tutorial.guidedIntros.quickBasic
story.tutorial.guidedIntros.heavyBasic
story.tutorial.guidedIntros.recoverBasic
```

また、以下も現行チュートリアル導線に必要。

```text
story.unlockNotices / story system event:
- departure_check
- field_survey_start
```

### 3.5 チュートリアル完了処理

残す。

主な関係箇所：

```text
completeGuidedTutorialAfterWin()
markTutorialCleared(metaProgress)
queueStoryEvent('field_survey_start')
showDirectStoryEventIfNeeded('field_survey_start', openBaseRegionsAfterTutorialClear)
openBaseRegionsAfterTutorialClear()
```

この処理は、現行4戦クリア後にチュートリアル完了扱いにし、Base領域へ進めるために必要。

## 4. 旧残骸として削除候補にするもの

### 4.1 旧カード基礎 4戦

削除候補。

現在の `TUTORIAL_STAGE_DEFS` 内の 1〜4 番。

| 現在の番号 | key | 内容 | 判定 |
|---:|---|---|---|
| 1 | `strike_basic` | 旧ストライク基礎 | 削除候補 |
| 2 | `quick_basic` | 旧クイック基礎 | 削除候補 |
| 3 | `heavy_basic` | 旧ヘビー基礎 | 削除候補 |
| 4 | `recover_basic` | 旧リカバー基礎 | 削除候補 |

注意：

- 現行4戦と名前・役割が似ているため、誤って現行4戦を削除しやすい。
- 現行4戦は `guided_*` 側。
- 旧4戦を削除するだけでは、現行4戦の番号が 8〜11 から 1〜4 に変わるため、開始/進行/表示の番号参照を同時に修正する必要がある。

### 4.2 旧模擬戦 2戦

削除候補。

| 現在の番号 | key | 内容 | 判定 |
|---:|---|---|---|
| 5 | `practice_weak` | 旧模擬戦1 | 削除候補 |
| 6 | `practice_normal` | 旧模擬戦2 | 削除候補 |

関係箇所：

```text
startTutorialPracticeRoute()
advanceTutorialBasicAfterWin()
TUTORIAL_SELECT_ENTRY_VISIBILITY.practice
start-tutorial-practice
```

現行4戦では使わない。

### 4.3 旧訓練課題 1戦

削除候補。

| 現在の番号 | key | 内容 | 判定 |
|---:|---|---|---|
| 7 | `mission_training` | 旧訓練課題 | 削除候補 |

関係箇所：

```text
tutorialMissionTraining: true
isTutorialMissionTrainingBattle()
TUTORIAL_TRAINING_TASK_DEFS
getTutorialTrainingTaskTitle(...)
getTutorialTrainingTaskStates(...)
areTutorialTrainingTasksComplete(...)
getTutorialTrainingUiText(...)
renderTutorialTrainingPanel(...)
completeTutorialTrainingBattle()
cleanupTutorialTrainingPanel(...)
.short-mission-panel.tutorial-training-panel
.tutorial-training-*
start-tutorial-training
```

注意：

- CSSと処理が広範囲に残っている。
- ショートミッションパネルと絡むため、削除時は通常のミッション表示が壊れていないか確認が必要。

### 4.4 旧個別UI誘導ルート

削除候補。

現行4戦は「4戦連続の guided chain」として残すが、個別に1戦だけ開始するルートは不要。

削除候補：

```text
start-tutorial-guided-strike
start-tutorial-guided-quick
start-tutorial-guided-heavy
start-tutorial-guided-recover

tutorialGuidedStrike
tutorialGuidedQuick
tutorialGuidedHeavy
tutorialGuidedRecover
```

注意：

- `tutorialGuidedStrike` などの mode 名は個別ルート用として削除候補。
- ただし、戦闘定義内の `tutorialGuidedStrike: true` などのフラグは、現行4戦の表示/演出判定に使われるため削除不可。
- 名前が似ているため、mode名・action名と、battleState上のフラグを混同しない。

### 4.5 チュートリアル選択画面の隠し選択肢

削除候補。

現在は `TUTORIAL_SELECT_ENTRY_VISIBILITY` で以下が非表示になっている。

```text
guidedIndividual:false
basic:false
practice:false
training:false
```

現行で表示されるのは `guidedChain:true` だけ。

削除候補：

- 非表示エントリ生成部分
- 非表示エントリ用テキスト
- 非表示エントリ用 action handler
- `TUTORIAL_SELECT_ENTRY_VISIBILITY` 自体

注意：

- メニューの「調律盤の扱いを再確認」は、現行4戦を直接開始するため残す。
- `openTutorialSelect()` は、エリア選択内のチュートリアルカードから表示する可能性があるため、削除するか「カード基礎1枚だけの選択画面」として残すかを決める必要がある。

### 4.6 旧チュートリアル報酬フロー

削除候補。ただし要注意。

関係箇所：

```text
showFlowOverlay('tutorialReward')
renderFlowOverlay kind === 'tutorialReward'
proceedFlow('tutorialReward')
advanceTutorialBasicAfterWin()
```

現行 guided chain では、勝利後に `completeGuidedTutorialAfterWin()` が先に処理され、各戦の間に報酬選択を挟まない。

したがって、`tutorialReward` は旧チュートリアル/旧基礎ルート用の残骸と見なせる可能性が高い。

注意：

- `tutorialReward` を削除する前に、現行4戦の勝利後にこの flow が呼ばれていないことを確認する。
- 前回の表示崩れは、チュートリアル勝利後の overlay/result 遷移周辺が崩れた可能性があるため、この領域は単独ステップで削る。

### 4.7 旧チュートリアル完了カード

削除候補。

関係箇所：

```text
showFlowOverlay('tutorialClear')
renderFlowOverlay kind === 'tutorialClear'
flow.tutorialCompleteTitle
flow.tutorialCompleteText
```

現行は `field_survey_start` シナリオモーダルを表示し、その後Base領域へ進む方針。

ただし、旧互換分岐で `tutorialClear` が残っている可能性があるため、削除は `tutorialReward` / 旧basic route削除後に行う。

## 5. 削除してはいけないもの

以下は、名前に tutorial / guided が含まれていても現行ルートに必要。

| 対象 | 理由 |
|---|---|
| `guided_strike_basic` / `guided_quick_basic` / `guided_heavy_basic` / `guided_recover_basic` | 現行4戦本体 |
| `story.tutorial.guidedIntros.*` | 現行4戦の導入表示 |
| `beginSelectedAreaRun('tutorial', ..., { tutorialMode:'guided' })` | 現行チュートリアル開始処理 |
| `game.tutorialRun` | 現行4戦の範囲・進行管理に使用 |
| `normalizeTutorialRunOptions(...)` | 現行4戦の開始/終了番号管理に使用 |
| `getActiveTutorialRun()` | 現行4戦の進行管理に使用 |
| `applyTutorialRunDisplayToBattleState(...)` | 現行4戦の表示番号補正に使用 |
| `startTutorialBattleByIndex(...)` | 現行4戦の次戦開始に使用 |
| `advanceTutorialGuidedChainAfterWin()` | 現行4戦の連続進行に使用 |
| `completeGuidedTutorialAfterWin()` | 現行4戦クリア処理に使用 |
| `markTutorialCleared(...)` | チュートリアル完了保存に使用 |
| `departure_check` | 初回出発前確認に使用 |
| `field_survey_start` | チュートリアル後の実地調査開始通知に使用 |
| `openBaseRegionsAfterTutorialClear()` | チュートリアル後Base領域へ進むために使用 |
| `shouldAreaSelectTutorialOnly()` | 未クリア時の導線制御に使用 |
| `metaProgress.tutorialCleared` | チュートリアル完了状態の正本 |
| `areaKey:'tutorial'` | チュートリアルエリア識別子として使用 |

## 6. 主なリスク

### 6.1 戦闘番号の再配置リスク

現行4戦は現在 `TUTORIAL_STAGE_DEFS` の 8〜11 を参照している。

旧1〜7を削除すると、現行4戦は配列上 1〜4 になる。

同時に修正が必要なもの：

```text
startBattleIndex:8 → 1
endBattleIndex:11 → 4
review-tuning-board の開始指定
start-tutorial-guided-chain の開始指定
getSavedStartRequest() の初回チュートリアル指定
startRunFromSavedProgress() の fallback
getTutorialRouteLabel() の 8〜11 判定
getTutorialDisplayBattleIndex() / getTutorialDisplayBattleTotal() 周辺
```

ここを揃えずに定義だけ消すと、戦闘後リザルトやオーバーレイが壊れる。

### 6.2 「個別 guided」と「現行 guided chain」の混同

削除してよい：

```text
start-tutorial-guided-strike
start-tutorial-guided-quick
start-tutorial-guided-heavy
start-tutorial-guided-recover
個別 route source: tutorialGuidedStrike など
```

削除してはいけない：

```text
tutorialGuidedStrike: true
tutorialGuidedQuick: true
tutorialGuidedHeavy: true
tutorialGuidedRecover: true
isGuidedStrikeTutorialBattle()
updateGuidedStrikeTutorial(...)
renderGuidedStrikeTutorialHighlights(...)
```

理由：後者は現行4戦の各戦用演出で使う。

### 6.3 勝利後遷移リスク

現行4戦では勝利後に報酬選択を挟まず、次のチュートリアル戦へ進む。

関係箇所：

```text
startBattleWinTransition()
completeGuidedTutorialAfterWin()
advanceTutorialGuidedChainAfterWin()
handlePostBattleAdvance()
proceedFlow('tutorialReward')
showFlowOverlay('tutorialReward')
showFlowOverlay('tutorialClear')
```

削除対象を間違えると、添付画像のようにリザルト/オーバーレイ/バトル画面が重なる可能性がある。

### 6.4 訓練課題パネル削除リスク

旧訓練課題パネルはショートミッション表示と同じ左上領域を使う。

削除時は、通常のバトルミッション表示が壊れていないか確認する必要がある。

## 7. 推奨作業順

### Step 1: 現行4戦を 1〜4 に再定義する

目的：旧1〜7を削除できる状態にする。

作業内容：

- `guided_strike_basic`〜`guided_recover_basic` を `TUTORIAL_STAGE_DEFS` の 1〜4 にする。
- `startBattleIndex:8` / `endBattleIndex:11` を `1` / `4` に変更する。
- 現行導線が「1〜4のguided route」として動くことを確認する。
- この段階では、個別guided / basic / practice / training のUI削除は最小限にする。

手動確認：

```text
タイトル初回開始
カード基礎1戦目開始
1戦目勝利→2戦目
2戦目勝利→3戦目
3戦目勝利→4戦目
4戦目勝利→field_survey_start→Base領域
```

### Step 2: 旧戦闘定義 1〜7 を削除する

Step 1が通った後に実施。

削除対象：

```text
strike_basic
quick_basic
heavy_basic
recover_basic
practice_weak
practice_normal
mission_training
```

注意：

- Step 1で現行4戦が1〜4化済みなら、ここで旧定義だけを削除しても現行ルートは壊れにくい。

### Step 3: チュートリアル選択画面の隠し旧入口を削除する

削除対象：

```text
TUTORIAL_SELECT_ENTRY_VISIBILITY の hidden entries
start-tutorial-guided-strike
start-tutorial-guided-quick
start-tutorial-guided-heavy
start-tutorial-guided-recover
start-tutorial-basic
start-tutorial-practice
start-tutorial-training
```

残す：

```text
start-tutorial-guided-chain
review-tuning-board
open-tutorial-select（必要ならカード基礎1枚だけ表示）
```

### Step 4: 旧 basic/practice/training の進行関数を削除する

削除候補：

```text
isTutorialBasicRouteActive()
advanceTutorialBasicAfterWin()
startTutorialPracticeRoute()
completeTutorialTrainingBattle()
renderTutorialTrainingPanel(...)
TUTORIAL_TRAINING_TASK_DEFS
```

注意：

- `completeGuidedTutorialAfterWin()` は残す。
- `startTutorialBattleByIndex()` は残す。

### Step 5: tutorialReward / tutorialClear 旧フローを削除する

削除候補：

```text
showFlowOverlay('tutorialReward') 系
renderFlow kind === 'tutorialReward'
proceedFlow('tutorialReward')
showFlowOverlay('tutorialClear') 系
renderFlow kind === 'tutorialClear'
```

注意：

- `field_survey_start` モーダル経由の現行完了導線は残す。
- このStepは最後寄りにする。

### Step 6: CSS / 文言残骸を削除する

削除候補：

```text
.tutorial-training-*
.card-tutorial-guided-chain 以外の旧チュートリアル選択カード用文言
getTutorialSelectText() 内の hidden route 文言
```

注意：

- `guided` 演出CSSは現行4戦で使うため削除不可。
- `card-tutorial-guided-chain` は現行チュートリアルカード用なので残す。

## 8. 次回実装時の最小ブランチ案

### 案1: `refactor/current-tutorial-reindex`

目的：現行4戦を `TUTORIAL_STAGE_DEFS` 1〜4 に再配置する。

変更範囲：

- `TUTORIAL_STAGE_DEFS`
- `startBattleIndex` / `endBattleIndex` 指定
- `getTutorialRouteLabel()` の現行4戦判定
- 初回開始/再確認開始/保存開始のチュートリアル指定

触らない：

- guided演出
- training panel
- tutorialReward / tutorialClear
- CSS整理
- 報酬/コア/敵/エリア処理

確認：

- タイトル「はじめる」から4戦が通る。
- 「調律盤の扱いを再確認」から4戦が通る。
- 4戦後にBase領域へ進む。

### 案2: `remove/legacy-tutorial-routes`

目的：現行4戦以外の開始入口と旧戦闘定義を削除する。

前提：`refactor/current-tutorial-reindex` が動作確認済みであること。

削除対象：

- 旧1〜7戦定義
- hidden選択肢
- 旧action handler
- basic/practice/training route

### 案3: `remove/legacy-tutorial-training-panel`

目的：旧訓練課題パネルとCSSを削除する。

前提：`mission_training` route が削除済みであること。

確認：

- 通常バトルミッション表示が壊れない。
- チュートリアル4戦で左上表示が崩れない。

### 案4: `remove/legacy-tutorial-result-flows`

目的：旧 `tutorialReward` / `tutorialClear` フローを削除する。

前提：現行4戦の勝利後遷移が `completeGuidedTutorialAfterWin()` だけで完結していることを確認済みであること。

## 9. 手動確認ポイント

チュートリアル残骸削除作業後は、毎回以下を確認する。

```text
初期状態からタイトル「はじめる」
プロローグ未読時はプロローグ表示
出発前確認 departure_check 表示
カード基礎1戦目が開始
1戦目勝利後、リザルト崩れなしで2戦目へ
2戦目勝利後、3戦目へ
3戦目勝利後、4戦目へ
4戦目勝利後、field_survey_start 表示
field_survey_start を閉じるとBase領域へ
エリア選択に戻れる
メニュー「調律盤の扱いを再確認」から同じ4戦が開始
通常戦闘/報酬/リザルトに影響なし
左上の取得履歴/システムタブが崩れていない
通常バトルミッション表示が崩れていない
セーブ/ロードが壊れていない
```

## 10. 結論

チュートリアル残骸は多いが、最初に削るべきではない。

最初にやるべきなのは、現行4戦を `TUTORIAL_STAGE_DEFS` の 1〜4 として再定義し、`startBattleIndex` / `endBattleIndex` の 8〜11 依存をなくすこと。

その後で、旧1〜7戦、隠し選択肢、旧basic/practice/training route、旧訓練課題パネル、旧tutorialReward/tutorialClearフローを段階削除する。

一気に削除すると、戦闘定義番号、勝利後遷移、オーバーレイ表示状態がずれて、リザルトと戦闘画面が重なる可能性が高い。
