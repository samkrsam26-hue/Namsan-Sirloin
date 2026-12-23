// KakaoTalk channel: replace with your real link (e.g. https://pf.kakao.com/_abcde)
const KAKAO_URL="https://pf.kakao.com/_YOURCHANNEL";
document.querySelectorAll("[data-kakao]").forEach(a=>a.href=KAKAO_URL);
const T = {
en: {
  meta_title:"Namsan Sirloin 남산등심 | 1++ Hanwoo Korean BBQ in Myeongdong, Seoul",
  meta_desc:"Premium 1++ Hanwoo sirloin grilled at your table in Myeongdong, Seoul. Rated 4.8★ from 201 Google reviews. Open daily, sets from ₩75,000. New guests get 10% off.",
  bar_t:"New guests: 10% off your first visit.", bar_cta:"Get my code →",
  nav_story:"Why us", nav_menu:"Menu", nav_reviews:"Reviews", nav_offer:"10% off", nav_visit:"Visit",
  cta_call:"Call to book", cta_claim:"Claim 10% off your first visit", cta_reserve:"Call 070-8860-4092", cta_dir:"Get directions", mb_offer:"10% off", kk_btn:"Chat on KakaoTalk", kk_book:"Book via KakaoTalk", mb_kakao:"KakaoTalk",
  hero_eyebrow:"Myeongdong, Seoul · 1++ Hanwoo Korean BBQ",
  hero_title:"Myeongdong's 1++ Hanwoo, grilled at your table.",
  hero_sub:"Top-grade Korean beef aged 360 hours, cooked to the perfect moment by our staff and served with a full Korean table. New guests save 10% on their first visit.",
  fact_rating:"from 201 Google reviews", fact_grade:"Korea's top beef grade", fact_daily_t:"7 days", fact_daily:"Lunch & dinner, every day",
  story_eyebrow:"Why guests choose Namsan Sirloin", story_title:"Great Hanwoo needs very little, except the right hands.",
  story_p1:"Rich marbling, warm juices and a pinch of aged sea salt. That is all 1++ Hanwoo needs. Salt never hides the beef here; it makes its natural sweetness clearer.",
  story_p2:"Our owner-chef brings 20 years of Korean cooking to every table. You never touch the tongs: our staff grill each cut for you, so you can relax and enjoy the best Korean BBQ in Myeongdong.",
  p1_t:"1++ Hanwoo only", p1_d:"Korea's highest grade of sirloin and brisket.",
  p2_t:"We grill for you", p2_d:"Trained staff cook every cut at your table.",
  p3_t:"15-year aged salt", p3_d:"Sun-dried sea salt that brings out the flavour.",
  band_q:"Birthdays, anniversaries, business dinners and the best meal of your Seoul trip.",
  menu_eyebrow:"Menu & prices", menu_title:"Hanwoo sets for two from ₩75,000",
  menu_intro:"Sets include soup, sides, drinks and dessert. The lunch special is served 11:20–14:00. Multilingual menus are available at the table.",
  cat_sets:"Set menus", cat_main:"Hanwoo", cat_meals:"Meals", cat_sides:"Sides", cat_drinks:"Drinks",
  menu_note:"Prices in Korean won (₩). Menu and prices may change.",
  menu_cta:"First time here? Save 10% on your visit.", menu_cta_b:"Get the code →",
  ex_title:"The sides guests rave about",
  ex_p:"Reviewers call our chilled yeolmu noodles “the star, not just a palate cleanser”. Steamed egg, seonji soup and braised quail eggs are made with the same care as the beef.",
  c1:"Yeolmu noodles", c2:"Steamed egg", c3:"Seonji soup", c4:"Quail eggs", c5:"Wine selection",
  rv_eyebrow:"Guest reviews", rv_title:"Rated 4.8 by guests from around the world", rv_meta:"201 reviews on Google",
  q1:"“The meat quality is outstanding. Both the sirloin and chadolbaegi have beautiful marbling and simply melt in your mouth. A perfect place for a special day, and somewhere you'd be proud to bring guests from abroad.”",
  q2:"“Carefully selected, top-quality Hanwoo. The staff grill it for you, so you can eat comfortably. Dipping the beef in sea salt aged over 15 years is excellent, and the restaurant is spotless. You can feel the owner-chef's skill.”",
  via:"Google review", rv_note:"Reviews translated and shortened from Korean.",
  of_eyebrow:"First-visit offer", of_title:"Your first Hanwoo meal, 10% off.",
  of_p:"Reveal your code, call to book and enjoy 1++ Hanwoo for less. It takes less than a minute.",
  of_s1:"Reveal your code below", of_s2:"Call 070-8860-4092 and mention the code", of_s3:"Show the code at your table and save 10%",
  of_label:"off your first visit", of_reveal:"Reveal my 10% code", of_code:"Your code", of_copy:"Copy", of_copied:"Copied", of_call:"Call now to book",
  of_terms:"Valid for first-time guests. Mention the code when booking by phone and show it at your table. One code per table; cannot be combined with other offers.",
  fq_eyebrow:"FAQ", fq_title:"Before you visit", fq_sub:"Everything first-time guests ask about our Myeongdong Korean BBQ.",
  fq1q:"Do you have an English menu?", fq1a:"Yes. Multilingual menus are available in the restaurant, and this website shows the full menu with prices in English, Korean, Japanese and Chinese.",
  fq2q:"Do I need a reservation?", fq2a:"Reservations are recommended, especially for dinner and groups. Call 070-8860-4092 to book your table.",
  fq3q:"What are your opening hours?", fq3a:"We are open every day. Lunch is 11:20–14:30 and dinner is 16:30–22:00, with a break from 14:30 to 16:30. The Hanwoo Lunch Special is served 11:20–14:00.",
  fq4q:"Do the staff grill the meat for us?", fq4a:"Yes. Our trained staff grill every cut at your table, so it is cooked to the right moment.",
  fq5q:"How do I get 10% off my first visit?", fq5a:"Reveal the code NAMSAN10 on this page, mention it when you call to book, and show it to your server when you arrive.",
  fq6q:"Is the restaurant wheelchair accessible?", fq6a:"Yes. We have a wheelchair-accessible entrance and seating. We also accept credit and debit cards and NFC mobile payments.",
  vi_eyebrow:"Visit us", vi_title:"Find us in the heart of Myeongdong", vi_hours:"Hours · open daily", lunch:"Lunch", dinner:"Dinner",
  vi_break:"Break time 14:30 – 16:30, Monday to Sunday.", vi_addr:"Address", vi_phone:"Reservations",
  vi_groups:"Planning a group dinner or celebration? Call ahead and we'll have your table ready.", vi_good:"Good to know",
  a1:"Wheelchair-accessible entrance and seating", a2:"Family and child friendly", a3:"Free Wi-Fi", a4:"Cards and NFC mobile payment", a5:"Bar and wine list",
  ft_tag:"1++ Hanwoo Korean BBQ in Myeongdong, Seoul"
},
ko: {
  meta_title:"남산등심 | 명동 1++ 한우 등심 맛집 · 한우 고기구이",
  meta_desc:"명동 1++ 한우 등심 전문점 남산등심. 직원이 테이블에서 직접 구워드립니다. Google 평점 4.8(리뷰 201개), 연중무휴, 세트 75,000원부터. 첫 방문 10% 할인.",
  bar_t:"첫 방문 고객 10% 할인", bar_cta:"할인 코드 받기 →",
  nav_story:"남산등심", nav_menu:"메뉴", nav_reviews:"리뷰", nav_offer:"10% 할인", nav_visit:"오시는 길",
  cta_call:"전화 예약", cta_claim:"첫 방문 10% 할인 받기", cta_reserve:"전화 070-8860-4092", cta_dir:"길찾기", mb_offer:"10% 할인", kk_btn:"카카오톡 상담하기", kk_book:"카카오톡으로 예약", mb_kakao:"카톡 문의",
  hero_eyebrow:"서울 명동 · 1++ 한우 등심 전문점",
  hero_title:"명동에서 만나는 1++ 한우, 테이블에서 직접 구워드립니다.",
  hero_sub:"360시간 숙성한 최상급 한우를 숙련된 직원이 가장 맛있는 순간에 구워드리고, 정성스러운 한식 상차림과 함께 제공합니다. 첫 방문 고객은 10% 할인.",
  fact_rating:"Google 리뷰 201개", fact_grade:"국내 최고 등급 한우", fact_daily_t:"연중무휴", fact_daily:"점심·저녁 매일 영업",
  story_eyebrow:"손님들이 남산등심을 찾는 이유", story_title:"좋은 한우에는 많은 양념이 필요하지 않습니다.",
  story_p1:"풍부한 마블링, 따뜻한 육즙, 그리고 숙성 천일염 한 꼬집. 1++ 한우에게 필요한 것은 그것뿐입니다. 소금은 고기 맛을 덮지 않고 본연의 감칠맛을 더욱 선명하게 해줍니다.",
  story_p2:"20년 한식 경력의 오너셰프가 모든 상차림을 책임집니다. 집게를 드실 필요가 없습니다. 직원이 한 점 한 점 직접 구워드리니 편안하게 명동 최고의 한우를 즐기세요.",
  p1_t:"1++ 한우만", p1_d:"국내 최고 등급의 등심과 차돌박이.",
  p2_t:"직접 구워드립니다", p2_d:"숙련된 직원이 테이블에서 구워드립니다.",
  p3_t:"15년 숙성 천일염", p3_d:"한우의 풍미를 살리는 숙성 천일염.",
  band_q:"생일, 기념일, 비즈니스 모임, 그리고 서울 여행 최고의 한 끼.",
  menu_eyebrow:"메뉴 · 가격", menu_title:"2인 한우 세트 75,000원부터",
  menu_intro:"세트에는 탕, 사이드, 음료, 디저트가 포함됩니다. 점심특선은 11:20–14:00에 제공됩니다. 매장에 다국어 메뉴가 준비되어 있습니다.",
  cat_sets:"세트 메뉴", cat_main:"한우", cat_meals:"식사", cat_sides:"사이드", cat_drinks:"주류·음료",
  menu_note:"가격은 원화(₩) 기준이며, 메뉴와 가격은 변경될 수 있습니다.",
  menu_cta:"첫 방문이신가요? 10% 할인 받으세요.", menu_cta_b:"코드 받기 →",
  ex_title:"손님들이 극찬하는 상차림",
  ex_p:"“열무국수는 입가심용이 아니라 주인공급”이라는 리뷰처럼, 계란찜, 선지해장국, 메추리알까지 고기만큼 정성을 담았습니다.",
  c1:"열무국수", c2:"계란찜", c3:"선지해장국", c4:"메추리알", c5:"다양한 와인",
  rv_eyebrow:"고객 리뷰", rv_title:"전 세계 손님들이 평점 4.8로 인정한 곳", rv_meta:"Google 리뷰 201개",
  q1:"“고기 질이 정말 끝내줍니다. 한우 등심과 차돌박이 모두 마블링도 예쁘고, 부드럽고 고소한 맛이 입에서 살살 녹는 느낌이에요. 특별한 날 방문하기에 딱 좋고, 외국 손님 데리고 와도 자랑스러울 곳입니다.”",
  q2:"“품질 좋은 엄선된 한우를 맛볼 수 있는 곳입니다. 직원분들이 고기를 직접 구워주셔서 편안히 식사할 수 있습니다. 15년 이상 숙성된 천일염도 훌륭하고 매장도 굉장히 깨끗합니다. 오너셰프님의 내공이 느껴졌습니다.”",
  via:"Google 리뷰", rv_note:"리뷰 일부를 발췌했습니다.",
  of_eyebrow:"첫 방문 혜택", of_title:"첫 한우 식사, 10% 할인해 드립니다.",
  of_p:"코드를 확인하고 전화로 예약하세요. 1분이면 1++ 한우를 더 합리적으로 즐기실 수 있습니다.",
  of_s1:"아래에서 할인 코드 확인", of_s2:"070-8860-4092로 전화해 코드 말씀하기", of_s3:"테이블에서 코드 제시하고 10% 할인",
  of_label:"첫 방문 할인", of_reveal:"10% 할인 코드 보기", of_code:"할인 코드", of_copy:"복사", of_copied:"복사됨", of_call:"지금 전화 예약",
  of_terms:"첫 방문 고객 대상. 전화 예약 시 코드를 말씀하시고 테이블에서 제시해 주세요. 테이블당 1회, 타 할인과 중복 불가.",
  fq_eyebrow:"자주 묻는 질문", fq_title:"방문 전 확인하세요", fq_sub:"처음 오시는 분들이 가장 많이 묻는 질문입니다.",
  fq1q:"외국어 메뉴가 있나요?", fq1a:"네. 매장에 다국어 메뉴가 준비되어 있으며, 이 웹사이트에서도 한국어, 영어, 일본어, 중국어로 전체 메뉴와 가격을 확인하실 수 있습니다.",
  fq2q:"예약이 필요한가요?", fq2a:"저녁 시간과 단체 방문은 예약을 권장합니다. 070-8860-4092로 전화 주세요.",
  fq3q:"영업시간은 어떻게 되나요?", fq3a:"연중무휴입니다. 점심 11:20–14:30, 저녁 16:30–22:00이며 14:30–16:30은 브레이크 타임입니다. 한우점심특선은 11:20–14:00에 제공됩니다.",
  fq4q:"고기를 직접 구워주시나요?", fq4a:"네. 숙련된 직원이 테이블에서 모든 고기를 가장 맛있는 순간에 맞춰 구워드립니다.",
  fq5q:"첫 방문 10% 할인은 어떻게 받나요?", fq5a:"이 페이지에서 코드 NAMSAN10을 확인하고, 전화 예약 시 말씀하신 뒤 방문하셔서 직원에게 제시해 주세요.",
  fq6q:"휠체어 이용이 가능한가요?", fq6a:"네. 휠체어 이용 가능 출입구와 좌석이 있습니다. 신용·체크카드와 NFC 모바일 결제도 가능합니다.",
  vi_eyebrow:"오시는 길", vi_title:"명동 한가운데에서 기다립니다", vi_hours:"영업시간 · 연중무휴", lunch:"점심", dinner:"저녁",
  vi_break:"브레이크 타임 14:30 – 16:30 (월–일)", vi_addr:"주소", vi_phone:"예약 문의",
  vi_groups:"단체 회식이나 모임을 계획 중이신가요? 미리 전화 주시면 자리를 준비해 드립니다.", vi_good:"이용 안내",
  a1:"휠체어 이용 가능 출입구 및 좌석", a2:"유아 동반 · 가족 모임 적합", a3:"무료 Wi-Fi", a4:"신용·체크카드, NFC 모바일 결제", a5:"바 · 와인 리스트",
  ft_tag:"명동 1++ 한우 등심 전문점"
},
ja: {
  meta_title:"南山等心 Namsan Sirloin | 明洞の1++韓牛焼肉専門店",
  meta_desc:"ソウル明洞の1++韓牛焼肉専門店。スタッフがテーブルでお焼きします。Google評価4.8（口コミ201件）、年中無休、セット₩75,000から。初回来店10%オフ。",
  bar_t:"初めてのお客様は10%オフ", bar_cta:"クーポンを受け取る →",
  nav_story:"当店について", nav_menu:"メニュー", nav_reviews:"口コミ", nav_offer:"10%オフ", nav_visit:"アクセス",
  cta_call:"電話で予約", cta_claim:"初回10%オフを受け取る", cta_reserve:"電話 070-8860-4092", cta_dir:"道順を見る", mb_offer:"10%オフ", kk_btn:"KakaoTalkで相談", kk_book:"KakaoTalkで予約", mb_kakao:"KakaoTalk",
  hero_eyebrow:"ソウル・明洞 · 1++韓牛焼肉",
  hero_title:"明洞で味わう1++韓牛を、テーブルでお焼きします。",
  hero_sub:"360時間熟成させた最高等級の韓牛を、スタッフが最高の焼き加減に仕上げ、韓国料理の品々とともにお出しします。初めてのお客様は10%オフ。",
  fact_rating:"Google口コミ201件", fact_grade:"韓国最高等級の韓牛", fact_daily_t:"年中無休", fact_daily:"ランチ・ディナー毎日営業",
  story_eyebrow:"選ばれる理由", story_title:"上質な韓牛に、多くの味付けはいらない。",
  story_p1:"豊かなサシ、温かな肉汁、そしてひとつまみの熟成天日塩。1++韓牛に必要なのはそれだけです。塩は肉の味を隠さず、本来の甘みと旨みを引き立てます。",
  story_p2:"韓国料理歴20年のオーナーシェフがすべてのテーブルを支えます。トングを持つ必要はありません。スタッフが一枚ずつお焼きしますので、明洞最高の焼肉をごゆっくりお楽しみください。",
  p1_t:"1++韓牛のみ", p1_d:"韓国最高等級のロースとチャドルバギ。",
  p2_t:"スタッフがお焼きします", p2_d:"熟練スタッフがテーブルで焼き上げます。",
  p3_t:"15年熟成天日塩", p3_d:"韓牛の風味を引き出す熟成塩。",
  band_q:"誕生日、記念日、ビジネスの会食、そしてソウル旅行最高の一食に。",
  menu_eyebrow:"メニュー・料金", menu_title:"2名様韓牛セット ₩75,000から",
  menu_intro:"セットにはスープ、サイド、ドリンク、デザートが付きます。ランチ特選は11:20–14:00。店内に多言語メニューがございます。",
  cat_sets:"セット", cat_main:"韓牛", cat_meals:"お食事", cat_sides:"サイド", cat_drinks:"ドリンク",
  menu_note:"価格は韓国ウォン（₩）表示です。メニュー・価格は変更になる場合があります。",
  menu_cta:"初めてのご来店ですか？10%オフになります。", menu_cta_b:"コードを見る →",
  ex_title:"お客様が絶賛するサイド",
  ex_p:"「ヨルム麺は口直しではなく主役級」という口コミのとおり、茶碗蒸し、ソンジスープ、うずらの卵までお肉と同じく丁寧に仕上げています。",
  c1:"ヨルムククス", c2:"韓国風茶碗蒸し", c3:"ソンジスープ", c4:"うずらの卵", c5:"豊富なワイン",
  rv_eyebrow:"お客様の声", rv_title:"世界中のお客様から評価4.8", rv_meta:"Google口コミ 201件",
  q1:"「肉の質が本当に素晴らしい。ロースもチャドルバギもサシが美しく、口の中でとろけます。特別な日にぴったりで、海外のお客様をお連れしても自慢できるお店です。」",
  q2:"「厳選された上質な韓牛が味わえます。スタッフが焼いてくれるので、ゆっくり食事ができます。15年以上熟成された天日塩も絶品で、店内もとても清潔。オーナーシェフの腕を感じました。」",
  via:"Google口コミ", rv_note:"韓国語の口コミを翻訳・要約しています。",
  of_eyebrow:"初回来店特典", of_title:"初めての韓牛のお食事が10%オフ。",
  of_p:"コードを表示して、お電話でご予約ください。1分で1++韓牛をお得にお楽しみいただけます。",
  of_s1:"下のボタンでコードを表示", of_s2:"070-8860-4092に電話してコードを伝える", of_s3:"テーブルでコードを提示して10%オフ",
  of_label:"初回来店割引", of_reveal:"10%オフのコードを表示", of_code:"割引コード", of_copy:"コピー", of_copied:"コピーしました", of_call:"今すぐ電話で予約",
  of_terms:"初めてのお客様限定。お電話でのご予約時にコードをお伝えいただき、テーブルでご提示ください。1テーブル1回限り、他の割引との併用不可。",
  fq_eyebrow:"よくある質問", fq_title:"ご来店前に", fq_sub:"初めてのお客様からよくいただくご質問です。",
  fq1q:"日本語メニューはありますか？", fq1a:"はい。店内に多言語メニューをご用意しています。このウェブサイトでも日本語、韓国語、英語、中国語で全メニューと価格をご覧いただけます。",
  fq2q:"予約は必要ですか？", fq2a:"ディナーと団体でのご来店はご予約をおすすめします。070-8860-4092までお電話ください。",
  fq3q:"営業時間は？", fq3a:"年中無休です。ランチ11:20–14:30、ディナー16:30–22:00、14:30–16:30は休憩時間です。韓牛ランチ特選は11:20–14:00です。",
  fq4q:"お肉は焼いてもらえますか？", fq4a:"はい。熟練スタッフがテーブルですべてのお肉を最適な焼き加減でお焼きします。",
  fq5q:"初回10%オフはどうすれば受けられますか？", fq5a:"このページでコードNAMSAN10を表示し、お電話でのご予約時にお伝えのうえ、ご来店時にスタッフへご提示ください。",
  fq6q:"車椅子でも利用できますか？", fq6a:"はい。車椅子対応の入口とお席がございます。クレジットカード・デビットカード・NFC決済もご利用いただけます。",
  vi_eyebrow:"アクセス", vi_title:"明洞の中心でお待ちしています", vi_hours:"営業時間 · 年中無休", lunch:"ランチ", dinner:"ディナー",
  vi_break:"休憩時間 14:30 – 16:30（月〜日）", vi_addr:"住所", vi_phone:"ご予約",
  vi_groups:"団体のご会食やお祝いをご予定ですか？事前にお電話いただければお席をご用意します。", vi_good:"ご案内",
  a1:"車椅子対応の入口・お席", a2:"お子様連れ・ご家族歓迎", a3:"無料Wi-Fi", a4:"クレジットカード・NFC決済対応", a5:"バー・ワインリスト",
  ft_tag:"ソウル明洞の1++韓牛焼肉専門店"
},
zh: {
  meta_title:"南山牛里脊 Namsan Sirloin | 明洞1++韩牛烤肉专门店",
  meta_desc:"首尔明洞1++韩牛烤肉专门店，店员桌边为您烤肉。Google评分4.8（201条评价），全年无休，套餐₩75,000起。首次到店享9折。",
  bar_t:"新顾客首次到店享9折", bar_cta:"领取优惠码 →",
  nav_story:"品牌", nav_menu:"菜单", nav_reviews:"评价", nav_offer:"9折优惠", nav_visit:"交通",
  cta_call:"电话预订", cta_claim:"领取首次到店9折优惠", cta_reserve:"致电 070-8860-4092", cta_dir:"导航路线", mb_offer:"9折优惠", kk_btn:"KakaoTalk咨询", kk_book:"KakaoTalk预订", mb_kakao:"KakaoTalk",
  hero_eyebrow:"首尔明洞 · 1++韩牛烤肉",
  hero_title:"在明洞品尝1++韩牛，桌边为您烤制。",
  hero_sub:"熟成360小时的最高等级韩牛，由店员在最佳火候为您烤制，搭配丰盛的韩式餐桌。新顾客首次到店享9折。",
  fact_rating:"Google 201条评价", fact_grade:"韩国最高等级韩牛", fact_daily_t:"全年无休", fact_daily:"午餐晚餐每日营业",
  story_eyebrow:"顾客选择我们的理由", story_title:"好的韩牛，无需过多调味。",
  story_p1:"丰富的雪花纹理、温热的肉汁，再加一撮陈年天日盐。1++韩牛只需要这些。盐不会掩盖肉味，而是让天然的鲜甜更加鲜明。",
  story_p2:"拥有20年韩餐经验的主厨用心打造每一桌。您无需动手，店员会为您烤好每一片肉，让您轻松享受明洞最好的韩式烤肉。",
  p1_t:"只用1++韩牛", p1_d:"韩国最高等级的里脊与雪花胸肉。",
  p2_t:"专人为您烤肉", p2_d:"专业店员在桌边烤制每一份肉。",
  p3_t:"15年陈年天日盐", p3_d:"激发韩牛风味的熟成海盐。",
  band_q:"生日、纪念日、商务宴请，以及首尔之旅中最难忘的一餐。",
  menu_eyebrow:"菜单 · 价格", menu_title:"双人韩牛套餐 ₩75,000起",
  menu_intro:"套餐含汤品、配菜、饮品和甜点。午餐特选供应时间为11:20–14:00。店内备有多语言菜单。",
  cat_sets:"套餐", cat_main:"韩牛", cat_meals:"主食", cat_sides:"配菜", cat_drinks:"酒水饮品",
  menu_note:"价格以韩元（₩）计，菜单及价格可能有所调整。",
  menu_cta:"第一次来？享受9折优惠。", menu_cta_b:"领取优惠码 →",
  ex_title:"顾客赞不绝口的配菜",
  ex_p:"正如评价所说“萝卜缨冷面不只是解腻，而是主角级别”，蒸蛋、牛血汤、鹌鹑蛋也和韩牛一样用心制作。",
  c1:"萝卜缨冷面", c2:"韩式蒸蛋", c3:"牛血汤", c4:"鹌鹑蛋", c5:"丰富葡萄酒",
  rv_eyebrow:"顾客评价", rv_title:"世界各地顾客评分4.8", rv_meta:"Google评价 201条",
  q1:"“肉质真的太棒了。里脊和雪花胸肉的大理石纹都很漂亮，入口即化。非常适合特别的日子，带外国朋友来也很有面子。”",
  q2:"“这里能品尝到精选的优质韩牛。店员亲自烤肉，可以安心用餐。熟成15年以上的天日盐也非常出色，店内十分干净。能感受到主厨的深厚功力。”",
  via:"Google评价", rv_note:"评价译自韩语并有删节。",
  of_eyebrow:"首次到店优惠", of_title:"首次品尝韩牛，享9折优惠。",
  of_p:"查看优惠码，致电预订，即可更实惠地享用1++韩牛。只需一分钟。",
  of_s1:"点击下方查看优惠码", of_s2:"致电070-8860-4092并告知优惠码", of_s3:"到店出示优惠码，立享9折",
  of_label:"首次到店优惠", of_reveal:"查看9折优惠码", of_code:"优惠码", of_copy:"复制", of_copied:"已复制", of_call:"立即致电预订",
  of_terms:"仅限首次到店顾客。电话预订时请告知优惠码并在用餐时出示。每桌限用一次，不可与其他优惠同享。",
  fq_eyebrow:"常见问题", fq_title:"到店前须知", fq_sub:"首次到店顾客最常问的问题。",
  fq1q:"有中文菜单吗？", fq1a:"有。店内备有多语言菜单，本网站也提供中文、韩语、英语和日语的完整菜单及价格。",
  fq2q:"需要预订吗？", fq2a:"晚餐时段及团体用餐建议提前预订。请致电070-8860-4092。",
  fq3q:"营业时间是？", fq3a:"全年无休。午餐11:20–14:30，晚餐16:30–22:00，14:30–16:30为休息时间。韩牛午餐特选供应时间为11:20–14:00。",
  fq4q:"店员会帮忙烤肉吗？", fq4a:"会。专业店员会在桌边为您烤制每一份肉，掌握最佳火候。",
  fq5q:"如何享受首次到店9折？", fq5a:"在本页查看优惠码NAMSAN10，电话预订时告知，到店后向店员出示即可。",
  fq6q:"轮椅可以进入吗？", fq6a:"可以。我们设有无障碍入口和座位，并支持信用卡、借记卡及NFC移动支付。",
  vi_eyebrow:"交通指南", vi_title:"位于明洞中心", vi_hours:"营业时间 · 全年无休", lunch:"午餐", dinner:"晚餐",
  vi_break:"休息时间 14:30 – 16:30（周一至周日）", vi_addr:"地址", vi_phone:"预订咨询",
  vi_groups:"计划团体聚餐或庆祝活动？请提前来电，我们会为您备好座位。", vi_good:"服务信息",
  a1:"无障碍入口及座位", a2:"适合家庭及带儿童用餐", a3:"免费Wi-Fi", a4:"支持信用卡及NFC移动支付", a5:"酒吧 · 葡萄酒单",
  ft_tag:"首尔明洞1++韩牛烤肉专门店"
}};

let LANG = 'en';
function setMeta(sel, val){ const el=document.querySelector(sel); if(el) el.setAttribute('content', val); }
function setLang(l){
  if(!T[l]) l='en';
  LANG = l;
  document.documentElement.lang = l;
  document.querySelectorAll('[data-i]').forEach(el=>{const v=T[l][el.dataset.i]; if(v) el.textContent=v;});
  document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.lang===l));
  document.title = T[l].meta_title;
  setMeta('meta[name=description]', T[l].meta_desc);
  setMeta('meta[property="og:title"]', T[l].meta_title);
  setMeta('meta[property="og:description"]', T[l].meta_desc);
  if(window.renderMenu) window.renderMenu(l);
}
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));
const nav=(navigator.language||'en').slice(0,2);
setLang(T[nav]?nav:'en');

// coupon
const reveal=document.getElementById('reveal');
if(reveal){
  reveal.addEventListener('click',()=>{
    document.getElementById('coupon-locked').hidden=true;
    const open=document.getElementById('coupon-open'); open.hidden=false;
    open.querySelector('a').focus();
  });
  const copy=document.getElementById('copy');
  copy.addEventListener('click',async()=>{
    const code=document.getElementById('code').textContent;
    let ok=false;
    try{ await navigator.clipboard.writeText(code); ok=true; }catch(e){
      try{ const r=document.createRange(); r.selectNodeContents(document.getElementById('code')); const s=getSelection(); s.removeAllRanges(); s.addRange(r); ok=document.execCommand('copy'); }catch(_){}
    }
    if(ok){ copy.textContent=T[LANG].of_copied; setTimeout(()=>copy.textContent=T[LANG].of_copy,1800); }
  });
}

const header=document.querySelector('.nav');
const onScroll=()=>header.classList.toggle('scrolled', scrollY>40);
addEventListener('scroll',onScroll,{passive:true}); onScroll();

const els=document.querySelectorAll('.story__text,.story__fig,.fullmenu > *,.extras > *,.quote,.offer__text,.coupon,.faq__grid > *,.visit__info,.visit__map,.section__head');
if('IntersectionObserver' in window){
  els.forEach(e=>e.classList.add('reveal'));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
  els.forEach(e=>io.observe(e));
}
