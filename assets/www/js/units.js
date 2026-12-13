/* OzTalk 澳式英语 — 核心课程：澳洲生活英语第一阶段（10 个场景单元）
   结构沿用「小智英语课程大纲」：每单元 核心对话 7–9 句、句块 6 个、句型 3 个、单词 8 个、澳洲说法 2 个、小贴士 1 条、情景题 5 道。
   约定：对话里 r:"B" 是学习者（你），r:"A" 是对方。 */
window.UNITS = [
{
  id: "u1", n: 1, level: "Pre-A1", icon: "wave", color: "#16B07A",
  title: "打招呼和自我介绍", titleEn: "Hello, neighbour!",
  goal: "跟邻居、同事打招呼，说名字、来自哪里、住在哪",
  dialogue: {
    title: "认识新邻居", scene: "你刚搬进新家，隔壁邻居 Sarah 在门口跟你打招呼。",
    roles: { A: "Sarah（邻居）", B: "你" },
    lines: [
      { r: "A", en: "G'day! I'm Sarah. I live next door.", zh: "你好！我是 Sarah，住你隔壁。" },
      { r: "B", en: "Hi Sarah, nice to meet you. I'm Lei.", zh: "嗨 Sarah，很高兴认识你。我叫 Lei。" },
      { r: "A", en: "Nice to meet you too. How are you going?", zh: "我也很高兴认识你。你最近怎么样？" },
      { r: "B", en: "Good, thanks. How are you?", zh: "挺好的，谢谢。你呢？" },
      { r: "A", en: "Not bad, thanks. Where are you from, Lei?", zh: "还不错，谢谢。Lei，你是哪里人？" },
      { r: "B", en: "I'm from China. I just moved here last week.", zh: "我来自中国，上周刚搬过来。" },
      { r: "A", en: "Welcome to the street! If you need anything, just knock.", zh: "欢迎来到这条街！需要什么就来敲门。" },
      { r: "B", en: "Thanks heaps. See you later!", zh: "太感谢了。回头见！" }
    ]
  },
  chunks: [
    { en: "How are you going?", zh: "你好吗？／最近怎么样？", note: "澳洲最常用的问候，不是问“你去哪”。回答 Good, thanks 就行。" },
    { en: "Good, thanks. How are you?", zh: "挺好，谢谢。你呢？", note: "标准回答，别忘了反问一句，这是礼貌。" },
    { en: "Nice to meet you.", zh: "很高兴认识你。", note: "第一次见面说。对方回 Nice to meet you too." },
    { en: "I'm from China.", zh: "我来自中国。", note: "from 后面接国家或城市：I'm from Chengdu." },
    { en: "I just moved here.", zh: "我刚搬来这里。", note: "just = 刚刚。新邻居、新同事都适用。" },
    { en: "See you later!", zh: "回头见！", note: "随口的再见，不一定真的“待会儿”见。也常说 See ya!" }
  ],
  patterns: [
    { p: "I'm from ___.", zh: "我来自___。", slots: [["China", "中国"], ["Shanghai", "上海"], ["Guangzhou", "广州"]] },
    { p: "I live in ___.", zh: "我住在___。", slots: [["Sydney", "悉尼"], ["Box Hill", "Box Hill 区"], ["a unit near the station", "车站附近的一套公寓"]] },
    { p: "I work as a ___.", zh: "我的工作是___。", slots: [["nurse", "护士"], ["chef", "厨师"], ["delivery driver", "送货司机"]] }
  ],
  words: [
    { en: "neighbour", ipa: "ˈneɪbə", zh: "邻居", ex: "My neighbour is really friendly.", exZh: "我的邻居很友好。", tip: "澳洲用英式拼写 neighbour（有 u）。联想：nei(内)+bour → 住在你“内圈”的人。" },
    { en: "next door", ipa: "ˌnekst ˈdɔː", zh: "隔壁", ex: "She lives next door.", exZh: "她住隔壁。", tip: "next(下一个)+door(门) = 下一扇门 = 隔壁，字面就能记。" },
    { en: "name", ipa: "neɪm", zh: "名字", ex: "What's your name?", exZh: "你叫什么名字？", tip: "澳音里 a 发得更开，name 听起来接近“奶姆”。" },
    { en: "street", ipa: "striːt", zh: "街道", ex: "Welcome to the street!", exZh: "欢迎来到这条街！", tip: "地址里缩写 St，比如 12 George St。" },
    { en: "welcome", ipa: "ˈwelkəm", zh: "欢迎", ex: "Welcome to Australia.", exZh: "欢迎来到澳洲。", tip: "well(好)+come(来) = 来得好 = 欢迎。" },
    { en: "family", ipa: "ˈfæməli", zh: "家人；家庭", ex: "I live with my family.", exZh: "我和家人住在一起。", tip: "father and mother, I love you 的首字母拼成 FAMILY，老梗但好记。" },
    { en: "knock", ipa: "nɒk", zh: "敲（门）", ex: "Just knock on my door.", exZh: "敲我家门就行。", tip: "k 不发音！读 nock。像敲门声“诺克诺克”。" },
    { en: "moved", ipa: "muːvd", zh: "搬家（过去式）", ex: "We moved here in May.", exZh: "我们五月搬来的。", tip: "move 动 → 搬家就是把家“动”一下。" }
  ],
  aussie: [
    { en: "G'day", zh: "你好（澳式招呼）", note: "= Good day，读作 g'DAY，重音在后面。很地道，但正式场合用 Hello 更稳。", ex: "G'day, mate!" },
    { en: "Cheers", zh: "谢谢／再见／干杯", note: "澳洲人用 cheers 代替 thanks 非常普遍，下车对司机、收到咖啡都可以说。", ex: "Cheers, mate. See ya!" }
  ],
  tip: { title: "“How are you going?” 不是问你去哪", body: "澳洲人见面最常说 How are you going? 或更口语的 How ya goin'?，意思就是“你好吗”。回答简单一句 Good, thanks. How are you? 就足够，不用真的汇报近况。另外 mate（伙计）是澳洲人对朋友、陌生人都会用的亲切称呼。" },
  quiz: [
    { ctx: "早上在电梯里遇到邻居。", say: "Morning! How are you going?", opts: ["Good, thanks. How are you?", "I'm going to work.", "I go by bus."], a: 0, why: "How are you going 是问好，不是问去哪。答 Good, thanks 再反问。" },
    { ctx: "第一次见到新同事 Tom。", say: "Hi, I'm Tom.", opts: ["Hi Tom, nice to meet you. I'm Lei.", "Hi Tom, how old are you?", "Yes, I'm Tom too."], a: 0, why: "初次见面：打招呼 + Nice to meet you + 介绍自己。问年龄不礼貌。" },
    { ctx: "邻居问你从哪里来。", say: "So where are you from?", opts: ["I'm from China.", "I from China.", "I come China."], a: 0, why: "I'm from + 地点。不要漏掉 am（'m）。" },
    { ctx: "聊完要走了，想说“回头见”。", say: "Anyway, I'd better go.", opts: ["No worries, see you later!", "Goodbye forever.", "Please go."], a: 0, why: "See you later 是轻松的告别；Goodbye forever 是“永别”。" },
    { ctx: "邻居说有事可以找她，你想表达很感谢。", say: "If you need anything, just knock.", opts: ["Thanks heaps, that's really kind.", "Yes, I need.", "Knock knock."], a: 0, why: "Thanks heaps 是澳洲口语的“太感谢了”，后面加一句 that's really kind 更自然。" }
  ]
},
{
  id: "u2", n: 2, level: "Pre-A1", icon: "cart", color: "#0EA5E9",
  title: "超市购物", titleEn: "At the supermarket",
  goal: "问东西在哪、问价格、结账",
  dialogue: {
    title: "在 Woolies 买东西", scene: "你在超市找米和牛油果，然后去收银台结账。",
    roles: { A: "店员", B: "你" },
    lines: [
      { r: "B", en: "Excuse me, where can I find the rice?", zh: "打扰一下，米在哪里？" },
      { r: "A", en: "It's in aisle five, next to the pasta.", zh: "在 5 号通道，意面旁边。" },
      { r: "B", en: "Thanks. How much are the avocados?", zh: "谢谢。牛油果多少钱？" },
      { r: "A", en: "They're two for five dollars. They're on special this week.", zh: "两个五块，这周特价。" },
      { r: "A", en: "Did you find everything okay?", zh: "东西都找到了吗？（收银员）" },
      { r: "B", en: "Yes, thanks.", zh: "找到了，谢谢。" },
      { r: "A", en: "Do you need a bag? They're fifteen cents.", zh: "要袋子吗？一个 15 分。" },
      { r: "B", en: "No, I'm right, thanks. Can I pay by card?", zh: "不用了，谢谢。可以刷卡吗？" },
      { r: "A", en: "Sure, just tap whenever you're ready.", zh: "可以，准备好了直接拍卡。" }
    ]
  },
  chunks: [
    { en: "Excuse me, where can I find the rice?", zh: "打扰一下，米在哪里？", note: "Excuse me 开头引起注意，再问 where can I find + 东西。" },
    { en: "How much are the avocados?", zh: "牛油果多少钱？", note: "单数用 How much is this?，复数用 How much are...?" },
    { en: "It's on special.", zh: "它在打特价。", note: "澳洲超市说 on special，比 on sale 更常见。" },
    { en: "Do you need a bag?", zh: "你要袋子吗？", note: "收银员必问。澳洲超市塑料袋要钱，记得自带购物袋。" },
    { en: "No, I'm right, thanks.", zh: "不用了，谢谢。", note: "澳洲特色：I'm right = 我不需要，不是“我是对的”。" },
    { en: "Can I pay by card?", zh: "可以刷卡吗？", note: "澳洲几乎都 tap（拍卡/手机支付）。" }
  ],
  patterns: [
    { p: "Where can I find the ___?", zh: "___在哪里？", slots: [["milk", "牛奶"], ["bread", "面包"], ["eggs", "鸡蛋"]] },
    { p: "How much are the ___?", zh: "___多少钱？", slots: [["bananas", "香蕉"], ["tomatoes", "西红柿"], ["mandarins", "砂糖橘/小橘子"]] },
    { p: "Can I pay ___?", zh: "可以___付款吗？", slots: [["by card", "刷卡"], ["with cash", "用现金"], ["with my phone", "用手机"]] }
  ],
  words: [
    { en: "aisle", ipa: "aɪl", zh: "（货架）通道", ex: "The pasta is in aisle three.", exZh: "意面在 3 号通道。", tip: "s 不发音，读“爱哦”。和 I'll 同音：I'll go to aisle 5." },
    { en: "trolley", ipa: "ˈtrɒli", zh: "购物车", ex: "Can you grab a trolley?", exZh: "你能推个购物车吗？", tip: "美国叫 cart，澳洲叫 trolley。有些超市要投 1 块或 2 块硬币。" },
    { en: "checkout", ipa: "ˈtʃekaʊt", zh: "收银台", ex: "The self-checkout is over there.", exZh: "自助收银在那边。", tip: "check(核对)+out(出去) = 核对完出门。self-checkout 自助结账。" },
    { en: "receipt", ipa: "rəˈsiːt", zh: "收据；小票", ex: "Do you want your receipt?", exZh: "要小票吗？", tip: "p 不发音！读 re-SEET。退货要留着。" },
    { en: "special", ipa: "ˈspeʃəl", zh: "特价", ex: "Chicken is on special today.", exZh: "今天鸡肉特价。", tip: "黄色价签 = on special。half price 是半价。" },
    { en: "frozen", ipa: "ˈfrəʊzən", zh: "冷冻的", ex: "Frozen food is in aisle ten.", exZh: "冷冻食品在 10 号通道。", tip: "freeze 冻 → frozen 冻住的。冰雪奇缘就是 Frozen。" },
    { en: "cash", ipa: "kæʃ", zh: "现金", ex: "Do you take cash?", exZh: "收现金吗？", tip: "cash 读“开诗”（短促）。cash out = 取现。" },
    { en: "bag", ipa: "bæɡ", zh: "袋子", ex: "I brought my own bag.", exZh: "我自己带了袋子。", tip: "澳音的 a 比较扁，bag 接近“贝格”。" }
  ],
  aussie: [
    { en: "Woolies / Coles", zh: "两大连锁超市", note: "Woolies = Woolworths，澳洲人几乎都用简称。Aldi、IGA 也很常见。", ex: "I'm just ducking down to Woolies." },
    { en: "Avo", zh: "牛油果（avocado）", note: "澳洲人爱把词缩短加 -o/-ie。avo on toast 是经典早餐。", ex: "Smashed avo on toast, please." }
  ],
  tip: { title: "“No, I'm right” = 不用了", body: "澳洲人拒绝帮忙时常说 No, I'm right, thanks 或 I'm good, thanks，意思都是“不用了，谢谢”。自助收银机常提示 Unexpected item in the bagging area（装袋区有未扫描商品），遇到了按 Help 等店员就行。价格 $4.50 读作 four fifty。" },
  quiz: [
    { ctx: "你找不到鸡蛋，拦住一个店员。", say: "", opts: ["Excuse me, where can I find the eggs?", "Hey! Eggs!", "Where is eggs?"], a: 0, why: "Excuse me 开头更礼貌，where can I find the... 是最自然的问法。" },
    { ctx: "收银员问你要不要袋子，你自己带了。", say: "Do you need a bag?", opts: ["No, I'm right, thanks.", "No, I'm wrong.", "Yes, I'm correct."], a: 0, why: "I'm right 在澳洲表示“不用了”。" },
    { ctx: "你想知道这些香蕉多少钱。", say: "", opts: ["How much are the bananas?", "How many bananas?", "How much is the bananas?"], a: 0, why: "bananas 是复数，用 How much are。How many 问数量不问价。" },
    { ctx: "收银员问你东西都找到了吗。", say: "Did you find everything okay?", opts: ["Yes, thanks.", "No, I don't find.", "Okay okay."], a: 0, why: "这是寒暄，一般答 Yes, thanks 就好。" },
    { ctx: "你想确认能不能用手机付款。", say: "", opts: ["Can I pay with my phone?", "Can I pay by my phone money?", "Phone pay can?"], a: 0, why: "pay with my phone / pay by card 是固定搭配。" }
  ]
},
{
  id: "u3", n: 3, level: "A1", icon: "coffee", color: "#B7791F",
  title: "咖啡店和点餐", titleEn: "Coffee & ordering",
  goal: "点咖啡、点餐、提要求、结账",
  dialogue: {
    title: "早上买咖啡", scene: "上班前去咖啡店买一杯咖啡和一份三明治。",
    roles: { A: "咖啡师", B: "你" },
    lines: [
      { r: "A", en: "Morning! What can I get for you?", zh: "早上好！要点什么？" },
      { r: "B", en: "Can I get a large flat white, please?", zh: "我要一杯大杯馥芮白，谢谢。" },
      { r: "A", en: "Sure. Full cream or skim?", zh: "好的。全脂奶还是脱脂奶？" },
      { r: "B", en: "Could I have it with oat milk?", zh: "可以换燕麦奶吗？" },
      { r: "A", en: "No worries. Anything else?", zh: "没问题。还要别的吗？" },
      { r: "B", en: "And a ham and cheese toastie, thanks.", zh: "再要一个火腿芝士烤三明治，谢谢。" },
      { r: "A", en: "Having it here or takeaway?", zh: "在这儿吃还是带走？" },
      { r: "B", en: "Takeaway, please.", zh: "带走，谢谢。" },
      { r: "A", en: "Easy. That's thirteen fifty.", zh: "好嘞，一共 13 块 5。" }
    ]
  },
  chunks: [
    { en: "What can I get for you?", zh: "要点什么？", note: "店员开场白。也会听到 What can I get ya?" },
    { en: "Can I get a large flat white, please?", zh: "我要一杯大杯馥芮白。", note: "Can I get a... 是澳洲点单最常用的句式，礼貌又自然。" },
    { en: "Could I have it with oat milk?", zh: "可以换燕麦奶吗？", note: "提要求用 Could I have it with/without..." },
    { en: "Anything else?", zh: "还要别的吗？", note: "回答 That's it, thanks（就这些）或再点。" },
    { en: "Having it here or takeaway?", zh: "堂食还是带走？", note: "澳洲说 takeaway，美国说 to go。" },
    { en: "That's thirteen fifty.", zh: "一共 13.50。", note: "价格读法：$13.50 = thirteen fifty，不说 dollars 和 cents。" }
  ],
  patterns: [
    { p: "Can I get a ___, please?", zh: "我要一杯/份___。", slots: [["long black", "长黑咖啡（类似美式）"], ["cappuccino", "卡布奇诺"], ["chicken wrap", "鸡肉卷饼"]] },
    { p: "Could I have it ___?", zh: "可以___吗？", slots: [["with an extra shot", "加一份浓缩"], ["with no sugar", "不加糖"], ["extra hot", "做得特别烫"]] },
    { p: "I'll have the ___.", zh: "我要___。（看菜单点餐）", slots: [["fish and chips", "炸鱼薯条"], ["beef burger", "牛肉汉堡"], ["big brekkie", "大份早餐"]] }
  ],
  words: [
    { en: "flat white", ipa: "ˌflæt ˈwaɪt", zh: "馥芮白（澳洲经典奶咖）", ex: "A flat white, please.", exZh: "一杯馥芮白，谢谢。", tip: "flat(平的) white(白) —— 奶泡很薄很“平”，所以叫 flat white。澳新发明的。" },
    { en: "long black", ipa: "ˌlɒŋ ˈblæk", zh: "长黑咖啡", ex: "I'll have a long black.", exZh: "我要一杯长黑。", tip: "澳洲没有“americano”文化，点黑咖啡说 long black。" },
    { en: "takeaway", ipa: "ˈteɪkəweɪ", zh: "外带", ex: "Is that takeaway?", exZh: "是要带走吗？", tip: "take(拿)+away(走) = 拿走。也指外卖餐：Let's get takeaway tonight." },
    { en: "toastie", ipa: "ˈtəʊsti", zh: "烤三明治", ex: "A cheese toastie, please.", exZh: "一个芝士烤三明治。", tip: "toast + -ie。澳洲人爱加 -ie：brekkie、barbie、toastie。" },
    { en: "menu", ipa: "ˈmenjuː", zh: "菜单", ex: "Can I see the menu?", exZh: "能看一下菜单吗？", tip: "读 MEN-yoo，不是“妹妞”。" },
    { en: "order", ipa: "ˈɔːdə", zh: "点单；订单", ex: "Can I take your order?", exZh: "可以点单了吗？", tip: "澳音不卷舌，读“奥德”。order at the counter = 在柜台点。" },
    { en: "bill", ipa: "bɪl", zh: "账单", ex: "Could we get the bill, please?", exZh: "可以结账吗？", tip: "餐厅结账说 the bill（美国说 check）。" },
    { en: "skim", ipa: "skɪm", zh: "脱脂（奶）", ex: "A skim latte, please.", exZh: "一杯脱脂拿铁。", tip: "skim = 撇去（奶油）。full cream 全脂，lactose free 无乳糖。" }
  ],
  aussie: [
    { en: "Brekkie", zh: "早餐（breakfast）", note: "咖啡店菜单上常见 All-day brekkie（全天早餐）。", ex: "Let's grab brekkie." },
    { en: "No worries / Easy", zh: "没问题／好嘞", note: "店员接单常说 No worries 或 Easy，意思是“好的，没问题”。", ex: "— Thanks! — No worries." }
  ],
  tip: { title: "澳洲咖啡怎么点 & 要不要给小费", body: "最常见：flat white（奶咖）、latte、cappuccino、long black（黑咖）、piccolo（小杯拿铁）。说 small / regular / large 选杯型。点单句式：Can I get a + 杯型 + 咖啡 + (with oat milk), please? 澳洲一般不需要给小费，在柜台点单付款即可；节假日（public holiday）有的店会加 10–15% surcharge。" },
  quiz: [
    { ctx: "咖啡师问你要什么，你想要一杯中杯拿铁。", say: "What can I get for you?", opts: ["Can I get a regular latte, please?", "I want latte. Give me.", "Latte is what I want for you."], a: 0, why: "Can I get a..., please? 礼貌自然。直接 Give me 太生硬。" },
    { ctx: "店员问你堂食还是带走，你要带走。", say: "Having it here or takeaway?", opts: ["Takeaway, please.", "Take me away.", "To go here."], a: 0, why: "澳洲说 takeaway。" },
    { ctx: "你想要咖啡不加糖。", say: "", opts: ["Could I have it with no sugar?", "Could I have no sugar coffee it?", "No sugar is it?"], a: 0, why: "Could I have it with no sugar / without sugar。" },
    { ctx: "店员问还要什么，你已经点完了。", say: "Anything else?", opts: ["That's it, thanks.", "Nothing else of anything.", "No more food please stop."], a: 0, why: "That's it, thanks = 就这些，谢谢。" },
    { ctx: "在餐厅吃完饭想结账。", say: "", opts: ["Could we get the bill, please?", "Could we get the check money?", "Give me paper."], a: 0, why: "澳洲说 the bill。很多店是去柜台付：We'll pay at the counter." }
  ]
},
{
  id: "u4", n: 4, level: "A1", icon: "health", color: "#E5484D",
  title: "看家庭医生 GP", titleEn: "Seeing a GP",
  goal: "打电话预约、描述症状、听懂医嘱",
  dialogue: {
    title: "预约和看病", scene: "你嗓子疼发烧，先跟诊所前台预约，然后见医生。",
    roles: { A: "前台／医生", B: "你" },
    lines: [
      { r: "A", en: "Good morning, Parkside Medical. How can I help?", zh: "早上好，Parkside 诊所，请问有什么可以帮您？" },
      { r: "B", en: "Hi, I'd like to make an appointment with a GP, please.", zh: "您好，我想预约一位家庭医生。" },
      { r: "A", en: "Sure. Are you a new patient?", zh: "好的。您是新病人吗？" },
      { r: "B", en: "Yes, I am. Do you bulk bill?", zh: "是的。你们是 bulk bill 吗（Medicare 直接结算、不用自付）？" },
      { r: "A", en: "Yes, with a Medicare card. Is two thirty this arvo okay?", zh: "有 Medicare 卡就可以。今天下午两点半可以吗？" },
      { r: "B", en: "Two thirty is fine, thanks.", zh: "两点半可以，谢谢。" },
      { r: "A", en: "So, what seems to be the problem?", zh: "（医生）哪里不舒服？" },
      { r: "B", en: "I've had a sore throat and a fever for three days.", zh: "我嗓子疼、发烧三天了。" },
      { r: "A", en: "Okay. I'll write you a script. Take it to the chemist.", zh: "好，我给你开个处方，拿去药房取药。" }
    ]
  },
  chunks: [
    { en: "I'd like to make an appointment.", zh: "我想预约。", note: "预约看病、理发、银行都能用。" },
    { en: "Are you a new patient?", zh: "您是新病人吗？", note: "新病人要填表（fill in a form）、带 Medicare 卡。" },
    { en: "Do you bulk bill?", zh: "你们是直接医保结算吗？", note: "bulk billing = 由 Medicare 直接付钱，你不用自付。打电话先问清楚。" },
    { en: "What seems to be the problem?", zh: "哪里不舒服？", note: "医生的开场白。" },
    { en: "I've had a sore throat for three days.", zh: "我嗓子疼三天了。", note: "I've had + 症状 + for + 时间，描述病程最好用。" },
    { en: "I'll write you a script.", zh: "我给你开个处方。", note: "script = prescription，澳洲口语。拿去 chemist（药房）。" }
  ],
  patterns: [
    { p: "I've got a ___.", zh: "我___。", slots: [["headache", "头疼"], ["runny nose", "流鼻涕"], ["bad cough", "咳得厉害"]] },
    { p: "It hurts when I ___.", zh: "我___的时候疼。", slots: [["swallow", "吞咽"], ["walk", "走路"], ["breathe in", "吸气"]] },
    { p: "I've had it for ___.", zh: "已经___了。", slots: [["two days", "两天"], ["about a week", "大约一周"], ["a month", "一个月"]] }
  ],
  words: [
    { en: "appointment", ipa: "əˈpɔɪntmənt", zh: "预约", ex: "I have an appointment at ten.", exZh: "我十点有个预约。", tip: "point(指定)一个时间 → appointment。缩写 appt。" },
    { en: "GP", ipa: "ˌdʒiː ˈpiː", zh: "家庭医生（全科）", ex: "You should see your GP.", exZh: "你应该去看家庭医生。", tip: "General Practitioner。澳洲看专科要先看 GP 拿 referral（转诊信）。" },
    { en: "Medicare card", ipa: "ˈmedɪkeə kɑːd", zh: "国民医保卡", ex: "Can I see your Medicare card?", exZh: "能看一下您的医保卡吗？", tip: "medi(医)+care(照顾)。绿色的卡，看病必带。" },
    { en: "prescription", ipa: "prəˈskrɪpʃən", zh: "处方", ex: "You need a prescription for this.", exZh: "这个药需要处方。", tip: "pre(预先)+script(写) = 医生预先写好的单子。口语缩成 script。" },
    { en: "chemist", ipa: "ˈkemɪst", zh: "药房", ex: "There's a chemist next to the clinic.", exZh: "诊所旁边有家药房。", tip: "澳洲说 chemist 或 pharmacy，美国说 drugstore。" },
    { en: "fever", ipa: "ˈfiːvə", zh: "发烧", ex: "She has a high fever.", exZh: "她发高烧。", tip: "澳音不卷舌，读“菲佛”。也说 temperature：I've got a temperature." },
    { en: "sore throat", ipa: "ˌsɔː ˈθrəʊt", zh: "嗓子疼", ex: "I've got a sore throat.", exZh: "我嗓子疼。", tip: "sore = 酸痛。sore back 腰疼，sore eyes 眼睛疼。" },
    { en: "symptom", ipa: "ˈsɪmptəm", zh: "症状", ex: "What are your symptoms?", exZh: "你有什么症状？", tip: "sym(一起)+ptom(落下) → 一起出现的情况。" }
  ],
  aussie: [
    { en: "Crook", zh: "生病了；不舒服", note: "I'm feeling crook = 我不舒服。打电话请病假常用。", ex: "I'm a bit crook today." },
    { en: "Arvo", zh: "下午（afternoon）", note: "this arvo = 今天下午。澳洲人最爱用的缩写之一。", ex: "See you this arvo." }
  ],
  tip: { title: "澳洲看病流程和紧急电话", body: "不紧急：先打电话或网上预约 GP，问清楚 Do you bulk bill?。拿到 script（处方）去 chemist 取药。半夜不知道要不要去医院：打 healthdirect 1800 022 222，有护士 24 小时接听。危及生命：打 000（triple zero），说 Ambulance, please. 再报地址。" },
  quiz: [
    { ctx: "打电话到诊所，想预约看病。", say: "Good morning, how can I help?", opts: ["Hi, I'd like to make an appointment, please.", "Hi, I want doctor now.", "Hello, I am sick person."], a: 0, why: "I'd like to make an appointment 是标准说法。" },
    { ctx: "你想知道看病要不要自己付钱。", say: "", opts: ["Do you bulk bill?", "Is doctor free money?", "How much is the sick?"], a: 0, why: "Do you bulk bill? 是问能否用 Medicare 直接结算。" },
    { ctx: "医生问你哪里不舒服，你头疼两天了。", say: "What seems to be the problem?", opts: ["I've had a headache for two days.", "My head is pain two day.", "I headache since two days."], a: 0, why: "I've had a + 症状 + for + 时间。" },
    { ctx: "医生说要给你开处方。你应该去哪里取药？", say: "I'll write you a script.", opts: ["The chemist.", "The butcher.", "The servo."], a: 0, why: "script 拿去 chemist（药房）。servo 是加油站。" },
    { ctx: "朋友打电话约你，你今天生病了。", say: "Wanna catch up today?", opts: ["Sorry, I'm feeling a bit crook today.", "Sorry, I'm a crook.", "Sorry, I'm feeling crooked."], a: 0, why: "feeling crook = 不舒服；a crook 是“骗子”，别说反了！" }
  ]
},
{
  id: "u5", n: 5, level: "A1", icon: "phone", color: "#7C5CFC",
  title: "打电话和留言", titleEn: "Phone calls",
  goal: "接打电话、说明来意、请对方慢点/拼写/回电",
  dialogue: {
    title: "改牙医预约", scene: "你打电话给牙科诊所，想改明天的预约。",
    roles: { A: "Emma（前台）", B: "你" },
    lines: [
      { r: "A", en: "Hello, Bright Smile Dental, Emma speaking.", zh: "您好，Bright Smile 牙科，我是 Emma。" },
      { r: "B", en: "Hi Emma, this is Lei Wang. I'm calling about my appointment tomorrow.", zh: "Emma 你好，我是王磊，我打电话是关于明天的预约。" },
      { r: "A", en: "Sure. Could you spell your last name for me?", zh: "好的。能拼一下您的姓吗？" },
      { r: "B", en: "It's W-A-N-G.", zh: "W-A-N-G。" },
      { r: "A", en: "Thanks. You're booked in at nine fifteen. Did you want to change it?", zh: "谢谢。您约的是 9 点 15，要改时间吗？" },
      { r: "B", en: "Yes, please. Sorry, could you say that a bit more slowly?", zh: "是的。不好意思，能说慢一点吗？" },
      { r: "A", en: "No problem. Is Thursday at ten okay?", zh: "没问题。周四十点可以吗？" },
      { r: "B", en: "Thursday at ten is perfect. Thanks for your help.", zh: "周四十点很好。谢谢你的帮助。" }
    ]
  },
  chunks: [
    { en: "This is Lei Wang.", zh: "我是王磊。（电话里）", note: "电话里介绍自己用 This is...，不说 I am..." },
    { en: "I'm calling about my appointment.", zh: "我打电话是关于我的预约。", note: "I'm calling about... 一句话说明来意。" },
    { en: "Could you spell that for me?", zh: "能拼一下吗？", note: "听不清名字、街名时非常有用。" },
    { en: "Could you say that a bit more slowly?", zh: "能说慢一点吗？", note: "听不懂别硬撑，礼貌请对方放慢。" },
    { en: "Can I leave a message?", zh: "我能留个言吗？", note: "对方不在时用。" },
    { en: "Can you call me back?", zh: "你能给我回电吗？", note: "后面可加 on this number / this arvo。" }
  ],
  patterns: [
    { p: "I'm calling about ___.", zh: "我打电话是关于___。", slots: [["the rent", "房租"], ["my order", "我的订单"], ["the job ad", "招聘广告"]] },
    { p: "Could you ___, please?", zh: "请你___好吗？", slots: [["say that again", "再说一遍"], ["speak more slowly", "说慢一点"], ["send me a text", "给我发个短信"]] },
    { p: "Can you call me back ___?", zh: "你能___给我回电吗？", slots: [["this arvo", "今天下午"], ["tomorrow morning", "明天上午"], ["after five", "五点以后"]] }
  ],
  words: [
    { en: "mobile", ipa: "ˈməʊbaɪl", zh: "手机", ex: "What's your mobile number?", exZh: "你的手机号是多少？", tip: "澳洲读 MO-bile（“摸拜哦”），美国叫 cell phone。澳洲手机号 04 开头。" },
    { en: "message", ipa: "ˈmesɪdʒ", zh: "留言；短信", ex: "Can I take a message?", exZh: "需要我帮你留言吗？", tip: "mess(弄乱)+age → 留言条总是乱放 :) 读 MES-ij。" },
    { en: "voicemail", ipa: "ˈvɔɪsmeɪl", zh: "语音信箱", ex: "I left a voicemail.", exZh: "我留了语音留言。", tip: "voice(声音)+mail(邮件) = 声音邮件。" },
    { en: "spell", ipa: "spel", zh: "拼写", ex: "How do you spell that?", exZh: "那个怎么拼？", tip: "Z 在澳洲读 zed，不读 zee。" },
    { en: "surname", ipa: "ˈsɜːneɪm", zh: "姓", ex: "What's your surname?", exZh: "您贵姓？", tip: "sur(在上)+name。同义 last name / family name。first name 是名。" },
    { en: "reschedule", ipa: "riːˈʃedʒuːl", zh: "改期", ex: "Can I reschedule my appointment?", exZh: "我能改预约吗？", tip: "re(再)+schedule(安排)。澳洲读 SHED-jool，美国读 SKED-jool。" },
    { en: "available", ipa: "əˈveɪləbəl", zh: "有空的；可用的", ex: "Is Dr Smith available today?", exZh: "Smith 医生今天有空吗？", tip: "avail(有用) + able。" },
    { en: "call back", ipa: "ˌkɔːl ˈbæk", zh: "回电话", ex: "I'll call you back in five.", exZh: "我五分钟后回你电话。", tip: "call(打电话)+back(回) = 回电。in five = 五分钟后。" }
  ],
  aussie: [
    { en: "Give me a bell / a buzz", zh: "给我打个电话", note: "bell 铃、buzz 嗡嗡声 → 打电话。很口语。", ex: "Give me a bell when you're free." },
    { en: "Double / triple", zh: "报数字时的“两个/三个”", note: "0411 228 999 读作 oh-four-double-one, double-two-eight, triple-nine。0 常读作 oh。", ex: "It's oh-four-double-one..." }
  ],
  tip: { title: "电话英语三板斧", body: "1）先说身份：This is + 名字。2）再说来意：I'm calling about...。3）听不懂就问：Sorry, could you say that again? / Could you spell that? 报字母容易混的：B/P、M/N、F/S，可以说 B for Bob、M for Mary。澳洲手机号 04xx xxx xxx，按 4-3-3 分组读。" },
  quiz: [
    { ctx: "你打电话给房屋中介，对方接起。", say: "Hello, this is Jenny speaking.", opts: ["Hi Jenny, this is Lei. I'm calling about the rent.", "Hi, I am Lei and you are Jenny?", "Hello, rent."], a: 0, why: "This is + 名字，再 I'm calling about... 说来意。" },
    { ctx: "对方说得太快你没听懂。", say: "(说得很快的一段话)", opts: ["Sorry, could you say that a bit more slowly?", "What? What? What?", "Stop speaking please."], a: 0, why: "礼貌地请对方放慢。" },
    { ctx: "你要找的人不在，你想留言。", say: "Sorry, she's not in at the moment.", opts: ["Can I leave a message?", "Can I leave a massage?", "Can I message she?"], a: 0, why: "message 留言；massage 是按摩！" },
    { ctx: "对方问你的姓怎么拼。", say: "How do you spell your surname?", opts: ["It's W-A-N-G.", "It's Wang, you know, Wang.", "Spell is easy."], a: 0, why: "直接逐个字母拼读。" },
    { ctx: "你想请对方今天下午回电话。", say: "", opts: ["Could you call me back this arvo?", "Could you back call me arvo this?", "Call back me afternoon."], a: 0, why: "call me back + 时间。this arvo = this afternoon。" }
  ]
},
{
  id: "u6", n: 6, level: "A1", icon: "school", color: "#F59E0B",
  title: "孩子的学校", titleEn: "School talk",
  goal: "跟老师沟通、请假、问学校安排",
  dialogue: {
    title: "放学时和老师聊", scene: "放学接孩子，你和女儿 Mia 的班主任聊了几句。",
    roles: { A: "Mr Taylor（老师）", B: "你" },
    lines: [
      { r: "A", en: "Hi, you must be Mia's mum. I'm Mr Taylor, her teacher.", zh: "你好，你一定是 Mia 的妈妈吧。我是她的老师 Taylor。" },
      { r: "B", en: "Hi Mr Taylor, nice to meet you. How's Mia going in class?", zh: "Taylor 老师你好。Mia 在班上表现怎么样？" },
      { r: "A", en: "She's doing really well. She's a bit quiet, though.", zh: "她表现很好，就是有点安静。" },
      { r: "B", en: "She's still learning English. Can I ask something?", zh: "她还在学英语。我能问个事吗？" },
      { r: "A", en: "Of course.", zh: "当然。" },
      { r: "B", en: "She has a dentist appointment on Friday. Can she leave early?", zh: "她周五要看牙医，能早点走吗？" },
      { r: "A", en: "That's fine. Just let the front office know.", zh: "可以，跟前台办公室说一声就行。" },
      { r: "B", en: "Great. And what does she need for the excursion?", zh: "好的。那她出去参观要带什么？" },
      { r: "A", en: "Just a hat, a water bottle and a packed lunch.", zh: "带帽子、水壶和午饭就行。" }
    ]
  },
  chunks: [
    { en: "How's Mia going in class?", zh: "Mia 在班上表现怎么样？", note: "How's + 人 + going = ……怎么样。" },
    { en: "She's doing really well.", zh: "她表现很好。", note: "老师常用的正面评价。" },
    { en: "Can I ask something?", zh: "我能问个事吗？", note: "开口提问前的缓冲句，很礼貌。" },
    { en: "Can she leave early on Friday?", zh: "她周五能早走吗？", note: "请假/早退常用。" },
    { en: "Just let the front office know.", zh: "跟前台办公室说一声就行。", note: "let someone know = 告诉某人。" },
    { en: "What does she need for the excursion?", zh: "出去参观要带什么？", note: "excursion 是学校组织的外出活动。" }
  ],
  patterns: [
    { p: "Can she ___ on Friday?", zh: "她周五能___吗？", slots: [["leave early", "早走"], ["come in late", "晚到"], ["skip swimming", "不上游泳课"]] },
    { p: "She'll be away ___.", zh: "她___请假（不来上学）。", slots: [["tomorrow", "明天"], ["next week", "下周"], ["on Monday", "周一"]] },
    { p: "Does she need to bring ___?", zh: "她需要带___吗？", slots: [["a hat", "帽子"], ["her own lunch", "自己的午饭"], ["a permission slip", "家长同意书"]] }
  ],
  words: [
    { en: "excursion", ipa: "ɪkˈskɜːʒən", zh: "（学校）外出参观", ex: "The excursion is on Tuesday.", exZh: "外出参观在周二。", tip: "ex(出)+cur(跑) → 跑出去玩。" },
    { en: "permission slip", ipa: "pəˈmɪʃən slɪp", zh: "家长同意书", ex: "Please sign the permission slip.", exZh: "请签家长同意书。", tip: "permit(允许) → permission。slip = 小纸条。" },
    { en: "uniform", ipa: "ˈjuːnɪfɔːm", zh: "校服", ex: "Her uniform is in the wash.", exZh: "她的校服在洗。", tip: "uni(一)+form(形式) = 统一的样式。" },
    { en: "recess", ipa: "ˈriːses", zh: "上午课间休息", ex: "Pack some fruit for recess.", exZh: "带点水果课间吃。", tip: "澳洲学校上午有 recess（加餐），中午有 lunch。" },
    { en: "term", ipa: "tɜːm", zh: "学期", ex: "Term two starts in April.", exZh: "第二学期四月开始。", tip: "澳洲一年 4 个 term，每个约 10 周，中间有 school holidays。" },
    { en: "absent", ipa: "ˈæbsənt", zh: "缺席的", ex: "He was absent yesterday.", exZh: "他昨天没来。", tip: "ab(离开)+sent → 不在场。请假要给学校发信息说明。" },
    { en: "pick up", ipa: "ˌpɪk ˈʌp", zh: "接（孩子）", ex: "I'll pick her up at three.", exZh: "我三点接她。", tip: "pick(捡)+up → 把孩子“捡起来”带走。" },
    { en: "drop off", ipa: "ˌdrɒp ˈɒf", zh: "送（孩子）", ex: "I drop him off at 8:30.", exZh: "我 8:30 送他去。", tip: "drop(放下)+off = 把人放下。kiss and drop 区域只能停车送人。" }
  ],
  aussie: [
    { en: "No hat, no play", zh: "不戴帽子不能在户外玩", note: "澳洲小学的防晒规定，帽子是必备品。", ex: "Don't forget your hat — no hat, no play!" },
    { en: "Canteen / Tuckshop", zh: "学校小卖部", note: "大部分州叫 canteen，昆士兰叫 tuckshop。可以网上订 lunch order。", ex: "Can I get a lunch order from the canteen?" }
  ],
  tip: { title: "和老师沟通的小技巧", body: "澳洲学校很重视家校沟通，大部分学校用 app 或邮件联系。请假要提前说明原因（sick / appointment / family reasons）。老师说 She's a bit quiet 不是批评，是提醒多鼓励孩子开口。家长会叫 parent-teacher interview，每个时段 10–15 分钟，可以提前准备问题。" },
  quiz: [
    { ctx: "放学见到老师，想问孩子表现。", say: "", opts: ["How's Mia going in class?", "How's Mia going to class?", "Mia is how?"], a: 0, why: "How's + 人 + going in class? 问表现。" },
    { ctx: "孩子明天要请病假，你给老师发消息。", say: "", opts: ["Hi Mr Taylor, Mia will be away tomorrow. She's sick.", "Mia no come tomorrow.", "Tomorrow Mia is away go."], a: 0, why: "will be away = 请假不来。说明原因更好。" },
    { ctx: "老师说跟前台说一声就行，这是什么意思？", say: "Just let the front office know.", opts: ["告诉学校前台办公室", "让前门开着", "知道办公室在前面"], a: 0, why: "let someone know = 通知某人。" },
    { ctx: "老师提醒孩子要带帽子。", say: "Remember, no hat, no play.", opts: ["没帽子就不能在户外玩", "不许戴帽子玩", "帽子不是玩具"], a: 0, why: "澳洲学校防晒规定。" },
    { ctx: "你想问孩子外出参观要带什么。", say: "", opts: ["What does she need for the excursion?", "What she need for excursion?", "Excursion bring what?"], a: 0, why: "What does she need for...? 注意 does。" }
  ]
},
{
  id: "u7", n: 7, level: "A2", icon: "bus", color: "#2563EB",
  title: "交通和问路", titleEn: "Getting around",
  goal: "问路、坐公交火车、说明位置",
  dialogue: {
    title: "去火车站", scene: "你在街上问路去 Central 火车站。",
    roles: { A: "路人", B: "你" },
    lines: [
      { r: "B", en: "Excuse me, how do I get to Central Station?", zh: "打扰一下，去 Central 火车站怎么走？" },
      { r: "A", en: "Go straight down this street and turn left at the lights.", zh: "沿这条街直走，到红绿灯左转。" },
      { r: "B", en: "Is it far from here?", zh: "离这儿远吗？" },
      { r: "A", en: "Nah, it's about a ten-minute walk.", zh: "不远，走路大概十分钟。" },
      { r: "B", en: "Can I get a bus there?", zh: "能坐公交去吗？" },
      { r: "A", en: "Yep, the bus stops just over the road. Don't forget to tap on.", zh: "能，车站就在马路对面。别忘了上车拍卡。" },
      { r: "B", en: "Do I need to tap off too?", zh: "下车也要拍卡吗？" },
      { r: "A", en: "Yeah, or you'll be charged the full fare.", zh: "要，不然会扣全程车费。" },
      { r: "B", en: "Thanks so much for your help.", zh: "非常感谢你的帮助。" }
    ]
  },
  chunks: [
    { en: "How do I get to Central Station?", zh: "去 Central 站怎么走？", note: "问路万能句：How do I get to + 地点?" },
    { en: "Turn left at the lights.", zh: "到红绿灯左转。", note: "the lights = traffic lights（红绿灯）。" },
    { en: "It's about a ten-minute walk.", zh: "走路大概十分钟。", note: "a + 数字-minute + walk/drive。" },
    { en: "It's just over the road.", zh: "就在马路对面。", note: "over the road = across the street。" },
    { en: "Don't forget to tap on.", zh: "别忘了上车拍卡。", note: "tap on 上车拍卡，tap off 下车拍卡。" },
    { en: "Which platform does it leave from?", zh: "从哪个站台发车？", note: "坐火车必问。" }
  ],
  patterns: [
    { p: "How do I get to ___?", zh: "去___怎么走？", slots: [["the library", "图书馆"], ["the hospital", "医院"], ["the shopping centre", "购物中心"]] },
    { p: "Turn ___ at the ___.", zh: "在___处___转。", slots: [["left / roundabout", "环岛 / 左"], ["right / corner", "拐角 / 右"], ["right / second street", "第二个路口 / 右"]] },
    { p: "Does this bus go to ___?", zh: "这趟车去___吗？", slots: [["the city", "市中心"], ["the airport", "机场"], ["Chatswood", "Chatswood"]] }
  ],
  words: [
    { en: "traffic lights", ipa: "ˈtræfɪk laɪts", zh: "红绿灯", ex: "Stop at the traffic lights.", exZh: "在红绿灯停。", tip: "口语直接说 the lights。" },
    { en: "roundabout", ipa: "ˈraʊndəbaʊt", zh: "环岛", ex: "Take the second exit at the roundabout.", exZh: "在环岛走第二个出口。", tip: "round(圆)+about(周围)。澳洲环岛很多，顺时针行驶，让右边来车。" },
    { en: "platform", ipa: "ˈplætfɔːm", zh: "站台", ex: "The train leaves from platform 3.", exZh: "火车从 3 号站台出发。", tip: "plat(平)+form(形) = 平台。" },
    { en: "fare", ipa: "feə", zh: "车费", ex: "The fare is cheaper off-peak.", exZh: "非高峰时段车费更便宜。", tip: "和 fair 同音。off-peak 非高峰。" },
    { en: "timetable", ipa: "ˈtaɪmteɪbəl", zh: "时刻表", ex: "Check the timetable online.", exZh: "上网查时刻表。", tip: "time(时间)+table(表) 字面可记。美国叫 schedule。" },
    { en: "footpath", ipa: "ˈfʊtpɑːθ", zh: "人行道", ex: "Don't ride your bike on the footpath.", exZh: "别在人行道上骑车。", tip: "foot(脚)+path(路)。美国叫 sidewalk。" },
    { en: "intersection", ipa: "ˌɪntəˈsekʃən", zh: "十字路口", ex: "Turn right at the next intersection.", exZh: "下个路口右转。", tip: "inter(相互)+section(切开) → 两条路互相切开的地方。" },
    { en: "stop", ipa: "stɒp", zh: "车站；停", ex: "This is my stop.", exZh: "我在这站下。", tip: "bus stop 公交站。下车前按 Stop 按钮或拉铃。" }
  ],
  aussie: [
    { en: "Servo", zh: "加油站（service station）", note: "澳洲 servo 也卖零食和咖啡。", ex: "I'll fill up at the servo." },
    { en: "Rego", zh: "车辆注册（registration）", note: "澳洲车必须有 rego，到期要续。", ex: "My rego's due next month." }
  ],
  tip: { title: "各城市交通卡不一样", body: "悉尼用 Opal，墨尔本用 Myki，布里斯班用 go card，阿德莱德用 Metrocard，珀斯用 SmartRider。很多城市也能直接用银行卡或手机拍卡。上下车都要 tap on / tap off，忘了下车拍卡通常会被扣最高车费。澳洲靠左行驶，过马路先看右边！" },
  quiz: [
    { ctx: "你想去图书馆，问路人。", say: "", opts: ["Excuse me, how do I get to the library?", "Where library go?", "Library, how?"], a: 0, why: "How do I get to + 地点。" },
    { ctx: "路人说 It's just over the road，图书馆在哪？", say: "It's just over the road.", opts: ["马路对面", "路上方的天桥", "过了这条路很远"], a: 0, why: "over the road = 马路对面。" },
    { ctx: "下公交车时你应该？", say: "", opts: ["Tap off with my card.", "Tap on again.", "Do nothing."], a: 0, why: "下车 tap off，否则扣全程票价。" },
    { ctx: "你想确认这辆公交是否去机场。", say: "", opts: ["Does this bus go to the airport?", "This bus airport?", "Is bus go to airport?"], a: 0, why: "Does this bus go to...?" },
    { ctx: "朋友说先去 servo，他要去哪？", say: "Let's stop at the servo first.", opts: ["加油站", "服务员那里", "超市"], a: 0, why: "servo = service station 加油站。" }
  ]
},
{
  id: "u8", n: 8, level: "A2", icon: "home", color: "#0F9D8A",
  title: "租房和报修", titleEn: "Renting & repairs",
  goal: "跟房东/中介说明问题、约维修时间",
  dialogue: {
    title: "热水坏了", scene: "家里没热水了，你打电话给物业经理（property manager）。",
    roles: { A: "物业经理", B: "你" },
    lines: [
      { r: "B", en: "Hi, it's Lei from unit 4. I'm calling about a problem in the unit.", zh: "你好，我是 4 号公寓的 Lei，打电话说一下屋里的问题。" },
      { r: "A", en: "Hi Lei. What's the problem?", zh: "Lei 你好，什么问题？" },
      { r: "B", en: "The hot water isn't working. It's been cold since Sunday.", zh: "热水不工作了，从周日开始就是冷的。" },
      { r: "A", en: "Oh no, sorry about that. I'll send a plumber out.", zh: "哎呀，抱歉。我派个水管工过去。" },
      { r: "B", en: "Thanks. When can they come?", zh: "谢谢。他们什么时候能来？" },
      { r: "A", en: "Would tomorrow between nine and twelve work for you?", zh: "明天 9 点到 12 点之间你方便吗？" },
      { r: "B", en: "That works. Could they call me before they come?", zh: "可以。他们来之前能给我打个电话吗？" },
      { r: "A", en: "Sure, I'll pass on your number.", zh: "好的，我把你的号码给他们。" },
      { r: "B", en: "Also, the kitchen tap is leaking. Could they have a look at that too?", zh: "还有，厨房水龙头漏水，他们能顺便看看吗？" }
    ]
  },
  chunks: [
    { en: "I'm calling about a problem in the unit.", zh: "我打电话说一下屋里的问题。", note: "澳洲 unit = 公寓（apartment）。" },
    { en: "The hot water isn't working.", zh: "热水坏了。", note: "... isn't working 是描述故障的万能句。" },
    { en: "It's been cold since Sunday.", zh: "从周日起一直是冷的。", note: "It's been + 状态 + since + 时间。" },
    { en: "Would tomorrow work for you?", zh: "明天你方便吗？", note: "约时间常用。回答 That works / That doesn't work for me。" },
    { en: "That works.", zh: "可以，没问题。", note: "约时间时的“行”。" },
    { en: "Could they have a look at the tap?", zh: "他们能看看水龙头吗？", note: "have a look at = 检查一下。" }
  ],
  patterns: [
    { p: "The ___ isn't working.", zh: "___坏了。", slots: [["air con", "空调"], ["heater", "暖气"], ["oven", "烤箱"]] },
    { p: "The ___ is leaking.", zh: "___漏水。", slots: [["kitchen tap", "厨房水龙头"], ["roof", "屋顶"], ["toilet", "马桶"]] },
    { p: "Could they come ___?", zh: "他们能___来吗？", slots: [["tomorrow morning", "明天上午"], ["after three", "三点以后"], ["on Saturday", "周六"]] }
  ],
  words: [
    { en: "rent", ipa: "rent", zh: "租金；租", ex: "The rent is due on Friday.", exZh: "周五交房租。", tip: "澳洲房租按周算（per week），广告写 $550 pw。" },
    { en: "bond", ipa: "bɒnd", zh: "押金", ex: "The bond is four weeks' rent.", exZh: "押金是四周房租。", tip: "bond = 纽带/保证。押金交给州政府机构保管，搬走时退。" },
    { en: "lease", ipa: "liːs", zh: "租约", ex: "I signed a 12-month lease.", exZh: "我签了 12 个月的租约。", tip: "读“利斯”。break the lease = 提前解约（可能要赔钱）。" },
    { en: "landlord", ipa: "ˈlændlɔːd", zh: "房东", ex: "The landlord lives overseas.", exZh: "房东住在海外。", tip: "land(土地)+lord(主人)。一般通过中介沟通。" },
    { en: "inspection", ipa: "ɪnˈspekʃən", zh: "看房；检查", ex: "There's an inspection on Saturday.", exZh: "周六有看房/房屋检查。", tip: "in(进)+spect(看) = 进去看。routine inspection 定期房屋检查。" },
    { en: "plumber", ipa: "ˈplʌmə", zh: "水管工", ex: "We need a plumber.", exZh: "我们需要水管工。", tip: "b 不发音！读 PLUM-er。" },
    { en: "repair", ipa: "rəˈpeə", zh: "修理", ex: "When will they repair the heater?", exZh: "他们什么时候修暖气？", tip: "re(再)+pair(配好) = 重新弄好。urgent repairs 紧急维修。" },
    { en: "leaking", ipa: "ˈliːkɪŋ", zh: "漏水的", ex: "The tap is leaking.", exZh: "水龙头漏水。", tip: "leak 漏 → 想象“哩哩啦啦”漏水声。" }
  ],
  aussie: [
    { en: "Air con", zh: "空调（air conditioner）", note: "澳洲人说 air con 或 aircon。split system 是分体空调。", ex: "Can you turn the air con on?" },
    { en: "Unit", zh: "公寓", note: "澳洲叫 unit 或 apartment，美国叫 apartment。townhouse 是联排别墅。", ex: "I live in a two-bedroom unit." }
  ],
  tip: { title: "租房维修：先打电话，再写邮件留证据", body: "热水、煤气泄漏、水管爆裂、断电等属于 urgent repairs，中介/房东必须尽快处理。打完电话最好再发一封邮件写清楚问题和时间（keep a record）。押金（bond）由州政府机构保管，退房前拍照留存房屋状态。" },
  quiz: [
    { ctx: "空调坏了，你打电话给中介。", say: "What's the problem?", opts: ["The air con isn't working.", "The air con is not work.", "Air con broken is."], a: 0, why: "... isn't working 描述故障。" },
    { ctx: "中介问明天上午维修行不行，你可以。", say: "Would tomorrow morning work for you?", opts: ["Yes, that works.", "Yes, it's working.", "Yes, I work tomorrow."], a: 0, why: "That works = 这个时间可以。" },
    { ctx: "你想让维修工顺便看看漏水的马桶。", say: "", opts: ["Could they have a look at the toilet too?", "Could they look the toilet also?", "Toilet see too?"], a: 0, why: "have a look at... too。" },
    { ctx: "看房广告写 $520 pw，这是什么意思？", say: "", opts: ["每周 520 澳元", "每月 520 澳元", "一共 520 澳元"], a: 0, why: "pw = per week，澳洲房租按周算。" },
    { ctx: "搬走前想问押金什么时候退。", say: "", opts: ["When will I get my bond back?", "When bond come back me?", "Give me bond money."], a: 0, why: "get my bond back = 拿回押金。" }
  ]
},
{
  id: "u9", n: 9, level: "A2", icon: "work", color: "#475569",
  title: "上班和同事沟通", titleEn: "At work",
  goal: "请假、说迟到、请人帮忙、聊周末",
  dialogue: {
    title: "周一早上", scene: "周一上班，你跟经理寒暄，然后想换周五的班。",
    roles: { A: "经理", B: "你" },
    lines: [
      { r: "A", en: "Morning! How was your weekend?", zh: "早！周末过得怎么样？" },
      { r: "B", en: "Pretty good, thanks. I went to the beach with my family. How about you?", zh: "挺好的，谢谢。我和家人去了海边。你呢？" },
      { r: "A", en: "Not bad. Just had a barbie with some mates.", zh: "还行，就是和几个朋友烧烤。" },
      { r: "B", en: "Sounds great. Hey, could I ask you a favour?", zh: "听起来不错。对了，能请你帮个忙吗？" },
      { r: "A", en: "Sure, what's up?", zh: "当然，什么事？" },
      { r: "B", en: "Could I swap my shift on Friday? I've got an appointment.", zh: "我周五能换个班吗？我有个预约。" },
      { r: "A", en: "Should be fine. Just check with Tom and update the roster.", zh: "应该没问题。问一下 Tom，然后更新排班表。" },
      { r: "B", en: "Will do. And I might be ten minutes late tomorrow. There's trackwork on my line.", zh: "好的。另外我明天可能晚到十分钟，我坐的线路在修轨道。" },
      { r: "A", en: "No dramas. Thanks for letting me know.", zh: "没事。谢谢你提前告诉我。" }
    ]
  },
  chunks: [
    { en: "How was your weekend?", zh: "周末过得怎么样？", note: "周一必聊话题。回答一句 + How about you?" },
    { en: "Could I ask you a favour?", zh: "能请你帮个忙吗？", note: "请别人帮忙前的礼貌开场。" },
    { en: "What's up?", zh: "什么事？", note: "这里不是“最近怎样”，而是“有啥事”。" },
    { en: "Could I swap my shift on Friday?", zh: "我周五能换班吗？", note: "swap = 交换。shift = 班次。" },
    { en: "I might be ten minutes late.", zh: "我可能晚到十分钟。", note: "提前通知迟到非常重要。" },
    { en: "Thanks for letting me know.", zh: "谢谢你告诉我。", note: "收到通知时的礼貌回复。" }
  ],
  patterns: [
    { p: "Could I ___ on Friday?", zh: "我周五能___吗？", slots: [["take the day off", "请一天假"], ["finish early", "早下班"], ["start a bit later", "晚点开始"]] },
    { p: "I'm running ___ late.", zh: "我会晚到___。", slots: [["five minutes", "五分钟"], ["a bit", "一会儿"], ["about half an hour", "大约半小时"]] },
    { p: "Could you give me a hand with ___?", zh: "你能帮我___吗？", slots: [["these boxes", "搬这些箱子"], ["the computer", "弄一下电脑"], ["this order", "处理这个订单"]] }
  ],
  words: [
    { en: "shift", ipa: "ʃɪft", zh: "班次", ex: "I'm on the morning shift.", exZh: "我上早班。", tip: "shift 本义“转移”，轮流换人 = 轮班。" },
    { en: "roster", ipa: "ˈrɒstə", zh: "排班表", ex: "The new roster is out.", exZh: "新排班表出来了。", tip: "澳洲餐饮零售都说 roster，每周更新。" },
    { en: "payslip", ipa: "ˈpeɪslɪp", zh: "工资单", ex: "Check your payslip every week.", exZh: "每周检查工资单。", tip: "pay(工资)+slip(小纸条)。" },
    { en: "sick leave", ipa: "ˈsɪk liːv", zh: "病假", ex: "I'm taking sick leave today.", exZh: "我今天请病假。", tip: "leave 名词 = 假期。annual leave 年假。" },
    { en: "annual leave", ipa: "ˈænjuəl liːv", zh: "年假", ex: "I've got two weeks of annual leave.", exZh: "我有两周年假。", tip: "annual = 每年的（anniversary 周年同源）。" },
    { en: "super", ipa: "ˈsuːpə", zh: "养老金（superannuation）", ex: "Your employer pays your super.", exZh: "雇主帮你交养老金。", tip: "superannuation 太长，大家都说 super。" },
    { en: "colleague", ipa: "ˈkɒliːɡ", zh: "同事", ex: "My colleagues are friendly.", exZh: "我的同事都很友好。", tip: "col(一起)+league(联盟)。口语常说 workmate。" },
    { en: "trackwork", ipa: "ˈtrækwɜːk", zh: "铁轨维修（停运）", ex: "There's trackwork this weekend.", exZh: "这周末铁路检修。", tip: "track(轨道)+work(施工)。通常有 replacement buses 替代巴士。" }
  ],
  aussie: [
    { en: "Smoko", zh: "工间休息", note: "原意是抽烟休息，现在泛指工间小憩、喝茶吃点心。", ex: "Let's have smoko at ten." },
    { en: "No dramas", zh: "没问题；没关系", note: "和 no worries 一样，更随意。", ex: "— Sorry I'm late. — No dramas." }
  ],
  tip: { title: "职场权益关键词", body: "工资单（payslip）上要看到工时、税前工资、扣税和 super。雇主交的养老金比例从 2025 年 7 月起是工资的 12%。不确定工资是否合规，可以查 Fair Work Ombudsman（公平工作监察署）。请病假一般要提前通知，有些公司要医生证明（medical certificate）。" },
  quiz: [
    { ctx: "周一同事问你周末怎么样。", say: "How was your weekend?", opts: ["Pretty good, thanks. How about you?", "It was Saturday and Sunday.", "I don't have weekend."], a: 0, why: "简单回答 + 反问。" },
    { ctx: "你需要同事帮你搬箱子。", say: "", opts: ["Could you give me a hand with these boxes?", "Give me your hand.", "Help box me."], a: 0, why: "give me a hand with... = 帮我……。" },
    { ctx: "火车晚点，你要告诉经理会迟到。", say: "", opts: ["Sorry, I'm running about ten minutes late.", "Sorry, I'm running ten minutes.", "Late me ten."], a: 0, why: "I'm running + 时间 + late。" },
    { ctx: "经理说 What's up?，意思是？", say: "What's up?", opts: ["什么事？", "往上看", "你起床了吗"], a: 0, why: "这里是问你有什么事。" },
    { ctx: "同事说 Let's have smoko，他是想？", say: "Let's have smoko.", opts: ["休息一下喝茶吃东西", "一起抽烟一定要", "去看烟花"], a: 0, why: "smoko = 工间休息。" }
  ]
},
{
  id: "u10", n: 10, level: "A2", icon: "bbq", color: "#EA580C",
  title: "邻居闲聊和做客", titleEn: "BBQ with the neighbours",
  goal: "聊天气、邀请和接受邀请、做客礼仪",
  dialogue: {
    title: "周末烧烤邀请", scene: "邻居在门口跟你聊天气，然后邀请你周六来烧烤。",
    roles: { A: "邻居 Dave", B: "你" },
    lines: [
      { r: "A", en: "Lovely day, isn't it?", zh: "天气真好，是吧？" },
      { r: "B", en: "Yeah, beautiful. Much nicer than last week.", zh: "是啊，太好了。比上周好多了。" },
      { r: "A", en: "We're having a barbie on Saturday arvo. Would you like to come?", zh: "我们周六下午搞烧烤，你想来吗？" },
      { r: "B", en: "I'd love to, thanks! What should I bring?", zh: "很乐意，谢谢！我该带点什么？" },
      { r: "A", en: "Just bring a plate if you like, and BYO drinks.", zh: "想带的话带一道菜，饮料自带。" },
      { r: "B", en: "No worries. What time should we come?", zh: "没问题。我们几点过来？" },
      { r: "A", en: "Any time after three. It's pretty casual.", zh: "三点以后都行，很随意的。" },
      { r: "B", en: "Sounds great. See you Saturday!", zh: "太好了，周六见！" }
    ]
  },
  chunks: [
    { en: "Lovely day, isn't it?", zh: "天气真好，是吧？", note: "天气是最安全的闲聊开场。回答 Yeah, beautiful." },
    { en: "Would you like to come?", zh: "你想来吗？", note: "邀请别人用 Would you like to...?" },
    { en: "I'd love to, thanks!", zh: "很乐意，谢谢！", note: "接受邀请。拒绝：I'd love to, but I'm working." },
    { en: "What should I bring?", zh: "我该带什么？", note: "澳洲聚会客人常主动问。" },
    { en: "Just bring a plate.", zh: "带一道菜就行。", note: "bring a plate 不是带空盘子！是带一盘吃的来分享。" },
    { en: "Sounds great.", zh: "听起来不错。", note: "回应任何好提议都能用。" }
  ],
  patterns: [
    { p: "Would you like to ___?", zh: "你想___吗？", slots: [["come over for dinner", "来吃晚饭"], ["join us", "加入我们"], ["have a cuppa", "喝杯茶"]] },
    { p: "I'd love to, but ___.", zh: "我很想去，但是___。", slots: [["I'm working", "我要上班"], ["I've got plans", "我有安排了"], ["I'm a bit crook", "我有点不舒服"]] },
    { p: "What time should we ___?", zh: "我们几点___？", slots: [["come", "来"], ["meet", "见面"], ["head off", "出发"]] }
  ],
  words: [
    { en: "invite", ipa: "ɪnˈvaɪt", zh: "邀请", ex: "Thanks for the invite!", exZh: "谢谢邀请！", tip: "口语里 invite 也当名词用：Thanks for the invite." },
    { en: "guest", ipa: "ɡest", zh: "客人", ex: "We've got guests tonight.", exZh: "我们今晚有客人。", tip: "u 不发音，读 gest。" },
    { en: "host", ipa: "həʊst", zh: "主人", ex: "Bring a gift for the host.", exZh: "给主人带个小礼物。", tip: "host 主人 / guest 客人，成对记。" },
    { en: "weather", ipa: "ˈweðə", zh: "天气", ex: "The weather's been crazy lately.", exZh: "最近天气好怪。", tip: "和 whether 同音。澳洲人很爱聊天气。" },
    { en: "forecast", ipa: "ˈfɔːkɑːst", zh: "天气预报", ex: "The forecast says rain.", exZh: "预报说要下雨。", tip: "fore(前)+cast(投) = 提前投射 → 预报。" },
    { en: "snag", ipa: "snæɡ", zh: "香肠（烧烤用）", ex: "Snags are on the barbie.", exZh: "香肠在烤架上了。", tip: "澳洲俚语。选举日的 democracy sausage 就是面包夹 snag。" },
    { en: "dessert", ipa: "dəˈzɜːt", zh: "甜点", ex: "I'll bring dessert.", exZh: "我带甜点。", tip: "dessert 两个 s 甜点（吃两份），desert 一个 s 沙漠。" },
    { en: "casual", ipa: "ˈkæʒuəl", zh: "随意的", ex: "It's a casual party.", exZh: "是个随意的聚会。", tip: "casual 还指“临时工”：I work casual." }
  ],
  aussie: [
    { en: "Barbie", zh: "烧烤（barbecue）", note: "throw some snags on the barbie = 烤点香肠。不是芭比娃娃。", ex: "Come over for a barbie!" },
    { en: "BYO", zh: "自带（酒水）", note: "Bring Your Own。餐厅写 BYO 表示可以自带酒，可能收开瓶费（corkage）。", ex: "It's BYO, so grab some drinks." }
  ],
  tip: { title: "去澳洲人家做客的礼仪", body: "被邀请时问 What should I bring?；对方说 bring a plate 就带一道菜分享，BYO 就自带饮料。按约定时间或稍晚 10 分钟到都可以。离开时说 Thanks for having us!，第二天发条消息再谢一次会给人留下好印象。" },
  quiz: [
    { ctx: "邻居说 Lovely day, isn't it?", say: "Lovely day, isn't it?", opts: ["Yeah, beautiful!", "No, it is a day.", "Yes, it is lovely isn't."], a: 0, why: "附和对方：Yeah, beautiful / Yeah, gorgeous." },
    { ctx: "邻居邀请你烧烤，但你周六要上班。", say: "Would you like to come to our barbie?", opts: ["I'd love to, but I'm working on Saturday.", "No, I don't like.", "I'm not come."], a: 0, why: "先表示想去，再说原因，拒绝也礼貌。" },
    { ctx: "主人说 Just bring a plate，你应该带？", say: "Just bring a plate.", opts: ["一道菜，大家分享", "一个空盘子", "什么都不用带"], a: 0, why: "bring a plate = 带一盘吃的。" },
    { ctx: "聚会结束要离开，你想感谢主人。", say: "", opts: ["Thanks for having us!", "Thanks for eating us!", "Bye, food good."], a: 0, why: "Thanks for having us/me = 谢谢款待。" },
    { ctx: "你想邀请同事来家里喝杯茶。", say: "", opts: ["Would you like to come over for a cuppa?", "You come my house drink.", "Would you like come drink tea house?"], a: 0, why: "Would you like to come over for...? cuppa = 一杯茶。" }
  ]
}
];
