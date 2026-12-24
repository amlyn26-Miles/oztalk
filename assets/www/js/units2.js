/* OzTalk 第二、三阶段课程（第 11–24 单元） */
UNITS.forEach(function (u) { u.stage = 1; });
UNITS.push(
{
  id: "u11", n: 11, stage: 2, level: "A2", icon: "bank", color: "#0F766E",
  title: "银行开户和转账", titleEn: "At the bank",
  goal: "开银行账户、问手续费、转账、处理银行卡问题",
  dialogue: {
    title: "开一个日常账户", scene: "你去银行网点开一个日常用的账户。",
    roles: { A: "银行职员", B: "你" },
    lines: [
      { r: "A", en: "Hi, how can I help you today?", zh: "您好，今天有什么可以帮您？" },
      { r: "B", en: "Hi, I'd like to open an everyday account, please.", zh: "您好，我想开一个日常账户。" },
      { r: "A", en: "Sure. Have you got some ID with you? A passport and a driver's licence is fine.", zh: "好的。您带证件了吗？护照加驾照就可以。" },
      { r: "B", en: "Yes, here's my passport. Are there any monthly fees?", zh: "带了，这是我的护照。有月费吗？" },
      { r: "A", en: "No monthly fees if you deposit at least a thousand dollars a month.", zh: "每月存入至少一千块就没有月费。" },
      { r: "B", en: "That's fine. My pay goes in every fortnight.", zh: "没问题，我的工资每两周进账一次。" },
      { r: "A", en: "Great. Your card will arrive in the mail in about five working days.", zh: "好的。您的卡大约五个工作日后寄到。" },
      { r: "B", en: "Can I set up PayID as well?", zh: "我也能设置 PayID 吗？" },
      { r: "A", en: "Yep, you can do that in the app with your mobile number.", zh: "可以，在 app 里用您的手机号设置就行。" }
    ]
  },
  chunks: [
    { en: "I'd like to open an account.", zh: "我想开个账户。", note: "everyday account 日常账户，savings account 储蓄账户。" },
    { en: "Are there any monthly fees?", zh: "有月费吗？", note: "开户必问。还可以问 Are there any ATM fees?" },
    { en: "My pay goes in every fortnight.", zh: "我的工资每两周到账。", note: "澳洲很多工作按 fortnight（两周）发工资。" },
    { en: "Can I set up PayID?", zh: "我能设置 PayID 吗？", note: "PayID 用手机号或邮箱收款，Osko 转账几乎实时到账。" },
    { en: "I think my card's been stolen.", zh: "我的卡好像被偷了。", note: "立刻打银行电话或在 app 里锁卡（lock card）。" },
    { en: "There's a transaction I don't recognise.", zh: "有一笔我不认识的交易。", note: "发现可疑扣款时这样说，银行会帮你调查（dispute）。" }
  ],
  patterns: [
    { p: "I'd like to ___, please.", zh: "我想___。", slots: [["transfer some money", "转一笔钱"], ["close my account", "销户"], ["order a new card", "补办一张卡"]] },
    { p: "Is there a fee for ___?", zh: "___要收费吗？", slots: [["international transfers", "国际汇款"], ["using other ATMs", "用其他银行的 ATM"], ["paper statements", "纸质对账单"]] },
    { p: "How long does it take to ___?", zh: "___要多久？", slots: [["get a new card", "拿到新卡"], ["clear a cheque", "支票到账"], ["process a refund", "处理退款"]] }
  ],
  words: [
    { en: "deposit", ipa: "dəˈpɒzɪt", zh: "存款；存入", ex: "I'd like to deposit some cash.", exZh: "我想存点现金。", tip: "de(下)+posit(放) = 把钱放下 → 存入。也指“定金”。" },
    { en: "withdraw", ipa: "wɪðˈdrɔː", zh: "取款", ex: "I need to withdraw fifty dollars.", exZh: "我要取 50 块。", tip: "with(向后)+draw(拉) = 把钱拉回来 → 取钱。" },
    { en: "statement", ipa: "ˈsteɪtmənt", zh: "对账单", ex: "You can download your statement in the app.", exZh: "对账单可以在 app 里下载。", tip: "state(陈述) → 把账户情况陈述出来。" },
    { en: "interest", ipa: "ˈɪntrəst", zh: "利息", ex: "This account pays 4% interest.", exZh: "这个账户有 4% 的利息。", tip: "interest 也有“兴趣”的意思：钱对利息最有兴趣。" },
    { en: "fortnight", ipa: "ˈfɔːtnaɪt", zh: "两周", ex: "I get paid every fortnight.", exZh: "我两周发一次工资。", tip: "fourteen nights 的缩写 → 14 天。澳洲超常用。" },
    { en: "ID", ipa: "ˌaɪ ˈdiː", zh: "身份证件", ex: "Can I see some photo ID?", exZh: "能看下带照片的证件吗？", tip: "identification 的缩写。银行开户要凑够 100 分证件（100 point check）。" },
    { en: "scam", ipa: "skæm", zh: "诈骗", ex: "Banks will never ask for your PIN. It's a scam.", exZh: "银行绝不会问你密码，那是诈骗。", tip: "短信让你点链接“验证账户”的几乎都是 scam。" },
    { en: "overdrawn", ipa: "ˌəʊvəˈdrɔːn", zh: "透支的", ex: "My account is overdrawn.", exZh: "我的账户透支了。", tip: "over(超过)+drawn(取) = 取超了。" }
  ],
  aussie: [
    { en: "EFTPOS", zh: "刷卡机；借记卡支付", note: "读 EFF-tpos。商店问 EFTPOS or credit? 就是借记还是信用。", ex: "Can I pay on EFTPOS?" },
    { en: "Cash out", zh: "刷卡时取现金", note: "超市结账可以要求 cash out，从借记卡里取现金，通常免费。", ex: "Any cash out? — No, thanks." }
  ],
  tip: { title: "开户证件和防骗", body: "澳洲银行开户要做身份验证（100 point check），常用护照、驾照、Medicare 卡等组合。刚到澳洲 6 周内开户通常只要护照。牢记：银行、ATO（税务局）、myGov 都不会发短信让你点链接或报密码。可疑来电可以挂掉，再打官网上的电话核实。" },
  quiz: [
    { ctx: "你走进银行，想开一个日常账户。", say: "How can I help you today?", opts: ["I'd like to open an everyday account, please.", "I want bank.", "Open me account."], a: 0, why: "I'd like to + 动词，礼貌说明来意。" },
    { ctx: "你想知道账户有没有月费。", say: "", opts: ["Are there any monthly fees?", "How many fee is month?", "Is monthly money?"], a: 0, why: "Are there any + 名词复数？问是否有。" },
    { ctx: "你发现账单上有一笔陌生的扣款。", say: "", opts: ["There's a transaction I don't recognise.", "Someone eat my money.", "I don't know this bank."], a: 0, why: "transaction 交易；recognise 认出（澳洲拼写 -ise）。" },
    { ctx: "你收到一条短信：“Your account has been frozen. Click the link to verify.” 你会怎么做、怎么说？", say: "", opts: ["I won't click it. I'll call the bank on the number on my card.", "I'll click the link and enter my password.", "I'll reply and ask them to unfreeze it."], a: 0, why: "这是典型的 scam（诈骗）。银行不会让你点链接验证，要打银行卡背面的官方电话核实。" },
    { ctx: "超市收银员问 Any cash out?，你不需要。", say: "Any cash out?", opts: ["No, thanks.", "Yes, cash out the door.", "I'm out of cash."], a: 0, why: "cash out 是刷卡顺便取现金。不要就说 No, thanks。" }
  ]
},
{
  id: "u12", n: 12, stage: 2, level: "A2", icon: "pill", color: "#DB2777",
  title: "药房买药", titleEn: "At the chemist",
  goal: "描述症状买非处方药、取处方药、问用法和副作用",
  dialogue: {
    title: "感冒去药房", scene: "你感冒了，去药房请药剂师推荐药。",
    roles: { A: "药剂师", B: "你" },
    lines: [
      { r: "A", en: "Hi there. What can I do for you?", zh: "你好，需要什么？" },
      { r: "B", en: "I've got a blocked nose and a really sore throat. What would you recommend?", zh: "我鼻塞，嗓子很疼。你推荐什么？" },
      { r: "A", en: "How long have you had it?", zh: "这样多久了？" },
      { r: "B", en: "About three days. I don't have a fever.", zh: "大概三天了，不发烧。" },
      { r: "A", en: "Are you taking any other medication at the moment?", zh: "你现在在吃别的药吗？" },
      { r: "B", en: "No, nothing. Will this make me drowsy?", zh: "没有。这个药会让人犯困吗？" },
      { r: "A", en: "The night tablets might, so don't drive after taking them.", zh: "夜用片可能会，吃了别开车。" },
      { r: "B", en: "Okay. How many should I take?", zh: "好的。我该吃几片？" },
      { r: "A", en: "Two tablets every four to six hours. No more than eight a day.", zh: "每四到六小时两片，一天不超过八片。" }
    ]
  },
  chunks: [
    { en: "What would you recommend?", zh: "你推荐什么？", note: "在药房、餐厅、商店都能用。" },
    { en: "I've got a blocked nose.", zh: "我鼻塞。", note: "runny nose 流鼻涕，blocked nose 鼻塞。" },
    { en: "Are you taking any other medication?", zh: "你在吃别的药吗？", note: "药剂师必问，要如实说。" },
    { en: "Will this make me drowsy?", zh: "这会让我犯困吗？", note: "drowsy = 犯困。要开车上班的人一定问。" },
    { en: "How many should I take?", zh: "我该吃几片？", note: "也可以问 How often should I take it?（多久吃一次）" },
    { en: "I'm here to pick up a prescription.", zh: "我来取处方药。", note: "把 script 交给柜台，等叫名字。" }
  ],
  patterns: [
    { p: "Do you have anything for ___?", zh: "有治___的药吗？", slots: [["a headache", "头疼"], ["hay fever", "花粉症"], ["an upset stomach", "肠胃不适"]] },
    { p: "Is it safe to take this ___?", zh: "___吃这个安全吗？", slots: [["while pregnant", "怀孕时"], ["with alcohol", "喝酒时"], ["with food", "随餐"]] },
    { p: "Should I take it ___?", zh: "我应该___吃吗？", slots: [["before meals", "饭前"], ["at night", "晚上"], ["with water", "用水送服"]] }
  ],
  words: [
    { en: "pharmacist", ipa: "ˈfɑːməsɪst", zh: "药剂师", ex: "Ask the pharmacist for advice.", exZh: "问问药剂师的建议。", tip: "pharmacy 药房 + -ist（人）。澳洲药剂师可以给很多小病的建议。" },
    { en: "tablet", ipa: "ˈtæblət", zh: "药片", ex: "Take one tablet twice a day.", exZh: "一天两次，每次一片。", tip: "也说 pill。capsule 是胶囊。" },
    { en: "dose", ipa: "dəʊs", zh: "剂量", ex: "Don't take more than the recommended dose.", exZh: "不要超过推荐剂量。", tip: "overdose = 过量。" },
    { en: "drowsy", ipa: "ˈdraʊzi", zh: "困倦的", ex: "This may cause drowsiness.", exZh: "这可能引起嗜睡。", tip: "drowse 打瞌睡 → drowsy。药盒上常见警示。" },
    { en: "allergy", ipa: "ˈælədʒi", zh: "过敏", ex: "Do you have any allergies?", exZh: "你有什么过敏吗？", tip: "读 AL-er-jee，重音在前。hay fever 花粉过敏。" },
    { en: "over the counter", ipa: "ˌəʊvə ðə ˈkaʊntə", zh: "非处方的", ex: "You can buy it over the counter.", exZh: "这个不用处方就能买。", tip: "越过柜台直接买到 → 非处方。" },
    { en: "generic", ipa: "dʒəˈnerɪk", zh: "仿制药；通用名药", ex: "Would you like the generic brand? It's cheaper.", exZh: "要仿制品牌吗？更便宜。", tip: "成分一样，价格更低。药剂师常会问。" },
    { en: "side effect", ipa: "ˈsaɪd ɪˌfekt", zh: "副作用", ex: "Are there any side effects?", exZh: "有副作用吗？", tip: "side(侧面)+effect(效果)。" }
  ],
  aussie: [
    { en: "Panadol", zh: "扑热息痛（止痛退烧药品牌）", note: "澳洲人说 Panadol 基本指 paracetamol（扑热息痛）。Nurofen 是布洛芬。", ex: "Take a couple of Panadol." },
    { en: "Hay fever", zh: "花粉症", note: "春天（9–11 月）很常见，药房有很多 antihistamine（抗组胺药）。", ex: "My hay fever's terrible this spring." }
  ],
  tip: { title: "药房能帮你很多", body: "澳洲药剂师受过专业训练，小病可以先问药剂师。很多药房能打流感疫苗。处方药上有 PBS 补贴，拿 Medicare 卡会便宜很多。药盒上看清 dose（剂量）和 warnings（警示）。吃了含可待因或抗组胺的药可能犯困，不要开车。" },
  quiz: [
    { ctx: "你头疼，想问药剂师有没有药。", say: "", opts: ["Do you have anything for a headache?", "Give me headache.", "Where is headache medicine you?"], a: 0, why: "Do you have anything for + 症状？" },
    { ctx: "你明天要开车上班，想问药会不会犯困。", say: "", opts: ["Will this make me drowsy?", "Will this make me drive?", "Is this sleeping me?"], a: 0, why: "drowsy = 困倦。" },
    { ctx: "药剂师问你是否在吃其他药，你没有。", say: "Are you taking any other medication?", opts: ["No, nothing at the moment.", "No, I'm not take.", "Yes, I take water."], a: 0, why: "简单回答 No, nothing at the moment。" },
    { ctx: "你拿着医生开的处方去取药。", say: "", opts: ["Hi, I'm here to pick up a prescription.", "Hi, I want script medicine now.", "Hi, doctor gave me paper."], a: 0, why: "pick up a prescription = 取处方药。" },
    { ctx: "药剂师问你要不要 generic brand，意思是？", say: "Would you like the generic brand?", opts: ["要不要成分相同、更便宜的仿制药", "要不要大品牌", "要不要礼品包装"], a: 0, why: "generic 是通用名药/仿制药。" }
  ]
},
{
  id: "u13", n: 13, stage: 2, level: "A2", icon: "dinner", color: "#9333EA",
  title: "餐厅订位和吃饭", titleEn: "Eating out",
  goal: "订座、点餐、说过敏、AA 结账",
  dialogue: {
    title: "和朋友吃晚饭", scene: "你和朋友去一家泰国餐厅吃晚饭。",
    roles: { A: "服务员", B: "你" },
    lines: [
      { r: "B", en: "Hi, we've got a booking for four under Lei.", zh: "你好，我们订了四个人的位子，名字是 Lei。" },
      { r: "A", en: "Lovely, right this way. Can I get you some water to start?", zh: "好的，这边请。先来点水吗？" },
      { r: "B", en: "Tap water's fine, thanks. Is it BYO here?", zh: "自来水就行，谢谢。这里能自带酒吗？" },
      { r: "A", en: "Yes, it's BYO wine only. There's a corkage fee of five dollars a bottle.", zh: "可以自带葡萄酒，开瓶费每瓶五块。" },
      { r: "A", en: "Are you ready to order?", zh: "可以点菜了吗？" },
      { r: "B", en: "Yes. Just so you know, I'm allergic to peanuts. Does the pad thai have nuts?", zh: "可以了。先说一下，我对花生过敏。泰式炒河粉里有坚果吗？" },
      { r: "A", en: "It does, but we can make it without. I'll let the kitchen know.", zh: "有，不过可以不放。我会告诉厨房。" },
      { r: "B", en: "Thanks. And could we split the bill at the end?", zh: "谢谢。最后我们能分开付吗？" },
      { r: "A", en: "No problem, you can pay separately at the counter.", zh: "没问题，可以在柜台分别付。" }
    ]
  },
  chunks: [
    { en: "We've got a booking for four.", zh: "我们订了四人位。", note: "under + 名字 = 用谁的名字订的。" },
    { en: "Tap water's fine, thanks.", zh: "自来水就行。", note: "澳洲自来水可直接喝，餐厅免费提供。" },
    { en: "Are you ready to order?", zh: "可以点菜了吗？", note: "还没想好：Could we have a few more minutes?" },
    { en: "I'm allergic to peanuts.", zh: "我对花生过敏。", note: "过敏一定要明确说，餐厅会认真对待。" },
    { en: "Could we split the bill?", zh: "我们能分开付吗？", note: "AA 制说 split the bill 或 pay separately。" },
    { en: "Could I get this to take home?", zh: "这个能打包吗？", note: "打包剩菜，也可以说 Could I get a container?" }
  ],
  patterns: [
    { p: "Could I book a table for ___?", zh: "能订一张___的桌吗？", slots: [["two at seven", "七点两个人"], ["six on Saturday", "周六六个人"], ["four tonight", "今晚四个人"]] },
    { p: "Does this have any ___ in it?", zh: "这里面有___吗？", slots: [["nuts", "坚果"], ["dairy", "奶制品"], ["gluten", "麸质"]] },
    { p: "Could we have ___, please?", zh: "能给我们___吗？", slots: [["the menu", "菜单"], ["some more water", "多点水"], ["the bill", "账单"]] }
  ],
  words: [
    { en: "booking", ipa: "ˈbʊkɪŋ", zh: "预订", ex: "Do you need a booking?", exZh: "需要预订吗？", tip: "澳洲说 booking，美国常说 reservation。" },
    { en: "entrée", ipa: "ˈɒntreɪ", zh: "前菜（澳洲）", ex: "Let's share some entrées.", exZh: "我们点几个前菜分着吃吧。", tip: "注意！澳洲 entrée = 前菜，美国 entrée = 主菜。" },
    { en: "main", ipa: "meɪn", zh: "主菜", ex: "I'll have the fish for my main.", exZh: "我主菜要鱼。", tip: "澳洲菜单：entrées → mains → desserts。" },
    { en: "corkage", ipa: "ˈkɔːkɪdʒ", zh: "开瓶费", ex: "Corkage is $5 per bottle.", exZh: "开瓶费每瓶 5 块。", tip: "cork(瓶塞) + age → 拔瓶塞的费用。" },
    { en: "vegetarian", ipa: "ˌvedʒəˈteəriən", zh: "素食的", ex: "Do you have any vegetarian options?", exZh: "有素食选择吗？", tip: "vegan 是严格纯素（不吃蛋奶）。" },
    { en: "gluten-free", ipa: "ˌɡluːtən ˈfriː", zh: "无麸质的", ex: "Is the pasta gluten-free?", exZh: "意面是无麸质的吗？", tip: "菜单上常标 GF。" },
    { en: "medium-rare", ipa: "ˌmiːdiəm ˈreə", zh: "五分熟", ex: "Medium-rare, please.", exZh: "五分熟，谢谢。", tip: "rare 三分，medium 七分，well done 全熟。" },
    { en: "surcharge", ipa: "ˈsɜːtʃɑːdʒ", zh: "附加费", ex: "There's a 15% public holiday surcharge.", exZh: "公共假日加收 15%。", tip: "sur(额外)+charge(收费)。刷卡也可能有 card surcharge。" }
  ],
  aussie: [
    { en: "It's my shout", zh: "这顿我请", note: "shout = 请客。Next round's my shout. 下一轮我请。", ex: "Put your wallet away, it's my shout." },
    { en: "Chook", zh: "鸡（chicken）", note: "roast chook 烤鸡，超市熟食区常见。", ex: "Let's grab a roast chook for dinner." }
  ],
  tip: { title: "澳洲餐厅规矩", body: "很多餐厅可以 walk in（不预约直接去），热门的最好提前 book。不少店是在柜台点餐付款，然后拿号码牌等上菜。小费不是必须的，服务特别好可以给 10% 左右。周日和公共假日常有 surcharge。BYO 餐厅可以自带酒，一般收开瓶费。" },
  quiz: [
    { ctx: "到了餐厅，你之前用 Lei 的名字订了 4 人位。", say: "Hi, do you have a booking?", opts: ["Yes, a table for four under Lei.", "Yes, I booked Lei four.", "Yes, four Lei."], a: 0, why: "a table for + 人数 + under + 名字。" },
    { ctx: "服务员问能不能点菜，你们还没选好。", say: "Are you ready to order?", opts: ["Could we have a few more minutes?", "No, go away.", "Not ready, you wait."], a: 0, why: "礼貌地请对方等一会儿。" },
    { ctx: "澳洲菜单上的 Entrées 是？", say: "", opts: ["前菜", "主菜", "甜点"], a: 0, why: "澳洲 entrée = 前菜，和美国不同。" },
    { ctx: "你想 AA 付款。", say: "", opts: ["Could we split the bill, please?", "Could we cut the bill?", "Everyone money separate."], a: 0, why: "split the bill = 分开付。" },
    { ctx: "朋友抢着付钱，你想说“这顿我请”。", say: "", opts: ["No way, it's my shout!", "No, I shout you!", "Stop, I pay shouting."], a: 0, why: "It's my shout = 我请客。" }
  ]
},
{
  id: "u14", n: 14, stage: 2, level: "A2", icon: "return", color: "#C2410C",
  title: "退换货和投诉", titleEn: "Returns & complaints",
  goal: "退货换货、说明质量问题、礼貌而坚定地投诉",
  dialogue: {
    title: "烧水壶坏了", scene: "你上周买的电水壶坏了，拿回店里。",
    roles: { A: "店员", B: "你" },
    lines: [
      { r: "B", en: "Hi, I bought this kettle last week and it's stopped working.", zh: "你好，我上周买了这个电水壶，现在不工作了。" },
      { r: "A", en: "Oh, sorry to hear that. Have you got the receipt?", zh: "哎呀，抱歉。您有小票吗？" },
      { r: "B", en: "Yes, here it is. I'd like a refund, please.", zh: "有，在这儿。我想退款。" },
      { r: "A", en: "We can offer you an exchange or store credit.", zh: "我们可以给您换一个，或者给店内积分。" },
      { r: "B", en: "I'd prefer a refund. It's faulty, so I'm entitled to one.", zh: "我更想退款。它是质量问题，我有权退款。" },
      { r: "A", en: "Let me just check with my manager.", zh: "我问一下经理。" },
      { r: "A", en: "That's fine. We'll refund it to your card.", zh: "可以。我们退回到您的卡上。" },
      { r: "B", en: "Great, thanks for sorting that out.", zh: "太好了，谢谢你帮忙处理。" }
    ]
  },
  chunks: [
    { en: "It's stopped working.", zh: "它不工作了。", note: "描述电器故障最常用。" },
    { en: "I'd like a refund, please.", zh: "我想退款。", note: "exchange 换货，store credit 店内积分。" },
    { en: "It's faulty.", zh: "它有质量问题。", note: "faulty = 有缺陷的，这是法律上的关键词。" },
    { en: "I'd prefer a refund.", zh: "我更想要退款。", note: "prefer 表达偏好，礼貌而坚定。" },
    { en: "Could I speak to the manager?", zh: "我能和经理谈谈吗？", note: "店员处理不了时使用，语气保持平和。" },
    { en: "Thanks for sorting that out.", zh: "谢谢你帮忙处理。", note: "sort out = 解决、处理。" }
  ],
  patterns: [
    { p: "I bought this ___ and it's broken.", zh: "我买了这个___，坏了。", slots: [["last week", "上周"], ["online", "网上"], ["on Saturday", "周六"]] },
    { p: "Could I exchange this for ___?", zh: "能换成___吗？", slots: [["a different size", "别的尺码"], ["another colour", "别的颜色"], ["a new one", "一个新的"]] },
    { p: "I'm not happy with ___.", zh: "我对___不满意。", slots: [["the service", "服务"], ["the quality", "质量"], ["the delivery", "送货"]] }
  ],
  words: [
    { en: "refund", ipa: "ˈriːfʌnd", zh: "退款", ex: "Can I get a refund?", exZh: "能退款吗？", tip: "re(回)+fund(资金) = 钱回来。" },
    { en: "exchange", ipa: "ɪksˈtʃeɪndʒ", zh: "换货", ex: "I'd like to exchange this shirt.", exZh: "我想换这件衬衫。", tip: "ex(出)+change(换)。" },
    { en: "faulty", ipa: "ˈfɔːlti", zh: "有缺陷的", ex: "The charger is faulty.", exZh: "充电器有问题。", tip: "fault(错误) + y。" },
    { en: "warranty", ipa: "ˈwɒrənti", zh: "保修", ex: "It's still under warranty.", exZh: "还在保修期内。", tip: "warrant 保证 → warranty。" },
    { en: "complaint", ipa: "kəmˈpleɪnt", zh: "投诉", ex: "I'd like to make a complaint.", exZh: "我想投诉。", tip: "complain 动词，complaint 名词。" },
    { en: "damaged", ipa: "ˈdæmɪdʒd", zh: "损坏的", ex: "The box arrived damaged.", exZh: "箱子送到时已损坏。", tip: "damage 伤害、损坏。" },
    { en: "store credit", ipa: "ˈstɔː ˌkredɪt", zh: "店内积分", ex: "They only offered store credit.", exZh: "他们只给店内积分。", tip: "只能在这家店用的“代金券”。" },
    { en: "tracking number", ipa: "ˈtrækɪŋ ˌnʌmbə", zh: "物流单号", ex: "Can you send me the tracking number?", exZh: "能发我物流单号吗？", tip: "track 追踪。网购必用。" }
  ],
  aussie: [
    { en: "Dodgy", zh: "劣质的；不靠谱的", note: "a dodgy product 劣质商品，a dodgy seller 不靠谱的卖家。", ex: "The charger was a bit dodgy." },
    { en: "Fair enough", zh: "有道理；行吧", note: "接受对方解释时常说。", ex: "— We're out of stock. — Fair enough." }
  ],
  tip: { title: "澳洲消费者保障", body: "根据澳洲消费者法（Australian Consumer Law），商品有 major fault（严重质量问题）时，你可以选择 refund 或 replacement，商家不能只给 store credit，也不能用“不退不换”拒绝。单纯 change of mind（改主意）商家可以不退。投诉不成可以找各州的 Fair Trading / Consumer Affairs。" },
  quiz: [
    { ctx: "你买的耳机坏了，你带回店里。", say: "", opts: ["Hi, I bought these last week and they've stopped working.", "Hi, these headphones die.", "You sold bad thing."], a: 0, why: "说明何时买的 + stopped working。" },
    { ctx: "商品有严重质量问题，店员只给积分。你可以？", say: "We can only offer store credit.", opts: ["坚持要求退款或换货", "只能接受积分", "只能自己修"], a: 0, why: "澳洲消费者法保障：严重质量问题可选退款或更换。" },
    { ctx: "你想换一个大一号的。", say: "", opts: ["Could I exchange this for a bigger size?", "Could I change bigger?", "Exchange big please me."], a: 0, why: "exchange A for B。" },
    { ctx: "店员处理不了，你想找经理，语气要礼貌。", say: "", opts: ["Could I speak to the manager, please?", "Get me your boss now!", "You are useless."], a: 0, why: "保持礼貌更容易解决问题。" },
    { ctx: "店员说没货了，你表示理解。", say: "Sorry, it's out of stock.", opts: ["Fair enough. Thanks anyway.", "Fair play no.", "Enough fair."], a: 0, why: "Fair enough = 行吧，可以理解。" }
  ]
},
{
  id: "u15", n: 15, stage: 2, level: "A2", icon: "wifi", color: "#0284C7",
  title: "手机套餐和网络", titleEn: "Phone plans & internet",
  goal: "办手机卡、比较套餐、报网络故障",
  dialogue: {
    title: "办手机套餐", scene: "你去手机店办一个新的手机套餐。",
    roles: { A: "店员", B: "你" },
    lines: [
      { r: "A", en: "Hey, are you looking for a new plan?", zh: "你好，想办新套餐吗？" },
      { r: "B", en: "Yeah. I want something with plenty of data, but I don't want a contract.", zh: "是的。我想要流量多的，但不想签合约。" },
      { r: "A", en: "We've got a prepaid plan with eighty gigs for forty dollars a month.", zh: "我们有个预付费套餐，每月 40 块 80G 流量。" },
      { r: "B", en: "Does that include calls to China?", zh: "包括打中国的电话吗？" },
      { r: "A", en: "It includes unlimited calls in Australia. International calls are an add-on.", zh: "包括澳洲境内无限通话，国际电话要另加。" },
      { r: "B", en: "Can I keep my current number?", zh: "我能保留现在的号码吗？" },
      { r: "A", en: "Sure, we can port it over. It usually takes a few hours.", zh: "可以，我们帮你转网，一般几个小时。" },
      { r: "B", en: "Perfect. I'll go with that one.", zh: "太好了，就办这个。" }
    ]
  },
  chunks: [
    { en: "I don't want a contract.", zh: "我不想签合约。", note: "prepaid 预付费，postpaid / on a plan 后付费。" },
    { en: "Does that include international calls?", zh: "包括国际通话吗？", note: "include = 包括。" },
    { en: "Can I keep my current number?", zh: "我能保留现在的号码吗？", note: "转网叫 port the number。" },
    { en: "I'll go with that one.", zh: "我就选这个。", note: "go with = 选择，买东西做决定时用。" },
    { en: "My internet keeps dropping out.", zh: "我的网一直掉线。", note: "drop out = 掉线。keeps + ing = 一直……" },
    { en: "Have you tried restarting the modem?", zh: "你试过重启路由器吗？", note: "客服第一句往往是这个。" }
  ],
  patterns: [
    { p: "I'm looking for a plan with ___.", zh: "我想要一个___的套餐。", slots: [["lots of data", "流量多"], ["cheap international calls", "国际电话便宜"], ["no lock-in contract", "没有锁定合约"]] },
    { p: "My ___ isn't working.", zh: "我的___坏了。", slots: [["Wi-Fi", "无线网"], ["SIM card", "SIM 卡"], ["voicemail", "语音信箱"]] },
    { p: "How much is it ___?", zh: "___多少钱？", slots: [["per month", "每月"], ["to add more data", "加流量"], ["to cancel", "取消"]] }
  ],
  words: [
    { en: "prepaid", ipa: "ˌpriːˈpeɪd", zh: "预付费的", ex: "I'm on a prepaid plan.", exZh: "我用预付费套餐。", tip: "pre(预先)+paid(付)。" },
    { en: "data", ipa: "ˈdɑːtə", zh: "流量；数据", ex: "I've run out of data.", exZh: "我流量用完了。", tip: "澳洲常读 DAH-ta。gig = GB。" },
    { en: "coverage", ipa: "ˈkʌvərɪdʒ", zh: "信号覆盖", ex: "The coverage is bad out in the country.", exZh: "乡下信号不好。", tip: "cover 覆盖 → coverage。" },
    { en: "modem", ipa: "ˈməʊdem", zh: "调制解调器；路由器", ex: "Unplug the modem for thirty seconds.", exZh: "把路由器拔掉 30 秒。", tip: "澳洲人常把家里的路由器统称 modem。" },
    { en: "top up", ipa: "ˈtɒp ʌp", zh: "充值", ex: "I need to top up my phone.", exZh: "我得给手机充值了。", tip: "top(顶)+up → 加满。也指交通卡充值。" },
    { en: "contract", ipa: "ˈkɒntrækt", zh: "合约", ex: "It's a 24-month contract.", exZh: "是 24 个月的合约。", tip: "con(一起)+tract(拉) → 双方绑在一起。" },
    { en: "unlimited", ipa: "ʌnˈlɪmɪtɪd", zh: "无限的", ex: "Unlimited calls and texts.", exZh: "无限通话和短信。", tip: "un(不)+limited(有限的)。" },
    { en: "outage", ipa: "ˈaʊtɪdʒ", zh: "（服务）中断", ex: "There's an outage in your area.", exZh: "你所在区域服务中断。", tip: "power outage = 停电。" }
  ],
  aussie: [
    { en: "The NBN", zh: "国家宽带网", note: "National Broadband Network，澳洲家庭宽带基本都走 NBN。", ex: "Is the NBN connected at your place?" },
    { en: "Texts", zh: "短信", note: "澳洲说 text / SMS，send me a text。", ex: "Just text me when you get there." }
  ],
  tip: { title: "选套餐的小窍门", body: "澳洲三大网络：Telstra、Optus、Vodafone，乡下 Telstra 信号最好。很多便宜品牌（MVNO）用的就是这三家网络。预付费没有合约、随时换。国际电话常常需要另加 add-on。家里宽带按速度档位（NBN 25/50/100）收费，打客服前先重启 modem。" },
  quiz: [
    { ctx: "你想办一个流量多、没有合约的套餐。", say: "What are you after?", opts: ["Something with lots of data, but no contract.", "Data many, contract no.", "I want internet in phone forever."], a: 0, why: "What are you after? = 你想要什么？" },
    { ctx: "你想保留原号码。", say: "", opts: ["Can I keep my current number?", "Can I hold my old phone number me?", "Number same?"], a: 0, why: "keep my current number。" },
    { ctx: "家里网络一直掉线，你打给客服。", say: "", opts: ["Hi, my internet keeps dropping out.", "Hi, internet is falling.", "Internet dead dead."], a: 0, why: "keep dropping out = 一直掉线。" },
    { ctx: "你流量用完了，想说要充值。", say: "", opts: ["I need to top up my phone.", "I need to fill up my phone.", "I need to up top phone."], a: 0, why: "top up = 充值。" },
    { ctx: "客服说 There's an outage in your area，意思是？", say: "There's an outage in your area.", opts: ["你那一片服务中断了", "你那一片人太多", "你那里在下雨"], a: 0, why: "outage = 服务中断。" }
  ]
},
{
  id: "u16", n: 16, stage: 2, level: "A2", icon: "scissors", color: "#BE185D",
  title: "理发和生活服务", titleEn: "Hairdresser & services",
  goal: "预约理发、说清楚要求、约上门服务",
  dialogue: {
    title: "理发", scene: "你去理发店剪头发。",
    roles: { A: "理发师", B: "你" },
    lines: [
      { r: "A", en: "Come on through. What are we doing today?", zh: "这边请。今天怎么剪？" },
      { r: "B", en: "Just a trim, please. About two centimetres off.", zh: "修一下就好，剪掉两厘米左右。" },
      { r: "A", en: "No worries. Do you want it shorter on the sides?", zh: "好的。两边要短一点吗？" },
      { r: "B", en: "Yes, a bit shorter on the sides, but keep the length on top.", zh: "对，两边短一点，但上面保留长度。" },
      { r: "A", en: "Easy. Do you want a wash as well?", zh: "好的。要洗头吗？" },
      { r: "B", en: "No, that's okay. How much do I owe you?", zh: "不用了。多少钱？" },
      { r: "A", en: "That's thirty-five, thanks.", zh: "35 块，谢谢。" },
      { r: "B", en: "Looks great. Can I book in again for next month?", zh: "看起来很好。能约下个月再来吗？" }
    ]
  },
  chunks: [
    { en: "Just a trim, please.", zh: "修一下就好。", note: "trim = 稍微修剪，不大改。" },
    { en: "A bit shorter on the sides.", zh: "两边短一点。", note: "on top 上面，at the back 后面。" },
    { en: "Keep the length on top.", zh: "上面保留长度。", note: "keep the length 不剪短。" },
    { en: "How much do I owe you?", zh: "我该付多少？", note: "比 How much? 更自然。" },
    { en: "Can I book in for next month?", zh: "能约下个月吗？", note: "book in = 预约（澳洲常用）。" },
    { en: "Do you have anything available this week?", zh: "这周有空位吗？", note: "约理发、按摩、修车都能用。" }
  ],
  patterns: [
    { p: "Could you take ___ off?", zh: "能剪掉___吗？", slots: [["a couple of centimetres", "两三厘米"], ["just a little bit", "一点点"], ["about an inch", "大约一英寸"]] },
    { p: "I'd like to book ___.", zh: "我想预约___。", slots: [["a haircut", "理发"], ["a massage", "按摩"], ["a car service", "车辆保养"]] },
    { p: "Is ___ okay?", zh: "___可以吗？", slots: [["Thursday morning", "周四上午"], ["after work", "下班后"], ["sometime next week", "下周某个时间"]] }
  ],
  words: [
    { en: "trim", ipa: "trɪm", zh: "修剪", ex: "I just need a trim.", exZh: "我只要修一下。", tip: "trim 也指修剪树篱、减脂（trim down）。" },
    { en: "fringe", ipa: "frɪndʒ", zh: "刘海", ex: "Can you cut my fringe?", exZh: "能剪一下刘海吗？", tip: "澳洲说 fringe，美国说 bangs。" },
    { en: "layers", ipa: "ˈleɪəz", zh: "层次（发型）", ex: "I'd like some layers.", exZh: "我想剪点层次。", tip: "layer 层。" },
    { en: "appointment", ipa: "əˈpɔɪntmənt", zh: "预约", ex: "Do I need an appointment?", exZh: "需要预约吗？", tip: "walk-in 是不预约直接来。" },
    { en: "quote", ipa: "kwəʊt", zh: "报价", ex: "Can you give me a quote?", exZh: "能给个报价吗？", tip: "找师傅修东西先 get a quote。" },
    { en: "cleaner", ipa: "ˈkliːnə", zh: "清洁工", ex: "We have a cleaner once a fortnight.", exZh: "我们两周请一次清洁工。", tip: "end of lease clean 退租清洁。" },
    { en: "deposit", ipa: "dəˈpɒzɪt", zh: "定金", ex: "We need a 20% deposit.", exZh: "需要付 20% 定金。", tip: "银行单元学过“存款”，这里是“定金”。" },
    { en: "cancel", ipa: "ˈkænsəl", zh: "取消", ex: "I need to cancel my appointment.", exZh: "我要取消预约。", tip: "很多店要求提前 24 小时取消，否则收费。" }
  ],
  aussie: [
    { en: "Tradie", zh: "技工师傅", note: "电工、水管工、木工等统称 tradie。", ex: "We're getting a tradie in to fix the deck." },
    { en: "Arvo appointment", zh: "下午的预约", note: "arvo 在约时间时非常常用。", ex: "Have you got anything this arvo?" }
  ],
  tip: { title: "预约服务的礼仪", body: "澳洲理发、美甲、按摩、修车大多要预约，很多可以网上订。去理发店说清楚三件事：剪多少（how much off）、哪里（sides / top / back）、要不要洗（wash）。找师傅上门先要 quote（报价），确认有执照和保险。取消预约请提前，否则可能收 cancellation fee。" },
  quiz: [
    { ctx: "理发师问你今天怎么剪，你只想修一下。", say: "What are we doing today?", opts: ["Just a trim, please.", "Cut all.", "Do hair."], a: 0, why: "Just a trim = 修一下。" },
    { ctx: "你想两边剪短一点。", say: "", opts: ["A bit shorter on the sides, please.", "Sides small please.", "Short the side a bit you."], a: 0, why: "shorter on the sides。" },
    { ctx: "剪完了你想问多少钱。", say: "", opts: ["How much do I owe you?", "How much you want?", "Money is?"], a: 0, why: "How much do I owe you? 自然礼貌。" },
    { ctx: "你家要换热水器，想先知道价格。", say: "", opts: ["Could you give me a quote?", "Could you give me a quotation mark?", "Tell me money first."], a: 0, why: "quote = 报价。" },
    { ctx: "你想问今天下午有没有空位。", say: "", opts: ["Have you got anything this arvo?", "Have you anything arvo this?", "Afternoon empty?"], a: 0, why: "Have you got anything + 时间？" }
  ]
},
{
  id: "u17", n: 17, stage: 2, level: "A2", icon: "siren", color: "#DC2626",
  title: "紧急情况和求助", titleEn: "Emergencies",
  goal: "拨打 000、说清楚情况和地址、找警察和求助",
  dialogue: {
    title: "拨打 000", scene: "邻居老人摔倒不醒，你拨打 000。",
    roles: { A: "接线员", B: "你" },
    lines: [
      { r: "A", en: "Emergency. Police, Fire or Ambulance?", zh: "紧急服务。警察、消防还是救护车？" },
      { r: "B", en: "Ambulance, please.", zh: "救护车。" },
      { r: "A", en: "What's the address of the emergency?", zh: "紧急情况的地址是哪里？" },
      { r: "B", en: "It's 24 Wattle Street, Blacktown. The nearest cross street is Main Road.", zh: "Blacktown 区 Wattle 街 24 号，最近的路口是 Main 路。" },
      { r: "A", en: "Okay. Tell me exactly what happened.", zh: "好的。告诉我具体发生了什么。" },
      { r: "B", en: "My neighbour fell over. She's breathing, but she's not responding.", zh: "我邻居摔倒了。她有呼吸，但没有反应。" },
      { r: "A", en: "An ambulance is on its way. Stay on the line with me.", zh: "救护车已出发。请不要挂电话。" },
      { r: "B", en: "Okay. What should I do now?", zh: "好的。我现在该做什么？" },
      { r: "A", en: "Don't move her. Unlock the front door and turn on the outside light.", zh: "别移动她。打开前门锁，打开门外的灯。" }
    ]
  },
  chunks: [
    { en: "Ambulance, please.", zh: "我要救护车。", note: "000 接通后先说需要哪种服务。" },
    { en: "The nearest cross street is Main Road.", zh: "最近的路口是 Main 路。", note: "报地址时加 cross street 能更快找到。" },
    { en: "She's breathing, but she's not responding.", zh: "她有呼吸，但没反应。", note: "接线员最关心：是否清醒（conscious）、是否呼吸（breathing）。" },
    { en: "Please hurry!", zh: "请快点！", note: "紧急时说。" },
    { en: "I need an interpreter.", zh: "我需要翻译。", note: "000 可以请求中文口译，说 Mandarin, please。" },
    { en: "I'd like to report a theft.", zh: "我要报失窃案。", note: "非紧急报案打 Police Assistance Line 131 444。" }
  ],
  patterns: [
    { p: "There's been ___.", zh: "发生了___。", slots: [["a car accident", "车祸"], ["a break-in", "入室盗窃"], ["a fire next door", "隔壁着火"]] },
    { p: "He's ___.", zh: "他___。", slots: [["not breathing", "没有呼吸"], ["bleeding a lot", "流很多血"], ["having chest pains", "胸口疼"]] },
    { p: "I've lost my ___.", zh: "我丢了___。", slots: [["wallet", "钱包"], ["passport", "护照"], ["phone", "手机"]] }
  ],
  words: [
    { en: "emergency", ipa: "ɪˈmɜːdʒənsi", zh: "紧急情况", ex: "In an emergency, call triple zero.", exZh: "紧急情况打 000。", tip: "emerge(冒出)+ncy → 突然冒出来的事。" },
    { en: "ambulance", ipa: "ˈæmbjələns", zh: "救护车", ex: "Call an ambulance!", exZh: "叫救护车！", tip: "澳洲救护车部分州收费，建议买 ambulance cover。" },
    { en: "unconscious", ipa: "ʌnˈkɒnʃəs", zh: "失去知觉的", ex: "He's unconscious.", exZh: "他昏迷了。", tip: "un(不)+conscious(有意识的)。" },
    { en: "bleeding", ipa: "ˈbliːdɪŋ", zh: "流血", ex: "Press on it to stop the bleeding.", exZh: "按住止血。", tip: "blood 血 → bleed 流血。" },
    { en: "break-in", ipa: "ˈbreɪk ɪn", zh: "入室盗窃", ex: "There was a break-in last night.", exZh: "昨晚有人入室盗窃。", tip: "break(破)+in(进)。" },
    { en: "witness", ipa: "ˈwɪtnəs", zh: "目击者", ex: "Did anyone witness the accident?", exZh: "有人目击事故吗？", tip: "wit(知道)+ness。" },
    { en: "poison", ipa: "ˈpɔɪzən", zh: "毒药；中毒", ex: "My child swallowed something. Is it poison?", exZh: "孩子吞了东西，有毒吗？", tip: "澳洲中毒咨询热线 13 11 26。" },
    { en: "evacuate", ipa: "ɪˈvækjueɪt", zh: "撤离", ex: "We were told to evacuate.", exZh: "我们被通知撤离。", tip: "e(出)+vacu(空) → 把地方清空。山火、洪水时常用。" }
  ],
  aussie: [
    { en: "Triple zero", zh: "000（紧急电话）", note: "澳洲紧急电话 000，读作 triple zero。手机还可以打 112。", ex: "Call triple zero!" },
    { en: "The SES", zh: "州应急服务署", note: "风暴、洪水求助打 SES 132 500。", ex: "Call the SES, a tree's come down on the roof." }
  ],
  tip: { title: "澳洲紧急电话一览", body: "生命危险、火灾、犯罪正在发生：000（手机也可打 112）。非紧急报警：131 444。风暴洪水：SES 132 500。中毒咨询：13 11 26。不确定要不要去医院：healthdirect 1800 022 222。需要翻译：TIS 131 450（免费）。打 000 时保持冷静：先说服务类型 → 地址和最近路口 → 发生了什么。" },
  quiz: [
    { ctx: "你拨打 000，接线员问需要哪种服务。家里着火了。", say: "Police, Fire or Ambulance?", opts: ["Fire, please!", "Hello, I'm Lei.", "Yes."], a: 0, why: "先直接说需要的服务。" },
    { ctx: "接线员问地址，你住 Wattle 街 12 号 Parramatta 区。", say: "What's the address?", opts: ["12 Wattle Street, Parramatta.", "Parramatta, Wattle, 12, Australia.", "My home."], a: 0, why: "门牌号 + 街名 + 区名。" },
    { ctx: "你的手机丢了，不紧急，想报案。你会怎么说？", say: "", opts: ["I'll call the Police Assistance Line on 131 444.", "I'll call triple zero.", "I'll call 1800 022 222."], a: 0, why: "非紧急报警打 Police Assistance Line 131 444；000 只用于紧急情况。" },
    { ctx: "你英语不够好，想要中文翻译。", say: "", opts: ["I need a Mandarin interpreter, please.", "I need Chinese man.", "No English, sorry, bye."], a: 0, why: "可以免费请求口译员。" },
    { ctx: "有人倒地，接线员问他是否有呼吸。他没有。", say: "Is he breathing?", opts: ["No, he's not breathing.", "No, he isn't breath.", "He breathing no."], a: 0, why: "He's not breathing。" }
  ]
},
{
  id: "u18", n: 18, stage: 3, level: "B1", icon: "brief", color: "#1D4ED8",
  title: "找工作和面试", titleEn: "Job interviews",
  goal: "介绍自己、说经验和优点、问问题、谈时间和工资",
  dialogue: {
    title: "仓库工作面试", scene: "你去应聘一份仓库工作。",
    roles: { A: "面试官", B: "你" },
    lines: [
      { r: "A", en: "Thanks for coming in. Can you tell me a bit about yourself?", zh: "谢谢你来。能介绍一下自己吗？" },
      { r: "B", en: "Sure. I've got three years' experience in warehouse work, mainly picking and packing.", zh: "好的。我有三年仓库工作经验，主要做拣货和打包。" },
      { r: "A", en: "Great. Why do you want to work here?", zh: "很好。你为什么想来这里工作？" },
      { r: "B", en: "I'm looking for a stable full-time role, and I've heard it's a great team.", zh: "我在找稳定的全职工作，也听说这里团队很好。" },
      { r: "A", en: "Have you got a forklift licence?", zh: "你有叉车证吗？" },
      { r: "B", en: "Not yet, but I'm a quick learner and I'm happy to get one.", zh: "还没有，但我学东西很快，也愿意去考。" },
      { r: "A", en: "Do you have any questions for us?", zh: "你有什么问题要问我们吗？" },
      { r: "B", en: "Yes. What are the hours, and when would the role start?", zh: "有。工作时间是怎样的？什么时候开始？" },
      { r: "A", en: "It's Monday to Friday, six till two. We'd like someone to start next week.", zh: "周一到周五，六点到两点。我们希望下周就能开始。" }
    ]
  },
  chunks: [
    { en: "Can you tell me a bit about yourself?", zh: "介绍一下你自己。", note: "面试第一题。准备 30 秒：经验 + 技能 + 为什么适合。" },
    { en: "I've got three years' experience in...", zh: "我有三年……经验。", note: "注意 years' 的所有格。" },
    { en: "I'm a quick learner.", zh: "我学东西很快。", note: "没有某项技能时，用它展示态度。" },
    { en: "I'm happy to work weekends.", zh: "我愿意周末上班。", note: "I'm happy to... = 我愿意……，展示灵活。" },
    { en: "Do you have any questions for us?", zh: "你有问题要问我们吗？", note: "一定要问 1–2 个问题，显得有兴趣。" },
    { en: "When would the role start?", zh: "什么时候开始上班？", note: "role = 职位。" }
  ],
  patterns: [
    { p: "I'm good at ___.", zh: "我擅长___。", slots: [["working in a team", "团队合作"], ["solving problems", "解决问题"], ["dealing with customers", "跟顾客打交道"]] },
    { p: "In my last job, I ___.", zh: "在上一份工作中，我___。", slots: [["trained new staff", "培训新员工"], ["managed the stock", "管理库存"], ["handled complaints", "处理投诉"]] },
    { p: "I'm available ___.", zh: "我___有空。", slots: [["to start straight away", "可以马上开始"], ["on weekends", "周末"], ["from Monday", "从周一起"]] }
  ],
  words: [
    { en: "resume", ipa: "ˈrezjəmeɪ", zh: "简历", ex: "I've attached my resume.", exZh: "我附上了简历。", tip: "也叫 CV。澳洲简历不放照片、年龄、婚姻状况。" },
    { en: "cover letter", ipa: "ˈkʌvə ˌletə", zh: "求职信", ex: "Write a short cover letter.", exZh: "写一封简短的求职信。", tip: "cover(封面)+letter：放在简历前面的信。" },
    { en: "role", ipa: "rəʊl", zh: "职位；角色", ex: "I'm applying for the sales role.", exZh: "我申请销售职位。", tip: "招聘广告里 role = job。" },
    { en: "experience", ipa: "ɪkˈspɪəriəns", zh: "经验", ex: "Do you have any local experience?", exZh: "你有本地经验吗？", tip: "ex(出去)+peri(尝试) → 出去试过才有的东西 → 经验。找工作常被问 local experience（本地经验），可以从志愿者做起。" },
    { en: "reference", ipa: "ˈrefərəns", zh: "推荐人", ex: "Can you provide two references?", exZh: "能提供两位推荐人吗？", tip: "通常是前上司，雇主会打电话核实。" },
    { en: "shortlist", ipa: "ˈʃɔːtlɪst", zh: "入围名单", ex: "You've been shortlisted for an interview.", exZh: "你入围面试了。", tip: "short(短)+list(名单)。" },
    { en: "probation", ipa: "prəˈbeɪʃən", zh: "试用期", ex: "There's a three-month probation period.", exZh: "试用期三个月。", tip: "probe(试探) → probation。" },
    { en: "award wage", ipa: "əˈwɔːd weɪdʒ", zh: "行业最低工资标准", ex: "Is the pay above award?", exZh: "工资高于行业标准吗？", tip: "澳洲各行业有 award（劳动标准），规定最低时薪。" }
  ],
  aussie: [
    { en: "Seek", zh: "澳洲最大的招聘网站", note: "找工作常说 I'm looking on Seek。也可用 Indeed、LinkedIn。", ex: "I found the job on Seek." },
    { en: "Have a crack", zh: "试一试", note: "have a crack at it = 尝试一下，很口语。", ex: "I've never done it, but I'll have a crack." }
  ],
  tip: { title: "澳洲面试要点", body: "澳洲面试常用行为题：Tell me about a time when...（讲一次你……的经历），用 STAR 法回答：情境（Situation）、任务（Task）、行动（Action）、结果（Result）。准时或提前 10 分钟到，握手、眼神交流。工资可以问 What's the pay rate for this role? 记住 Fair Work 网站可以查最低工资。" },
  quiz: [
    { ctx: "面试官让你介绍自己。", say: "Tell me a bit about yourself.", opts: ["I've got two years' experience in retail, and I enjoy working with customers.", "My name is Lei, I am 35 years old, I am married.", "I need money."], a: 0, why: "介绍和工作相关的经验与优点，不谈年龄婚姻。" },
    { ctx: "面试官问你有没有某个证书，你没有。", say: "Have you got a forklift licence?", opts: ["Not yet, but I'm a quick learner and happy to get one.", "No.", "What is forklift?"], a: 0, why: "诚实 + 积极态度。" },
    { ctx: "面试官问你有没有问题，你应该？", say: "Do you have any questions for us?", opts: ["Yes, what does a typical day look like in this role?", "No, nothing.", "How much holiday can I have first?"], a: 0, why: "问工作内容显得认真。" },
    { ctx: "你想表达愿意周末上班。", say: "", opts: ["I'm happy to work weekends.", "I'm happy weekends work.", "Weekend I am happy."], a: 0, why: "I'm happy to + 动词。" },
    { ctx: "雇主要两位推荐人，是指？", say: "Can you provide two references?", opts: ["能证明你工作表现的前同事/上司", "两封推荐信模板", "两个担保人借钱"], a: 0, why: "references 是推荐人，雇主会打电话。" }
  ]
},
{
  id: "u19", n: 19, stage: 3, level: "B1", icon: "gov", color: "#4338CA",
  title: "政府服务和 myGov", titleEn: "Government services",
  goal: "在 Centrelink、Medicare、ATO 办事，看懂常见信件",
  dialogue: {
    title: "打电话给 Centrelink", scene: "你收到 Centrelink 的信，打电话询问。",
    roles: { A: "工作人员", B: "你" },
    lines: [
      { r: "A", en: "Thanks for waiting. Can I get your Customer Reference Number?", zh: "感谢等待。能告诉我您的客户参考号吗？" },
      { r: "B", en: "Sure, it's 123 456 789A. I got a letter about my payment.", zh: "好的，是 123 456 789A。我收到一封关于补助的信。" },
      { r: "A", en: "Let me have a look. It says you need to report your income.", zh: "我看一下。信上说您需要申报收入。" },
      { r: "B", en: "Sorry, I'm not sure what that means. Could you explain?", zh: "抱歉，我不太明白，能解释一下吗？" },
      { r: "A", en: "Every fortnight, you tell us how much you earned from work.", zh: "每两周告诉我们您工作挣了多少钱。" },
      { r: "B", en: "I see. Can I do that online?", zh: "明白了。能在网上办吗？" },
      { r: "A", en: "Yes, through your myGov account or the Express Plus app.", zh: "可以，通过 myGov 账户或 Express Plus app。" },
      { r: "B", en: "Great. Could you send me that information in writing?", zh: "好的。能把这些信息书面发给我吗？" }
    ]
  },
  chunks: [
    { en: "I got a letter about my payment.", zh: "我收到一封关于补助的信。", note: "带着信打电话，先报 reference number。" },
    { en: "I'm not sure what that means.", zh: "我不太明白那是什么意思。", note: "听不懂一定要问，别不懂装懂。" },
    { en: "Could you explain that?", zh: "你能解释一下吗？", note: "可加 in simple English（用简单英语）。" },
    { en: "Can I do that online?", zh: "能在网上办吗？", note: "大部分政府服务都能在 myGov 上办。" },
    { en: "Could you send me that in writing?", zh: "能书面发给我吗？", note: "重要信息要书面确认，方便以后查。" },
    { en: "I'd like to update my details.", zh: "我想更新我的信息。", note: "搬家、换电话、换银行卡都要更新。" }
  ],
  patterns: [
    { p: "I need to update my ___.", zh: "我要更新我的___。", slots: [["address", "地址"], ["bank details", "银行信息"], ["phone number", "电话号码"]] },
    { p: "How do I apply for ___?", zh: "怎么申请___？", slots: [["a Medicare card", "Medicare 卡"], ["a tax file number", "税号"], ["Family Tax Benefit", "家庭税务补助"]] },
    { p: "What documents do I need for ___?", zh: "___需要什么文件？", slots: [["the application", "申请"], ["the appointment", "预约"], ["a driver's licence", "驾照"]] }
  ],
  words: [
    { en: "Centrelink", ipa: "ˈsentəlɪŋk", zh: "社会福利署", ex: "I need to call Centrelink.", exZh: "我得打电话给 Centrelink。", tip: "属于 Services Australia，管失业、家庭、养老等补助。" },
    { en: "myGov", ipa: "ˈmaɪ ɡʌv", zh: "澳洲政府网上账户", ex: "Log in to myGov.", exZh: "登录 myGov。", tip: "一个账户连 Medicare、Centrelink、ATO 等。" },
    { en: "ATO", ipa: "ˌeɪ tiː ˈəʊ", zh: "澳洲税务局", ex: "The ATO sent me a letter.", exZh: "税务局给我发了封信。", tip: "Australian Taxation Office。报税季：7 月 1 日–10 月 31 日。" },
    { en: "eligible", ipa: "ˈelɪdʒəbəl", zh: "有资格的", ex: "Am I eligible for this payment?", exZh: "我有资格领这个补助吗？", tip: "e(出)+lig(选) → 被选出来的 → 有资格。" },
    { en: "application", ipa: "ˌæplɪˈkeɪʃən", zh: "申请", ex: "My application was approved.", exZh: "我的申请批了。", tip: "apply 动词 → application。" },
    { en: "income", ipa: "ˈɪnkʌm", zh: "收入", ex: "You need to report your income.", exZh: "你需要申报收入。", tip: "in(进)+come(来) = 进来的钱。" },
    { en: "proof", ipa: "pruːf", zh: "证明", ex: "Do you have proof of address?", exZh: "你有地址证明吗？", tip: "proof of address 常用水电账单、银行对账单。" },
    { en: "citizenship", ipa: "ˈsɪtɪzənʃɪp", zh: "公民身份", ex: "She's applying for citizenship.", exZh: "她在申请入籍。", tip: "citizen 公民 + ship（身份）。" }
  ],
  aussie: [
    { en: "On hold", zh: "（电话）等待中", note: "打政府热线常要等很久：I was on hold for an hour.", ex: "I've been on hold for forty minutes!" },
    { en: "Rego / Licence", zh: "车辆注册 / 驾照", note: "由各州交通部门管，如 Service NSW、VicRoads。", ex: "I renewed my licence online." }
  ],
  tip: { title: "政府办事三个窍门", body: "1）先建好 myGov 账户，连接 Medicare、Centrelink、ATO，很多事在线就能办。2）打电话前准备好 reference number（参考号）和证件。3）需要翻译就说 I need an interpreter，政府服务的口译通常免费（TIS 131 450）。重要通知要求 in writing（书面）保存。" },
  quiz: [
    { ctx: "Centrelink 工作人员讲了一个你不懂的词。", say: "You need to report your income.", opts: ["Sorry, I'm not sure what that means. Could you explain?", "Okay okay.", "Yes, I understand everything."], a: 0, why: "听不懂就请对方解释。" },
    { ctx: "你搬家了，要更新地址。", say: "", opts: ["I'd like to update my address.", "I'd like to change my house.", "New home, update."], a: 0, why: "update my address。" },
    { ctx: "你想知道自己是否有资格领某项补助。", say: "", opts: ["Am I eligible for this payment?", "Am I legal for this money?", "Can I get money free?"], a: 0, why: "eligible for = 有资格。" },
    { ctx: "ATO 是什么机构？", say: "", opts: ["税务局", "移民局", "交通局"], a: 0, why: "ATO = Australian Taxation Office。" },
    { ctx: "你想要书面确认。", say: "", opts: ["Could you send me that in writing?", "Could you write me?", "Paper me please."], a: 0, why: "in writing = 书面形式。" }
  ]
},
{
  id: "u20", n: 20, stage: 3, level: "B1", icon: "car", color: "#334155",
  title: "开车、修车和保险", titleEn: "Cars & insurance",
  goal: "预约保养、描述车辆问题、处理小事故和保险",
  dialogue: {
    title: "小剐蹭", scene: "停车场里别人的车轻轻撞了你的车。",
    roles: { A: "对方司机", B: "你" },
    lines: [
      { r: "A", en: "I'm so sorry, mate. I didn't see you there.", zh: "真对不起，伙计，我没看到你。" },
      { r: "B", en: "That's alright. Is everyone okay?", zh: "没事。大家都没事吧？" },
      { r: "A", en: "Yeah, I'm fine. There's a bit of a dent in your bumper, though.", zh: "我没事。不过你的保险杠有个凹痕。" },
      { r: "B", en: "Let's swap details. Can I get your name, number and licence?", zh: "我们交换一下信息吧。能给我你的名字、电话和驾照吗？" },
      { r: "A", en: "Sure. And here's my insurance company and policy number.", zh: "好的。这是我的保险公司和保单号。" },
      { r: "B", en: "Thanks. I'll take a few photos of both cars for the claim.", zh: "谢谢。我拍几张两辆车的照片用来理赔。" },
      { r: "A", en: "Good idea. I'll let my insurer know this afternoon.", zh: "好主意。我今天下午通知我的保险公司。" },
      { r: "B", en: "No worries. I'll give you a call if I need anything else.", zh: "好的。还需要什么我再打给你。" }
    ]
  },
  chunks: [
    { en: "Is everyone okay?", zh: "大家都没事吧？", note: "事故后先确认人员安全。" },
    { en: "Let's swap details.", zh: "我们交换一下信息吧。", note: "交换姓名、电话、驾照、车牌、保险。" },
    { en: "I'll take a few photos for the claim.", zh: "我拍几张照片用于理赔。", note: "claim = 保险理赔申请。" },
    { en: "My car's making a weird noise.", zh: "我的车有奇怪的声音。", note: "去修车行最常用的描述。" },
    { en: "I'd like to book my car in for a service.", zh: "我想预约车辆保养。", note: "book in for a service = 预约保养。" },
    { en: "The warning light's come on.", zh: "警示灯亮了。", note: "check engine light 发动机故障灯。" }
  ],
  patterns: [
    { p: "There's a problem with the ___.", zh: "___有问题。", slots: [["brakes", "刹车"], ["battery", "电瓶"], ["air con", "空调"]] },
    { p: "How much will it cost to ___?", zh: "___要多少钱？", slots: [["fix the dent", "修凹痕"], ["replace the tyres", "换轮胎"], ["do a full service", "做全面保养"]] },
    { p: "When will it be ___?", zh: "什么时候___？", slots: [["ready", "好"], ["ready to pick up", "可以取车"], ["fixed", "修好"]] }
  ],
  words: [
    { en: "service", ipa: "ˈsɜːvɪs", zh: "（车辆）保养", ex: "My car is due for a service.", exZh: "我的车该保养了。", tip: "logbook service 按手册保养。" },
    { en: "tyre", ipa: "taɪə", zh: "轮胎", ex: "I've got a flat tyre.", exZh: "我爆胎了。", tip: "澳洲拼 tyre，美国拼 tire。" },
    { en: "bumper", ipa: "ˈbʌmpə", zh: "保险杠", ex: "The bumper is scratched.", exZh: "保险杠刮花了。", tip: "bump(碰) + er。" },
    { en: "dent", ipa: "dent", zh: "凹痕", ex: "There's a small dent in the door.", exZh: "车门有个小凹痕。", tip: "scratch 是划痕。" },
    { en: "insurance", ipa: "ɪnˈʃɔːrəns", zh: "保险", ex: "Do you have comprehensive insurance?", exZh: "你有全险吗？", tip: "comprehensive 全险，third party 第三方险。" },
    { en: "claim", ipa: "kleɪm", zh: "理赔申请", ex: "I'd like to make a claim.", exZh: "我想申请理赔。", tip: "excess 是理赔时自付的部分。" },
    { en: "excess", ipa: "ˈekses", zh: "（保险）自付额", ex: "The excess is $800.", exZh: "自付额是 800 块。", tip: "ex(超出)+cess → 你要先付的部分。" },
    { en: "roadside assistance", ipa: "ˌrəʊdsaɪd əˈsɪstəns", zh: "道路救援", ex: "Call roadside assistance.", exZh: "打道路救援。", tip: "如 NRMA、RACV、RACQ 等汽车协会。" }
  ],
  aussie: [
    { en: "Ute", zh: "皮卡", note: "utility vehicle，澳洲人的最爱。", ex: "Chuck it in the back of the ute." },
    { en: "P plates", zh: "新手驾照（红/绿 P 牌）", note: "L plates 是学车牌，P plates 是新手牌，有额外规定。", ex: "He's still on his P plates." }
  ],
  tip: { title: "澳洲开车和小事故", body: "靠左行驶，环岛让右边来车。小事故没人受伤：停车、确认安全、交换信息（姓名、电话、地址、驾照、车牌、保险公司）、拍照，不要在现场争论谁的错。有人受伤或对方不配合要报警。各州有 CTP（强制第三方人身险），通常随 rego 缴纳；车辆本身损坏要另买保险。" },
  quiz: [
    { ctx: "发生轻微剐蹭后，你第一句应该问？", say: "", opts: ["Is everyone okay?", "Whose fault is it?", "You pay me now."], a: 0, why: "先确认人员安全。" },
    { ctx: "你想和对方交换信息。", say: "", opts: ["Let's swap details.", "Let's change faces.", "Give me everything."], a: 0, why: "swap details = 交换信息。" },
    { ctx: "你的车发出怪声，去修车行。", say: "What seems to be the problem?", opts: ["It's making a weird noise when I brake.", "Car sick.", "Noise, noise."], a: 0, why: "描述现象 + 什么时候发生。" },
    { ctx: "保险公司说 excess 是 600 块，意思是？", say: "The excess is $600.", opts: ["理赔时你要自付 600", "保险公司多给你 600", "保费每年 600"], a: 0, why: "excess = 自付额。" },
    { ctx: "你想预约车辆保养。", say: "", opts: ["I'd like to book my car in for a service.", "I want car to serve.", "Service my car tomorrow you."], a: 0, why: "book in for a service。" }
  ]
},
{
  id: "u21", n: 21, stage: 3, level: "B1", icon: "key", color: "#15803D",
  title: "看房和租房申请", titleEn: "Finding a rental",
  goal: "看房时提问、提交租房申请、签约和退租",
  dialogue: {
    title: "周六看房", scene: "你参加一个公寓的 open inspection（公开看房）。",
    roles: { A: "中介", B: "你" },
    lines: [
      { r: "A", en: "Hi, come on in. Can I get your name and number for the register?", zh: "你好，请进。能登记一下名字和电话吗？" },
      { r: "B", en: "Sure. Is the rent negotiable?", zh: "好的。租金可以商量吗？" },
      { r: "A", en: "It's five-fifty a week. The owner's pretty firm on that.", zh: "每周 550，房东比较坚持这个价。" },
      { r: "B", en: "Are pets allowed? We've got a small dog.", zh: "可以养宠物吗？我们有一只小狗。" },
      { r: "A", en: "Pets are considered on application.", zh: "宠物在申请时会考虑。" },
      { r: "B", en: "Does it come with a car space and air con?", zh: "带车位和空调吗？" },
      { r: "A", en: "One car space, and there's a split system in the living room.", zh: "一个车位，客厅有分体空调。" },
      { r: "B", en: "Great. How do I apply, and when would it be available?", zh: "好。怎么申请？什么时候可以入住？" },
      { r: "A", en: "You can apply online. It's available from the first of next month.", zh: "网上申请。下个月 1 号起可以入住。" }
    ]
  },
  chunks: [
    { en: "Is the rent negotiable?", zh: "租金可以商量吗？", note: "negotiable = 可协商的。" },
    { en: "Are pets allowed?", zh: "可以养宠物吗？", note: "也可以问 Is it pet-friendly?" },
    { en: "Does it come with a car space?", zh: "带车位吗？", note: "come with = 附带。" },
    { en: "How do I apply?", zh: "怎么申请？", note: "现在大多在网上申请，要准备好收入证明和推荐人。" },
    { en: "When would it be available?", zh: "什么时候可以入住？", note: "available from + 日期。" },
    { en: "I'd like to give notice.", zh: "我想通知退租。", note: "give notice = 提前通知（退租、辞职都用）。" }
  ],
  patterns: [
    { p: "Is ___ included in the rent?", zh: "房租包括___吗？", slots: [["water", "水费"], ["internet", "网费"], ["furniture", "家具"]] },
    { p: "How far is it from ___?", zh: "离___多远？", slots: [["the station", "车站"], ["the nearest school", "最近的学校"], ["the shops", "商店"]] },
    { p: "Can I ___ before I move in?", zh: "入住前我能___吗？", slots: [["see the condition report", "看房屋状况报告"], ["have another look", "再看一次"], ["measure the rooms", "量一下房间"]] }
  ],
  words: [
    { en: "open inspection", ipa: "ˌəʊpən ɪnˈspekʃən", zh: "公开看房", ex: "There's an open inspection at 10.", exZh: "十点有公开看房。", tip: "看房时间通常只有 15 分钟，提前到。" },
    { en: "negotiable", ipa: "nɪˈɡəʊʃiəbəl", zh: "可协商的", ex: "The price is negotiable.", exZh: "价格可以商量。", tip: "negotiate 谈判 → negotiable。" },
    { en: "condition report", ipa: "kənˈdɪʃən rɪˌpɔːt", zh: "房屋状况报告", ex: "Check the condition report carefully.", exZh: "仔细核对房屋状况报告。", tip: "入住时记录房屋现状，退押金时用来对照。" },
    { en: "furnished", ipa: "ˈfɜːnɪʃt", zh: "带家具的", ex: "Is it furnished or unfurnished?", exZh: "带家具还是不带？", tip: "furniture 家具 → furnish 配家具。" },
    { en: "tenant", ipa: "ˈtenənt", zh: "租客", ex: "The previous tenant left last week.", exZh: "上一任租客上周搬走了。", tip: "ten(持有) → 持有使用权的人。" },
    { en: "utilities", ipa: "juːˈtɪlətiz", zh: "水电煤气", ex: "Utilities aren't included.", exZh: "不包水电。", tip: "utility 公共设施。" },
    { en: "notice", ipa: "ˈnəʊtɪs", zh: "提前通知", ex: "You need to give 21 days' notice.", exZh: "要提前 21 天通知。", tip: "各州规定不同，查当地租房法。" },
    { en: "lease", ipa: "liːs", zh: "租约", ex: "Can we break the lease early?", exZh: "能提前解约吗？", tip: "fixed-term lease 固定期限，periodic 周期续租。" }
  ],
  aussie: [
    { en: "Granny flat", zh: "后院独立小屋", note: "主屋后院的小房子，常出租。", ex: "They rent out the granny flat." },
    { en: "Split system", zh: "分体空调", note: "澳洲房屋广告常写 split system air con。", ex: "Is there a split system in the bedroom?" }
  ],
  tip: { title: "租房申请攻略", body: "热门地区一套房很多人申请。提高成功率：准备好身份证件、收入证明（payslips）、银行对账单、过往租房记录或推荐信，看完当天就提交。入住时仔细检查 condition report，有问题拍照并在规定时间内写上去，这关系到退押金。退租要按规定提前 give notice。" },
  quiz: [
    { ctx: "看房时你想问租金能不能谈。", say: "", opts: ["Is the rent negotiable?", "Can rent be smaller?", "Rent cheap please?"], a: 0, why: "negotiable = 可商量。" },
    { ctx: "你想知道房租包不包网费。", say: "", opts: ["Is internet included in the rent?", "Rent has internet in?", "Internet free?"], a: 0, why: "Is ... included in the rent?" },
    { ctx: "入住时 condition report 上没写墙上的洞，你应该？", say: "", opts: ["拍照并在报告上补充说明", "不管它", "自己补好"], a: 0, why: "否则退租时可能被扣押金。" },
    { ctx: "你要搬走，需要通知中介。", say: "", opts: ["I'd like to give notice.", "I'd like to give you a note.", "I go away."], a: 0, why: "give notice = 提前通知退租。" },
    { ctx: "中介说 Pets are considered on application，意思是？", say: "Pets are considered on application.", opts: ["宠物在申请时视情况考虑", "不允许宠物", "宠物要另外申请护照"], a: 0, why: "consider = 考虑。" }
  ]
},
{
  id: "u22", n: 22, stage: 3, level: "B1", icon: "plane", color: "#0369A1",
  title: "机场和旅行", titleEn: "Travel",
  goal: "值机、过海关申报、订酒店、旅途中问题处理",
  dialogue: {
    title: "回国值机", scene: "你在机场值机柜台办理登机。",
    roles: { A: "值机员", B: "你" },
    lines: [
      { r: "A", en: "Hi there. Where are you flying to today?", zh: "你好，今天飞哪里？" },
      { r: "B", en: "Shanghai. Here's my passport.", zh: "上海。这是我的护照。" },
      { r: "A", en: "Thanks. Are you checking any bags?", zh: "谢谢。要托运行李吗？" },
      { r: "B", en: "Just this one. Is it over the limit?", zh: "就这一件。超重了吗？" },
      { r: "A", en: "It's twenty-four kilos, so you're fine. Would you like a window or an aisle seat?", zh: "24 公斤，没问题。要靠窗还是靠过道？" },
      { r: "B", en: "An aisle seat, please. Is the flight on time?", zh: "靠过道，谢谢。航班准时吗？" },
      { r: "A", en: "Yes. Boarding starts at ten fifteen from gate thirty-two.", zh: "准时。10:15 在 32 号登机口开始登机。" },
      { r: "B", en: "Thanks. Where do I go for security?", zh: "谢谢。安检在哪里？" },
      { r: "A", en: "Just up the escalator on your left. Have a good flight!", zh: "左边扶梯上去就是。旅途愉快！" }
    ]
  },
  chunks: [
    { en: "Are you checking any bags?", zh: "要托运行李吗？", note: "check a bag = 托运。carry-on 手提行李。" },
    { en: "Is it over the limit?", zh: "超重了吗？", note: "limit = 限额。" },
    { en: "An aisle seat, please.", zh: "我要靠过道的座位。", note: "window seat 靠窗。" },
    { en: "Is the flight on time?", zh: "航班准时吗？", note: "delayed 延误，cancelled 取消。" },
    { en: "I have some food to declare.", zh: "我有食物要申报。", note: "入境澳洲必须如实申报食物，否则会被重罚。" },
    { en: "I'd like to check in, please.", zh: "我要办入住。", note: "酒店前台用；退房是 check out。" }
  ],
  patterns: [
    { p: "Where do I go for ___?", zh: "___在哪里？", slots: [["security", "安检"], ["the transfer desk", "转机柜台"], ["baggage claim", "行李提取"]] },
    { p: "My ___ is delayed.", zh: "我的___延误了。", slots: [["flight", "航班"], ["connecting flight", "转机航班"], ["luggage", "行李"]] },
    { p: "Does the room have ___?", zh: "房间有___吗？", slots: [["free Wi-Fi", "免费无线网"], ["a fridge", "冰箱"], ["parking", "停车位"]] }
  ],
  words: [
    { en: "boarding pass", ipa: "ˈbɔːdɪŋ pɑːs", zh: "登机牌", ex: "Can I see your boarding pass?", exZh: "能看下登机牌吗？", tip: "board 上船/上飞机。" },
    { en: "carry-on", ipa: "ˈkæri ɒn", zh: "手提行李", ex: "Only one carry-on bag allowed.", exZh: "只允许一件手提行李。", tip: "carry(带)+on(上) → 带上飞机。" },
    { en: "declare", ipa: "dɪˈkleə", zh: "申报", ex: "Do you have anything to declare?", exZh: "有东西要申报吗？", tip: "澳洲生物安全检查极严，肉、蛋、水果、种子要申报。" },
    { en: "customs", ipa: "ˈkʌstəmz", zh: "海关", ex: "We went through customs quickly.", exZh: "我们很快过了海关。", tip: "custom 习惯，customs 海关（复数）。" },
    { en: "gate", ipa: "ɡeɪt", zh: "登机口", ex: "The gate has changed.", exZh: "登机口换了。", tip: "留意广播 gate change。" },
    { en: "layover", ipa: "ˈleɪəʊvə", zh: "中转停留", ex: "We have a three-hour layover in Singapore.", exZh: "我们在新加坡中转三小时。", tip: "也说 stopover（停留更长）。" },
    { en: "jet lag", ipa: "ˈdʒet læɡ", zh: "时差反应", ex: "I've still got jet lag.", exZh: "我还在倒时差。", tip: "jet 喷气机 + lag 滞后。" },
    { en: "itinerary", ipa: "aɪˈtɪnərəri", zh: "行程", ex: "Here's our itinerary.", exZh: "这是我们的行程。", tip: "it(走) → 行程。" }
  ],
  aussie: [
    { en: "Servo stop", zh: "加油站停一下", note: "自驾游路上 servo 是补给点。", ex: "Let's have a servo stop and grab a pie." },
    { en: "Road trip", zh: "公路旅行", note: "澳洲人最爱自驾游，注意乡下路上有袋鼠（roos），黄昏开车要小心。", ex: "We're doing a road trip up the coast." }
  ],
  tip: { title: "入境澳洲必须申报", body: "入境卡上问是否携带食物、植物、动物制品，不确定就勾 Yes 申报。申报了即使被没收也不会罚款；不申报被查到可能罚款甚至取消签证。国内航班也有液体限制。登机前查 gate change，晚到可能被拒登机。" },
  quiz: [
    { ctx: "值机员问要不要托运行李，你有一件。", say: "Are you checking any bags?", opts: ["Just this one.", "I check my bag myself.", "No bag check me."], a: 0, why: "Just this one = 就这一件。" },
    { ctx: "入境时你带了家里做的香肠，应该？", say: "Do you have anything to declare?", opts: ["Yes, I have some food to declare.", "No, nothing.", "It's only sausage, so no."], a: 0, why: "必须申报，否则可能被重罚。" },
    { ctx: "你想要靠窗的座位。", say: "Window or aisle?", opts: ["Window, please.", "Window is me.", "I window."], a: 0, why: "直接说 Window, please。" },
    { ctx: "你找不到行李提取处。", say: "", opts: ["Excuse me, where do I go for baggage claim?", "Where my bag?", "Bag place where?"], a: 0, why: "Where do I go for...?" },
    { ctx: "到酒店前台，你要办入住。", say: "", opts: ["Hi, I'd like to check in. The booking's under Lei.", "Hi, I want room now.", "Hi, check me."], a: 0, why: "check in + 说明预订名字。" }
  ]
},
{
  id: "u23", n: 23, stage: 3, level: "B1", icon: "footy", color: "#B45309",
  title: "运动、海滩和周末", titleEn: "Sport & the beach",
  goal: "聊体育、去海滩注意安全、约朋友出去玩",
  dialogue: {
    title: "聊球赛", scene: "周一同事跟你聊周末的球赛。",
    roles: { A: "同事 Mick", B: "你" },
    lines: [
      { r: "A", en: "Did you catch the footy on the weekend?", zh: "周末看球了吗？" },
      { r: "B", en: "Yeah, I watched a bit. Who do you go for?", zh: "看了一点。你支持哪个队？" },
      { r: "A", en: "The Swans, of course. They got smashed, though.", zh: "当然是天鹅队。不过他们被打惨了。" },
      { r: "B", en: "Oh no. I don't really get the rules yet, to be honest.", zh: "哎呀。说实话我还不太懂规则。" },
      { r: "A", en: "No worries, it's pretty confusing at first. Wanna come to a game with us?", zh: "没事，一开始都挺难懂的。想跟我们去看场比赛吗？" },
      { r: "B", en: "I'd love to! When's the next home game?", zh: "很想去！下一场主场是什么时候？" },
      { r: "A", en: "Saturday night. We usually grab a feed before the game.", zh: "周六晚上。我们一般赛前先吃点东西。" },
      { r: "B", en: "Sounds good. Count me in!", zh: "听起来不错，算我一个！" }
    ]
  },
  chunks: [
    { en: "Did you catch the footy?", zh: "你看球赛了吗？", note: "catch = 看（比赛、节目）。footy 指当地流行的橄榄球/澳式足球。" },
    { en: "Who do you go for?", zh: "你支持哪个队？", note: "澳洲说 go for，美国说 root for。" },
    { en: "They got smashed.", zh: "他们被打惨了。", note: "smashed = 惨败（口语）。" },
    { en: "I don't really get the rules.", zh: "我不太懂规则。", note: "get = 理解。" },
    { en: "Count me in!", zh: "算我一个！", note: "不想去：Count me out。" },
    { en: "Always swim between the flags.", zh: "一定要在旗子之间游泳。", note: "红黄旗之间有救生员看护，是海滩安全第一条。" }
  ],
  patterns: [
    { p: "Do you want to ___ this weekend?", zh: "这周末想___吗？", slots: [["go for a swim", "去游泳"], ["go for a bushwalk", "去丛林徒步"], ["watch the game", "看比赛"]] },
    { p: "I'm keen to try ___.", zh: "我很想试试___。", slots: [["surfing", "冲浪"], ["lawn bowls", "草地滚球"], ["camping", "露营"]] },
    { p: "Don't forget your ___.", zh: "别忘了带___。", slots: [["sunscreen", "防晒霜"], ["hat", "帽子"], ["water bottle", "水壶"]] }
  ],
  words: [
    { en: "match", ipa: "mætʃ", zh: "比赛", ex: "The match starts at seven.", exZh: "比赛七点开始。", tip: "也说 game。" },
    { en: "team", ipa: "tiːm", zh: "队", ex: "Which team are you on?", exZh: "你在哪个队？", tip: "home team 主队，away team 客队。" },
    { en: "score", ipa: "skɔː", zh: "比分", ex: "What's the score?", exZh: "比分多少？", tip: "澳音读“斯高”。" },
    { en: "lifeguard", ipa: "ˈlaɪfɡɑːd", zh: "救生员", ex: "Swim near the lifeguards.", exZh: "在救生员附近游泳。", tip: "life(生命)+guard(守卫)。" },
    { en: "rip", ipa: "rɪp", zh: "离岸流", ex: "Watch out for rips.", exZh: "小心离岸流。", tip: "澳洲海滩最大危险。被卷走别逆流游，举手求救。" },
    { en: "bushwalk", ipa: "ˈbʊʃwɔːk", zh: "丛林徒步", ex: "We went on a bushwalk.", exZh: "我们去丛林徒步了。", tip: "澳洲说 bushwalk，别处叫 hiking。" },
    { en: "sunburnt", ipa: "ˈsʌnbɜːnt", zh: "晒伤的", ex: "I got really sunburnt.", exZh: "我晒伤得很厉害。", tip: "澳洲紫外线极强，阴天也会晒伤。" },
    { en: "season ticket", ipa: "ˈsiːzən ˌtɪkɪt", zh: "季票", ex: "He's got a season ticket.", exZh: "他有季票。", tip: "也叫 membership（会员）。" }
  ],
  aussie: [
    { en: "Footy", zh: "橄榄球 / 澳式足球", note: "维州、南澳、西澳多指 AFL（澳式足球），新州、昆州多指 NRL（橄榄球联盟）。", ex: "Are you going to the footy?" },
    { en: "Grab a feed", zh: "吃顿饭", note: "feed = 一顿饭（口语）。", ex: "Let's grab a feed after work." }
  ],
  tip: { title: "海滩安全：Slip, Slop, Slap", body: "澳洲经典防晒口号：Slip（穿上衣）、Slop（涂防晒）、Slap（戴帽子），后来加上 Seek（找阴凉）、Slide（戴墨镜）。只在 red and yellow flags 之间游泳。遇到离岸流（rip）不要逆流，保持漂浮并举手求救。体育是聊天神器：问 Who do you go for? 很快就能打开话题。" },
  quiz: [
    { ctx: "同事问你支持哪个队，你还没有主队。", say: "Who do you go for?", opts: ["I haven't picked a team yet. Who do you go for?", "I go for the bus.", "I don't go."], a: 0, why: "go for 在这里是“支持”。" },
    { ctx: "朋友约你去看比赛，你想去。", say: "Wanna come to the game?", opts: ["Count me in!", "Count me out!", "Count numbers."], a: 0, why: "Count me in = 算我一个。" },
    { ctx: "朋友问你该在哪里游泳，你怎么回答？", say: "", opts: ["Swim between the red and yellow flags.", "Swim where nobody else is.", "Swim near the rocks."], a: 0, why: "红黄旗之间有救生员看护。" },
    { ctx: "同事说球队 got smashed，意思是？", say: "They got smashed.", opts: ["输得很惨", "喝醉了", "赢得很轻松"], a: 0, why: "smashed 在体育里是惨败（也可指喝醉，看语境）。" },
    { ctx: "你想说你不太懂规则。", say: "", opts: ["I don't really get the rules.", "I don't take rules.", "Rules no."], a: 0, why: "get = 理解。" }
  ]
},
{
  id: "u24", n: 24, stage: 3, level: "B1", icon: "party", color: "#7C3AED",
  title: "节日和澳洲文化", titleEn: "Holidays & culture",
  goal: "聊节日安排、祝福、理解澳洲文化和价值观",
  dialogue: {
    title: "圣诞节计划", scene: "十二月，同事问你圣诞节怎么过。",
    roles: { A: "同事 Sarah", B: "你" },
    lines: [
      { r: "A", en: "Got any plans for Christmas?", zh: "圣诞节有安排吗？" },
      { r: "B", en: "Not really. What do Aussies usually do?", zh: "还没有。澳洲人一般怎么过？" },
      { r: "A", en: "Most people have a big lunch with family, usually seafood and a barbie.", zh: "大多数人和家人吃顿大午餐，一般是海鲜加烧烤。" },
      { r: "B", en: "That sounds different. In China, we celebrate Lunar New Year instead.", zh: "听起来很不一样。在中国我们主要过春节。" },
      { r: "A", en: "Oh, I'd love to hear about that. You should come to ours on Boxing Day.", zh: "哦，我很想听听。节礼日你来我们家吧。" },
      { r: "B", en: "Thanks, that's really kind. Should I bring anything?", zh: "谢谢，你真好。我需要带什么吗？" },
      { r: "A", en: "Maybe some dumplings? Everyone would love that.", zh: "带点饺子？大家肯定喜欢。" },
      { r: "B", en: "Too easy. Merry Christmas, Sarah!", zh: "没问题。圣诞快乐，Sarah！" }
    ]
  },
  chunks: [
    { en: "Got any plans for Christmas?", zh: "圣诞节有安排吗？", note: "省略了 Have you。也可换成 the long weekend / the holidays。" },
    { en: "What do Aussies usually do?", zh: "澳洲人一般怎么过？", note: "问文化习俗的好句子，对方通常很乐意讲。" },
    { en: "We celebrate Lunar New Year.", zh: "我们过春节。", note: "澳洲多用 Lunar New Year 指农历新年。" },
    { en: "You should come to ours.", zh: "你来我们家吧。", note: "ours = our place。" },
    { en: "That's really kind.", zh: "你真好。", note: "感谢别人的好意。" },
    { en: "Have a safe and happy holiday!", zh: "假期平安快乐！", note: "澳洲人节前常用的祝福。" }
  ],
  patterns: [
    { p: "Are you doing anything for ___?", zh: "___你有什么安排吗？", slots: [["the long weekend", "长周末"], ["Easter", "复活节"], ["New Year's Eve", "跨年夜"]] },
    { p: "In China, we usually ___.", zh: "在中国，我们一般___。", slots: [["eat dumplings", "吃饺子"], ["give red envelopes", "发红包"], ["visit our families", "走亲戚"]] },
    { p: "Happy ___!", zh: "___快乐！", slots: [["Christmas", "圣诞"], ["Lunar New Year", "新年"], ["Australia Day", "澳洲日"]] }
  ],
  words: [
    { en: "celebrate", ipa: "ˈseləbreɪt", zh: "庆祝", ex: "How do you celebrate?", exZh: "你们怎么庆祝？", tip: "celebration 名词。" },
    { en: "public holiday", ipa: "ˌpʌblɪk ˈhɒlədeɪ", zh: "公共假日", ex: "Monday's a public holiday.", exZh: "周一是公众假期。", tip: "各州的公共假日略有不同。" },
    { en: "long weekend", ipa: "ˌlɒŋ ˈwiːkend", zh: "长周末", ex: "We're going away for the long weekend.", exZh: "长周末我们出去玩。", tip: "周五或周一放假 = 连休三天。" },
    { en: "tradition", ipa: "trəˈdɪʃən", zh: "传统", ex: "It's a family tradition.", exZh: "这是家庭传统。", tip: "traditional 形容词。" },
    { en: "Boxing Day", ipa: "ˈbɒksɪŋ deɪ", zh: "节礼日（12 月 26 日）", ex: "The Boxing Day sales are huge.", exZh: "节礼日打折力度很大。", tip: "不是拳击日！是送礼盒的日子，现在是购物节和板球赛日。" },
    { en: "Anzac Day", ipa: "ˈænzæk deɪ", zh: "澳新军团日（4 月 25 日）", ex: "We went to the dawn service on Anzac Day.", exZh: "澳新军团日我们去了黎明纪念仪式。", tip: "纪念战争中的军人，气氛庄重，不说 Happy Anzac Day。" },
    { en: "multicultural", ipa: "ˌmʌltiˈkʌltʃərəl", zh: "多元文化的", ex: "Australia is very multicultural.", exZh: "澳洲是多元文化国家。", tip: "multi(多)+cultural(文化的)。" },
    { en: "volunteer", ipa: "ˌvɒlənˈtɪə", zh: "志愿者", ex: "I volunteer at the food bank.", exZh: "我在食物银行做志愿者。", tip: "做志愿者是积累本地经验、交朋友的好方法。" }
  ],
  aussie: [
    { en: "Fair go", zh: "公平的机会", note: "澳洲核心价值观：人人都该有公平机会。", ex: "Everyone deserves a fair go." },
    { en: "Have a good one", zh: "祝你愉快", note: "告别时万能的祝福。", ex: "See ya, have a good one!" }
  ],
  tip: { title: "澳洲文化关键词", body: "Mateship（伙伴情谊）、a fair go（公平机会）、讲究平等、不喜欢炫耀（tall poppy syndrome，冒尖的人容易被说）。主要节日：1 月 26 日 Australia Day、4 月 25 日 Anzac Day（庄重纪念）、复活节长周末、圣诞（夏天，常去海边、吃海鲜烧烤）、12 月 26 日 Boxing Day。分享自己的文化（比如春节、饺子）是交朋友的好话题。" },
  quiz: [
    { ctx: "同事问你圣诞节有没有安排，你还没有。", say: "Got any plans for Christmas?", opts: ["Not really. What do Aussies usually do?", "No plan. Bye.", "Christmas is not Chinese."], a: 0, why: "回答 + 反问，自然延续话题。" },
    { ctx: "Anzac Day 应该怎么表达？", say: "", opts: ["Lest we forget.（勿忘）", "Happy Anzac Day, party time!", "Merry Anzac!"], a: 0, why: "Anzac Day 是庄重的纪念日。" },
    { ctx: "Boxing Day 是什么？", say: "", opts: ["12 月 26 日，购物打折和看板球的日子", "拳击比赛日", "搬家打包日"], a: 0, why: "Boxing Day 源于送礼盒的传统。" },
    { ctx: "朋友邀请你节礼日去她家，你很感动。", say: "You should come to ours on Boxing Day.", opts: ["Thanks, that's really kind. Should I bring anything?", "Okay, what food you have?", "Yes, I come eat."], a: 0, why: "表达感谢 + 问要带什么。" },
    { ctx: "你想介绍春节吃饺子的习俗。", say: "", opts: ["In China, we usually eat dumplings at Lunar New Year.", "China dumpling eat new year.", "We eat dumplings always every day."], a: 0, why: "In China, we usually + 动词。" }
  ]
}
);
