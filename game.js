const $=id=>document.getElementById(id);
const A="assets/";
const BG={hall:"assets/wasitu.webp",mountain:"assets/yama.webp",mountain2:"assets/yama.webp",village:"assets/yama.webp",mansion:"assets/a_wide_cinematic_hand_painted_ukiyo_e_style_ba.png",feast:"assets/wasitu.webp",battle:"assets/a_wide_painterly_ukiyo_e_watercolor_style_back.png",return:"assets/wasitu.webp"};
const SPR={帝:"assets/tennou.webp",白髪の老人:"assets/kami.webp",頼光:"assets/raiko.webp",保昌:"assets/yasumasa.webp",綱:"assets/tsuna.webp",公時:"assets/kintoki.webp",忠道:"assets/sad mits.webp",季武:"assets/seasonal.webp",酒呑童子:"assets/shuten.jpg",生田の里の女:"assets/onnna.webp"};
const scenes={
 intro:{chapter:"第一場　都に広がる怪異",bg:"hall",speaker:"ナレーター",text:"昔、我が国では、天地が開けて以来、神国であると同時に仏法も盛んに栄えていた。\n帝の治める世は平穏で、政治も正しく行われ、人々は穏やかに暮らしていた。\nしかし、そんな世の中に、恐ろしい出来事が起こるようになった。"},
 intro2:{chapter:"第一場　都に広がる怪異",bg:"hall",speaker:"ナレーター",text:"都では人々が次々と姿を消し、姫君たちまでもが行方不明になるという怪異が続いていたのである。\n人々は恐れおののき、都には不安が広がっていった。\nその原因は、大江山の奥に住む鬼たちであるという。"},
 intro3:{chapter:"第一場　都に広がる怪異",bg:"hall",speaker:"ナレーター",text:"鬼たちは人々をさらい、山奥の住処へ連れ去っているというのだ。\nこの事態を重く見た帝は、鬼を退治するため、武士たちを呼び集めることにした。"},
 emperor:{chapter:"第一場　都に広がる怪異",bg:"hall",speaker:"帝",sprite:"帝",text:"都に起こる怪異を、このまま放っておくわけにはいかぬ。\n速やかに武士たちを召し、このことについて話し合わねばならぬ。"},
 fourIntro:{chapter:"第二場　四人の武士",bg:"hall",speaker:"ナレーター",text:"帝は、致頼・頼信・維衡・保昌の四人を召し出した。"},
 four1:{chapter:"第二場　四人の武士",bg:"hall",speaker:"帝",sprite:"帝",text:"大江山に住む鬼たちが、人々を苦しめているという。\nそなたたちの力で、この鬼たちを退治することはできぬか。"},
 four2:{chapter:"第二場　四人の武士",bg:"hall",speaker:"致頼",text:"我らは、朝廷に仇なす敵を討つために武芸を身につけてまいりました。"},
 four3:{chapter:"第二場　四人の武士",bg:"hall",speaker:"頼信",text:"しかし、今回の相手は普通の人間ではございません。"},
 four4:{chapter:"第二場　四人の武士",bg:"hall",speaker:"維衡",text:"目にも見えず、声も聞こえぬような鬼神を、人間の力だけで退治することは難しいでしょう。"},
 four5:{chapter:"第二場　四人の武士",bg:"hall",speaker:"保昌",sprite:"保昌",text:"このたびの相手は、我らの手に負えるものではないと存じます。"},
 four6:{chapter:"第二場　四人の武士",bg:"hall",speaker:"ナレーター",text:"四人は、鬼たちが人間の力を超えた存在であることを帝に伝えた。\nそこで、実見卿が一人の武士の名を挙げた。\nそれは、摂津守・源頼光である。"},
 four7:{chapter:"第二場　四人の武士",bg:"hall",speaker:"実見卿",text:"このような大事には、源頼光こそふさわしい人物でございましょう。\n頼光に、丹後守・保昌を加え、鬼退治を命じるべきです。"},
 four8:{chapter:"第二場　四人の武士",bg:"hall",speaker:"ナレーター",text:"帝はこの意見を聞き入れ、頼光と保昌を召し出した。\nそして、大江山の鬼たちを退治するよう命じたのである。"},
 travel1:{chapter:"第三場　大江山への旅",bg:"mountain",speaker:"ナレーター",text:"こうして頼光は、四天王と呼ばれる家来たちを伴い、大江山へ向かうこととなった。\nその一行には、渡辺綱、坂田公時、忠道、季武の四人がいた。\n一行は山道を進み、鬼たちの住む場所を目指した。"},
 elderIntro:{chapter:"第三場　大江山への旅",bg:"mountain",speaker:"ナレーター",text:"道中、彼らの前に白髪の老人が現れた。"},
 elder:{chapter:"第三場　大江山への旅",bg:"mountain",speaker:"白髪の老人",sprite:"白髪の老人",text:"そなたたちは、鬼退治に向かう者たちであろう。\nこれを持っていくがよい。"},
 elderGift:{chapter:"第三場　大江山への旅",bg:"mountain",speaker:"ナレーター",text:"老人は、頼光たちに柿色の衣と、九つの包みを授けた。\nそれらは、鬼たちの住む場所へ入り込むための助けとなるものであった。"},
 elderThanks:{chapter:"第三場　大江山への旅",bg:"mountain",speaker:"頼光",sprite:"頼光",text:"これは、ありがたい。大切に使わせていただこう。"},
 elderEnd:{chapter:"第三場　大江山への旅",bg:"mountain",speaker:"ナレーター",text:"老人から品を受け取った一行は、再び大江山を目指して進んでいった。\nやがて、一行は生田の里へとたどり着いた。\nそこで、鬼たちについて知る女と出会う。"},
 woman1:{chapter:"第四場　鬼隠しの里",bg:"village",speaker:"頼光",sprite:"頼光",text:"このあたりに、鬼たちの住む場所があると聞いた。\nその場所について、何か知っていることはないか。"},
 woman2:{chapter:"第四場　鬼隠しの里",bg:"village",speaker:"生田の里の女",sprite:"生田の里の女",text:"大江山の奥に、鬼隠しの里という場所がございます。\nそこに住むのが、酒呑童子という鬼でございます。\n酒呑童子は多くの鬼たちを従え、人々をさらっては、その住処へ連れ去っていると聞いております。"},
 woman3:{chapter:"第四場　鬼隠しの里",bg:"village",speaker:"ナレーター",text:"女の話によれば、鬼たちの住処は山の奥深くにあり、そこへたどり着くことは容易ではないという。"},
 woman4:{chapter:"第四場　鬼隠しの里",bg:"village",speaker:"綱",sprite:"綱",text:"酒呑童子のほかにも、多くの鬼がいるということですね。"},
 woman5:{chapter:"第四場　鬼隠しの里",bg:"village",speaker:"公時",sprite:"公時",text:"それほどの鬼たちがいるとは……。"},
 woman6:{chapter:"第四場　鬼隠しの里",bg:"village",speaker:"忠道",sprite:"忠道",text:"捕らわれた人々も、まだその場所にいるのでしょう。"},
 woman7:{chapter:"第四場　鬼隠しの里",bg:"village",speaker:"季武",sprite:"季武",text:"まずは、その住処を確かめることが先決です。"},
 woman8:{chapter:"第四場　鬼隠しの里",bg:"village",speaker:"頼光",sprite:"頼光",text:"そのとおりだ。皆、案内された場所を目指そう。"},
 womanEnd:{chapter:"第四場　鬼隠しの里",bg:"mountain",speaker:"ナレーター",text:"一行は女の話を頼りに、さらに山の奥へと進んでいった。"},
 gate1:{chapter:"第五場　鬼の館",bg:"mansion",speaker:"ナレーター",text:"険しい山道を進んだ一行は、ついに鬼たちの住む場所へとたどり着いた。\nそこには、異様な姿をした門がそびえ立っていた。\nその門は、まるで八本の足を持つかのような姿をしており、人間の住む場所とは思えない不気味な雰囲気を漂わせていた。\n門の向こうには、大きな館が広がっている。\nそこが、酒呑童子の住む鬼の館であった。"},
 gate2:{chapter:"第五場　鬼の館",bg:"mansion",speaker:"公時",sprite:"公時",text:"ここが、酒呑童子の住む場所か。"},
 gate3:{chapter:"第五場　鬼の館",bg:"mansion",speaker:"忠道",sprite:"忠道",text:"門の様子からして、普通の場所ではありませんな。"},
 gate4:{chapter:"第五場　鬼の館",bg:"mansion",speaker:"季武",sprite:"季武",text:"中には多くの鬼がいるのでしょう。慎重に進みましょう。"},
 disguise:{chapter:"第五場　鬼の館",bg:"mansion",speaker:"頼光",sprite:"頼光",text:"うむ。ここで正体を知られてはならぬ。"},
 disguise2:{chapter:"第五場　鬼の館",bg:"mansion",speaker:"ナレーター",text:"頼光たちは、白髪の老人から授かった柿色の衣を身につけ、山伏の姿となった。\nそして、鬼たちに怪しまれぬよう、館へと近づいていった。\n館の門をくぐると、その中には広い座敷があり、鬼たちが集まっていた。\n鬼たちは酒を飲み、騒ぎながら過ごしている。\nその奥には、酒呑童子がいるようであった。"},
 inside1:{chapter:"第五場　鬼の館",bg:"hall",speaker:"頼光",sprite:"頼光",text:"皆、落ち着いて行動せよ。今は正体を知られぬことが肝心だ。"},
 inside2:{chapter:"第五場　鬼の館",bg:"hall",speaker:"綱",sprite:"綱",text:"それでは、私が先に進み、館の様子を確かめてまいります。"},
 inside3:{chapter:"第五場　鬼の館",bg:"hall",speaker:"頼光",sprite:"頼光",text:"頼んだぞ、綱。"},
 inside4:{chapter:"第五場　鬼の館",bg:"hall",speaker:"ナレーター",text:"綱は一行から離れ、館の内部を探った。\n鬼たちの様子をうかがいながら、奥へと進んでいく。\nしばらくして、綱は一行のもとへ戻ってきた。"},
 inside5:{chapter:"第五場　鬼の館",bg:"hall",speaker:"綱",sprite:"綱",text:"館の中には多くの鬼がおります。\n奥には広い座敷があり、そこに酒呑童子もいるようです。"},
 inside6:{chapter:"第五場　鬼の館",bg:"hall",speaker:"頼光",sprite:"頼光",text:"よく調べてくれた。皆、引き続き用心せよ。"},
 inside7:{chapter:"第五場　鬼の館",bg:"hall",speaker:"ナレーター",text:"頼光たちは、山伏として鬼たちの前に姿を現した。\n鬼たちは一行を見つけると、不思議そうにその姿を眺めた。\nしかし、山伏の姿をしているためか、すぐに敵だとは気づかなかった。\nやがて、頼光たちは酒呑童子のいる座敷へと案内されることとなった。"},
 past1:{chapter:"第六場　酒呑童子の過去",bg:"feast",speaker:"ナレーター",text:"酒呑童子は、山伏姿の頼光たちを客人として迎え入れた。\n頼光たちは正体を隠したまま、酒呑童子と向かい合った。\n酒呑童子は、一行を前にして、自らの過去について語り始めた。"},
 past2:{chapter:"第六場　酒呑童子の過去",bg:"feast",speaker:"酒呑童子",sprite:"酒呑童子",text:"私は、もとは越後の者であった。\n幼いころは山寺で育ち、やがて比叡山へと移った。\nしかし、さまざまな出来事を経て、今ではこの大江山に住む身となったのだ。"},
 past3:{chapter:"第六場　酒呑童子の過去",bg:"feast",speaker:"ナレーター",text:"酒呑童子は、比叡山や伝教大師、近江国、そして桓武天皇や仁明天皇にまつわる話を続けた。\nその話からは、酒呑童子がどのような経緯を経て鬼となり、大江山に住むようになったのかが語られていった。"},
 past4:{chapter:"第六場　酒呑童子の過去",bg:"feast",speaker:"頼光",sprite:"頼光",text:"なるほど。そのようなことがあったのか。"},
 past5:{chapter:"第六場　酒呑童子の過去",bg:"feast",speaker:"ナレーター",text:"頼光たちは、その話を聞きながらも、決して正体を明かさなかった。\n酒呑童子は、頼光たちが自分の過去に関心を持っていると思い、さらに話を続けた。\nその間も、館の中では鬼たちが酒を飲み、宴を楽しんでいた。"},
 feast1:{chapter:"第七場　酒宴",bg:"feast",speaker:"ナレーター",text:"やがて、酒呑童子は頼光たちに酒を勧めた。\n館の中には酒が運ばれ、鬼たちも次々と杯を手に取った。\n頼光たちは、白髪の老人から授かった品を使う機会をうかがっていた。"},
 feast2:{chapter:"第七場　酒宴",bg:"feast",speaker:"酒呑童子",sprite:"酒呑童子",text:"遠いところから、よくぞ参られた。\nさあ、遠慮せず酒を飲むがよい。"},
 feast3:{chapter:"第七場　酒宴",bg:"feast",speaker:"頼光",sprite:"頼光",text:"これはありがたい。では、いただこう。"},
 feast4:{chapter:"第七場　酒宴",bg:"feast",speaker:"ナレーター",text:"酒呑童子は、自らも酒を飲みながら、頼光たちにも酒を勧めた。\n頼光たちは、老人から授かった酒を用い、鬼たちを油断させる機会をうかがっていた。\n宴は次第に盛り上がり、鬼たちの声が館中に響き渡った。"},
 feast5:{chapter:"第七場　酒宴",bg:"feast",speaker:"公時",sprite:"公時",text:"鬼たちは、すっかり宴に夢中になっているようです。"},
 feast6:{chapter:"第七場　酒宴",bg:"feast",speaker:"忠道",sprite:"忠道",text:"今はまだ、こちらの正体を知られてはなりません。"},
 feast7:{chapter:"第七場　酒宴",bg:"feast",speaker:"季武",sprite:"季武",text:"酒呑童子の様子にも注意しておきましょう。"},
 feast8:{chapter:"第七場　酒宴",bg:"feast",speaker:"綱",sprite:"綱",text:"鬼たちの様子を見ております。今のところ、こちらを疑っている様子はありません。"},
 feast9:{chapter:"第七場　酒宴",bg:"feast",speaker:"ナレーター",text:"やがて、鬼たちは酒に酔い、次第に眠気を見せ始めた。\n杯を手にしたまま、座敷に横たわる鬼もいる。\n酒呑童子もまた、酔いが回り、しだいに動きが鈍くなっていった。"},
 feast10:{chapter:"第七場　酒宴",bg:"feast",speaker:"酒呑童子",sprite:"酒呑童子",text:"うむ……これは、なかなかよい酒であるな……。"},
 feast11:{chapter:"第七場　酒宴",bg:"feast",speaker:"ナレーター",text:"鬼たちは次々と酔い伏し、館の中は静かになっていった。\n頼光たちは、鬼たちが眠り込んだことを確かめ、行動を起こす機会をうかがった。"},
 feast12:{chapter:"第七場　酒宴",bg:"feast",speaker:"頼光",sprite:"頼光",text:"皆、今のうちだ。鬼たちの様子をよく見ておけ。"},
 feast13:{chapter:"第七場　酒宴",bg:"feast",speaker:"綱",sprite:"綱",text:"承知いたしました。"},
 battle1:{chapter:"第八場　鬼退治",bg:"battle",speaker:"ナレーター",text:"鬼たちが酒に酔い伏したそのとき、頼光たちは行動を起こした。\n酒呑童子もまた、酔いによって身動きが取りにくくなっていた。\nしかし、やがて鬼たちは異変に気づき始める。"},
 battle2:{chapter:"第八場　鬼退治",bg:"battle",speaker:"酒呑童子",sprite:"酒呑童子",text:"おのれ……そなたたちは、何者だ！"},
 battle3:{chapter:"第八場　鬼退治",bg:"battle",speaker:"頼光",sprite:"頼光",text:"我らは、都の人々を苦しめる鬼を退治するために来た者である！"},
 battle4:{chapter:"第八場　鬼退治",bg:"battle",speaker:"ナレーター",text:"頼光の言葉を合図に、四天王も行動を起こした。\n鬼たちが目を覚まし、館の中は再び騒然となった。"},
 battle5:{chapter:"第八場　鬼退治",bg:"battle",speaker:"公時",sprite:"公時",text:"鬼たちが目を覚ましたぞ！"},
 battle6:{chapter:"第八場　鬼退治",bg:"battle",speaker:"忠道",sprite:"忠道",text:"頼光様、こちらにも鬼が現れました！"},
 battle7:{chapter:"第八場　鬼退治",bg:"battle",speaker:"季武",sprite:"季武",text:"鬼たちを押しとどめます。どうか先へお進みください！"},
 battle8:{chapter:"第八場　鬼退治",bg:"battle",speaker:"綱",sprite:"綱",text:"酒呑童子は奥におります。頼光様、あちらです！"},
 battle9:{chapter:"第八場　鬼退治",bg:"battle",speaker:"ナレーター",text:"四天王は鬼たちに立ち向かい、頼光が酒呑童子のもとへ向かう道を支えた。\n頼光は、酒呑童子と向かい合った。"},
 battle10:{chapter:"第八場　鬼退治",bg:"battle",speaker:"酒呑童子",sprite:"酒呑童子",text:"人間ごときが、この私を討てると思うな！"},
 battle11:{chapter:"第八場　鬼退治",bg:"battle",speaker:"頼光",sprite:"頼光",text:"人々を苦しめてきた罪、今こそ償ってもらう！"},
 victory:{chapter:"第八場　鬼退治",bg:"battle",speaker:"ナレーター",text:"酒呑童子は抵抗したが、頼光たちは力を合わせて立ち向かった。\n四天王もまた、それぞれ鬼たちに立ち向かい、頼光を支えた。\n激しい戦いの末、ついに酒呑童子は打ち取られた。\n鬼たちは退けられ、捕らわれていた人々も救い出されたのである。"},
 ending1:{chapter:"第九場　都への帰還",bg:"hall",speaker:"ナレーター",text:"鬼たちに捕らわれていた人々は救い出され、頼光たちは都へと帰還した。\n都では、鬼退治を成し遂げた一行の帰りを人々が待っていた。"},
 ending2:{chapter:"第九場　都への帰還",bg:"hall",speaker:"帝",sprite:"帝",text:"よくぞ鬼たちを退治し、捕らわれていた人々を救い出した。\nその功績はまことに大きい。"},
 ending3:{chapter:"第九場　都への帰還",bg:"hall",speaker:"ナレーター",text:"こうして、都を騒がせていた怪異は鎮まり、人々は再び平穏な暮らしを取り戻した。\n頼光と保昌、そして共に戦った四天王たちの働きによって、大江山の鬼退治は成し遂げられたのである。\n大江山の酒呑童子をめぐる伝説は、こうして語り継がれていくこととなった。"},
 endingFinal:{chapter:"終幕",bg:"hall",speaker:"ナレーター",text:"— THE END —\n物語はここに幕を閉じる。",end:true}
};

scenes.battlePrompt={chapter:"第八場　鬼退治",bg:"battle",speaker:"ナレーター",text:"カードバトルで酒吞童子と戦い勝利しよう！"};
scenes.deadGateNarration={chapter:"第五場　鬼の館",bg:"battle",speaker:"ナレーター",text:"頼光たちは刀を抜き、館へと押し入った。\nしかし、人間よりも力が強く、数も多い鬼たちを前に、さすがの頼光たちも次々と追い詰められていく。\nついに一行は、鬼の館から戻ることができなくなってしまった。",deadAfter:"無謀な突撃によって、頼光たちは鬼たちに敗れてしまった。"};
scenes.deadBattleNarration={chapter:"第八場　鬼退治",bg:"battle",speaker:"ナレーター",text:"頼光たちは酒呑童子相手に善戦したものの、戦いのさなかに酒呑童子の酔いがさめてしまった。\n鬼の力を取り戻した酒呑童子に形勢を逆転され、頼光たちは次第に追い詰められていく。\nついに、頼光たちは酒呑童子に敗れてしまった。",deadAfter:"酒呑童子に敗れた頼光たち。鬼の館から生きて帰ることはできなかった。"};

const sequence=["intro","intro2","intro3","emperor","fourIntro","four1","four2","four3","four4","four5","four6","four7","four8","travel1","elderIntro"];
let index=0, current="intro", history=[], lastChoice=null, choiceMode=false;
const sceneKeys=Object.keys(scenes);
function showToast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1700)}
function render(key){
 current=key; const s=scenes[key]; if(!s)return;
 $("chapterTag").textContent=s.chapter;
 $("speaker").textContent=s.speaker;
 $("dialogue").textContent=s.text;
 $("sceneBg").style.backgroundImage=`url("${BG[s.bg]||BG.hall}")`;
 $("spriteLayer").innerHTML=s.sprite?`<img class="sprite" src="${SPR[s.sprite]}" alt="${s.speaker}">`:"";
 $("continueHint").classList.remove("hidden");
 $("choicePanel").classList.add("hidden"); $("deadPanel").classList.add("hidden");
 history.push({speaker:s.speaker,text:s.text});
 $("progressText").textContent=s.chapter;
 $("progressFill").style.width=Math.min(100,(Math.max(0,sceneKeys.indexOf(key))/sceneKeys.length)*100)+"%";
 if(s.end){$("continueHint").textContent="最初から遊び直す";$("continueHint").onclick=restart;}else{$("continueHint").textContent="クリック / タップで進む ▼";$("continueHint").onclick=advance;}
}
function showChoices(items){
 $("continueHint").classList.add("hidden");$("choicePanel").classList.remove("hidden");
 $("choices").innerHTML="";
 items.forEach(item=>{const b=document.createElement("button");b.className="choice";b.textContent=item.label;b.onclick=()=>{lastChoice=item.back||current;item.action();};$("choices").appendChild(b);});
}
function dead(text, retryKey){
 $("choicePanel").classList.add("hidden");$("continueHint").classList.add("hidden");$("deadPanel").classList.remove("hidden");
 $("deadText").textContent=text;lastChoice=retryKey||current;
}
function advance(){
 if(!$("choicePanel").classList.contains("hidden")||!$("deadPanel").classList.contains("hidden"))return;
 if(scenes[current]?.end){restart();return;}
 if(scenes[current]?.deadAfter){dead(scenes[current].deadAfter, current==="deadGateNarration"?"gate4":"battle11");return;}
 const nextMap={
 intro:"intro2",intro2:"intro3",intro3:"emperor",emperor:"fourIntro",fourIntro:"four1",four1:"four2",four2:"four3",four3:"four4",four4:"four5",four5:"four6",four6:"four7",four7:"four8",four8:"travel1",travel1:"elderIntro",elderIntro:"elder",
 elder:"elderGift",elderGift:"elderThanks",elderThanks:"elderEnd",elderEnd:"woman1",woman1:"woman2",woman2:"woman3",woman3:"woman4",woman4:"woman5",woman5:"woman6",woman6:"woman7",woman7:"woman8",woman8:"womanEnd",womanEnd:"gate1",
 gate1:"gate2",gate2:"gate3",gate3:"gate4",gate4:"",disguise:"disguise2",disguise2:"inside1",inside1:"inside2",inside2:"inside3",inside3:"inside4",inside4:"inside5",inside5:"inside6",inside6:"inside7",inside7:"past1",
 past1:"past2",past2:"past3",past3:"past4",past4:"past5",past5:"feast1",feast1:"feast2",feast2:"feast3",feast3:"feast4",feast4:"feast5",feast5:"feast6",feast6:"feast7",feast7:"feast8",feast8:"feast9",feast9:"feast10",feast10:"feast11",feast11:"feast12",feast12:"feast13",feast13:"battle1",
 battle1:"battle2",battle2:"battle3",battle3:"battle4",battle4:"battle5",battle5:"battle6",battle6:"battle7",battle7:"battle8",battle8:"battle9",battle9:"battle10",battle10:"battle11",battle11:""
 };
 const n=nextMap[current];
 if(current==="elderIntro"){render("elder");showChoices([{label:"「お前たちは何者だ？」と言い、近寄る。",action:()=>render("elder")},{label:"逃げる。",action:()=>{render("escape");}}]);return;}
 if(current==="gate4"){render("gate4");showChoices([{label:"「うむ、ここで正体を知られてはならぬ。」",action:()=>render("disguise")},{label:"「いや、一刻でも早く捕らわれた人を助けるため、館に突撃だ！」",action:()=>render("deadGateNarration")}]);return;}
 if(current==="past3"){render("past3");showChoices([{label:"酒呑童子に同情する。",action:()=>{render("pastEmpathy");}},{label:"鬼を警戒しながら聞く。",action:()=>{render("pastCaution");}}]);return;}
 if(current==="pastEmpathy"||current==="pastCaution"){render("past4");return;}
 if(current==="battle11"){render("battlePrompt");return;}
 if(current==="battlePrompt"){render("battlePrompt");showChoices([{label:"カードバトルに勝利した！",action:()=>render("victory")},{label:"カードバトルに敗北した……",action:()=>render("deadBattleNarration")}]);return;}
 if(current==="victory"){render("ending1");return;}
 if(current==="ending1"){render("ending2");return;}
 if(current==="ending2"){render("ending3");return;}
 if(current==="ending3"){render("endingFinal");return;}
 if(current==="escape"){render("escapeReturn");return;}
 if(current==="escapeReturn"){render("elderIntro");return;}
 if(n){render(n);return;}
}
scenes.escape={chapter:"第三場　大江山への旅",bg:"mountain",speaker:"ナレーター",text:"一行は老人から逃げ出した。\n十分ほど走り続け、あたりを見渡してみる。\nしかし、不思議なことに、十分前に三人を見た場所へ戻っていた。"};
scenes.escapeReturn={chapter:"第三場　大江山への旅",bg:"mountain",speaker:"ナレーター",text:"どうやら、この山道からは逃れられないようだ。\n一行は、先ほどの老人の前へ戻ることとなった。"};
scenes.pastEmpathy={chapter:"第六場　酒呑童子の過去",bg:"feast",speaker:"ナレーター",text:"頼光たちは、酒呑童子の過去に思いを寄せた。\n酒呑童子は、己の話に耳を傾ける頼光たちを気に入り、警戒を少し緩めたようであった。"};
scenes.pastCaution={chapter:"第六場　酒呑童子の過去",bg:"feast",speaker:"ナレーター",text:"頼光たちは、鬼を警戒しながら話を聞いていた。\n酒呑童子は、時折こちらの様子をうかがいながら、話を続けた。"};
function restart(){history=[];render("intro");}
document.querySelector(".stage").addEventListener("click",advance);
$("startBtn").addEventListener("click",()=>{$("titlePanel").classList.add("hidden");restart();});
$("continueHint").addEventListener("click",e=>{e.stopPropagation();advance();});
$("retryBtn").onclick=()=>{if(lastChoice==="battle11")render("battle11");else if(lastChoice==="gate4")render("gate4");else render(lastChoice||"elderIntro");};
$("restartBtn").onclick=restart;
$("saveBtn").onclick=()=>{localStorage.setItem("shuten-save",JSON.stringify({current,history}));showToast("しおりを挟みました");};
$("loadBtn").onclick=()=>{const v=localStorage.getItem("shuten-save");if(!v){showToast("しおりがありません");return;}try{const d=JSON.parse(v);history=d.history||[];render(d.current||"intro");showToast("しおりから再開します");}catch(e){showToast("しおりを読み込めませんでした");}};
function openLog(){ $("logList").innerHTML=history.map(x=>`<div class="log-entry"><b>${escapeHtml(x.speaker)}</b>${escapeHtml(x.text).replace(/\n/g,"<br>")}</div>`).join("");$("logModal").classList.remove("hidden");}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("backlogBtn").onclick=openLog;$("logBtn").onclick=openLog;$("closeLog").onclick=()=>$("logModal").classList.add("hidden");
document.addEventListener("keydown",e=>{if(e.key===" "||e.key==="Enter"){if(!$("logModal").classList.contains("hidden"))return;advance();}});
// タイトル画面から開始。スタートボタンを押すまで本編は始まらない。
