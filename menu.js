// Full menu, from the restaurant's Google Business menu.
// n = name, d = description, b = badges; each keyed by language.
const MENU = {
sets: [
  { ko:"한우점심특선", price:75000,
    n:{en:"Hanwoo Lunch Special", ko:"한우점심특선", ja:"韓牛ランチ特選", zh:"韩牛午餐特选"},
    d:{en:"Hanwoo sirloin for two (240g), seonji soup, kkakdugi fried rice and dessert.",
       ko:"한우 등심 2인분(240g) + 선지탕 + 깍두기볶음밥 + 디저트",
       ja:"韓牛ロース2人前(240g)＋ソンジスープ＋カクトゥギチャーハン＋デザート",
       zh:"韩牛里脊2人份(240g) + 牛血汤 + 萝卜块辛奇炒饭 + 甜点"},
    b:[{t:{en:"Lunch only · 11:20–14:00",ko:"점심 한정 · 11:20–14:00",ja:"ランチ限定 · 11:20–14:00",zh:"午餐限定 · 11:20–14:00"}}] },
  { ko:"한우생등심 + 하이볼 세트", price:115000,
    n:{en:"Hanwoo Sirloin + Highball Set", ko:"한우생등심 + 하이볼 세트", ja:"韓牛ロース＋ハイボールセット", zh:"韩牛生里脊 + 高球酒套餐"},
    d:{en:"Fresh Hanwoo sirloin for two (300g), seonji soup, two highballs of your choice, one side dish of your choice and dessert.",
       ko:"한우생등심 2인분(300g) + 선지탕 + 하이볼 2잔 선택 + 사이드메뉴 1종 선택 + 디저트",
       ja:"韓牛ロース2人前(300g)＋ソンジスープ＋ハイボール2杯選択＋サイドメニュー1品選択＋デザート",
       zh:"韩牛生里脊2人份(300g) + 牛血汤 + 高球酒2杯任选 + 配菜1款任选 + 甜点"},
    b:[{line:1,t:{en:"For 2",ko:"2인",ja:"2名様",zh:"2人份"}}] },
  { ko:"프리미엄 하이볼 세트", price:139000,
    n:{en:"Premium Highball Set", ko:"프리미엄 하이볼 세트", ja:"プレミアムハイボールセット", zh:"高端高球套餐"},
    d:{en:"A++ Hanwoo sirloin (300g) and A++ chadolbaegi brisket (100g), complimentary soup, one side dish, two drinks of your choice and dessert.",
       ko:"A++ 한우생등심 300g + A++ 차돌박이 100g + 서비스 탕 + 사이드메뉴 1종 선택 + 음료 2종 선택 + 디저트",
       ja:"A++韓牛サーロイン300g＋A++チャドルバギ100g＋サービススープ＋サイドメニュー1品選択＋ドリンク2杯選択＋デザート",
       zh:"A++韩牛里脊300克 + A++韩牛雪花胸肉100克 + 附赠汤品 + 配菜1款任选 + 饮品2杯任选 + 甜点"},
    b:[{line:1,t:{en:"For 2",ko:"2인",ja:"2名様",zh:"2人份"}}] },
  { ko:"남산세트", price:178000,
    n:{en:"Namsan Set", ko:"남산세트", ja:"南山セット", zh:"南山套餐"},
    d:{en:"Hanwoo sirloin (400g) and chadolbaegi brisket (100g), complimentary soup, one side dish, three drinks of your choice and dessert.",
       ko:"한우 등심 400g + 차돌박이 100g + 서비스 탕 + 사이드메뉴 1종 선택 + 음료 3종 선택 + 디저트",
       ja:"韓牛サーロイン400g＋チャドルバギ100g＋サービススープ＋サイドメニュー1品選択＋ドリンク3杯選択＋デザート",
       zh:"韩牛里脊400克 + 韩牛雪花胸肉100克 + 附赠汤品 + 配菜1款任选 + 饮品3杯任选 + 甜点"} },
  { ko:"남산프리미어세트", price:259000,
    n:{en:"Namsan Premier Set", ko:"남산프리미어세트", ja:"南山プレミアムセット", zh:"南山尊享套餐"},
    d:{en:"Hanwoo sirloin (550g) and chadolbaegi brisket (100g), complimentary soup, one side dish, three drinks of your choice and dessert.",
       ko:"한우 등심 550g + 차돌박이 100g + 서비스 탕 + 사이드메뉴 1종 선택 + 음료 3종 선택 + 디저트",
       ja:"韓牛サーロイン550g＋チャドルバギ100g＋サービススープ＋サイドメニュー1品選択＋ドリンク3杯選択＋デザート",
       zh:"韩牛里脊550克 + 韩牛雪花胸肉100克 + 附赠汤品 + 配菜1款任选 + 饮品3杯任选 + 甜点"} }
],
main: [
  { ko:"A++ 한우 생등심 (150g)", price:49000,
    n:{en:"A++ Hanwoo Sirloin (150g)", ko:"A++ 한우 생등심 (150g)", ja:"A++ 韓牛ロース (150g)", zh:"A++ 韩牛外脊 (150g)"},
    d:{en:"Aged for 360 hours for exceptional tenderness and flavour.",
       ko:"360시간 숙성으로 더욱 부드럽고 깊은 풍미의 한우 생등심.",
       ja:"360時間熟成させた、柔らかく風味豊かな韓牛ロース。",
       zh:"经过360小时精心熟成的鲜韩牛外脊。"} },
  { ko:"A++ 차돌박이 (150g)", price:29000,
    n:{en:"A++ Chadolbaegi Brisket (150g)", ko:"A++ 차돌박이 (150g)", ja:"A++ チャドルバギ (150g)", zh:"A++ 韩牛雪花胸肉 (150g)"},
    d:{en:"Craftsmanship and quality in every thin slice of top-grade Hanwoo brisket point.",
       ko:"얇은 한 점에 담긴 정성과 품질, 1++ 한우 차돌박이.",
       ja:"一枚の薄切りに込めた真心と品質。1++等級の韓牛チャドルバギ。",
       zh:"一片薄肉，凝聚匠心与品质。1++级韩牛雪花胸肉。"} },
  { ko:"육회", price:33000,
    n:{en:"Yukhoe Beef Tartare", ko:"육회", ja:"韓牛ユッケ", zh:"生拌韩牛肉"},
    d:{en:"The natural richness and texture of fresh Korean beef tartare.",
       ko:"신선한 한우 본연의 고소함과 식감을 그대로 담은 육회.",
       ja:"新鮮な韓牛ならではのコクと食感を味わうユッケ。",
       zh:"品味新鲜韩牛天然的醇厚与口感。"} }
],
meals: [
  { ko:"육회비빔밥", price:15000,
    n:{en:"Beef Tartare Bibimbap", ko:"육회비빔밥", ja:"ユッケビビンバ", zh:"生牛肉拌饭"},
    d:{en:"Savoury beef tartare mixed with fresh vegetables over rice.",
       ko:"고소한 육회와 신선한 채소가 어우러진 비빔밥.",
       ja:"ユッケの香ばしさと野菜の新鮮さが感じられる特別な一杯。",
       zh:"牛肉的醇厚与蔬菜的新鲜，带来独特体验。"} },
  { ko:"소고기우거지해장국", price:11000,
    n:{en:"Beef & Cabbage Hangover Soup", ko:"소고기우거지해장국", ja:"牛肉ウゴジヘジャングク", zh:"牛肉干白菜醒酒汤"},
    d:{en:"Tender napa cabbage and beef, simmered for over seven hours.",
       ko:"7시간 이상 끓여낸 부드러운 우거지 해장국.",
       ja:"7時間以上煮込んだ、柔らかなウゴジの酔い覚ましスープ。",
       zh:"经过7小时以上炖煮的牛肉大白菜醒酒汤。"} },
  { ko:"소고기선지해장국", price:11000,
    n:{en:"Beef & Seonji Hangover Soup", ko:"소고기선지해장국", ja:"牛肉ソンジヘジャングク", zh:"牛血醒酒汤"},
    d:{en:"Fresh beef seonji simmered in a rich Hanwoo bone broth.",
       ko:"진한 한우 사골 육수에 신선한 선지를 넣은 해장국.",
       ja:"濃厚な韓牛骨スープに新鮮なソンジを入れた酔い覚ましスープ。",
       zh:"用韩牛骨熬制，加入新鲜的牛血。"} }
],
sides: [
  { ko:"깍두기볶음밥", price:7000,
    n:{en:"Kkakdugi Fried Rice", ko:"깍두기볶음밥", ja:"カクトゥギチャーハン", zh:"萝卜块辛奇炒饭"},
    d:{en:"Finish your meal with the tangy freshness of diced radish kimchi fried rice.",
       ko:"깍두기의 새콤함으로 고기 식사를 깔끔하게 마무리하세요.",
       ja:"大根キムチの爽やかさでお肉の食事を締めくくってください。",
       zh:"用萝卜块辛奇的酸辣为肉食完美收尾。"} },
  { ko:"폭탄계란찜", price:7000,
    n:{en:"Volcano Steamed Egg", ko:"폭탄계란찜", ja:"爆弾茶碗蒸し", zh:"炸弹鸡蛋羹"},
    d:{en:"Soft, fluffy texture with a savoury taste.",
       ko:"부드러운 식감, 고소한 맛.",
       ja:"柔らかい食感、香ばしい味。",
       zh:"柔软的口感，香喷喷的味道。"} },
  { ko:"열무국수", price:7000,
    n:{en:"Yeolmu Kimchi Noodles", ko:"열무국수", ja:"ヨルムキムチ素麺", zh:"萝卜缨辛奇面"},
    d:{en:"Chilled young radish kimchi noodles with a refreshing taste of summer.",
       ko:"시원한 여름의 맛을 느낄 수 있는 열무국수.",
       ja:"涼しい夏の味が感じられる大根若菜キムチ素麺。",
       zh:"带来清凉夏日味道的萝卜缨面。"},
    b:[{line:1,t:{en:"Guest favourite",ko:"손님 추천",ja:"人気",zh:"人气推荐"}}] },
  { ko:"치즈구이", price:7000,
    n:{en:"Grilled Mozzarella", ko:"치즈구이", ja:"モッツァレラチーズ焼き", zh:"烤马苏里拉芝士"},
    d:{en:"The perfect bite after grilled beef: melted mozzarella full of flavour.",
       ko:"고기 다음 한 입, 녹아내리는 모짜렐라 치즈의 풍미.",
       ja:"お肉の後にぴったり、とろけるモッツァレラの旨み。",
       zh:"烤肉后的完美一口，香浓柔滑的芝士风味。"} }
],
drinks: [
  { ko:"남산하이볼", price:9000,
    n:{en:"Namsan Highball", ko:"남산하이볼", ja:"南山ハイボール", zh:"南山高球"},
    d:{en:"Infused with fragrant camellia flower black tea.",
       ko:"동백꽃 홍차를 우려 화사한 향이 감도는 하이볼.",
       ja:"椿の花の紅茶を煮出した、華やかな香りのハイボール。",
       zh:"用山茶花红茶调制，散发芬芳香气的高球酒。"} },
  { ko:"복분자 하이볼", price:9000,
    n:{en:"Bokbunja Highball", ko:"복분자 하이볼", ja:"ボクブンジャハイボール", zh:"覆盆子高球"},
    d:{en:"Familiar yet distinctive: a Korean-style highball with black raspberry.",
       ko:"익숙하지만 특별한 한국식 하이볼.",
       ja:"どこか懐かしく、それでいて特別な韓国式ハイボール。",
       zh:"熟悉却又特别的韩国风味高球酒。"} },
  { ko:"배 하이볼", price:9000,
    n:{en:"Pear Highball", ko:"배 하이볼", ja:"梨ハイボール", zh:"梨高球"},
    d:{en:"A light, refreshing highball with Korean pear.",
       ko:"배의 산뜻함을 담은 하이볼.",
       ja:"梨の爽やかさを込めたハイボール。",
       zh:"清爽的梨味高球酒。"} },
  { ko:"제주막걸리", price:6000,
    n:{en:"Jeju Makgeolli", ko:"제주막걸리", ja:"済州マッコリ", zh:"济州马格利"},
    d:{en:"Traditional Korean rice wine from Jeju Island.",
       ko:"남산에서 만나는 제주의 한 모금, 한국 전통 막걸리.",
       ja:"南山で出会う済州のひとくち、韓国伝統のどぶろく。",
       zh:"在南山品味来自济州的韩国传统米酒。"} }
]};

const MENU_IMG = {sets:"img/banchan.webp", main:"img/hero.webp", meals:"img/salt.webp", sides:"img/noodles.webp", drinks:"img/highball.webp"};
let currentCat = "sets";
const won = n => "₩" + n.toLocaleString("en-US");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

function renderMenu(lang){
  lang = lang || document.documentElement.lang || "en";
  const panel = document.getElementById("menu-panel");
  if(!panel) return;
  panel.innerHTML = MENU[currentCat].map(it => {
    const sub = lang !== "ko" ? `<p class="mi__ko" lang="ko">${esc(it.ko)}</p>` : "";
    const badges = (it.b||[]).map(b => `<span class="mi__badge${b.line?" mi__badge--line":""}">${esc(b.t[lang]||b.t.en)}</span>`).join("");
    return `<article class="mi">
      <div class="mi__top"><h3 class="mi__name">${esc(it.n[lang]||it.n.en)}</h3><span class="mi__dots" aria-hidden="true"></span><p class="mi__price">${won(it.price)}</p></div>
      ${sub}<p class="mi__desc">${esc(it.d[lang]||it.d.en)}</p>${badges}
    </article>`;
  }).join("");
}
window.renderMenu = renderMenu;

const tabs = document.querySelectorAll(".tabs [role=tab]");
const img = document.getElementById("menu-img");
function selectTab(btn, focus){
  currentCat = btn.dataset.cat;
  tabs.forEach(t => { const on = t === btn; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
  document.getElementById("menu-panel").setAttribute("aria-labelledby", btn.id);
  if(focus) btn.focus();
  renderMenu();
  if(img && img.getAttribute("src") !== MENU_IMG[currentCat]){
    img.classList.add("fade");
    setTimeout(() => { img.src = MENU_IMG[currentCat]; img.onload = () => img.classList.remove("fade"); }, 200);
  }
}
tabs.forEach((t, i) => {
  t.tabIndex = i === 0 ? 0 : -1;
  t.addEventListener("click", () => selectTab(t));
  t.addEventListener("keydown", e => {
    const arr = [...tabs]; let j = arr.indexOf(t);
    if(e.key === "ArrowRight") j = (j + 1) % arr.length;
    else if(e.key === "ArrowLeft") j = (j - 1 + arr.length) % arr.length;
    else return;
    e.preventDefault(); selectTab(arr[j], true);
  });
});
renderMenu();
