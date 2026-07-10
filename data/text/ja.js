(function(global){
  'use strict';

  const journalEntries = Object.freeze([
      {
            "id": "departure_check",
            "chapter": "出発前",
            "order": 10,
            "title": "出発前確認",
            "body": [
                  "基礎課程を終えた。",
                  "",
                  "これで実地調査へ出られる。",
                  "……とはいえ、出発前に調律盤の最終確認を行うように言われた。",
                  "",
                  "訓練で何度も扱った基礎魔法でも、",
                  "探索域では、使いどころを間違えればすぐに立て直せなくなる。",
                  "",
                  "今は、ひとつずつ動きを確かめるというより、",
                  "それぞれの魔法をどんな場面で使うのかを思い返す時間なのだと思う。"
            ]
      },
      {
            "id": "tuning_board_blank_cards",
            "chapter": "出発前",
            "order": 20,
            "title": "調律盤と白紙札",
            "body": [
                  "調律盤は、人間が魔法層の魔力を扱うための魔法具だ。",
                  "",
                  "中央には結晶核があり、",
                  "その周囲に植物由来の白紙札を並べるための枠がある。",
                  "",
                  "人間は、魔力を直接扱えない。",
                  "調律盤の結晶核が魔法層から魔力を受け、",
                  "白紙札に一時的な魔法紋を浮かべる。",
                  "",
                  "札に浮かんだ魔法紋は、長くは保たない。",
                  "使えばほどけ、空いた札にはまた別の魔法紋が浮かぶ。",
                  "",
                  "訓練では当たり前のように見ていたけれど、",
                  "魔力を札の上に一時だけ留めるなんて、",
                  "考えてみればずいぶん不思議な技術だと思う。"
            ]
      },
      {
            "id": "basic_spells",
            "chapter": "出発前",
            "order": 30,
            "title": "基礎魔法",
            "body": [
                  "調律所で最初に扱う基礎魔法は、四つに分けられている。",
                  "",
                  "クイック、ストライク、ヘビー、リカバー。",
                  "",
                  "クイックは素早く扱える魔法。",
                  "ストライクは安定した扱いやすい魔法。",
                  "ヘビーは重く、相手の動きを崩しやすい魔法。",
                  "リカバーは体勢を立て直す魔法。",
                  "",
                  "どれも、魔法層の魔力を結晶核で整え、",
                  "人間が扱える形にしたものだ。",
                  "",
                  "探索域では、ただ使えばいいわけではない。",
                  "その時の状況に応じて、扱う魔法を選ぶ必要がある。"
            ]
      },
      {
            "id": "tuning_composition",
            "chapter": "出発前",
            "order": 40,
            "title": "出現バランス",
            "body": [
                  "出現バランスは、調律盤がどの魔法紋を白紙札に浮かべやすくするかの調整だ。",
                  "",
                  "同じ調律盤でも、構成が変われば探索中に取れる選択も変わる。",
                  "",
                  "探索で得た成果をもとに構成を調整していくことは、",
                  "自分の調律盤を、どう扱っていくかを決めることに近い。"
            ]
      },
      {
            "id": "first_field_survey",
            "chapter": "実地調査",
            "order": 50,
            "title": "はじめての実地調査",
            "body": [
                  "生活圏の外へ出ると、空気の感じが少し変わった。",
                  "",
                  "人間が調律盤で扱うのは、魔法層の安定した魔力だ。",
                  "けれど探索域には、その土地の地脈が作る偏りがある。",
                  "",
                  "風の強い高原、鉱床の多い洞窟、熱を帯びた山腹。",
                  "土地ごとに、魔法の性質は少しずつ違う。",
                  "",
                  "調律所では、記録を残せと言われた。",
                  "次の探索者のためでもあり、",
                  "自分の調律を見失わないためでもあるらしい。"
            ]
      },
      {
            "id": "core_creature",
            "chapter": "実地調査",
            "order": 60,
            "title": "コア個体",
            "body": [
                  "探索域には、土地の地脈に深く適応した魔法生物がいる。",
                  "",
                  "その中でも、強いコア反応を持つ個体をコア個体と呼ぶ。",
                  "ただ体が大きいとか、力が強いというだけではない。",
                  "",
                  "土地の偏りを、自分の身体の一部のように扱っている。",
                  "同じ探索域の他の魔法生物よりも、コア反応がずっと強い。",
                  "",
                  "調律盤を介して魔力を扱う自分たちとは、",
                  "魔力との関わり方が根本から違う。"
            ]
      },
      {
            "id": "core_info",
            "chapter": "実地調査",
            "order": 70,
            "title": "コア情報",
            "body": [
                  "コア個体との同調後、結晶核に小さな痕が残った。",
                  "",
                  "調律所では、この痕をコア情報として扱うらしい。",
                  "実際には、何かを奪ったというより、",
                  "コア個体が地脈とつながっていた反応の跡に近い。",
                  "",
                  "その痕がどう働くのかは、まだ自分には分からない。",
                  "けれど調律所では、",
                  "新しい扱い方につながる重要な情報だと説明された。",
                  "",
                  "目に見えるものではない。",
                  "それでも、確かに探索の成果として扱われている。"
            ]
      },
      {
            "id": "core_sync",
            "chapter": "実地調査",
            "order": 80,
            "title": "コア同調",
            "body": [
                  "コア情報を得ることは、コアを奪うこととは違う。",
                  "",
                  "戦闘で個体の動きが止まった時、",
                  "個体のコア反応が、ほどけるように外へ現れた。",
                  "その反応に向けて、調律盤の結晶核を合わせる。",
                  "",
                  "それを、調律所ではコア同調と呼ぶ。",
                  "",
                  "自分たちが持ち帰っているのは、命そのものではない。",
                  "けれど、相手の生き方に触れていることは確かだ。",
                  "",
                  "だからこそ、ただの成果として片づけてはいけない気がする。"
            ]
      },
      {
            "id": "atelier",
            "chapter": "実地調査",
            "order": 90,
            "title": "調律所",
            "body": [
                  "調律所は、探索者を送り出すだけの場所ではない。",
                  "",
                  "調律盤の整備、白紙札の補充、結晶核に残った痕の確認。",
                  "探索記録の整理や、地脈の観測記録との照合もここで行われる。",
                  "",
                  "探索から戻るたび、調律盤はここで確かめられる。",
                  "自分ひとりで探索しているようで、",
                  "実際には多くの手がこの調査を支えている。",
                  "",
                  "そのことを忘れると、たぶん危ない。"
            ]
      },
      {
            "id": "research_resource",
            "chapter": "実地調査",
            "order": 100,
            "title": "研究資源",
            "body": [
                  "探索で持ち帰るものは、素材だけではない。",
                  "",
                  "魔法生物の反応、結晶核に残った痕、",
                  "土地の地脈が見せた偏り、持ち帰った素材や観測の断片。",
                  "",
                  "そうしたものを調律研究に使える形へまとめたものが、研究資源だ。",
                  "",
                  "数値にすると簡単に見える。",
                  "けれど中身は、探索のたびに少しずつ積み上がった記録そのものだ。"
            ]
      },
      {
            "id": "earthvein_reaction",
            "chapter": "危険域調査",
            "order": 110,
            "title": "地脈反応",
            "body": [
                  "探索域の主個体との同調後、結晶核にいつもより強い痕が残った。",
                  "",
                  "調律所で見てもらうと、",
                  "それはコア個体だけの反応ではなく、",
                  "その土地の地脈の偏りが混じったものらしい。",
                  "",
                  "地脈そのものではなく、",
                  "その偏りや滞留が、土地や魔法生物の性質として現れる。",
                  "人間は調律盤で魔法層の魔力を扱う。",
                  "",
                  "その境目が、少しだけ近づいたように思えた。",
                  "",
                  "調律所は、この反応を手がかりに、",
                  "先人記録に残る危険域の調査を進めると言っていた。"
            ]
      },
      {
            "id": "danger_core_creature",
            "chapter": "危険域調査",
            "order": 120,
            "title": "危険域コア個体",
            "body": [
                  "危険域には、通常の探索域よりも濃いよどみがある。",
                  "",
                  "地脈の偏りが還りきらず、",
                  "土地の中に長く留まりすぎた場所。",
                  "そこでは、魔法生物の性質も強く偏る。",
                  "",
                  "先人記録に残る危険域コア個体は、",
                  "そうした場所で確認された高次の個体らしい。",
                  "",
                  "普通の主個体とは違う。",
                  "単に強いというより、",
                  "土地のよどみそのものに深く適応している。",
                  "",
                  "調律所が慎重になる理由は分かる。",
                  "危険域へ向かうには、先人記録と現在の観測を照らし合わせた判断が必要になる。"
            ]
      },
      {
            "id": "prior_records",
            "chapter": "危険域調査",
            "order": 130,
            "title": "先人記録",
            "body": [
                  "調律所には、過去の探索者たちが残した記録がある。",
                  "",
                  "どの探索域で、どんな主個体が確認されたのか。",
                  "どの危険域で、どんなよどみが確認されたのか。",
                  "危険域コア個体が、どんな反応を残したのか。",
                  "",
                  "それらは、次の探索者にとって大きな手がかりになる。",
                  "",
                  "けれど、答えそのものではない。",
                  "",
                  "調律盤も、結晶核も、使う人によって少しずつ違う。",
                  "先人記録は道しるべにはなる。",
                  "でも、同じ道を同じように歩けるわけではない。"
            ]
      },
      {
            "id": "record_discrepancy",
            "chapter": "危険域調査",
            "order": 140,
            "title": "記録差異",
            "body": [
                  "危険域コア個体との同調後、結晶核に細い刻線が残った。",
                  "",
                  "最初は、いつものコア反応の痕だと思った。",
                  "けれど調律所で先人記録と照合しても、",
                  "類似する記述すら見つからなかった。",
                  "",
                  "記録から抜け落ちていたのか。",
                  "今の危険域が、先人たちの時代と変わっているのか。",
                  "それとも、自分の結晶核にだけ残った刻線なのか。",
                  "",
                  "まだ、はっきりとは分からない。",
                  "",
                  "ただ、調律所の人たちの顔つきが変わった。",
                  "これはただの誤差ではないらしい。"
            ]
      },
      {
            "id": "tuning_form",
            "chapter": "危険域調査",
            "order": 160,
            "title": "調律型",
            "body": [
                  "調律所の技術者が、結晶核に残った刻線を調べ、",
                  "どの魔法紋に影響するのか、",
                  "どの程度までなら出現バランスに組み込めるのかを確かめていた。",
                  "",
                  "そのうえで、調律盤を調整してもらった。",
                  "",
                  "こうして使えるようになった形を、調律型と呼ぶらしい。",
                  "探索前に調律型を選ぶことで、",
                  "結晶核の刻線の影響を出現バランスへ反映できる。",
                  "",
                  "調律所では、その型を危険域コア個体の名で呼ぶことになった。",
                  "自分の結晶核に残った刻線なのに、",
                  "その名前を選ぶたび、あの危険域での同調を思い出す。"
            ]
      },
      {
            "id": "resonance_reaction",
            "chapter": "危険域調査",
            "order": 170,
            "title": "共鳴反応",
            "body": [
                  "二つ目の危険域コア個体との同調後、",
                  "結晶核に残った刻線が、前の刻線と重なる反応を見せた。",
                  "",
                  "現地では、調律盤の反応が一瞬強まったように感じただけだった。",
                  "けれど帰還後、調律所で調べると、",
                  "二つの刻線には共通する並びがあるらしい。",
                  "",
                  "別々の危険域で、別々の個体と同調したはずなのに、",
                  "残った痕は完全には独立していない。",
                  "",
                  "調律所では、これを共鳴反応と呼んでいた。",
                  "",
                  "先人記録では、危険域コア個体の反応はそれぞれ別に扱われている。",
                  "けれど自分の結晶核の中では、",
                  "それらが重なっているらしい。"
            ]
      },
      {
            "id": "record_overlap",
            "chapter": "危険域調査",
            "order": 180,
            "title": "記録の重なり",
            "body": [
                  "先人記録は、過去の探索者たちが残したものだ。",
                  "",
                  "危険域ごとのよどみ、危険域コア個体の反応、先人たちが残した観測。",
                  "それぞれの記録は、別々の調査として整理されている。",
                  "",
                  "けれど今回の刻線は、その分類から少し外れていた。",
                  "",
                  "調律所の技術者たちは、",
                  "複数の記録を重ねるようにして結晶核の刻線を見ていた。",
                  "",
                  "一つだけでは意味が分からなかった痕が、",
                  "別の痕と重なることで、少し違う形を見せる。",
                  "",
                  "記録は答えではない。",
                  "でも、重ねてみることで初めて見えるものがあるらしい。"
            ]
      },
      {
            "id": "confluence_alignment",
            "chapter": "大還流点",
            "order": 190,
            "title": "還流照合",
            "body": [
                  "三つ目の危険域コア個体との同調後、",
                  "結晶核に残った刻線は、これまでの二つとさらに強く重なった。",
                  "",
                  "現地では、それ以上のことは分からなかった。",
                  "ただ、結晶核に残った刻線の重なりが、",
                  "以前よりもはっきりした気がした。",
                  "",
                  "帰還後、調律所では長い照合が行われた。",
                  "",
                  "危険域で得た刻線、先人記録、地脈の観測記録。",
                  "それらを合わせて調べた結果、",
                  "複数の地脈が還る大還流点の位置が、ほぼ特定された。",
                  "",
                  "結晶核が場所を教えてくれたわけではない。",
                  "自分が持ち帰った痕を、調律所が読み解いたのだと思う。",
                  "",
                  "それでも、その痕がなければ、",
                  "次に向かう場所は見えなかった。"
            ]
      },
      {
            "id": "great_confluence",
            "chapter": "大還流点",
            "order": 200,
            "title": "大還流点",
            "body": [
                  "大還流点という言葉は、先人記録にも断片的に残っていた。",
                  "",
                  "複数の地脈が大きく還る場所。",
                  "そこでは、地脈の濃く偏った魔力が魔法層へ戻る前に重なり、",
                  "ならされていくと考えられている。",
                  "",
                  "けれど、それは長い間、仮説に近いものだったらしい。",
                  "",
                  "場所も、そこへ至る手がかりも、",
                  "今も同じ状態で残っているのか分かっていなかった。",
                  "",
                  "今回、危険域で残った三つの刻線を照合して、",
                  "調律所は大還流点の位置をほぼ特定した。",
                  "",
                  "確定、と言い切らないところが調律所らしい。",
                  "けれど、次の調査先として示すには十分な確度なのだと思う。"
            ]
      },
      {
            "id": "confluence_crystal",
            "chapter": "大還流点",
            "order": 210,
            "title": "還流晶",
            "body": [
                  "大還流点には、還流晶と呼ばれる構造があるかもしれない。",
                  "",
                  "複数の地脈の偏りが重なり、",
                  "魔法層へ還る前に結晶化したもの。",
                  "",
                  "そうした記述が、先人記録には残っているらしい。",
                  "",
                  "ただ、実物を見た者は少ない。",
                  "今も存在しているのか、",
                  "調律盤で同調できる状態なのかも分かっていない。",
                  "",
                  "もし還流晶が本当にあるなら、",
                  "そこには各地の偏りが層のように残っているはずだ。",
                  "",
                  "自分の結晶核に残った刻線が、",
                  "そこへ近づくための手がかりになる。",
                  "",
                  "それを確かめるために、大還流点へ向かうことになった。"
            ]
      },
      {
            "id": "complete_tuning_theory",
            "chapter": "完全調律",
            "order": 220,
            "title": "完全調律理論",
            "body": [
                  "完全調律理論という研究項目が追加された。",
                  "",
                  "大還流点を利用して、",
                  "地脈と魔法層の循環を強制的に安定化させる理論らしい。",
                  "",
                  "危険域のよどみを抑え、",
                  "コア個体の発生を減らせるかもしれない。",
                  "",
                  "人間の生活圏を守るという意味では、間違いなく合理的だ。",
                  "調律所が長く求めてきた答えの一つなのだと思う。",
                  "",
                  "けれど、資料には何度も注意書きがあった。",
                  "",
                  "完全調律は、よどみだけを消すとは限らない。",
                  "土地ごとの自然な滞留や偏りまで、ならしてしまう可能性がある。",
                  "",
                  "危険が減ること。",
                  "その土地にしかない魔法生態が薄れること。",
                  "",
                  "その二つは、同じ現象の表と裏なのかもしれない。"
            ]
      },
      {
            "id": "complete_tuning_stop",
            "chapter": "完全調律",
            "order": 230,
            "title": "完全調律停止",
            "body": [
                  "完全調律理論を調律盤へ組み込んだ。",
                  "",
                  "調律所の技術者は、最後まで慎重だった。",
                  "これは通常の調整ではなく、",
                  "大還流点での同調を前提にした危険な調整だと言われた。",
                  "",
                  "魔力の流れを、一時的に固定できるらしい。",
                  "",
                  "便利な技術だと思う。",
                  "けれど、これは流れを読むための調律ではない。",
                  "流れを止めるための調律だ。",
                  "",
                  "その違いを、忘れないようにしたい。"
            ]
      },
      {
            "id": "toward_great_confluence",
            "chapter": "大還流点",
            "order": 240,
            "title": "大還流点へ向かう",
            "body": [
                  "大還流点へ向かう準備が整った。",
                  "",
                  "先人記録に断片だけが残っていた場所。",
                  "危険域の刻線を照合して、ようやく位置がほぼ特定された場所。",
                  "",
                  "そこに、本当に還流晶があるのか。",
                  "あるとして、調律盤で同調できる状態なのか。",
                  "",
                  "まだ分からないことばかりだ。",
                  "",
                  "けれど、ここまで集めたコア情報と刻線を照らし合わせることで、",
                  "次に向かう場所が見えてきた。",
                  "",
                  "自分の結晶核に残った痕が、",
                  "次の調査先を決める手がかりになっている。",
                  "",
                  "そう考えると、少しだけ怖い。",
                  "でも、ここまで来た以上、確かめるしかない。"
            ]
      },
      {
            "id": "symbiotic_tuning_result",
            "chapter": "帰結",
            "order": 250,
            "title": "共生調律の帰結",
            "body": [
                  "大還流点には、還流晶があった。",
                  "",
                  "先人記録に残っていた通り、",
                  "複数の地脈反応が層のように重なった結晶だった。",
                  "",
                  "調律盤を合わせると、",
                  "結晶核に残っていた刻線が、一つずつ反応した。",
                  "",
                  "危険域のよどみは、消えたわけではない。",
                  "土地の偏りも、なくなったわけではない。",
                  "",
                  "けれど、滞っていた流れの一部が、",
                  "魔法層へ戻る道を取り戻したらしい。",
                  "",
                  "調律所は、これを共生調律の成果として扱うと言っていた。",
                  "",
                  "完全に安全になったわけではない。",
                  "これからも危険域は生まれるかもしれない。",
                  "",
                  "それでも、土地の偏りを消さずに、",
                  "よどみだけを読み、流れを戻す方法がある。",
                  "",
                  "それが分かっただけでも、",
                  "人間と魔法生態の距離は少し変わるのだと思う。"
            ]
      },
      {
            "id": "complete_tuning_result",
            "chapter": "帰結",
            "order": 260,
            "title": "完全調律の帰結",
            "body": [
                  "大還流点で、完全調律を実行した。",
                  "",
                  "還流晶に残っていた複数の地脈反応が、",
                  "ひとつずつ静かに整っていくのを、調律盤越しに感じた。",
                  "",
                  "危険域のよどみは、急速に薄れていった。",
                  "コア個体に関する観測記録も、急に少なくなっていった。",
                  "",
                  "調律所は成功だと言った。",
                  "",
                  "実際、人間の生活圏は安全になるのだと思う。",
                  "探索域の危険も減る。",
                  "地脈の乱れに巻き込まれる危険も減る。",
                  "",
                  "けれど、帰還後に見た記録には、",
                  "いくつもの反応消失が並んでいた。",
                  "",
                  "魔法生物の移動。",
                  "コア反応の沈黙。",
                  "土地ごとの滞留や偏りの弱まり。",
                  "",
                  "完全調律は、よどみを消した。",
                  "同時に、土地が持っていた偏りもならしていった。",
                  "",
                  "静かになった世界を見て、",
                  "これを平和と呼んでいいのか、まだ分からない。"
            ]
      },
      {
            "id": "survey_record_end",
            "chapter": "帰結",
            "order": 270,
            "title": "調査記録の終わり",
            "body": [
                  "この調査で、自分の調律盤には多くの痕が残った。",
                  "",
                  "コア反応の痕。",
                  "危険域で刻まれた刻線。",
                  "還流晶に合わせたときの反応。",
                  "",
                  "どれも、最初の訓練室では想像できなかったものだ。",
                  "",
                  "調律盤は、ただ魔法を扱うための道具ではなかった。",
                  "土地と、魔法生態と、人間の生活圏のあいだに立つための道具だった。",
                  "",
                  "これから調律所が何を選ぶのかは分からない。",
                  "自分が次にどこへ向かうのかも、まだ分からない。",
                  "",
                  "けれど、白紙札に浮かぶ魔法紋を見るたびに思う。",
                  "",
                  "これは、世界の流れを借りているものだ。",
                  "だからこそ、どう扱うかを考え続けなければならない。"
            ]
      }
]);


  const story = Object.freeze({
    prologue: Object.freeze({
      topline: "プロローグ",
      title: "初めての実地調査へ",
      body: Object.freeze([
        "人の生活圏の外には、",
        "土地ごとの魔法生態が広がっている。",
        "",
        "人々の活動範囲が広がるにつれ、",
        "危険な個体が生活圏の近くでも確認され始めた。",
        "",
        "調律所は、魔法生態を理解するために、",
        "探索者を各地の探索域へ送り出している。",
        "",
        "調律所での研修を終え、",
        "私も、自分の調律盤で",
        "初めての実地調査へ向かうことになった。",
        "",
        "これで私も探索者の一員だ。",
        "",
        "出発前に、もう一度だけ、",
        "調律盤の扱いを確認しておこう。"
      ])
    }),
    tutorial: Object.freeze({
      guidedIntros: Object.freeze({
        strikeBasic: Object.freeze({
          guidedIntro: Object.freeze({
            title: "ストライク：標準魔法",
            stats: Object.freeze(["詠唱 普通", "威力 中"]),
            note: "特別な効果はないけど、扱いやすい魔法だね。"
          })
        }),
        quickBasic: Object.freeze({
          guidedIntro: Object.freeze({
            title: "クイック：速い妨害",
            stats: Object.freeze(["詠唱 短い", "威力 小"]),
            note: "相手の長い詠唱には、発動を遅らせる妨害が効果的だね。"
          })
        }),
        heavyBasic: Object.freeze({
          guidedIntro: Object.freeze({
            title: "ヘビー：高威力・破壊",
            stats: Object.freeze(["詠唱 長い", "威力 大"]),
            note: "相手の魔法を破壊できる魔法だね。\n詠唱が長いから使う時はよく考えないと。"
          })
        }),
        recoverBasic: Object.freeze({
          guidedIntro: Object.freeze({
            title: "リカバー：回復・耐久",
            stats: Object.freeze(["詠唱 普通", "回復 小"]),
            note: "HPを回復できる魔法だね。\nあと、何も詠唱していない時はダメージ軽減できるから活用しよう。"
          })
        })
      })
    }),
    unlockNoticeCards: Object.freeze({
      preset: Object.freeze({
        icon: "🧭",
        title: "記録差異",
        body: "先人記録にない刻線が、調律盤の結晶核に残りました。探索前に調律型を選べるようになります。"
      }),
      research: Object.freeze({
        icon: "🔬",
        title: "メニューバーに調律所が解放されました。",
        body: "獲得した研究資源を使って、次回以降の探索に役立つ調律研究を進められます。"
      })
    }),
    unlockNotices: Object.freeze([
      {
            "id": "departure_check",
            "unlockRank": 1,
            "milestone": {
                  "title": "出発前確認",
                  "body": [
                        "実地調査へ向かう前に、",
                        "調律盤の扱いを確認します。"
                  ]
            },
            "unlockJournals": [
                  "departure_check",
                  "tuning_board_blank_cards",
                  "basic_spells",
                  "tuning_composition"
            ]
      },
      {
            "id": "field_survey_start",
            "unlockRank": 2,
            "milestone": {
                  "title": "実地調査開始",
                  "body": [
                        "調律盤の確認が完了しました。",
                        "これより、初めての探索域調査へ向かいます。"
                  ]
            },
            "unlockJournals": [
                  "first_field_survey"
            ]
      },
      {
            "id": "atelier_unlock",
            "unlockRank": 10,
            "milestone": {
                  "title": "調律所",
                  "body": [
                        "初めての探索成果が、",
                        "調律所へ持ち帰られました。"
                  ]
            },
            "system": {
                  "title": "調律所 解放",
                  "body": [
                        "調律所が使用可能になりました。",
                        "研究資源を使って、調律研究を進められます。"
                  ]
            },
            "unlockJournals": [
                  "atelier",
                  "research_resource"
            ]
      },
      {
            "id": "core_sync",
            "unlockRank": 20,
            "milestone": {
                  "title": "コア同調",
                  "body": [
                        "コア個体との同調により、",
                        "結晶核にコア反応の痕が残りました。"
                  ]
            },
            "unlockJournals": [
                  "core_creature",
                  "core_info",
                  "core_sync"
            ]
      },
      {
            "id": "earthvein_reaction",
            "unlockRank": 30,
            "milestone": {
                  "title": "地脈反応",
                  "body": [
                        "探索域の主個体との同調後、",
                        "結晶核に地脈由来と思われる痕跡が残りました。"
                  ]
            },
            "system": {
                  "title": "危険域調査 記録",
                  "body": [
                        "先人記録に残る危険域を確認できるようになりました。",
                        "調査に向かうには、調律所の許可が必要になります。"
                  ]
            },
            "unlockJournals": [
                  "earthvein_reaction",
                  "danger_core_creature",
                  "prior_records"
            ]
      },
      {
            "id": "record_discrepancy",
            "unlockRank": 40,
            "milestone": {
                  "title": "記録差異",
                  "body": [
                        "危険域コア個体との同調後、",
                        "結晶核に先人記録では説明しきれない刻線が残りました。"
                  ]
            },
            "system": {
                  "title": "調律型 解放",
                  "body": [
                        "調律盤の調整により、調律型が使用可能になりました。",
                        "探索前に調律型を選べるようになります。"
                  ]
            },
            "unlockJournals": [
                  "record_discrepancy",
                  "tuning_form"
            ]
      },
      {
            "id": "resonance_reaction",
            "unlockRank": 50,
            "milestone": {
                  "title": "共鳴反応",
                  "body": [
                        "危険域同調で残った複数の刻線が、",
                        "結晶核の内側で重なる反応を見せました。"
                  ]
            },
            "unlockJournals": [
                  "resonance_reaction",
                  "record_overlap"
            ]
      },
      {
            "id": "confluence_alignment",
            "unlockRank": 60,
            "milestone": {
                  "title": "還流照合",
                  "body": [
                        "危険域同調で残った刻線が、調律所で照合されました。",
                        "複数の地脈が還る大還流点の位置が、ほぼ特定されました。"
                  ]
            },
            "system": {
                  "title": "大還流点調査 解放",
                  "body": [
                        "大還流点への調査が可能になりました。"
                  ]
            },
            "unlockJournals": [
                  "confluence_alignment",
                  "great_confluence",
                  "confluence_crystal",
                  "toward_great_confluence"
            ]
      },
      {
            "id": "complete_tuning_theory",
            "unlockRank": 70,
            "milestone": {
                  "title": "完全調律理論",
                  "body": [
                        "大還流点を通じて、",
                        "地脈と魔法層の循環を安定化させる理論です。"
                  ]
            },
            "system": {
                  "title": "完全調律停止 解放",
                  "body": [
                        "完全調律停止が使用可能になりました。",
                        "戦闘中に魔力の流れを固定できます。",
                        "手札上段のボタン、または T / Space キーで使用できます。"
                  ]
            },
            "unlockJournals": [
                  "complete_tuning_theory",
                  "complete_tuning_stop"
            ]
      },
      {
            "id": "symbiotic_tuning_result",
            "unlockRank": 80,
            "milestone": {
                  "title": "共生調律",
                  "body": [
                        "大還流点調査から、数日が過ぎた。",
                        "",
                        "還流晶との同調のあとも、地脈のよどみが消えたわけではなかった。",
                        "生活圏の近くで危険な個体が確認される可能性も、まだ残っている。",
                        "",
                        "それでも、調律所の観測記録には変化があった。",
                        "各地で得た痕を照らし合わせることで、よどみの兆しを以前より早く読み取れるようになっている。",
                        "",
                        "共生調律は、流れを止めるための同調ではなかった。",
                        "流れを読み、乱れをほどき、必要な距離を探し続けるための同調だった。",
                        "",
                        "完全な安全は得られない。",
                        "けれど、土地ごとの滞留や偏りをならしきらず、魔法生態がそこにあり続ける道は残された。",
                        "",
                        "調律盤の結晶核には、巡ってきた各地の痕が淡く残っている。",
                        "それは、生活圏と探索域のあいだで調査を続けるための、最初の道しるべになった。"
                  ]
            },
            "unlockJournals": [
                  "symbiotic_tuning_result",
                  "survey_record_end"
            ]
      },
      {
            "id": "complete_tuning_result",
            "unlockRank": 81,
            "milestone": {
                  "title": "完全調律",
                  "body": [
                        "大還流点調査から、数日が過ぎた。",
                        "",
                        "還流晶との同調のあと、生活圏の近くで確認されていた危険な個体の報告は、少しずつ減り始めた。",
                        "調律所の観測記録にも、地脈のよどみが弱まっていることが記されている。",
                        "",
                        "完全調律は、人の暮らしに近い場所から、危険を遠ざけた。",
                        "これまでよりも安全な時間が、長く続くようになるだろう。",
                        "",
                        "それは、多くの人が望んでいたことだった。",
                        "",
                        "けれど、よどみが抑え込まれるにつれて、土地ごとの自然な滞留や偏りも、以前ほど強く地表へにじみ出なくなっていった。",
                        "",
                        "危険を遠ざけることは、探索域にあった魔法生態の気配を静めることでもあった。",
                        "",
                        "完全に整えられた流れの中で、",
                        "世界はこれまでよりずっと安全で、ずっと静かになった。"
                  ]
            },
            "unlockJournals": [
                  "complete_tuning_result",
                  "survey_record_end"
            ]
      }
]),
    dangerCoreIntro: Object.freeze({
      title: "{masteryLabel}",
      body: "これより、危険域コア個体との戦闘へ進みます。",
      choiceLabel: "戦闘へ進む",
      choiceDesc: ""
    }),
    finalBossIntro: Object.freeze({
      title: "還流晶の反応体",
      body: "これより、還流晶との最終同調へ進みます。",
      choiceLabel: "戦闘へ進む",
      choiceDesc: ""
    }),
    finalGateClear: Object.freeze({
      title: "最終同調 完了",
      body: "還流晶との最終同調が完了しました。",
      choiceLabel: "エリア選択へ",
      choiceDesc: "エリア選択へ戻って次のテストを続けます。"
    }),
    masteryClear: Object.freeze({
      title: "記録差異",
      body: "先人記録にない刻線が、調律盤の結晶核に残りました。探索前に調律型を選べるようになります。{finalGateLine}",
      finalGateUnlocked: " 大還流点調査も解放されました。",
      choiceLabel: "探索最終リザルトへ",
      choiceDesc: "この探索の集計を確認します。"
    }),
    finalBossLines: Object.freeze({
      trigger: "地脈を、開く。",
      quick: "速き紋を、刻む。",
      rush: "揺るがぬ紋を、刻む。",
      finish: "揺るがぬ紋を、刻む。",
      resume: "各地の痕を、重ねる。"
    }),
    epilogue: Object.freeze({
      symbiosis: "symbiotic_tuning_result",
      completeTuning: "complete_tuning_result"
    })
  });

  const rewards = Object.freeze({
    byId: Object.freeze({
      ind_quick_p2: Object.freeze({ name: "クイック出現度 +2", heading: "出現度増加", effect: "クイック出現度 +2 / 補充間隔-0.02秒" }),
      ind_strike_p2: Object.freeze({ name: "ストライク出現度 +2", heading: "出現度増加", effect: "ストライク出現度 +2 / 最大HP+4" }),
      ind_heavy_p2: Object.freeze({ name: "ヘビー出現度 +2", heading: "出現度増加", effect: "ヘビー出現度 +2 / 被妨害軽減 6%" }),
      ind_recover_p2: Object.freeze({ name: "リカバー出現度 +2", heading: "出現度増加", effect: "リカバー出現度 +2 / 被ダメージ軽減 4%" }),
      ind_quick_p3: Object.freeze({ name: "クイック出現度 +3", heading: "出現度増加", effect: "クイック出現度 +3 / 補充間隔-0.03秒" }),
      ind_strike_p3: Object.freeze({ name: "ストライク出現度 +3", heading: "出現度増加", effect: "ストライク出現度 +3 / 最大HP+6" }),
      ind_heavy_p3: Object.freeze({ name: "ヘビー出現度 +3", heading: "出現度増加", effect: "ヘビー出現度 +3 / 被妨害軽減 9%" }),
      ind_recover_p3: Object.freeze({ name: "リカバー出現度 +3", heading: "出現度増加", effect: "リカバー出現度 +3 / 被ダメージ軽減 6%" }),
      ind_all_p1: Object.freeze({ name: "4系統すべての出現度 +1", heading: "出現度増加", effect: "4系統すべての出現度 +1" }),
      ind_all_p2: Object.freeze({ name: "4系統すべての出現度 +2", heading: "出現度増加", effect: "4系統すべての出現度 +2" }),
      pow_quick_add1: Object.freeze({ name: "クイック基礎威力+1", heading: "クイック基礎威力", effect: "クイック基礎威力+1" }),
      pow_strike_add2: Object.freeze({ name: "ストライク基礎威力+2", heading: "ストライク基礎威力", effect: "ストライク基礎威力+2" }),
      pow_heavy_add4: Object.freeze({ name: "ヘビー基礎威力+4", heading: "ヘビー基礎威力", effect: "ヘビー基礎威力+4" }),
      dmg_quick_p10: Object.freeze({ name: "クイック威力+10%", heading: "威力", effect: "クイック威力+10%" }),
      dmg_strike_p10: Object.freeze({ name: "ストライク威力+10%", heading: "威力", effect: "ストライク威力+10%" }),
      dmg_heavy_p10: Object.freeze({ name: "ヘビー威力+10%", heading: "威力", effect: "ヘビー威力+10%" }),
      dmg_quick_p15: Object.freeze({ name: "クイック威力+15%", heading: "威力", effect: "クイック威力+15%" }),
      dmg_strike_p15: Object.freeze({ name: "ストライク威力+15%", heading: "威力", effect: "ストライク威力+15%" }),
      dmg_heavy_p15: Object.freeze({ name: "ヘビー威力+15%", heading: "威力", effect: "ヘビー威力+15%" }),
      dmg_all_p5: Object.freeze({ name: "与ダメージ+6%", heading: "与ダメージ", effect: "与ダメージ+6%" }),
      dmg_all_p10: Object.freeze({ name: "与ダメージ+9%", heading: "与ダメージ", effect: "与ダメージ+9%" }),
      sp_interrupt_mul_m10: Object.freeze({ name: "被妨害軽減 60%", heading: "被妨害軽減", effect: "被妨害軽減 60%" }),
      sp_cast_all_m10: Object.freeze({ name: "全詠唱時間-20%", heading: "詠唱時間", effect: "全詠唱時間-20%" }),
      ind_any_p4: Object.freeze({ name: "好きな1系統の出現度 +4", heading: "出現度増加", effect: "好きな1系統の出現度 +4" }),
      ind_reforge_any_p3_m2: Object.freeze({ name: "好きな1系統の出現度 +4 / 別の1系統の出現度 -2", heading: "出現度転換", effect: "好きな1系統の出現度 +4 / 別の1系統の出現度 -2" }),
      sp_draw_interval_m01: Object.freeze({ name: "補充間隔-0.3秒", heading: "補充間隔", effect: "補充間隔-0.3秒" }),
      sp_quick_complete_strike_cast_m10_2s: Object.freeze({ name: "連携：クイック→ストライク / 詠唱時間-60%、与ダメージ+20%", heading: "詠唱時間", effect: "連携：クイック→ストライク\n詠唱時間-60%、与ダメージ+20%" }),
      sp_strike_complete_heavy_interrupt_m10_3s: Object.freeze({ name: "連携：ストライク→ヘビー / 詠唱時間-40%、与ダメージ+35%", heading: "被妨害軽減", effect: "連携：ストライク→ヘビー\n詠唱時間-40%、与ダメージ+35%" }),
      sp_heavy_complete_recover_cast_m15_3s: Object.freeze({ name: "連携：ヘビー→リカバー / 詠唱時間-50%、回復量+4", heading: "詠唱時間", effect: "連携：ヘビー→リカバー\n詠唱時間-50%、回復量+4" }),
      sp_recover_complete_quick_interrupt_p10_3s: Object.freeze({ name: "連携：リカバー→クイック / 補充まで-1.0秒、HP+3", heading: "補充間隔", effect: "連携：リカバー→クイック\n補充まで-1.0秒、HP+3" }),
      sp_discard_attack: Object.freeze({ name: "ディスカード アタック", heading: "ディスカード アタック", effect: "廃棄時、次に詠唱開始した攻撃カードの与ダメージ+25%" }),
      sp_discard_shift: Object.freeze({ name: "ディスカードシフト", heading: "ディスカードシフト（廃止）", effect: "廃止済み（候補には出現しない）" }),
      sp_discard_jam: Object.freeze({ name: "ディスカード ジャムリロード", heading: "ディスカード ジャムリロード", effect: "廃棄時、補充短縮-0.5秒。最も完了に近い敵詠唱カードへ基礎遅延+1.0秒。廃棄CD-1.0秒" }),
      sp_post_cast_lock_m50: Object.freeze({ name: "詠唱後硬直を0にする", heading: "詠唱時間", effect: "詠唱後硬直を0にする" }),
      core_any_lv1: Object.freeze({ name: "コア強化", heading: "コア強化", effect: "取得済みコアを1つ選び、1段階昇格" }),
      core_expand: Object.freeze({ name: "コア拡張", heading: "コア拡張", effect: "発動中の系統から、追加で発動するコアを選びます" }),
      core_awaken: Object.freeze({ name: "強制発動", heading: "強制発動", effect: "出現度条件を満たしていないコアを、強制的に発動" }),
      hp_max_p8: Object.freeze({ name: "最大HP+10", heading: "最大HP上昇", effect: "最大HP+10" }),
      hp_max_p12: Object.freeze({ name: "最大HP+15", heading: "最大HP上昇", effect: "最大HP+15" }),
      sp_dmg_taken_m05: Object.freeze({ name: "被ダメージ軽減 8%", heading: "被ダメージ", effect: "被ダメージ軽減 8%" }),
      sp_dmg_taken_m08: Object.freeze({ name: "被ダメージ軽減 12%", heading: "被ダメージ", effect: "被ダメージ軽減 12%" }),
      sp_dmg_taken_casting_m10: Object.freeze({ name: "詠唱中の被ダメージ軽減 12%", heading: "被ダメージ", effect: "詠唱中の被ダメージ軽減 12%" }),
      sp_dmg_taken_casting_m15: Object.freeze({ name: "詠唱中の被ダメージ軽減 18%", heading: "被ダメージ", effect: "詠唱中の被ダメージ軽減 18%" }),
      sp_dmg_taken_idle_m10: Object.freeze({ name: "待機中の被ダメージ軽減 16%", heading: "被ダメージ", effect: "待機中の被ダメージ軽減 16%" }),
      sp_dmg_taken_idle_m15: Object.freeze({ name: "待機中の被ダメージ軽減 24%", heading: "被ダメージ", effect: "待機中の被ダメージ軽減 24%" }),
      sp_dmg_taken_flat_m1: Object.freeze({ name: "最終被ダメージ軽減 2", heading: "耐久", effect: "最終被ダメージ軽減 2" }),
      sp_slot_break_guard_p1: Object.freeze({ name: "ヘビー保険", heading: "ヘビー保険", effect: "各バトル1回、敵ヘビーを完全無効化。無効化するまで被ダメージ軽減 15%" }),
      trim_quick_offense: Object.freeze({ name: "出現度圧縮", heading: "出現度圧縮", effect: "クイック出現度 -2、与ダメージ+5%、被妨害軽減 8%" }),
      trim_strike_offense: Object.freeze({ name: "出現度圧縮", heading: "出現度圧縮", effect: "ストライク出現度 -2、与ダメージ+5%、被妨害軽減 8%" }),
      trim_heavy_offense: Object.freeze({ name: "出現度圧縮", heading: "出現度圧縮", effect: "ヘビー出現度 -2、与ダメージ+5%、被妨害軽減 8%" }),
      trim_recover_offense: Object.freeze({ name: "出現度圧縮", heading: "出現度圧縮", effect: "リカバー出現度 -2、与ダメージ+5%、被妨害軽減 8%" }),
      ind_reforge_any_p3_m3: Object.freeze({ name: "好きな1系統の出現度 +3 / 別の1系統の出現度 -3", heading: "出現度転換", effect: "好きな1系統の出現度 +3 / 別の1系統の出現度 -3" }),
      legend_inscription_plus1: Object.freeze({ name: "発動中コアの刻印対象+1", heading: "刻印増幅", effect: "発動中コアの刻印対象+1" }),
      legend_attack_recover_power: Object.freeze({ name: "攻撃カード威力+30%、リカバー回復量+3", heading: "総合火力", effect: "攻撃カード威力+30%、リカバー回復量+3" }),
      legend_hp_damage_guard: Object.freeze({ name: "最大HP+30、被ダメージ軽減 20%", heading: "総合耐久", effect: "最大HP+30、被ダメージ軽減 20%" }),
      track_threshold_quick_draw: Object.freeze({ name: "クイック出現度 7/11/15以上 / クイック完了後補充短縮", heading: "プラン：クイック", effect: "クイック出現度 7/11/15以上\nクイック完了後、補充まで-0.10秒 / -0.15秒 / -0.20秒" }),
      track_threshold_strike_damage: Object.freeze({ name: "ストライク出現度 7/11/15以上 / ストライク威力上昇", heading: "プラン：ストライク", effect: "ストライク出現度 7/11/15以上\nストライク威力+10% / +15% / +20%" }),
      track_threshold_heavy_cast: Object.freeze({ name: "ヘビー出現度 7/11/15以上 / ヘビー詠唱時間短縮", heading: "プラン：ヘビー", effect: "ヘビー出現度 7/11/15以上\nヘビー詠唱時間-6% / -9% / -12%" }),
      track_threshold_recover_heal: Object.freeze({ name: "リカバー出現度 7/11/15以上 / リカバー回復量上昇", heading: "プラン：リカバー", effect: "リカバー出現度 7/11/15以上\nリカバー回復量+2 / +3 / +4" }),
      core_resonance_knife_quick_draw: Object.freeze({ name: "コア残響：風 / 速攻の詠唱時間短縮+5pt / クイック追加妨害割合+5pt", heading: "コア残響：風", effect: "速攻の詠唱時間短縮+5pt / クイック追加妨害割合+5pt" }),
      core_resonance_sword_stack: Object.freeze({ name: "コア昇華：鋼 / ストライク完了時、25%で鋼スタック+1", heading: "コア昇華：鋼", effect: "ストライク完了時、25%で鋼スタック+1" }),
      core_resonance_hammer_break_lock: Object.freeze({ name: "コア残響：岩 / 怯みの妨害効果+10pt、怯み時間+1.0秒", heading: "コア残響：岩", effect: "怯みの妨害効果+10pt、怯み時間+1.0秒" }),
      core_resonance_lightning_burst_damage: Object.freeze({ name: "コア残響：雷 / 感電爆発ダメージ+25%", heading: "コア残響：雷", effect: "感電爆発ダメージ+25%" }),
      core_resonance_ice_freeze_time: Object.freeze({ name: "コア残響：氷 / 凍結時間+0.2秒", heading: "コア残響：氷", effect: "凍結時間+0.2秒" }),
      core_resonance_fire_burn_damage: Object.freeze({ name: "コア残響：炎 / 燃焼ダメージ+10%、即時発動+20%", heading: "コア残響：炎", effect: "燃焼ダメージ+10%、燃焼の即時発動ダメージ+20%" }),
      core_resonance_heal_regen_time: Object.freeze({ name: "コア残響：生命 / 活力回復量+20%、活力更新時に残り回復を即時発動", heading: "コア残響：生命", effect: "活力回復量+20%。活力更新時、既存活力の残り回復を即時発動してから活力を更新する" }),
      core_resonance_barrier_amount: Object.freeze({ name: "コア残響：結晶 / バリア耐久+20%", heading: "コア残響：結晶", effect: "バリア耐久+20%" }),
      core_unique_knife_interrupt_draw: Object.freeze({ name: "コア昇華：風 / クイック完了時のクイック返却率+10pt", heading: "コア昇華：風", effect: "クイック完了時のクイック返却率+10pt" }),
      core_unique_sword_followup_power: Object.freeze({ name: "コア残響：鋼 / 鋼追撃威力+30pt", heading: "コア残響：鋼", effect: "鋼追撃威力+30pt" }),
      core_unique_hammer_break_momentum: Object.freeze({ name: "コア昇華：岩 / 破壊対象選定時、ヘビー＞リカバー＞ストライク＞クイック の順に優先する", heading: "コア昇華：岩", effect: "破壊対象選定時、ヘビー＞リカバー＞ストライク＞クイック の順に優先する" }),
      core_unique_lightning_extra_stack: Object.freeze({ name: "コア昇華：雷 / クイック完了時の追加感電スタック率+50pt", heading: "コア昇華：雷", effect: "クイック完了時の追加感電スタック率+50pt" }),
      core_unique_ice_shatter_bonus: Object.freeze({ name: "コア昇華：氷 / 脆化中の敵への与ダメージ+10pt、脆化時間+1.0秒", heading: "コア昇華：氷", effect: "脆化中の敵への与ダメージ+10pt、脆化時間+1.0秒" }),
      core_unique_fire_burst: Object.freeze({ name: "コア昇華：炎 / 燃焼時間+4.0秒", heading: "コア昇華：炎", effect: "燃焼時間+4.0秒" }),
      core_unique_heal_hot_guard: Object.freeze({ name: "コア昇華：生命 / 活力時間+2.0秒 / 活力中の攻撃カード威力+10pt", heading: "コア昇華：生命", effect: "活力時間+2.0秒。活力中、クイック/ストライク/ヘビー威力+10pt" }),
      core_unique_barrier_thickened_wall: Object.freeze({ name: "コア昇華：結晶 / 反射率+10pt / 固定反射+1", heading: "コア昇華：結晶", effect: "バリア反射率+10pt / 固定反射+1" }),
      sp_mid_band_offense: Object.freeze({ name: "バランス", heading: "バランス", effect: "出現度 3〜6の系統1つごとに、与ダメージ +3% / 被妨害軽減 5%" }),
      sp_low_total_offense: Object.freeze({ name: "リーン", heading: "リーン", effect: "合計出現度 20以下で、与ダメージ +6% / 被妨害軽減 10%。合計12以下で効果2倍" }),
      unique_stable_hp_guard: Object.freeze({ name: "堅実耐久：最大HP+8 / 被ダメージ軽減 6%", heading: "堅実耐久", effect: "最大HP+8 / 被ダメージ軽減 6%" }),
      unique_stable_attack_guard: Object.freeze({ name: "堅実攻防：与ダメージ+5% / 被ダメージ軽減 6%", heading: "堅実攻防", effect: "与ダメージ+5% / 被ダメージ軽減 6%" }),
      unique_stable_hp_attack: Object.freeze({ name: "堅実成長：最大HP+8 / 与ダメージ+5%", heading: "堅実成長", effect: "最大HP+8 / 与ダメージ+5%" })
    })
  });

  const gameText = Object.freeze({
    cards: Object.freeze({
      quick: Object.freeze({ name: "クイック", desc: "妨害・隙作り・細かい削り" }),
      strike: Object.freeze({ name: "ストライク", desc: "安定した中速攻撃" }),
      heavy: Object.freeze({ name: "ヘビー", desc: "長詠唱・高火力の決定打" }),
      recover: Object.freeze({ name: "リカバー", desc: "時間を回復して立て直す" })
    }),
    starterPresets: Object.freeze({
      standard: Object.freeze({ label: "基礎型", toolbarLabel: "基礎型" }),
      quick: Object.freeze({ label: "クイック寄り", toolbarLabel: "クイック寄り" }),
      heavy: Object.freeze({ label: "ヘビー寄り", toolbarLabel: "ヘビー寄り" }),
      sustain: Object.freeze({ label: "耐久寄り", toolbarLabel: "耐久寄り" }),
      gladiator: Object.freeze({ label: "剛殻のヴァルガ", toolbarLabel: "ヴァルガ" }),
      sorcerer: Object.freeze({ label: "乱紋のミラゼル", toolbarLabel: "ミラゼル" }),
      priest: Object.freeze({ label: "樹晶のセフィラ", toolbarLabel: "セフィラ" })
    }),
    enemyTypes: Object.freeze({
      balanced: Object.freeze({ label: "バランス型" }),
      quick: Object.freeze({ label: "クイック型" }),
      heavy: Object.freeze({ label: "ヘビー特化型" }),
      knife: Object.freeze({ label: "風型" }),
      hammer: Object.freeze({ label: "岩型" }),
      heal: Object.freeze({ label: "生命型" }),
      fire: Object.freeze({ label: "炎型" }),
      ice: Object.freeze({ label: "氷型" }),
      lightning: Object.freeze({ label: "雷型" }),
      barrier: Object.freeze({ label: "結晶型" }),
      final_gate: Object.freeze({ label: "還流晶の反応体" }),
      sword: Object.freeze({ label: "鋼型" }),
      gladiator: Object.freeze({ label: "剛殻のヴァルガ" }),
      sorcerer: Object.freeze({ label: "乱紋のミラゼル" }),
      priest: Object.freeze({ label: "樹晶のセフィラ" })
    }),
    areaStageRoles: Object.freeze({
      1: Object.freeze({ label: "コア1ボス" }),
      2: Object.freeze({ label: "ミニボス1" }),
      3: Object.freeze({ label: "ミニボス2" }),
      4: Object.freeze({ label: "コア2ボス" }),
      5: Object.freeze({ label: "ミニボス3" }),
      6: Object.freeze({ label: "ミニボス4" }),
      7: Object.freeze({ label: "コア3ボス" })
    }),
    themes: Object.freeze({
      knife: Object.freeze({ label: "風" }),
      sword: Object.freeze({ label: "鋼" }),
      hammer: Object.freeze({ label: "岩" }),
      lightning: Object.freeze({ label: "雷" }),
      ice: Object.freeze({ label: "氷" }),
      fire: Object.freeze({ label: "炎" }),
      heal: Object.freeze({ label: "生命" }),
      barrier: Object.freeze({ label: "結晶" })
    }),
    cores: Object.freeze({
      quick: Object.freeze({ label: "クイック" }),
      strike: Object.freeze({ label: "ストライク" }),
      heavy: Object.freeze({ label: "ヘビー" }),
      recover: Object.freeze({ label: "リカバー" })
    }),
    coreSkills: Object.freeze({
      quick1: Object.freeze({ label: "風のコア Lv1" }),
      quick2: Object.freeze({ label: "風のコア Lv2" }),
      quick3: Object.freeze({ label: "風のコア Lv3" }),
      quick1b: Object.freeze({ label: "雷のコア Lv1" }),
      quick2b: Object.freeze({ label: "雷のコア Lv2" }),
      quick3b: Object.freeze({ label: "雷のコア Lv3" }),
      strike1: Object.freeze({ label: "鋼のコア Lv1" }),
      strike2: Object.freeze({ label: "鋼のコア Lv2" }),
      strike3: Object.freeze({ label: "鋼のコア Lv3" }),
      strike1b: Object.freeze({ label: "氷のコア Lv1" }),
      strike2b: Object.freeze({ label: "氷のコア Lv2" }),
      strike3b: Object.freeze({ label: "氷のコア Lv3" }),
      heavy1: Object.freeze({ label: "岩のコア Lv1" }),
      heavy2: Object.freeze({ label: "岩のコア Lv2" }),
      heavy3: Object.freeze({ label: "岩のコア Lv3" }),
      heavy1b: Object.freeze({ label: "炎のコア Lv1" }),
      heavy2b: Object.freeze({ label: "炎のコア Lv2" }),
      heavy3b: Object.freeze({ label: "炎のコア Lv3" }),
      recover1: Object.freeze({ label: "生命のコア Lv1" }),
      recover2: Object.freeze({ label: "生命のコア Lv2" }),
      recover3: Object.freeze({ label: "生命のコア Lv3" }),
      recover1b: Object.freeze({ label: "結晶のコア Lv1" }),
      recover2b: Object.freeze({ label: "結晶のコア Lv2" }),
      recover3b: Object.freeze({ label: "結晶のコア Lv3" })
    }),
    coreActivationSummaries: Object.freeze({
      knife: Object.freeze({
        1: "クイック完了時、使ったクイックが戻ることがあります。クイック完了時に速攻を得ます。",
        2: "クイックが少し戻りやすくなり、敵詠唱への妨害も強くなります。",
        3: "クイックがさらに戻りやすくなります。速攻が強化され、戻らなかった時に追加ダメージを与えます。"
      }),
      sword: Object.freeze({
        1: "ストライク3回ごとに追撃が発生します。",
        2: "ストライクの追撃威力が上がり、全カードが敵の妨害を受けにくくなります。",
        3: "ストライク2回ごとに強力な追撃が発生するようになります。"
      }),
      hammer: Object.freeze({
        1: "ヘビー完了時に敵へ怯みを付与し、敵への妨害効果が上がります。",
        2: "怯みが強くなり、ヘビーの破壊対象が詠唱中カードを優先するようになります。",
        3: "怯みがさらに強くなり、ヘビーが敵カードを最大2枚破壊します。"
      }),
      heal: Object.freeze({
        1: "リカバー完了後に活力が付き、HPを少しずつ回復しながら攻撃カードの威力も上がります。",
        2: "リカバー回復量と活力中の攻撃カード威力が上がり、全カードが敵の妨害を受けにくくなります。",
        3: "リカバー回復量と活力の回復・攻撃補助が強化され、全カードがさらに妨害を受けにくくなります。"
      }),
      lightning: Object.freeze({
        1: "クイックで感電スタックが溜まり、爆発ダメージが発生します。",
        2: "クイックで感電スタックが溜まりやすくなり、爆発の頻度が上がります。",
        3: "爆発の威力が上がります。"
      }),
      ice: Object.freeze({
        1: "ストライク3回ごとに敵を凍結させ、短時間停止させつつ、敵が受けるダメージを一定時間増やします。",
        2: "敵が受けるダメージの増加量が上がります。",
        3: "ストライク2回ごとに敵を凍結させるようになり、ダメージ増加時間も伸びます。"
      }),
      fire: Object.freeze({
        1: "ヘビーで燃焼を付与し、継続ダメージを与えます。",
        2: "継続ダメージが強くなり、少し妨害するようになります。",
        3: "継続ダメージと妨害がさらに強くなります。"
      }),
      barrier: Object.freeze({
        1: "リカバー回復量を半分にする代わりに、リカバー詠唱開始時にバリアを張り、敵カードダメージに反射します。",
        2: "バリア量と反射が強化され、バリア展開中は敵の妨害を受けにくくなります。",
        3: "バリア量と反射が強化され、バリア展開中は敵の妨害を大きく軽減します。"
      })
    }),
    inscriptions: Object.freeze({
      effects: Object.freeze({
        knife: "与妨害×2",
        lightning: "感電スタック+3",
        sword: "ダメージ×1.5",
        ice: "凍結スタック+2",
        hammer: "詠唱時間-40%",
        fire: "被妨害軽減 80%",
        heal: "回復量×2",
        barrier: "バリア量×2"
      })
    }),
    area: Object.freeze({
      baseAreaLabel: "{base}エリア"
    })
  });
  const ui = Object.freeze({
    common: Object.freeze({
      close: "閉じる",
      language: "表示言語",
      details: "詳細",
      back: "戻る",
      confirm: "決定",
      next: "次へ",
      none: "なし",
      total: "通算",
      countSuffix: "回",
      proceedToBattle: "戦闘へ進む",
      continue: "このまま進む",
      endHere: "ここで終了",
      toAreaSelect: "エリア選択へ",
      toTitle: "タイトルへ"
    }),
    app: Object.freeze({
      title: "隙を作って叩き込むゲーム",
      subtitle: "軽量版プロトタイプ / 差分更新ベース / ドラッグ＆ドロップ操作",
      prototype: "軽量版プロトタイプ"
    }),
    battleIntro: Object.freeze({
      type: "タイプ",
      heldCores: "保持コア",
      clickToStart: "左クリックで開始",
      tutorialLabel: "チュートリアル"
    }),
    mission: Object.freeze({
      label: "バトルミッション",
      fallbackTitle: "短期ミッション",
      defaultTitle: "ミッション内容",
      rewardPrefix: "",
      rewardRp: "反応札 +{amount}",
      statusProgress: "進行中",
      statusComplete: "達成",
      statusFailed: "未達成",
      rewardCap: "反応札上限",
      logComplete: "短期ミッション達成: {title}",
      resultSkipped: "達成済み / 敗北時は成果なし",
      resultCap: "達成済み / 反応札は上限のため増加なし",
      resultApplied: "達成成果を獲得",
      resultComplete: "達成済み",
      resultProgress: "{progress}/{target} まで進行"
    }),
    battleResult: Object.freeze({
      resultLabel: "リザルト",
      battleLabel: "バトル",
      summary: Object.freeze({
        time: "時間",
        dealt: "与ダメ",
        taken: "被ダメ",
        heal: "回復",
        delay: "与妨害"
      }),
      trackRows: Object.freeze({
        damage: "与ダメ",
        delay: "与妨害",
        addedCards: "追加カード",
        lightning: "雷ダメ",
        followUp: "追撃ダメ",
        freezeBonus: "脆化増加ダメ",
        freezeTime: "凍結時間",
        shatter: "破砕ダメ",
        burnDamage: "燃焼ダメ",
        breaks: "破壊数",
        burnDetonation: "燃焼即時",
        burnDelay: "火傷与妨害",
        barrierGained: "バリア量",
        barrierBlock: "バリア防御"
      })
    }),
    runResult: Object.freeze({
      title: "探索最終リザルト",
      currentRoute: "現在の調査先",
      unknownArea: "不明エリア",
      resultCleared: "クリア",
      resultDefeat: "敗北",
      resultReturn: "帰還",
      emptySummaryTitle: "Run Summary",
      emptySummaryText: "集計を取得できませんでした。",
      metricLines: Object.freeze({
        battles: "戦闘",
        time: "戦闘時間",
        damage: "与ダメ",
        taken: "被ダメ",
        reduced: "被ダメ軽減",
        healing: "回復",
        delay: "与妨害",
        interruptTaken: "被妨害",
        interruptReduced: "被妨害軽減",
        draws: "補充",
        discards: "廃棄",
        rewards: "成果"
      }),
      contributionSections: Object.freeze({
        damage: "ダメージ貢献",
        control: "コントロール貢献",
        recoveryGuard: "回復・防御貢献",
        special: "特殊貢献"
      }),
      contributionRows: Object.freeze({
        quick: "クイック",
        strike: "ストライク",
        recover: "リカバー",
        strikeFollowUp: "ストライク追撃",
        heavy: "ヘビー",
        hammerShatter: "岩破砕",
        lightningShock: "雷爆発",
        burnDamage: "燃焼ダメ",
        burnDetonation: "燃焼即時",
        fragileBonusDamage: "脆化増加ダメ",
        totalDelay: "総妨害量",
        quickDelay: "クイック妨害",
        strikeDelay: "ストライク妨害",
        heavyDelay: "ヘビー妨害",
        discardJam: "廃棄ジャム",
        fireBurnDelay: "炎火傷妨害",
        iceFreezeTime: "氷凍結時間",
        breakCount: "破壊数",
        recoverHeal: "リカバー回復",
        hotHeal: "HoT回復",
        reactiveHot: "被弾時HoT回復",
        barrierBlock: "バリア防御",
        damageReduced: "被ダメージ軽減",
        interruptTaken: "被妨害量",
        interruptReduced: "被妨害軽減",
        knifeBonusDraws: "風追加補充",
        knifeReturns: "風待機札戻し"
      }),
      trackRows: Object.freeze({
        damage: "与ダメ",
        delay: "与妨害",
        addedCards: "追加カード",
        lightning: "雷ダメ",
        followUp: "追撃ダメ",
        fragileBonus: "脆化増加ダメ",
        freezeTime: "凍結時間",
        shatter: "破砕ダメ",
        burnDamage: "燃焼ダメ",
        breakCount: "破壊数",
        burnDetonation: "燃焼即時",
        burnDelay: "火傷与妨害",
        heal: "回復",
        barrierGained: "バリア量",
        barrierBlock: "バリア防御"
      }),
      record: Object.freeze({
        cores: "取得コア",
        indicators: "最終出現バランス",
        training: "肉体強化"
      }),
      researchBadge: "研究資源 +{earned} / 所持{total}"
    }),
    rewardHistory: Object.freeze({
      title: "取得履歴",
      system: "システム",
      empty: ""
    }),
    resultCards: Object.freeze({
      summary: Object.freeze({
        dealt: "総与ダメージ",
        taken: "総被ダメージ",
        heavy: "ヘビー完走",
        interrupt: "妨害成功"
      }),
      detailShow: "詳細を見る",
      detailHide: "詳細を閉じる",
      rows: Object.freeze({
        quick: "クイック",
        strike: "ストライク",
        heavy: "ヘビー",
        recover: "リカバー",
        interrupts: "妨害成功",
        interrupted: "被妨害",
        idleGuard: "待機防御",
        discard: "廃棄",
        quickNote: "妨害成功 {count}",
        strikeNote: "安定ダメージ",
        heavyNote: "完走 {completed} / 破壊 {breaks}",
        recoverNote: "総回復量",
        interruptsNote: "敵の詠唱を延長",
        interruptedNote: "自分の詠唱延長",
        idleGuardNote: "軽減した推定ダメージ",
        discardNote: "待機札整理回数"
      }),
      table: Object.freeze({
        item: "項目",
        count: "回数",
        amount: "効果量",
        note: "補足"
      })
    }),
    title: Object.freeze({
      heading: "Runeflow",
      start: "はじめる",
      howToPlay: "遊び方",
      settings: "設定",
      dataManagement: "データ管理",
      settingsLead: "音量と表示設定を調整します。",
      dataManagementLead: "保存済み進行やログを管理します。",
      resetProgress: "進行データを初期化",
      clearLogs: "ログを消去",
      resetAll: "進行データとログを両方消去",
      back: "戻る",
      execute: "実行",
      buildNote: "試作版",
      confirmResetProgress: "保存済み進行を初期化します。チュートリアル進行、エリア解放、最高到達、コア進行が消えます。よろしいですか？",
      confirmClearLogs: "保存済みログをすべて消去します。よろしいですか？",
      confirmResetAll: "進行データと保存済みログをすべて消去します。よろしいですか？",
      resetProgressDone: "進行データを初期化しました。",
      clearLogsDone: "ログを消去しました。",
      resetAllDone: "進行データとログを消去しました。"
    }),
    options: Object.freeze({
      groupAudio: "音量",
      groupDisplay: "表示",
      masterVolume: "全体音量",
      bgmVolume: "BGM音量",
      seVolume: "SE音量",
      mute: "ミュート",
      muteOn: "ON",
      muteOff: "OFF",
      testSe: "SEテスト",
      back: "戻る",
      note: "BGM音量は共通/戦闘/成果BGMに即時反映されます。",
      language: "表示言語",
      displayScale: "ディスプレイスケール",
      displayScaleNote: "960×540基準画面を同倍率で拡大表示します。",
      displayScale100: "960×540 / 100%",
      displayScale125: "1200×675 / 125%",
      displayScale150: "1440×810 / 150%",
      displayScale200: "1920×1080 / 200%"
    }),
    menu: Object.freeze({
      areaSelect: "エリア選択へ",
      titleReturn: "タイトルに戻る",
      tuningType: "調律型",
      tuningHouse: "調律所",
      tuningHouseResourcePrefix: "資源",
      journal: "探索手記",
      tutorialReview: "チュートリアル",
      howToPlay: "遊び方",
      toTitle: "タイトルへ"
    }),
    toolbar: Object.freeze({
      manualSlow: "手動スロー",
      pause: "一時停止",
      resume: "再開",
      debugMode: "デバッグUI",
      testMode: "検証モード",
      restart: "リスタート",
      areaSelect: "エリア選択へ",
      titleReturn: "タイトルに戻る",
      howToPlay: "遊び方",
      confirmTitleReturn: "現在の探索を終了してタイトルに戻ります。よろしいですか？",
      debugControls: "デバッグ操作"
    }),
    entities: Object.freeze({
      enemyTutorial: "敵（チュートリアル）",
      player: "プレイヤー",
      playerPreset: "プレイヤー（{preset}）",
      enemy: "敵",
      enemyQuickLeft: "敵クイック残り: {count}{note}",
      enemyActionNone: "敵行動: なし",
      testDummyName: "訓練用カカシ（HP無限）",
      trainingDummy: "訓練用カカシ",
      enemyTypeFormat: "敵（{type}）",
      enemyFormat: "敵（{type} / HP {hp}）"
    }),
    panels: Object.freeze({
      log: "ログ",
      playerStatus: "現在のプレイヤーステータス",
      starterConfig: "開始設定 / 調律型",
      internalInfo: "内部情報",
      analytics: "プレイログ",
      progressData: "進行データ",
      testLab: "検証用カカシステージ",
      currentBuild: "現在の構成"
    }),
    workspace: Object.freeze({
      history: "取得履歴",
      system: "システム",
      historyTitle: ""
    }),
    battle: Object.freeze({
      handTitle: "待機札",
      handSlots: "待機札 {count}",
      handSlotsDraw: "待機札 {count}（補充まで {time}s）",
      drawRemaining: "補充まで {time}s",
      discardHint: "ここへドラッグで廃棄",
      discardInitial: "ドロップで廃棄",
      discardReady: "ドロップ\n廃棄",
      discardCooling: "廃棄中",
      discardReadyWithCooldown: "ドロップで廃棄（CD {time}s）",
      discardCooldown: "廃棄中（あと{time}s）",
      discardExtendedLabel: "DROP ZONE\n右列下部へ拡張",
      panels: Object.freeze({
        indicators: "出現バランス",
        playerInfo: "プレイヤー詳細表示"
      }),
      completeTuning: Object.freeze({
        stop: "完全調律停止",
        resume: "流れを戻す",
        tooltip: "完全調律停止 / 解除（T または Space）",
        stoppedBadge: "完全調律停止中"
      }),
      thinkAssist: Object.freeze({
        label: "思考補助"
      })
    }),
    status: Object.freeze({
      rows: Object.freeze({
        powerFlat: "威力",
        powerPct: "威力",
        healFlat: "回復",
        healPct: "回復",
        castAdjust: "詠唱補正",
        interruptFlat: "妨害固定",
        interruptPct: "追加妨害割合",
        maxHpFlat: "最大HP加算",
        damageDealt: "与ダメ割合",
        damageTaken: "全体被ダメ割合",
        idleDamageTaken: "待機中 被ダメ割合",
        castingDamageTaken: "詠唱中 被ダメ割合",
        interruptTakenFlat: "被妨害",
        interruptTakenPct: "被妨害割合",
        drawInterval: "補充",
        castGuard: "詠唱保護",
        selectedCore: "選択コア",
        acquiredRewards: "取得成果",
        coreNumeric: "コア数値",
        coreSpecial: "コア固有"
      })
    }),
    starter: Object.freeze({
      preset: "調律型",
      initialHp: "初期HP",
      handSize: "待機札枚数",
      playerSlots: "プレイヤー枠数",
      initialIndicator: "{track} 初期出現度",
      apply: "開始設定を適用",
      startArea: "開始設定でエリア選択へ",
      reset: "標準に戻す",
      custom: "カスタム",
      note: "初期出現度・HP・待機札枚数・プレイヤー枠数をここに集約。将来の調律型選択を想定した入口です。<span class=\"test-tag\">待機札枚数</span>は対応済み、<span class=\"test-tag\">プレイヤー枠数</span>も内部ループ・UI再構築込みで可変対応しています。",
      logApplied: "開始設定を適用: HP{hp} / 待機札{hand} / 枠{slots}",
      logPresetSelected: "調律型選択: {name}"
    }),
    internal: Object.freeze({
      naturalDecay: "自然減少: {value} / 秒",
      nextDraw: "補充まで: {timer}s / 間隔 {interval}s",
      virtualDeck: "出現バランス: {count}",
      discardPile: "捨て札: {count}"
    }),
    analytics: Object.freeze({
      runs: "探索数: {count}",
      battles: "戦闘数: {count}",
      picks: "成果選択: {count}",
      current: "現在の探索: {id}",
      currentNone: "現在の探索: なし",
      export: "ログ書き出し",
      clear: "ログ消去",
      help: "戦闘終了・成果選択ごとに保存します。JSONで書き出して分析に使います。",
      exportDone: "ログを書き出しました",
      clearDone: "ログを消去しました",
      clearConfirm: "保存済みログをすべて消去します。よろしいですか？"
    }),
    meta: Object.freeze({
      tutorialState: "チュートリアル: {state}",
      tutorialCleared: "クリア",
      tutorialNotCleared: "未クリア",
      stats: "挑戦 {runs} / クリア {wins}",
      lead: "コア進行データ（正）",
      help: "進行データは <span class=\"test-tag\">localStorage</span> に保存します。コア系成果の出現判定は、下の <span class=\"test-tag\">コア進行データ</span> を正として参照します。各コアが <span class=\"test-tag\">Lvいくつまで解放済みか</span> を直接編集できます。",
      unlockLv: "解放Lv",
      bestStage: "最高 {stage}",
      areaCleared: "クリア",
      apply: "進行反映",
      markTutorial: "チュートリアル完了",
      save: "保存",
      reload: "再読込",
      reset: "初期化",
      reach: "到達 {stage}",
      reachUnlock: "到達 {stage} (Lv{level}解放)",
      logSetCoreLevel: "{theme} のコア進行を Lv{level} に設定",
      logApplyArea: "{theme} エリアの進行を反映: 到達 {stage}",
      logTutorialCleared: "チュートリアル進行をクリア済みに更新",
      logSaved: "進行データを保存",
      logReloaded: "進行データを再読込",
      logReset: "進行データを初期化"
    }),
    test: Object.freeze({
      applyBuild: "ビルド適用",
      resetMetrics: "計測リセット",
      indicatorLabel: "{track} 出現度",
      policyRewards: "プラン成果",
      rewardIds: "成果ID（1行1件 / id*2 可）",
      rewardPlaceholder: "例:\ndmg_strike_p15\ncombo_quick_to_strike\nlegend_inscription_plus1\ntrack_threshold_quick_draw\ntrack_threshold_heavy_cast",
      rewardResultEmpty: "成果IDなし",
      rewardResultApplied: "適用: {count}件",
      rewardResultUnknown: "不明ID: {ids}",
      rewardResultSkipped: "直接適用スキップ: {ids}",
      coreGroup: "{track} コア",
      dummyShort: "カカシ",
      metrics: Object.freeze({
        elapsed: "経過時間",
        totalDamage: "総ダメージ",
        avgDps: "平均DPS",
        perAction: "1アクション平均",
        actionCount: "アクション数",
        hitCount: "ダメージ発生回数"
      }),
      breakdown: Object.freeze({
        title: "内訳",
        damage: "ダメージ",
        ratio: "比率",
        actions: "完了",
        avg: "平均",
        none: "まだダメージなし"
      }),
      sources: Object.freeze({
        shock: "感電",
        burn: "燃焼合計",
        burnTick: "燃焼tick",
        burnDetonate: "燃焼即時",
        burnHeavyBonus: "燃焼追加",
        strikeFollowup: "追撃",
        hammerShatter: "破砕",
        iceBonus: "脆化増加",
        fireBonus: "炎増加",
        other: "その他"
      }),
      note: "検証モードでは <span class=\"test-tag\">敵攻撃・自然減少・勝敗判定を停止</span> し、HP無限のカカシに対して平均DPSと内訳を確認できます。成果ID入力は検証用で、コア強化/拡張/強制発動の結果はコアチェックで直接再現します。",
      logApplied: "検証ビルドを適用した"
    }),
    combat: Object.freeze({
      slotTitlePlayer: "使用枠 {slot}",
      slotTitleEnemy: "敵使用枠 {slot}",
      activeLabel: "詠唱中",
      reserveLabel: "予約",
      activeEmptyLock: "硬直 {time}s",
      activeEmptyWobble: "動揺 {time}s",
      activeEmptyFreeze: "凍結 {time}s",
      activeEmptyIdle: "待機",
      reserveHintPlayer: "D&Dで移動",
      reserveHintEnemy: "待機中",
      reserveEmpty: "予約なし",
      handCast: "詠唱 {time}s",
      handPower: "威力 {value}",
      handHeal: "回復 {value}",
      handBarrier: "バリア {value}",
      interruptBudget: "妨害蓄積 {value}/{max}s",
      wobbleBadge: "! 動揺",
      badges: Object.freeze({
        preset: "🧬 {name}",
        presetStandard: "🧭 標準型",
        presetGladiator: "⛓ 硬直 -50%",
        presetSorcerer: "✦ 攻撃完了で他詠唱 -0.25秒",
        presetPriest: "✝ 通常成果4択",
        freeze: "❄ 凍結 {time}s",
        freezeStacks: "🧊 凍結 {value}/{max}",
        freezeDamageTaken: "❄ 脆化 {time}s",
        guard: "✨ 妨害無効 {time}s",
        barrier: "🛡 バリア",
        regen: "💚 活力 {time}s",
        shock: "⚡ 感電 {value}/4",
        burn: "🔥 燃焼 {time}s",
        scorch: "♨ 火傷 {time}s",
        stagger: "🪨 怯み {time}s",
        idle: "⏸ 待機中",
        casting: "⏳ 詠唱中",
        knife: "🌀 風 {value}/{max}",
        knifeTempo: "🌀 速攻",
        sword: "🔲 鋼 {value}/{max}",
        breakMomentumCharge: "🪨 次攻撃強化",
        combo: "🔗 {label} {time}s",
        strikeDamageTaken: "⚔ 🛡 ストライク中",
        heavyInterruptTaken: "🔨 ✋ ヘビー中",
        recoverDamageTaken: "💚 🛡 リカバー中",
        recoverInterruptTaken: "💚 ✋ リカバー中",
        recoverCast: "💚 ⏱ リカバー中",
        activeDamageTaken: "⚠ 現在被ダメ",
        activeInterruptTaken: "⚠ 現在被妨害",
        castingDamageTaken: "🛡 詠唱防御",
        idleReduction: "🛡 待機防御",
        idleDamageTaken: "🛡 待機防御",
        discardDamageDealt: "💥 廃棄中",
        discardDamageTaken: "🛡 廃棄中",
        discardCast: "⏱ 廃棄中",
        discardInterrupt: "💫 廃棄中",
        discardInterruptTaken: "✋ 廃棄中",
        nextCast: "🎯 次詠唱",
        nextInterruptTaken: "🎯 次詠唱",
        nextDamageDealt: "🎯 次攻撃",
        nextDamageTaken: "🎯 次被ダメ",
        nextAttackInterruptGiven: "🎯 次攻撃",
        nextDrawTime: "🃏 補充短縮",
        nextDrawCount: "🃏 補充増加",
        prayer: "✝ 祈り {value}/3",
        slotBreakGuard: "🛡 ヘビー無効 {value}"
      }),
      enemyState: Object.freeze({
        freeze: "❄ 凍結 {time}s",
        freezeStacks: "🧊 凍結 {value}/{max}",
        shock: "⚡ 感電 {value}/4",
        burn: "🔥 燃焼 {time}s",
        scorch: "♨ 火傷 {time}s",
        regen: "💚 活力 {time}s",
        barrier: "🛡 バリア",
        stagger: "🪨 怯み {time}s",
        idleReduction: "🛡 待機防御",
        burstTelegraph: "⚠ バースト予兆 {time}s"
      })
    }),
    areaHub: Object.freeze({
      home: Object.freeze({
        tutorialTitle: "チュートリアル",
        tutorialDesc: "カード基礎を確認してから本編へ進みます。",
        tutorialStateTodo: "未クリア",
        tutorialStateDone: "クリア",
        tutorialNote: "",
        baseTitle: "探索域調査",
        baseDesc: "8つの探索域から調査先を選びます。",
        baseAvailable: "{current}/{total} クリア",
        baseNote: "各地のコア個体と同調し、コア情報を獲得します。コア情報を得ると、カードに新しい能力が加わります。",
        masteryTitle: "危険域調査",
        masteryDesc: "先人記録に残る3体の危険域コア個体へ向かいます。",
        masteryAvailable: "開放 {current} / {total}",
        masteryNote: "各探索域の 7-3 クリア条件を満たすと個別ルートが解放されます。",
        presetDesc: "使用可能な調律型から、今回の探索に使う型を選びます。",
        presetState: "選択中 {name}",
        presetNote: "エリア選択を主導線に、各エリア画面からも切り替えできます。",
        openBase: "探索域調査へ",
        openMastery: "危険域調査へ",
        openPreset: "調律型選択",
        startTutorial: "カード基礎へ"
      }),
      tutorial: Object.freeze({
        title: "チュートリアル",
        lead: "カード基礎で4系統の基本を確認してください。",
        guidedChainTitle: "カード基礎",
        guidedChainDesc: "4系統を約1分で確認し、そのまま探索域調査へ進みます。",
        guidedChainState: "初回導線",
        guidedChainNote: "ストライク / クイック / ヘビー / リカバーを順番に確認します。",
        guidedChainAction: "カード基礎開始",
        metaLabel: "構成"
      }),
      surveyGuide: Object.freeze({
        button: "調査方針",
        title: "調査方針を整理する",
        lead: "どこから調査しよう。\nまずは、使いやすかった詠唱から思い出してみる。",
        coreTitle: "コアを選ぶ",
        coreLead: "{track}を伸ばすなら、どちらのコアを調べる？",
        rethink: "考え直す",
        close: "閉じる",
        targetBadge: "✓ 次の調査先",
        activeBanner: "調査方針：{core} → {region}",
        tracks: Object.freeze({
          quick: Object.freeze({ label: "クイック", desc: "妨害が得意" }),
          strike: Object.freeze({ label: "ストライク", desc: "安定性重視" }),
          heavy: Object.freeze({ label: "ヘビー", desc: "破壊が可能" }),
          recover: Object.freeze({ label: "リカバー", desc: "持久戦が得意" })
        }),
        cores: Object.freeze({
          knife: "一定確率でクイックが手札に戻る。\n次に詠唱するカードが少し速くなる。",
          lightning: "一定回数で追加ダメージが発生する。",
          sword: "一定回数で追撃が発生する。",
          ice: "一定回数で敵を凍結状態にする。\n凍結後、少しの間、敵に与えるダメージが増える。",
          hammer: "敵を怯み状態にする。\n少しの間、敵に与える妨害量が増える。",
          fire: "敵を燃焼状態にする。\n少しの間、敵に継続ダメージを与える。",
          heal: "自身に活力を付与する。\n少しの間、継続回復し、クイック/ストライク/ヘビーの威力が上がる。",
          barrier: "自身にバリアを付与する。\nバリア中に受けたダメージの一部を反射する。"
        })
      }),
      unlockNotice: Object.freeze({
        openTuningType: "調律型を開く",
        openTuningHouse: "調律所を開く"
      }),
      researchLab: Object.freeze({
        title: "研究資源",
        description: "探索で得た記録や反応をまとめた資源です。調律研究を進めるために使用します。",
        points: "研究資源 {points}",
        locked: Object.freeze({
          base7: "いずれかの7-3クリアで解放",
          mastery1: "危険域調査1つクリアで解放",
          mastery3: "危険域調査3つクリアで解放",
          lockedResearch: "未開放研究",
          buyCost: "消費{cost}"
        }),
        items: Object.freeze({
          rp_cap: Object.freeze({
            title: "RP上限値アップ",
            desc: "探索中に保持できるRP上限を+1します。"
          }),
          initial_rp: Object.freeze({
            title: "初期RP",
            desc: "探索開始時のRPを+1します。"
          }),
          initial_deck_boost: Object.freeze({
            title: "出現バランス調整",
            desc: "探索開始時、選んだ1系統の出現度を+1します。"
          }),
          x3_offer_plus: Object.freeze({
            title: "x-3成果候補+1",
            desc: "x-3突破後の成果候補を1枠増やします。"
          }),
          x3_free_reroll: Object.freeze({
            title: "x-3リロール無料",
            desc: "x-3成果画面ごとに、最初のリロールが無料になります。"
          }),
          reward_hold: Object.freeze({
            title: "成果保留",
            desc: "成果候補1つを次回成果画面へ持ち越せます。"
          }),
          core_condition_minus1: Object.freeze({
            title: "コア同調条件-1",
            desc: "探索開始時に選んだ1系統だけ、コア同調条件を6/10/14にします。"
          }),
          initial_core_select: Object.freeze({
            title: "初期コア選択",
            desc: "獲得済みLv1コアから1つ選び、探索開始時に有効化します。"
          }),
          complete_tuning_theory: Object.freeze({
            title: "完全調律理論",
            desc: "魔力の流れを固定する危険研究です。取得すると結末が変化します。"
          })
        })
      }),
      researchPrep: Object.freeze({
        skip: "スキップ",
        initialDeckBoost: Object.freeze({
          title: "出現バランス調整",
          body: "探索開始時に強める系統を選びます（出現度 +{amount}）。",
          choice: "出現度 +{amount}",
          skipDesc: "今回は出現バランスを調整しない"
        }),
        coreConditionMinus1: Object.freeze({
          title: "コア同調条件-1",
          body: "この探索中だけ、選んだ1系統のコア同調条件を 7/11/15 → 6/10/14 にします。",
          choice: "{track}のコア同調条件を-1",
          skipDesc: "今回は条件緩和を使わない"
        }),
        initialCoreSelect: Object.freeze({
          title: "初期コア選択",
          body: "獲得済みLv1コアから1つ選び、探索開始時に有効化します。",
          skipDesc: "今回は初期コアを使わない"
        })
      }),
      coreInfo: Object.freeze({
        generic: "コア情報",
        coreName: "{base}のコア",
        firstGuidance: Object.freeze({
          lines: Object.freeze([
            "はじめてコア情報を獲得しました。",
            "獲得したコア情報は保持されます。",
            "",
            "他のエリアのコア個体と同調すると、別のコア情報も獲得できます。",
            "コア情報を集めるほど、戦い方が増えていきます。"
          ])
        }),
        acquire: Object.freeze({
          titleClaimed: "コア解放",
          titleActivated: "コア発動",
          titleActive: "コア発動中",
          stateActivated: "この調査では{core}が発動します。",
          stateClaimed: "{core}のコア情報を獲得しました。",
          effectTitle: "{core} 効果",
          inscriptionTitle: "{branch}刻印",
          inscriptionLine: "補充される{track}の一部に{branch}刻印が現れます",
          effectPrefix: "効果：{effect}",
          futureLead: "獲得したコア情報は、次回以降の調査でも条件を満たすことで発動できます。",
          firstTitleFallback: "はじめてコア情報を獲得しました。",
          effectRows: Object.freeze({
            knifeQuickReturn: "クイック完了時、{chance}で使用クイックを待機札に戻す",
            knifeQuickHasteGrant: "クイック完了時、自身に速攻を付与",
            knifeQuickHaste: "速攻：次に詠唱開始するカードの詠唱時間 {haste}",
            knifeQuickReturnFailDamage: "クイックが待機札に戻らなかった時、{damage}ダメージ",
            swordFollowupThreshold: "ストライク{threshold}回完了ごとに追撃が発生",
            swordFollowupDamage: "追撃：ストライク威力の{damagePct}ダメージ",
            swordOpeningFollowup: "バトル開始時、次のストライクで追撃が発生",
            hammerBreakPriorityPlusRandom: "ヘビーは詠唱中を優先して1枚破壊し、残存カードからさらに1枚破壊する",
            hammerBreakPriorityCasting: "ヘビーの破壊対象は詠唱中を優先する",
            hammerStagger: "ヘビー完了時、敵に怯み{duration}を付与。怯み：敵への妨害効果+{stagger}pt",
            fireBurnOnHeavy: "ヘビー完了時、敵に燃焼{duration}を付与",
            fireBurnRecoverOnHeavy: "燃焼中の敵にヘビー完了時、既存燃焼の残りダメージを即時発動してから再度燃焼を付与する",
            fireBurnTick: "燃焼：{interval}ごとに{damage}ダメージ",
            fireBurnTickScorch: "燃焼：{interval}ごとに{damage}ダメージ、火傷を4.0秒付与",
            fireScorchTick: "火傷：2.0秒ごとに完了に近い詠唱へ{delay}妨害",
            fireBurningHeavyBonus: "燃焼中の敵にヘビー完了時、{bonus}ダメージ",
            iceFreezeOnStrike: "ストライク完了時、敵に凍結スタックを付与",
            iceFreezeFragile: "凍結：{threshold}スタックで{freezeDuration}停止、脆化を{fragileDuration}付与",
            iceFragileBonus: "脆化：対象への与ダメージ {fragileBonus}",
            lightningShockOnQuick: "クイック完了時、敵に感電スタックを付与",
            lightningShockBurst: "感電：{maxStacks}スタックで{damage}ダメージ",
            lightningShockBonusStack: "感電：追加スタック率 {chance}",
            healRegenOnRecover: "リカバー完了時、自身に活力{duration}を付与",
            healRegenTick: "活力：1秒ごとに{rate}回復",
            barrierRecoverStart: "リカバー詠唱開始時、自身にバリアを付与",
            barrierAmountMultiplier: "バリア：耐久量=低下前回復量×{multiplier}",
            barrierInterruptReduction: "被妨害軽減 {reduction}"
          })
        })
      }),
      storyModal: Object.freeze({
        phase: Object.freeze({
          epilogue: "エピローグ",
          system: "機能解放",
          milestone: "シナリオ進行"
        }),
        completeTuningConfirm: Object.freeze({
          topline: "分岐確認",
          title: "完全調律理論",
          body: Object.freeze([
            "この研究は、結末に影響します。",
            "",
            "完全調律理論は、危険なよどみだけでなく、",
            "土地ごとの自然な滞留や偏りにも影響を及ぼす可能性があります。",
            "",
            "この研究を進めますか？"
          ]),
          cancel: "やめる",
          confirm: "研究を進める"
        })
      }),
      mastery: Object.freeze({
        title: "危険域調査",
        lead: "調査対象の危険域コア個体を選んでください。",
        empty: "表示できる危険域調査がありません。",
        stateLocked: "未開放",
        stateAvailable: "挑戦可能",
        stateCleared: "クリア",
        structureLabel: "構成",
        requirementsLabel: "条件",
        stageBundle: "7ステージ + 危険域コア個体",
        requirementSummary: "達成 {current} / {total}",
        requirementLine: "{area} 7-3 クリア",
        pendingImpl: "{name} は次の実装ブロックで戦闘導線を接続します。",
        entries: Object.freeze({
          gladiator: Object.freeze({
            title: "剛殻のヴァルガ",
            desc: "剛殻の圧に向き合う危険域調査。",
            flavor: "7ステージを抜けた先で、危険域コア個体が待ち受けます。"
          }),
          sorcerer: Object.freeze({
            title: "乱紋のミラゼル",
            desc: "乱れる魔法紋を追う危険域調査。",
            flavor: "7ステージを抜けた先で、危険域コア個体が待ち受けます。"
          }),
          priest: Object.freeze({
            title: "樹晶のセフィラ",
            desc: "樹晶の再生圧に向き合う危険域調査。",
            flavor: "7ステージを抜けた先で、危険域コア個体が待ち受けます。"
          })
        })
      }),
      preset: Object.freeze({
        current: "選択中 {name}",
        stateLocked: "未開放",
        stateAvailable: "選択可能",
        stateSelected: "選択中",
        selectHint: "選択すると次の探索開始時から適用されます。",
        unlockSuffix: "危険域調査で使用可能",
        hiddenDetailsPlaceholder: "詳細は使用可能になると表示",
        unlockConditionLabel: "解放条件",
        summaryStats: "HP {hp} / 待機札 {hand} / 枠 {slots} / Q{quick} S{strike} H{heavy} R{recover}",
        entries: Object.freeze({
          standard: Object.freeze({ desc: "標準的な調律型。", summary: "" }),
          gladiator: Object.freeze({
            desc: "剛殻の刻線を用いる。",
            summary: "・肉体強化：カード完了時、ラン中永続で対応ステータスを上昇。\n　Q=詠唱時間-0.2% / S=被妨害軽減 0.4% / H=与ダメージ+1.0% / R=ヘビー威力+0.5%\n・詠唱後硬直 -50%\n・詠唱中被ダメージ軽減 15%\n・廃棄CD +2秒"
          }),
          sorcerer: Object.freeze({
            desc: "乱紋の刻線を用いる。",
            summary: "・思考加速：攻撃カード完了時、自分の残り詠唱時間が最も長い1枚の時間を -0.25秒。\n・待機中被ダメージ軽減 18%\n・廃棄CD -2秒"
          }),
          priest: Object.freeze({
            desc: "樹晶の刻線を用いる。",
            summary: "・祈り：通常成果が4択になる。"
          })
        })
      }),
      baseRegion: Object.freeze({
        title: "探索域調査",
        lead: "各地のコア個体と同調して、コア情報を獲得しましょう。",
        typeLabel: "種別",
        typeValue: "探索域調査",
        best: "最高到達 {value}",
        bestLabel: "最高到達",
        coreUnlock: "コア同調 {value}",
        coreLabel: "コア同調",
        goalTitle: "目標",
        goalText: "各地のコア個体と同調し、コア情報を獲得します。コア情報を得ると、カードに新しい能力が加わります。",
        coreAcquireLabel: "コア情報",
        usageLabel: "敵の使用頻度",
        nextGoalLabel: "次の目標",
        goalShortLabel: "目標",
        goalCompleteShort: "完了",
        nextGoalValue: "{stage}で同調",
        nextGoalComplete: "クリア済み",
        coreBossLabel: "コア個体",
        coreBossDefeated: "同調済み",
        coreBossOpen: "未同調",
        actionLabel: "操作",
        stateLabel: "状態",
        start: "開始",
        empty: "表示できる探索域がありません。",
        stateNew: "未調査",
        stateProgress: "未調査",
        stateCleared: "調査済",
        usageCard: Object.freeze({
          quick: "クイック",
          strike: "ストライク",
          heavy: "ヘビー",
          recover: "リカバー"
        }),
        usageLevel: Object.freeze({
          high: "高",
          mid: "中",
          low: "低"
        }),
        regions: Object.freeze({
          knife: Object.freeze({ title: "風鳴りの高原", desc: "風の流れと素早い妨害" }),
          sword: Object.freeze({ title: "鋼の洞窟", desc: "鋼の安定した攻撃" }),
          hammer: Object.freeze({ title: "岩壁の渓谷", desc: "岩の重撃と破壊" }),
          heal: Object.freeze({ title: "芽吹きの森林", desc: "生命の継戦と回復" }),
          fire: Object.freeze({ title: "炎天の山腹", desc: "炎の燃焼と継続制圧" }),
          ice: Object.freeze({ title: "氷結の洞穴", desc: "氷の凍結と制圧" }),
          lightning: Object.freeze({ title: "雷鳴の丘陵", desc: "雷の高速爆発力" }),
          barrier: Object.freeze({ title: "結晶の湖畔", desc: "結晶による瞬間の保護" })
        })
      })
    }),
    indicator: Object.freeze({
      help: "成長すると対応カードが出現しやすくなる"
    }),
    playInfo: Object.freeze({
      note: "通常は要約、必要なときだけ詳細を開いて合計値を確認できます。",
      groups: Object.freeze({
        indicator: "出現バランス",
        attack: "攻撃",
        defense: "防御",
        conditional: "条件付き効果",
        special: "特殊",
        core: "現在の構成"
      }),
      rows: Object.freeze({
        damageDealt: "与ダメ割合",
        baseInterrupt: "基礎妨害時間",
        quickInterrupt: "クイック妨害時間",
        strikeInterrupt: "ストライク妨害",
        heavyCast: "ヘビー詠唱時間",
        regen: "活力",
        damageTaken: "被ダメ割合",
        idleDamageTaken: "待機中 被ダメ割合",
        castingDamageTaken: "詠唱中 被ダメ割合",
        recoverDamageTaken: "リカバー中 被ダメ割合",
        interruptTakenFlat: "被妨害",
        interruptTakenPct: "被妨害割合",
        maxHpFlat: "最大HP加算",
        castAdjust: "詠唱補正",
        castGuard: "詠唱保護",
        drawInterval: "補充",
        discardDraw: "廃棄時補充",
        nextDrawAfterDiscard: "廃棄時、補充短縮",
        nextCastAfterDiscard: "廃棄時、次に詠唱開始したカード詠唱時間",
        nextInterruptAfterDiscard: "廃棄時、次に詠唱開始したカード被妨害時間",
        discardCd: "廃棄",
        discardCdDamageTaken: "廃棄CD中被ダメージ",
        discardCdDamageDealt: "廃棄CD中与ダメージ",
        discardCdCastTime: "廃棄CD中詠唱時間",
        discardCdInterrupt: "廃棄CD中妨害時間",
        discardCdInterruptTaken: "廃棄CD中被妨害時間",
        coreSelection: "コア選択",
        coreExpand: "コア拡張",
        coreSpecial: "コア固有"
      }),
      blocks: Object.freeze({
        permanent: "恒常補正",
        conditional: "条件付き効果",
        pending: "one-shot / 保留",
        combo: "連携性能",
        core: "コア構成",
        acquired: "取得成果",
        coreUnique: "コア固有効果",
        legend: "Legend効果",
        preset: "調律型",
        none: "効果なし",
        currentValues: "現在値",
        trackBonuses: "系統別補正",
        baseValues: "全体補正・基礎値",
        pendingAfterDiscard: "廃棄時効果",
        pendingNext: "現在保留",
        pendingOther: "その他保留",
        activeCoreEffects: "コア有効効果"
      }),
      detailRows: Object.freeze({
        quickCompleteNextDrawInterval: "クイック完了後 補充短縮",
        discardBonusDraw: "廃棄時ボーナス補充",
        afterDiscardNextDrawInterval: "廃棄後 補充短縮",
        afterDiscardNextCastPct: "廃棄後 次に詠唱開始したカード 詠唱時間倍率",
        afterDiscardNextInterruptTakenPct: "廃棄後 次に詠唱開始したカード 被妨害倍率",
        afterDiscardNextDamageDealtPct: "廃棄後 次に詠唱開始した攻撃カード 与ダメージ倍率",
        afterDiscardNextDamageTakenPct: "廃棄後 次被ダメージ倍率",
        afterDiscardNextAttackInterruptGivenPct: "廃棄後 次に詠唱開始した攻撃カード 与妨害倍率",
        afterDiscardJamDelayBase: "廃棄時ジャム基礎遅延",
        pendingNextDrawCount: "現在保留: 次回補充枚数",
        pendingNextDrawInterval: "現在保留: 次回補充間隔",
        pendingNextCastTimeFlat: "現在保留: 次に詠唱開始したカード 詠唱時間固定",
        pendingNextCastTimePct: "現在保留: 次に詠唱開始したカード 詠唱時間倍率",
        pendingNextInterruptTakenFlat: "現在保留: 次に詠唱開始したカード 被妨害固定",
        pendingNextInterruptTakenPct: "現在保留: 次に詠唱開始したカード 被妨害倍率",
        pendingNextDamageDealtPct: "現在保留: 次に詠唱開始した攻撃カード 与ダメージ倍率",
        pendingNextDamageTakenPct: "現在保留: 次被ダメージ倍率",
        pendingNextAttackInterruptGivenPct: "現在保留: 次に詠唱開始した攻撃カード 与妨害倍率",
        quickToStrikePower: "クイック→ストライク ストライク与ダメージ",
        quickToStrikeCast: "クイック→ストライク 詠唱時間",
        quickToStrikeInterrupt: "クイック→ストライク 与妨害",
        strikeToHeavyCast: "ストライク→ヘビー 詠唱時間",
        strikeToHeavyInterruptTaken: "ストライク→ヘビー 被妨害",
        strikeToHeavyPower: "ストライク→ヘビー ヘビー与ダメージ",
        heavyToRecoverHeal: "ヘビー→リカバー 回復量",
        heavyToRecoverDamageTaken: "ヘビー→リカバー 詠唱中被ダメ",
        heavyToRecoverCast: "ヘビー→リカバー 詠唱時間",
        recoverToQuickNextDrawIntervalFlat: "リカバー→クイック 補充短縮",
        recoverToQuickHeal: "リカバー→クイック 回復量",
        recoverToQuickInterrupt: "リカバー→クイック 与妨害",
        selectedCores: "選択中コア",
        awakenCount: "強制発動回数",
        expandedTracks: "追加取得コア",
        slotBreakGuard: "敵ヘビー完全無効 / 被ダメージ軽減 15%",
        acquiredReward: "取得",
        knifeQuickRecycleChance: "風: クイック完了時返却率",
        knifeQuickTempoHaste: "風: 速攻",
        knifeQuickDrawEvery: "風: クイック完了ごと追加補充",
        lightningShockMaxStacks: "雷: 感電最大スタック",
        lightningShockBurstBaseDamage: "雷: 感電爆発基礎ダメージ",
        lightningShockBonusChance: "雷: 感電追加付与率",
        lightningShockBurstBonus: "雷: 感電爆発補正",
        swordStrikeFollowupThreshold: "鋼: 追撃発生条件",
        swordStrikeFollowupPower: "鋼: 追撃威力",
        swordOpeningFollowup: "鋼: 初撃追撃",
        iceFreezeDuration: "氷: 凍結停止",
        iceFragileDuration: "氷: 脆化時間",
        iceFragileDamageTaken: "氷: 脆化中の敵への与ダメージ",
        iceFreezeMaxStacks: "氷: 凍結最大スタック",
        hammerBreakMode: "岩: 破壊モード",
        hammerStagger: "岩: 怯み",
        flameBurnTickDamage: "炎: 燃焼ダメージ/tick",
        flameBurningHeavyBonus: "炎: 燃焼中ヘビー追加ダメージ",
        flameBurnTickDelay: "炎: 火傷妨害",
        flameBurnTickInterval: "炎: 燃焼tick間隔",
        flameBurnDuration: "炎: 燃焼時間",
        flameBurnDps: "炎: 燃焼DPS",
        flameBurnMaxStacks: "炎: 燃焼最大スタック",
        healHotPerSec: "生命: HoT毎秒回復",
        healHotDuration: "生命: HoT時間",
        barrierDurabilityMult: "バリア: 耐久倍率",
        barrierDurabilityFlat: "バリア: 耐久固定",
        barrierRecoverPenalty: "バリア: 回復量補正",
        damageDealt: "与ダメ",
        damageTaken: "被ダメ",
        finalDamageTaken: "最終被ダメージ",
        currentMaxHp: "最大HP",
        maxHpFlat: "最大HP加算",
        allInterruptFlat: "与妨害",
        allInterruptPct: "与妨害",
        allInterruptTakenFlat: "被妨害",
        allInterruptTakenPct: "被妨害",
        allCastTimeFlat: "詠唱",
        allCastTimePct: "詠唱",
        drawIntervalFlat: "補充間隔補正",
        drawInterval: "補充",
        postCastLock: "硬直",
        postCastLockPct: "硬直",
        discardCd: "廃棄",
        interruptGuardOpen: "妨害保護",
        currentPreset: "現在の調律型",
        presetStartStats: "開始設定",
        presetTrait: "固有能力"
      }),
      tracks: Object.freeze({
        quick: "クイック",
        strike: "ストライク",
        heavy: "ヘビー",
        recover: "リカバー",
        all: "全体"
      }),
      conditions: Object.freeze({
        strike: "ストライク詠唱中",
        heavy: "ヘビー詠唱中",
        recover: "リカバー詠唱中",
        casting: "詠唱中",
        idle: "待機中",
        discard_cd: "廃棄CD中",
        strike_casting: "ストライク詠唱中"
      }),
      stats: Object.freeze({
        powerFlat: "威力",
        powerPct: "威力",
        healFlat: "回復",
        healPct: "回復",
        interruptFlat: "与妨害",
        interruptPct: "与妨害",
        interruptTakenFlat: "被妨害",
        interruptTakenPct: "被妨害",
        castTimeFlat: "詠唱",
        castTimePct: "詠唱",
        damageDealt: "与ダメ",
        damageTaken: "被ダメ",
        currentMaxHp: "最大HP",
        maxHpFlat: "最大HP加算",
        allInterruptFlat: "与妨害",
        allInterruptPct: "与妨害",
        allInterruptTakenFlat: "被妨害",
        allInterruptTakenPct: "被妨害",
        allCastTimeFlat: "詠唱",
        allCastTimePct: "詠唱",
        drawInterval: "補充",
        postCastLock: "硬直",
        postCastLockPct: "硬直",
        discardCd: "廃棄",
        interruptGuardOpen: "妨害保護",
        currentPreset: "現在の調律型",
        presetStartStats: "開始設定",
        presetTrait: "固有能力",
        castTime: "詠唱時間"
      }),
      templates: Object.freeze({
        quickDrawEvery: "{count}回ごとに{draw}補充",
        seconds: "{value}秒",
        multiplier: "{value}x",
        trackStat: "{track}{stat}",
        conditionStat: "{condition} {stat}",
        coreTrackStat: "{track}{stat}"
      }),
      values: Object.freeze({
        breakModeRandomOccupied: "配置済みカードからランダム1枚破壊",
        breakModePriorityCasting: "詠唱中優先で1枚破壊",
        breakModePriorityPlusRandom: "詠唱中優先1枚＋残存カードからランダム1枚破壊",
        breakModeCardPriority: "破壊対象選定時、ヘビー＞リカバー＞ストライク＞クイックを優先",
        swordOpeningNextStrike: "次のストライクで追撃",
        breakModeWobble: "破壊枠を動揺",
        breakModeDestroyAll: "全詠唱・予約破壊"
      }),
      exact: Object.freeze({
        permanent: "恒常補正",
        conditional: "条件付き効果",
        oneShotPending: "one-shot / 保留",
        combo: "連携性能",
        coreBuild: "コア構成",
        noEffects: "効果なし",
        selectedCores: "選択中コア",
        awakenCount: "強制発動回数",
        expandedTracks: "追加取得コア"
      }),
      special: Object.freeze({
        discardCd: "廃棄",
        corePowerFlat: "コア威力固定",
        corePowerPct: "コア威力倍率",
        coreHealFlat: "コア回復固定",
        coreHealPct: "コア回復倍率",
        coreInterruptTakenPct: "コア被妨害倍率",
        allInterruptFlat: "与妨害",
        allInterruptPct: "与妨害",
        allInterruptTakenFlat: "被妨害",
        allInterruptTakenPct: "被妨害",
        castStartInterruptGuard: "詠唱開始時 妨害保護時間",
        postCastLock: "硬直",
        postCastLockPct: "硬直",
        allCastTimeFlat: "詠唱",
        allCastTimePct: "詠唱",
        powerFlatSuffix: "威力",
        powerPctSuffix: "威力",
        healFlatSuffix: "回復",
        healPctSuffix: "回復",
        interruptFlatSuffix: "与妨害固定",
        interruptPctSuffix: "与妨害倍率",
        interruptTakenFlatSuffix: "被妨害固定",
        interruptTakenPctSuffix: "被妨害倍率",
        castTimeFlatSuffix: "詠唱時間固定",
        castTimePctSuffix: "詠唱時間倍率",
        track: "系統",
        castTime: "詠唱時間",
        interruptReductionWhileCasting: "詠唱中 妨害軽減",
        corePrefix: "コア"
      }),
      normalize: Object.freeze({
        afterTrackNextDrawInterval: "{track}完了後 補充短縮",
        quickReturnChance: "{track}: クイック回収率",
        bonusDrawFromQuickUses: "{track}: クイック使用ごと追加補充",
        strikeHitCount: "{track}: ストライク追撃",
        damageTakenWhileFrozen: "{track}: 脆化中の敵への与ダメージ"
      }),
      normalizeTokens: Object.freeze({
        interruptTaken: "被妨害",
        damageTaken: "被ダメ",
        powerFlat: "威力",
        powerPct: "威力",
        healFlat: "回復",
        healPct: "回復",
        drawInterval: "補充",
        drawIntervalFlat: "補充間隔補正",
        coreAwakening: "強制発動"
      }),
      indicatorConditional: Object.freeze({
        inactiveTracks: "0系統 → 無効",
        bandOffense: "{count}系統 → 与ダメ{damage} / 被妨害軽減 {interrupt}",
        bandTempo: "{count}系統 → 詠唱時間{cast} / 補充間隔{draw}",
        inactiveTotal: "合計{total} → 無効",
        lowTierDouble: "{threshold}以下:2倍",
        lowTier: "{threshold}以下",
        lowOffense: "合計{total}（{tier}）→ 与ダメ{damage} / 被妨害軽減 {interrupt}",
        lowTempo: "合計{total}（{tier}）→ 詠唱時間{cast} / 補充間隔{draw}"
      }),
      generated: Object.freeze({
        seconds: "{value}秒",
        times: "{value}回",
        slotBreakGuardLeft: "残り{left}回 / 被ダメージ軽減 15%",
        slotBreakGuardSpent: "消費済み",
        slotBreakGuardZero: "0回",
        slotBreakGuardEachBattle: "各バトル{total}回 / 消費まで被ダメージ軽減 15%",
        strikeCastingShort: "ストライク中",
        inscriptionTarget: "刻印対象",
        trackThresholdNextDraw: "補充まで{value}",
        trackThresholdPower: "威力{value}",
        trackThresholdCastTime: "詠唱時間{value}",
        trackThresholdHealing: "回復量{value}",
        trackThresholdInactive: "{track}{dots}枚 → 無効（7/11/15）",
        trackThresholdActive: "{track}{dots}枚 → {effect}",
        cardUseCount: "{card} {count}回",
        runTrackCountSuffix: "回"
      })
    }),
    rewardText: Object.freeze({
      tracks: Object.freeze({
        quick: "クイック",
        strike: "ストライク",
        heavy: "ヘビー",
        recover: "リカバー",
        all: "全体",
        special: "特殊",
        choose_any: "任意1系統",
        none: ""
      }),
      targets: Object.freeze({
        all: "全体",
        casting: "詠唱中",
        idle: "待機中",
        recover: "リカバー中",
        discard_cd: "廃棄CD中",
        next_after_discard: "廃棄後次の",
        discard: "廃棄時",
        self: "自身",
        system: "システム",
        any: "任意1系統",
        fixed: "固定",
        strike_casting: "ストライク中",
        heavy_casting: "ヘビー詠唱中"
      }),
      headings: Object.freeze({
        heading_indicator_gain: "出現度増加",
        heading_indicator_convert: "出現度変換",
        heading_power_up: "威力",
        heading_heal_up: "回復量",
        heading_damage_up: "与ダメージ",
        heading_damage_reduction: "被ダメージ",
        heading_interrupt_up: "与妨害",
        heading_interrupt_resist: "被妨害",
        heading_cast_speed: "詠唱時間",
        heading_draw_boost: "補充間隔",
        heading_discard_boost: "廃棄補助",
        heading_cast_guard: "詠唱保護",
        heading_max_hp_up: "最大HP上昇",
        heading_core_awaken: "強制発動",
        heading_core_expand: "コア拡張",
        heading_core_upgrade: "コア強化",
        heading_special: "特殊系"
      })
    }),
    rewardEffect: Object.freeze({
      powerLabel: "威力 ",
      healLabel: "回復量 ",
      damageLabel: "与ダメージ ",
      damageTakenLabel: "被ダメージ ",
      baseInterruptLabel: "基礎妨害 ",
      interruptTimeLabel: "与妨害時間 ",
      interruptTakenTimeLabel: "被妨害時間 ",
      interruptLabel: "与妨害 ",
      interruptTakenLabel: "被妨害 ",
      interruptTakenWhileCastingLabel: "詠唱中の被妨害 ",
      interruptDuringDiscardCdLabel: "廃棄CD中 与妨害 ",
      interruptTakenDuringDiscardCdLabel: "廃棄CD中 被妨害 ",
      allCastTimeLabel: "全詠唱時間 ",
      castTimeLabel: "詠唱時間 ",
      nextCardCastAfterDiscardLabel: "廃棄時、次に詠唱開始したカード詠唱時間 ",
      castTimeDuringDiscardCdLabel: "廃棄CD中 詠唱時間 ",
      quickCompleteNextDrawIntervalLabel: "完了後、補充短縮 ",
      onDiscardNextDrawIntervalLabel: "廃棄時、補充短縮 ",
      comboArrow: " → ",
      comboQuickHitPrefix: "クイック命中後{duration}以内に次に詠唱開始したカードが",
      comboStrikeHitPrefix: "ストライク命中後{duration}以内に次に詠唱開始したカードが",
      comboHeavyHitPrefix: "ヘビー命中後{duration}以内に次に詠唱開始したカードが",
      comboRecoverCompletePrefix: "リカバー完了後{duration}以内に次に詠唱開始したカードが",
      comboStartedWithin: "",
      damageTakenWhileCastingLabel: "詠唱中 被ダメージ ",
      drawLabel: "補充 ",
      drawIntervalLabel: "補充間隔 ",
      postCastLockLabel: "詠唱後硬直 ",
      drawOnDiscardLabel: "廃棄時補充 ",
      discardCdLabel: "廃棄CD ",
      onDiscardNextCardInterruptTakenLabel: "廃棄時、次に詠唱開始したカード被妨害 ",
      interruptImmunePrefix: "詠唱開始後 ",
      interruptImmuneSuffix: " は妨害無効",
      maxHpLabel: "最大HP ",
      coreAwakenEffect: "出現度条件を満たしていないコアを、強制的に発動",
      coreExpandEffect: "追加取得できるコアを1つ選び、Lv1で取得",
      coreLevelUpEffect: "取得済みコアを1つ選び、1段階昇格"
    }),
    coreAbility: Object.freeze({
      trackPowerPct: "{track}威力 {value}",
      recoverHealPct: "リカバー回復倍率 {value}",
      trackInterruptPct: "{track}追加妨害割合 {value}",
      trackPowerFlat: "{track}威力固定 {value}",
      recoverHealFlat: "リカバー回復固定 {value}",
      allInterruptTakenPct: "被妨害軽減 {value}",
      quickReturnChance: "クイック完了時、{value}で使用クイックを待機札に戻す",
      quickTempoHaste: "クイック完了時、自身に速攻を付与 / 速攻：次に詠唱開始するカードの詠唱時間 {value}",
      quickReturnFailDamage: "クイックが待機札に戻らなかった時、{value}ダメージ",
      quickStreakDrawThreshold: "クイック{value}回完了ごとに1補充",
      strikeFollowupThreshold: "ストライク{value}回完了ごとに追撃",
      strikeFollowupDamageMultiplier: "追撃：ストライク威力の{value}ダメージ",
      strikeFollowupInitialReady: "バトル開始時、次のストライクで追撃が発生",
      heavyBreakPriorityCasting: "ヘビーの破壊対象は詠唱中を優先する",
      heavyBreakPriorityPlusRandom: "ヘビーは詠唱中優先で1枚破壊し、残存カードからさらに1枚破壊する",
      heavyStagger: "ヘビー完了時、敵に怯み{time}付与。怯み：敵への妨害効果 +{value}pt",
      burnOnHeavy: "ヘビー完了時、敵に燃焼を付与",
      burnRecoverOnHeavy: "燃焼中の敵にヘビー完了時、既存燃焼の残りダメージを即時発動してから再度燃焼を付与する",
      burnMaxStacks: "燃焼スタック上限 {value}",
      burnPerSecond: "燃焼ダメージ {value}/秒",
      burnTickDamage: "燃焼ダメージ {value}/tick",
      burningHeavyBonusDamage: "燃焼中の敵にヘビー完了時、{value}ダメージ",
      burnDetonationBonus: "燃焼の即時発動ダメージ {value}",
      burnTickInterval: "燃焼tick間隔 {value}",
      burnTickDelay: "火傷：2.0秒ごとに完了に近い詠唱へ{value}妨害",
      burnDuration: "燃焼時間 {value}",
      freezeOnStrike: "ストライク完了時、敵に凍結スタックを付与",
      freezeThreshold: "凍結必要スタック {value}",
      freezeDuration: "凍結停止 {value}",
      fragileDuration: "脆化時間 {value}",
      fragileDamageBonus: "脆化中の敵への与ダメージ {value}",
      shockOnQuick: "クイック完了時、敵に感電スタックを付与",
      shockMaxStacks: "感電スタック上限 {value}",
      shockExplodeDamage: "感電爆発ダメージ {value}",
      shockBonusStackChance: "感電追加スタック率 {value}",
      regenOnRecover: "リカバー完了時、自身に活力を付与",
      regenRate: "活力 1秒ごとに{value}回復",
      regenDuration: "活力時間 {value}",
      recoverBarrier: "リカバー詠唱開始時、自身にバリアを付与",
      barrierAmountMultiplier: "バリア：耐久量=低下前回復量×{value}",
      barrierAmountFlat: "バリア耐久固定 +{value}",
      barrierInterruptReduction: "被妨害軽減 {value}",
      vitalityAttackPower: "活力中の攻撃カード威力 {value}",
      barrierReflectRate: "バリア反射率 +{value}pt",
      barrierReflectFlat: "固定反射 +{value}"
    }),
    rewardTypes: Object.freeze({
      indicator_add: "出現度増加",
      indicator_shift: "出現度振替",
      power_add: "威力上昇",
      heal_add: "回復量",
      damage_percent: "与ダメージ",
      interrupt_flat_mod: "与妨害時間 / 被妨害時間補正",
      interrupt_mul_mod: "与妨害 / 被妨害補正",
      interrupt_guard_open: "詠唱保護",
      interrupt_base_add: "基礎妨害上昇",
      cast_time_mul: "詠唱時間補正",
      draw_interval_flat: "補充間隔補正",
      post_cast_lock_mul: "詠唱後硬直",
      damage_taken_mul: "被ダメージ",
      discard_bonus_draw: "廃棄ボーナス",
      discard_cd_flat: "廃棄CD補正",
      damage_dealt_mul: "条件付き与ダメ",
      indicator_band_offense: "バランス",
      indicator_band_tempo: "バランス旧効果",
      indicator_total_offense: "リーン",
      indicator_total_tempo: "リーン旧効果",
      core_level_up: "コア強化",
      core_expand: "コア拡張",
      core_awaken: "強制発動",
      max_hp_add: "最大HP上昇",
      stable_composite: "堅実強化"
    }),
    rewardSystem: Object.freeze({
      coreAwakenPrompt: "出現度条件を満たしていないコアを、強制的に発動します。",
      coreExpandPrompt: "発動中の系統から、追加で発動するコアを選びます。",
      coreLevelPrompt: "発動中のコアを1つ選び、Lvを1上げます。",
      coreActivationTitle: "コア発動",
      coreActivationPrompt: "出現度条件を満たした系統から、発動するコアを選びます。",
      coreUpgradeTitle: "コア強化",
      coreUpgradePrompt: "発動中のコアを1つ選び、Lvを1上げます。",
      coreExpansionTitle: "コア拡張",
      coreExpansionPrompt: "発動中の系統から、追加で発動するコアを選びます。",
      forcedActivationTitle: "強制発動",
      forcedActivationPrompt: "出現度条件を満たしていないコアを、強制的に発動します。",
      coreActivationMeta: "{track}系 / Lv{level}発動",
      coreUpgradeMeta: "現在 Lv{current} → Lv{next}",
      coreExpansionMeta: "{track}系 / 追加発動",
      forcedActivationMeta: "条件未達 / 強制発動",
      coreChoiceSpecTitle: "効果",
      coreTrack: "{track}系",
      coreTrackLv1: "{track}系 / Lv1発動",
      coreExpandTrack: "{track}系 / 追加発動",
      indicatorAddAnyPrompt: "上げる系統を1つ選んでください。",
      indicatorShiftDownPrompt: "まず下げる系統を選んでください。",
      indicatorShiftUpPrompt: "下げる系統：{track}　次に上げる系統を選んでください。",
      indicatorReforgeUpPrompt: "まず上げる系統を選んでください。",
      indicatorReforgeDownPrompt: "上げる系統：{track}　次に下げる系統を選んでください。"
    }),
    flowRunSummary: Object.freeze({
      top: Object.freeze({
        battles: "戦闘数",
        time: "戦闘時間",
        dealt: "総与ダメ",
        taken: "総被ダメ"
      }),
      lines: Object.freeze({
        result: "結果",
        area: "エリア",
        preset: "調律型",
        interrupts: "妨害成功",
        discards: "廃棄",
        healing: "総回復",
        draws: "補充",
        rewards: "取得成果",
        indicators: "最終出現バランス",
        cores: "取得コア",
        training: "肉体強化"
      })
    }),
    finalGate: Object.freeze({
      label: "大還流点調査",
      desc: "大還流点への調査に向かいます。還流晶の確認と、調律盤による同調を試みます。",
      note: "危険域3体の刻線を照合すると到達する最終領域です。",
      action: "大還流点調査へ"
    }),
    flowScene: Object.freeze({
      roles: Object.freeze({
        extraBoss: "危険域コア個体",
        finalBoss: "還流晶の反応体"
      }),
      runSummary: Object.freeze({
        defeatBody: "{areaLabel} で探索終了です。集計を確認してからエリア選択へ戻ります。",
        defeatChoiceDesc: "この探索の集計を確認してエリア選択へ戻ります。",
        returnBody: "コアを獲得して探索を終了しました。集計を確認してからエリア選択へ戻ります。",
        returnChoiceDesc: "この探索の集計を確認してエリア選択へ戻ります。",
        clearBody: "{areaLabel} の最終戦が終了しました。探索集計を確認してからエリア選択へ戻ります。",
        clearChoiceDesc: "この探索の集計を確認してエリア選択へ戻ります。"
      }),
      battleMeta: Object.freeze({
        masteryExtraBoss: "危険域コア個体 / 同調で{presetLabel}の刻線",
        finalGateExtraBoss: "還流晶の反応体 / HP50%で深層照合"
      })
    }),
    battleText: Object.freeze({
      barrierReason: Object.freeze({ broken: "が破壊された", expired: "が消失した" }),
      actorLabel: Object.freeze({ player: "プレイヤー", enemy: "敵" }),
      comboSource: Object.freeze({ trigger: "連携発動" }),
      comboText: Object.freeze({
        quickToStrike: "連携！ Q→S",
        strikeToHeavy: "連携！ S→H",
        heavyToRecover: "連携！ H→R",
        recoverToQuick: "連携！ R→Q",
        default: "連携！"
      }),
      encounterLabel: Object.freeze({
        tutorial: "チュートリアル",
        extraBoss: "危険域コア個体",
        coreBoss: "コア個体",
        miniBoss: "ミニボス",
        battle: "通常戦"
      }),
      stageInfo: Object.freeze({
        testMode: "{mode} / {dummy}",
        tutorial: "{area} / Battle {battle}",
        normal: "{area} / Stage {stage}{role} / Battle {battle} / {totalLabel} {totalBattle}",
        stageBattleCompact: "Stage {stage}-{battle}"
      }),
      intro: Object.freeze({
        tutorial: "Battle {battle} {area}",
        normal: "{stage}-{battle} {area} {encounter}"
      }),
      coreBadge: Object.freeze({
        default: "CORE",
        choice: "コア選択",
        unlocked: "コア同調",
        levelUp: "コア強化",
        awaken: "強制発動",
        extend: "コア拡張",
        reward: "コア固有"
      }),
      presentation: Object.freeze({
        battleEndWin: "撃破!",
        barrierBreak: "バリア破壊",
        destroyAllSlots: "全枠破壊",
        destroyCards: "カード破壊",
        shockExplodeLabel: "⚡爆発",
        shockExplodeText: "⚡爆発 {value}",
        shockStacks: "⚡{current}/{max}",
        freezeStacks: "🧊{current}/{max}",
        freezeTriggered: "🧊凍結!",
        burnStacks: "🔥燃焼",
        hotPerSec: "💚{value}/s",
        hotTick: "💚{value}",
        burnTick: "🔥{value}",
        staggerApply: "🪨 怯み",
        freezeDuration: "❄{value}s",
        barrierValue: "🛡{value}",
        barrierReflect: "↩{value}",
        quickReturned: "返却",
        slotBreakGuardConsumed: "ヘビー無効",
        heavyDoubleBreak: "2枚破壊!",
        heavyBreak: "破壊!",
        quickCap: "上限!",
        quickInterrupt: "妨害!",
        prayerBadge: "✝ 祈り {stacks}/3",
        gladiatorCastLine: "🏋 詠唱 {cast} / 被妨害 {interrupt}",
        gladiatorDamageLine: "🏋 与ダメ {damage} / ヘビー {heavy}"
      }),
      statusLabel: Object.freeze({
        barrierApply: "バリア付与",
        shockApply: "感電付与",
        freezeApply: "凍結付与",
        burnApply: "燃焼付与",
        hotApply: "活力付与",
        staggerApply: "怯み付与",
        default: "状態付与"
      }),
      damageSource: Object.freeze({
        fireBurningHeavyBonus: "炎追撃",
        hammerShatter: "破砕",
        strikeFollowup: "{label} 追撃",
        knifeReturnFailDamage: "風切り",
        barrierReflect: "結晶反射"
      }),
      rewardKind: Object.freeze({
        indicator: "出現度増加",
        trim: "Trim",
        attack: "攻撃系",
        defense: "防御系",
        core: "コア系",
        special: "特殊系"
      }),
      handSpecial: Object.freeze({
        quick: "妨害+15%",
        heavy: "敵カード1つ破壊"
      }),
      legacyTerm: Object.freeze({
        start: "開始",
        hand: "待機札",
        slotStem: "枠"
      }),
      legacyLog: Object.freeze({
        saveProgress: "進行データを保存",
        reloadProgress: "進行データを再読込",
        resetProgress: "進行データを初期化",
        tutorialCleared: "チュートリアル進行をクリア済みに更新",
        applyStarter: "開始設定を適用",
        coreProgressSet: "{name} のコア進行を Lv{level} に設定",
        areaProgressApplied: "{name} エリアの進行を反映: 到達 {target}",
        battleColon: "$1: ",
        remaining: "{value} left",
        slot: "Slot {index}",
        levelObtained: "Lv{level} obtained",
        seconds: "{value}s"
      })
    }),
    rewardUi: Object.freeze({
      enemy: "敵",
      defaultReward: "成果",
      heldBadge: "保留",
      holdToggleTitle: "次回成果へ保留",
      rarity: Object.freeze({
        common: "コモン",
        rare: "レア",
        unique: "ユニーク",
        legend: "レジェンダリー",
        core: "コア",
        core_special: "コア",
        core_echo: "残響",
        core_ascension: "✦昇華",
        other: "その他"
      }),
      unit: Object.freeze({
        seconds: "秒",
        secondsShort: "秒"
      })
    }),
    flow: Object.freeze({
      skip: "そのまま進む",
      defaultTitle: "微調整",
      defaultText: "次の戦闘に向けて調整してください。",
      skipToReroll: "見送る（反応札+1）",
      rerollUse: "再解析",
      rerollFree: "再解析無料 1/1",
      rerollUseWithRemaining: "再解析（残り{current}/{cap}）",
      rerollFreeDesc: "x-3成果：この再解析は反応札を消費しません / 候補{count}",
      rerollPointFull: "反応札 {current} / {cap}：反応札満タン",
      thinkSlowPenalty: "思考補助ペナルティ",
      thinkSlowBlocked: "思考補助停止中",
      thinkSlowActive: "思考補助 x{rate}",
      tutorialRewardTitle: "チュートリアル成果",
      tutorialRewardText: "通常成果を1つ選択します。Unique中心の探索成果はまだ出ません。",
      tutorialCompleteTitle: "チュートリアルクリア",
      tutorialCompleteText: "チュートリアルを突破しました。探索域調査で最初のコアを目指しましょう。",
      goAreaSelectCore: "コアに対応したエリアへ進む",
      goAreaSelectAnother: "別のエリアへ進む",
      firstCoreGuidanceContinueDesc: "現在のエリアをこのまま進めます。",
      firstCoreGuidanceAreaSelectDesc: "ランを終了して集計を確認します。",
      nextStage: "次のステージへ",
      nextEnemy: "次の敵に進む",
      chooseNextDestination: "次の攻略先を選ぶ",
      areaUnlockFallback: "コア",
      areaUnlockTitle: "{area}Lv{level} コア同調",
      areaUnlockText: "{area}Lv{level}コアを獲得！{suffix}",
      areaCoreAcquireActivateTitle: "{area}Lv{level} コア獲得",
      areaCoreAcquireActivateText: "",
      areaCoreActivateTitle: "{area}Lv{level} コア発動",
      areaCoreActivateText: "",
      areaCoreAlreadyActiveTitle: "{area}Lv{level} コア発動中",
      areaCoreAlreadyActiveText: "",
      areaClearedSuffix: " エリア制覇！",
      areaClearTitle: "{area}エリア制覇",
      areaClearText: "{area}エリアを制覇しました。次の攻略先を選択してください。",
      areaSelectTitle: "エリア選択",
      areaSelectTutorialOnly: "まずはチュートリアルエリアから開始します。",
      areaSelectLead: "エリア選択から向かうエリアを選びます。選んだエリアに応じて、今後の敵傾向とコア同調先が変わります。",
      tutorialArea: "チュートリアルエリア",
      hub: "エリア選択",
      best: "最高到達 {stage}",
      coreUnlock: "コア同調 {value}",
      baseBurstIntroTitle: "バーストとバトルミッションについて",
      baseBurstIntroText: "探索域調査から、戦闘に２つの要素が追加されます。\n\n◆バースト\n敵はときどき、短時間にカードを連続展開してくるバーストを使用します。\n予兆を確認したら、次の行動を準備しましょう。\n\n◆バトルミッション\n各バトルにはバトルミッションが画面左上に表示されます。\n条件を達成して勝利すると反応札を獲得できます。\n反応札は成果の再解析などに使えます。",
      baseBurstIntroChoice: "わかった",
      baseBurstIntroChoiceDesc: "戦闘を開始します。",
      coreRewardTitleSingle: "{name} コア固有",
      coreRewardTitleMulti: "コア固有",
      coreRewardTextSingle: "条件を満たしたコア候補です。選ばなかった同系統の分岐はこのランでは出現しません。",
      coreRewardTextMulti: "条件を満たしたコアをすべて表示しています（{names}）。選ばなかった同系統の分岐はこのランでは出現しません。",
      stageRewardTitle: "探索成果",
      chooseUpgradeTitle: "強化選択",
      rewardLead: "結晶核に残った余韻を読み取り、この探索中だけ重ねる一時調律を1つ選びます。出現度条件を満たした場合は、このあとコア固有が発生します。",
      synergyBiasLead: "シナジー誘導：現在もっとも出現度が高い系統が出やすい",
      growBuildLead: "ビルドを成長させよう",
      rerollPointDesc: "一時調律せず、反応札を1枚残します（上限{cap}）。",
      rerollUseDesc: "反応札を1枚使い、候補を読み直します。",
      rerollUnavailable: "反応札 0 / {cap}：再解析不可",
      coreBranchSub: "{core}コア Lv{level} / {sub}",
      coreEffectsSub: "{core}コア Lv{level} 効果",
      battleHeaderTutorial: "{area} / Battle {battle} / {playerLabel} {playerHp} / {enemyLabel} {enemyHp}",
      battleHeaderStage: "{area} / Stage {stage} / Battle {battle} / {playerLabel} {playerHp} / {enemyLabel} {enemyHp}",
      summary: Object.freeze({
        time: "戦闘時間",
        dealt: "与ダメ",
        taken: "被ダメ",
        heal: "回復量"
      })
    }),
    screens: Object.freeze({
      areaSelect: Object.freeze({
        title: "エリア選択",
        subtitle: "調査する領域を選んでください。"
      }),
      tuningHouse: Object.freeze({
        title: "調律所",
        subtitle: "調律盤の整備、コア情報の解析、調律研究を行う探索支援拠点です。"
      }),
      tuningType: Object.freeze({
        title: "調律型",
        subtitle: "今回の探索に使う調律型を選んでください。"
      }),
      journal: Object.freeze({
        title: "探索手記",
        subtitle: "探索中に得た反応や、調律所で整理された記録を確認します。",
        empty: "まだ探索手記はありません。",
        listTitle: "記録一覧"
      }),
      howToPlay: Object.freeze({
        title: "遊び方"
      }),
      settings: Object.freeze({
        title: "設定",
        subtitle: "音量と表示設定を調整します。"
      }),
      dataManagement: Object.freeze({
        title: "データ管理",
        subtitle: "保存済み進行やログを管理します。"
      })
    })
  });

  const help = Object.freeze({
    subtitle: "気になる項目を選んで確認できます",
    footnote: "わからなくなったら遊び方でいつでも確認できます",
    manualSections: Object.freeze([
        { id:'basics', label:'基本操作', title:'基本操作', lead:'待機札からカードを置き、詠唱を通して敵を倒します。', blocks:[
          { title:'戦闘の流れ', items:['待機札のカードを使用枠へドラッグすると詠唱が始まります。','詠唱が完了すると、攻撃・回復・妨害などの効果が発動します。','敵のHPを0にすると勝利、プレイヤーのHPが0になると敗北です。'] },
          { title:'見る場所', items:['中央上側が敵、中央下側がプレイヤーです。','待機札は画面下部に表示されます。','右側では出現バランスや現在の補正を確認できます。'] }
        ], note:'最初は「カードを置いて詠唱を完了させる」ことだけ意識すれば大丈夫です。' },
        { id:'cards', label:'カードの種類', title:'カードの種類', lead:'4種類のカードを使い分けて、攻撃・妨害・回復の流れを作ります。', blocks:[
          { title:'クイック', items:['威力は低いですが、短い詠唱で敵の詠唱を遅らせる妨害役として重要です。'] },
          { title:'ストライク', items:['安定して使いやすい攻撃役です。'] },
          { title:'ヘビー', items:['威力が高く、敵の詠唱中カードや予約カードを破壊できます。','強力ですが詠唱が長いため、妨害されやすいです。'] },
          { title:'リカバー', items:['HPを回復する守りの行動です。','攻撃はできませんが、HPを立て直して戦闘を継続しやすくします。'] }
        ], note:'どれか1種類だけに寄せるより、敵や成果に合わせて流れを作るのが大事です。' },
        { id:'casting', label:'詠唱・被妨害・被ダメージ', title:'詠唱・被妨害・被ダメージ', lead:'カードは使用枠で詠唱を開始し、詠唱が完了すると効果を発揮します。', blocks:[
          { title:'詠唱と妨害', items:['詠唱中に被弾するとダメージを受け、詠唱完了までの時間が遅れることがあります。','この時間の遅れを妨害と呼びます。','妨害には上限があり、1枚のカードを無限に遅らせ続けることはできません。'] },
          { title:'割合効果の重なり方', items:['詠唱時間短縮・被妨害軽減・被ダメージ軽減などの割合効果は、複数持っている場合でも単純な足し算ではありません。','同じ種類同士でも、異なる種類同士でも、重ねるほど伸びがゆるやかになる方式で計算されます。','例：被ダメージ軽減 20%、被ダメージ軽減 10%、待機中被ダメージ軽減 30%を持っている場合、合計60%軽減ではなく、実際には約50%軽減になります。'] }
        ], note:'「先に通す」「相手を遅らせる」「大技の隙を作る」の判断が戦闘の軸です。' },
        { id:'reserve', label:'予約・廃棄・補充', title:'予約枠・廃棄・補充', lead:'詠唱中でも、カードは予約枠へ置けます。', blocks:[
          { title:'予約枠', items:['詠唱中カードが完了すると、予約から自動で詠唱へ移ります。','先に次の行動を仕込めるため、待機札の回転が安定します。'] },
          { title:'廃棄と補充', items:['不要なカードは右側の廃棄枠へ送れます。','廃棄にはクールダウンがあります。','補充までゲージで、次のカードが来るまでの時間を確認できます。'] }
        ], note:'待機札がいっぱいの時に補充が回ってくると、新しいカードを受け取れません。次に使うカードは予約枠へ置き、不要なカードは廃棄して、待機札に空きを作りましょう。' },
        { id:'rewards', label:'成果・RP・ミッション', title:'成果・RP・ミッション', lead:'勝利後は成果を選び、探索中の戦い方を広げます。', blocks:[
          { title:'成果選択', items:['探索途中の勝利後は、成果候補から1つ選びます。','成果にはカード性能、被ダメージ、詠唱速度、補充などに関わるものがあります。'] },
          { title:'リロール・RP化・ミッション', items:['リロールで成果候補を引き直せます。','RP化で成果をスキップし、リロール用のポイントへ変換できます。','バトルミッションを達成するとRPを得られます。'] }
        ], note:'攻略するエリアや伸ばしたい戦い方に合う成果を選ぶと、効果をより活かしやすくなります。' },
        { id:'growth', label:'成長とエリア', title:'成長とエリア', lead:'出現度を増やすことで、戦い方を変えるコアが段階的に解放されます。', blocks:[
          { title:'コア', items:['各カード系統にはコアがあります。','出現度を増やすことで、対応するコアが段階的に解放されます。','コアを得ると、カードの性能や戦い方が大きく変化します。'] },
          { title:'エリア', items:['エリア選択から挑戦するエリアを選びます。','探索域調査では各カード系統の基本を学びます。','ゲームが進むと、より複合的な戦い方を求められるエリアが解放されます。'] }
        ], note:'未解放エリアの詳しい内容は、進行に合わせてエリア選択で確認できます。' },
        { id:'settings', label:'設定・データ管理', title:'設定・データ管理', lead:'音量や保存データはタイトル画面から調整できます。', blocks:[
          { title:'設定', items:['BGMとSEの音量を変更できます。'] },
          { title:'データ管理', items:['進行データの初期化、ログ消去、全消去ができます。','消去系の操作は確認ボタンを押すまで実行されません。'] }
        ], note:'全消去は戻せないため、慎重に扱ってください。' }
      ])
  });

  const missions = Object.freeze({
    short: Object.freeze({
      quick_complete_8: Object.freeze({ title: "クイックを8回完了する" }),
      interrupt_budget_cap_1: Object.freeze({ title: "妨害上限に1回到達させる" }),
      strike_complete_6: Object.freeze({ title: "ストライクを6回完了する" }),
      strike_clean_complete_3: Object.freeze({ title: "ストライクを妨害されずに3回完了する" }),
      heavy_complete_3: Object.freeze({ title: "ヘビーを3回完了する" }),
      enemy_cast_break_2: Object.freeze({ title: "敵の詠唱を2回破壊する" }),
      recover_complete_5: Object.freeze({ title: "リカバーを5回完了する" }),
      recover_actual_heal_25: Object.freeze({ title: "リカバーで実回復量を合計25以上にする" }),
      win_hp_half: Object.freeze({ title: "HP50%以上で勝利する" }),
      all_card_types_2_each: Object.freeze({ title: "4種類のカードをそれぞれ2回以上完了する" }),
      discard_3_win: Object.freeze({ title: "廃棄を3回以上して勝利する" })
    })
  });

  const textJa = Object.freeze({
    journalEntries,
    story,
    rewards,
    game: gameText,
    ui,
    help,
    missions
  });

  global.RUNEFLOW_TEXTS = Object.assign({}, global.RUNEFLOW_TEXTS, { ja: textJa });
  global.RUNEFLOW_TEXT_JA = textJa;
})(window);
