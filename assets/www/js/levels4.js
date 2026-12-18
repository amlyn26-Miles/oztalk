/* OzTalk 生活场景扩充 1：独立场景（不在课程单元里），每个都有基础、进阶、高阶三关 */
(function (G) {
var LIB = G.LIB;
LIB.scenes = (LIB.scenes || []).concat([
  { id: "police", title: "面对警察", emoji: "👮", cat: "安全和紧急", from: "TAFE" },
  { id: "library", title: "图书馆", emoji: "📚", cat: "社区和政府", from: "TAFE" },
  { id: "usedcar", title: "买二手车", emoji: "🚙", cat: "交通和出行", from: "TAFE" },
  { id: "tafe", title: "在 TAFE 上课", emoji: "🎓", cat: "学习和工作", from: "TAFE" },
  { id: "dentist", title: "看牙医", emoji: "🦷", cat: "医疗和健康" },
  { id: "ed", title: "医院急诊", emoji: "🏥", cat: "医疗和健康" },
  { id: "post", title: "邮局和快递", emoji: "📦", cat: "日常生活" },
  { id: "burglary", title: "家里被盗和保险", emoji: "🔐", cat: "安全和紧急" }
]);
LIB.levels = (LIB.levels || []).concat([
  // ================= 面对警察
  { u: "police", tier: 1, title: "到警察局报自行车被偷", scene: "你的自行车在火车站被偷了。你去警察局报案，警察问你基本信息。", roles: { A: "警察", B: "你" }, lines: [
    ["A", "Good morning. How can I help you?", "早上好，有什么可以帮您？"],
    ["B", "Hi. I'd like to report a stolen bike.", "你好，我想报案，我的自行车被偷了。"],
    ["A", "I'm sorry to hear that. Where and when did it happen?", "很遗憾。在哪里、什么时候发生的？"],
    ["B", "At Sunnybank train station, yesterday between eight am and six pm. It was locked to the bike rack.", "在 Sunnybank 火车站，昨天早八点到晚六点之间。锁在自行车架上。"],
    ["A", "Can you describe the bike?", "能描述一下自行车吗？"],
    ["B", "It's a black Giant mountain bike with a silver basket on the front.", "黑色的捷安特山地车，前面有个银色车筐。"],
    ["A", "Do you know the serial number?", "您知道车架号吗？"],
    ["B", "Yes, I have a photo of it on my phone. Here it is.", "知道，我手机里有照片，给你。"],
    ["A", "Great, that really helps. I'll give you a report number for your insurance.", "太好了，这很有帮助。我给您一个报案号，可以用于保险理赔。"]
  ], quiz: [
    ["说明来意。", "How can I help you?", ["I'd like to report a stolen bike.", "Bike gone.", "Somebody take bike."], 0, "report 报案；stolen 被偷的。"],
    ["说清时间地点。", "Where and when did it happen?", ["At Sunnybank station, yesterday between 8 am and 6 pm.", "Yesterday.", "Station."], 0, "地点 + 时间段。"],
    ["描述自行车。", "Can you describe the bike?", ["It's a black Giant mountain bike with a silver basket.", "A bike.", "Black."], 0, "颜色 + 品牌 + 类型 + 特征。"],
    ["警察给你报案号做什么用？", "I'll give you a report number.", ["保险理赔时用", "罚款用", "买新车用"], 0, "report number 报案号。"]
  ], keys: [
    ["I'd like to report a stolen bike.", "我想报案，自行车被偷了", ""],
    ["It was locked to the bike rack.", "它锁在自行车架上", ""],
    ["Can you describe it?", "能描述一下吗？", ""],
    ["the serial number", "（车架）序列号", ""],
    ["a report number", "报案号", ""]
  ]},
  { u: "police", tier: 2, title: "开车被警察拦下（随机呼气检测）", scene: "晚上开车回家，遇到警察的随机呼气酒精检测（RBT），还被问到驾照和车灯问题。", roles: { A: "警察", B: "你" }, lines: [
    ["A", "Evening. This is a random breath test. Have you had any alcohol tonight?", "晚上好，这是随机呼气检测。您今晚喝酒了吗？"],
    ["B", "No, officer, nothing at all.", "没有，警官，一点都没喝。"],
    ["A", "Can I see your driver's licence, please?", "请出示驾照。"],
    ["B", "Sure. It's a Queensland licence. Here you go.", "好的，昆州驾照，给您。"],
    ["A", "Thanks. I need you to blow into this until I say stop. Long, steady breath.", "谢谢。请对着这个吹气，直到我说停。长长地、稳稳地吹。"],
    ["A", "That's fine, zero. By the way, did you know your left brake light isn't working?", "没问题，零。顺便问一下，您知道左刹车灯坏了吗？"],
    ["B", "No, I didn't. I'm sorry, I'll get it fixed straight away.", "不知道。抱歉，我马上去修。"],
    ["A", "I'll let you off with a warning this time, but you need to fix it within seven days.", "这次只给您警告，但七天内必须修好。"],
    ["B", "Thank you, officer. I'll fix it tomorrow.", "谢谢警官，我明天就修。"],
    ["A", "No worries. Drive safely.", "好的，注意安全。"]
  ], quiz: [
    ["警察问你喝酒了吗。", "Have you had any alcohol tonight?", ["No, officer, nothing at all.", "Why you ask?", "Only a little beer, maybe."], 0, "如实、简短。称呼 officer 很礼貌。"],
    ["警察让你吹气。", "Blow into this until I say stop.", ["（长长地、稳稳地吹，直到警察说停）", "（吹一下就停）", "（问为什么要吹）"], 0, "按指示做，不要争辩。"],
    ["车灯坏了。", "Your left brake light isn't working.", ["I'm sorry, I didn't know. I'll get it fixed straight away.", "Not my fault.", "It's an old car."], 0, "道歉 + 表示马上处理。"],
    ["let you off with a warning 的意思是？", "I'll let you off with a warning.", ["这次只警告，不罚款", "要罚款", "要扣车"], 0, "let someone off 放过某人。"]
  ], keys: [
    ["a random breath test", "随机呼气（酒精）检测", "澳洲常见，简称 RBT。"],
    ["Can I see your driver's licence?", "请出示驾照", ""],
    ["Your brake light isn't working.", "你的刹车灯坏了", ""],
    ["I'll get it fixed straight away.", "我马上去修", ""],
    ["let you off with a warning", "只警告不罚", ""]
  ]},
  { u: "police", tier: 3, title: "目击偷车，给警察做证人陈述", scene: "你在购物中心停车场看到有人撬车后开走。警察来找你做证人陈述，你要描述嫌疑人从头到脚、车辆和逃跑方向。", roles: { A: "警察", B: "你" }, lines: [
    ["A", "Thanks for staying. I understand you saw what happened. Can you take me through it from the start?", "谢谢您留下来。听说您看到了经过，能从头讲一遍吗？"],
    ["B", "Sure. At about three fifteen, I was loading my shopping when I heard glass breaking two rows away.", "好的。大约三点十五分，我正往车里放东西，听到隔两排有玻璃碎的声音。"],
    ["B", "A man had smashed the driver's window of a white Mazda. He got in, and about a minute later he drove off.", "一个男的砸了一辆白色马自达的驾驶座车窗，上了车，大概一分钟后就开走了。"],
    ["A", "Can you describe him, from head to toe?", "能从头到脚描述他吗？"],
    ["B", "He was tall, maybe one eighty-five, thin, in his twenties. He had short dark hair and a beard.", "他很高，大概一米八五，瘦，二十多岁。短黑发，有胡子。"],
    ["B", "He was wearing a grey hoodie with the hood up, black track pants and white sneakers. He had a tattoo on his right hand.", "穿灰色连帽衫，帽子戴着，黑色运动裤，白色运动鞋。右手有纹身。"],
    ["A", "That's very detailed, thank you. Did you see the number plate?", "非常详细，谢谢。看到车牌了吗？"],
    ["B", "I got part of it: it started with five-two-four. It was a Queensland plate. There was a dent in the rear bumper.", "看到一部分：开头是 524，昆州车牌，后保险杠有个凹痕。"],
    ["A", "Which way did he go?", "他往哪个方向开？"],
    ["B", "He turned left out of the car park onto Logan Road, heading towards the city.", "他出停车场左转上了 Logan 路，往市区方向。"],
    ["A", "Would you be willing to sign a written statement and be contacted later if needed?", "您愿意签一份书面陈述，需要时接受联系吗？"],
    ["B", "Yes, of course. I also have a short video on my phone, if that helps.", "当然愿意。我手机里还有一段短视频，如果有帮助的话。"]
  ], quiz: [
    ["按时间顺序讲经过。", "Can you take me through it from the start?", ["At about 3:15, I was loading my shopping when I heard glass breaking.", "A man stole a car.", "It was bad."], 0, "过去进行时 + when 引出突发事件。"],
    ["从头到脚描述嫌疑人，先说什么？", "Describe him from head to toe.", ["身高、体型、年龄，再说头发、胡子", "先说鞋子", "只说他看起来很坏"], 0, "先整体，再从上到下。"],
    ["描述衣服。", "What was he wearing?", ["A grey hoodie with the hood up, black track pants and white sneakers.", "Normal clothes.", "Grey."], 0, "颜色 + 衣物名称。"],
    ["说出逃跑方向。", "Which way did he go?", ["He turned left onto Logan Road, heading towards the city.", "That way.", "Fast."], 0, "heading towards 朝……方向。"]
  ], keys: [
    ["take me through it from the start", "从头讲一遍", ""],
    ["from head to toe", "从头到脚", ""],
    ["He was wearing a grey hoodie.", "他穿着灰色连帽衫", ""],
    ["It started with five-two-four.", "（车牌）开头是 524", ""],
    ["heading towards the city", "往市区方向", ""]
  ]},
  // ================= 图书馆
  { u: "library", tier: 1, title: "办图书馆卡、借书", scene: "你第一次去社区图书馆，想办卡、借书，还想知道能借多久。", roles: { A: "馆员", B: "你" }, lines: [
    ["B", "Hi, I'd like to join the library. What do I need?", "你好，我想办图书馆卡，需要什么？"],
    ["A", "Just some ID with your current address, like a driver's licence or a bill.", "带有现住址的证件就行，比如驾照或账单。"],
    ["B", "Here's my licence. Is it free?", "这是我的驾照。办卡免费吗？"],
    ["A", "Yes, it's free for local residents. Here's your card.", "本地居民免费。这是您的卡。"],
    ["B", "Thanks. How long can I borrow books for?", "谢谢。书能借多久？"],
    ["A", "Three weeks, and you can renew them online twice.", "三周，可以在网上续借两次。"],
    ["B", "Do you have books in Chinese?", "有中文书吗？"],
    ["A", "Yes, the community languages section is over there, next to the magazines.", "有，社区语言区在那边，杂志旁边。"]
  ], quiz: [
    ["想办卡。", "Can I help you?", ["Hi, I'd like to join the library. What do I need?", "Card please.", "Library card free?"], 0, "join the library 办图书馆卡。"],
    ["问借期。", "Here's your card.", ["How long can I borrow books for?", "Books how long?", "When return?"], 0, "borrow … for 借多久。"],
    ["renew 是什么意思？", "You can renew them online twice.", ["续借", "退还", "买新书"], 0, "renew 续借、续期。"],
    ["找中文书。", "Anything else?", ["Do you have books in Chinese?", "Chinese book where?", "I want Chinese."], 0, ""]
  ], keys: [
    ["I'd like to join the library.", "我想办图书馆卡", ""],
    ["ID with your current address", "有现住址的证件", ""],
    ["How long can I borrow books for?", "书能借多久？", ""],
    ["You can renew them online.", "可以在网上续借", ""],
    ["the community languages section", "社区语言（外文书）区", ""]
  ]},
  { u: "library", tier: 2, title: "书弄丢了、还过期", scene: "你借的书逾期两周了，其中一本还找不到。你去图书馆问怎么处理。", roles: { A: "馆员", B: "你" }, lines: [
    ["B", "Hi, I've got some overdue books, and I'm afraid I've lost one of them.", "你好，我有几本书逾期了，恐怕还弄丢了一本。"],
    ["A", "That's OK, it happens. Let me look up your account.", "没关系，这种事常有。我查一下您的账户。"],
    ["A", "So these two are two weeks overdue. We don't charge late fees anymore, so that's fine.", "这两本逾期两周了。我们已经不收逾期费了，所以没问题。"],
    ["B", "Oh, that's a relief. What about the lost one? It's a children's book about dinosaurs.", "哦，那就放心了。丢的那本呢？是一本关于恐龙的儿童书。"],
    ["A", "If it doesn't turn up, there's a replacement fee of twenty-four dollars.", "如果找不到，要付 24 元赔偿费。"],
    ["B", "Can I have a bit more time to look for it? I think it might be at my mum's place.", "能多给我点时间找吗？可能在我妈妈家。"],
    ["A", "Sure, I'll renew it for another two weeks. If you find it, just bring it back.", "可以，我再给您续两周。找到了拿回来就行。"],
    ["B", "Thanks. Can I still borrow new books in the meantime?", "谢谢。这期间我还能借新书吗？"],
    ["A", "Yes, as long as you don't owe more than ten dollars.", "可以，只要欠款不超过十元。"]
  ], quiz: [
    ["承认书逾期和丢失。", "How can I help?", ["I've got some overdue books, and I'm afraid I've lost one.", "Books late.", "Sorry sorry, book gone."], 0, "I'm afraid… 委婉说坏消息。"],
    ["想多点时间找书。", "There's a replacement fee of $24.", ["Can I have a bit more time to look for it?", "Too expensive.", "I don't pay."], 0, ""],
    ["turn up 在这里的意思是？", "If it doesn't turn up…", ["找到、出现", "打开", "调高音量"], 0, "turn up 被找到、出现。"],
    ["问还能不能借书。", "I'll renew it for another two weeks.", ["Can I still borrow new books in the meantime?", "OK.", "More books?"], 0, "in the meantime 在此期间。"]
  ], keys: [
    ["overdue books", "逾期的书", ""],
    ["I'm afraid I've lost one.", "恐怕我弄丢了一本", ""],
    ["If it doesn't turn up…", "如果找不到……", ""],
    ["a replacement fee", "赔偿费", ""],
    ["in the meantime", "在此期间", ""]
  ]},
  { u: "library", tier: 3, title: "用图书馆的免费服务办事", scene: "你需要打印求职材料、找治安法官（JP）认证文件，还想报名免费英语会话班。你问图书馆员。", roles: { A: "馆员", B: "你" }, lines: [
    ["B", "Hi, I've got a few things I need help with today. Is that OK?", "你好，我今天有几件事需要帮忙，可以吗？"],
    ["A", "Of course. What do you need?", "当然。需要什么？"],
    ["B", "First, I need to print my resume and some job applications. How does printing work here?", "首先我要打印简历和一些求职申请。这里怎么打印？"],
    ["A", "You log in to any computer with your library card. Printing is twenty cents a page for black and white.", "用图书馆卡登录任何一台电脑，黑白打印每页两毛。"],
    ["B", "Second, I need some documents certified. Someone told me there's a JP here.", "其次，我需要认证一些文件。有人说这里有治安法官。"],
    ["A", "Yes, a Justice of the Peace is here on Thursdays from ten to twelve. Bring the originals and the copies.", "有的，治安法官每周四十点到十二点在，带上原件和复印件。"],
    ["B", "Do I need to make an appointment?", "需要预约吗？"],
    ["A", "No, it's first come, first served. It's free.", "不用，先到先得，免费。"],
    ["B", "Great. And lastly, I heard you have English conversation classes.", "太好了。最后，听说你们有英语会话班。"],
    ["A", "We do. They're on Monday evenings, free, and run by volunteers. I can add your name to the list.", "有的。每周一晚上，免费，由志愿者主持。我可以把你加到名单上。"],
    ["B", "Yes, please. Could you also give me a printed timetable of all the free programs?", "好的。能再给我一份所有免费项目的时间表吗？"]
  ], quiz: [
    ["有好几件事要办，开场先说明。", "Can I help you?", ["I've got a few things I need help with today. Is that OK?", "Many problems.", "Help me everything."], 0, "先让对方有准备。"],
    ["问打印怎么操作。", "What do you need?", ["First, I need to print my resume. How does printing work here?", "Print.", "Printer where?"], 0, "First / Second / Lastly 分条说。"],
    ["certify documents 是什么意思？", "I need some documents certified.", ["认证文件（复印件与原件一致）", "翻译文件", "销毁文件"], 0, "JP 可免费认证复印件。"],
    ["first come, first served 的意思是？", "It's first come, first served.", ["先到先得", "第一次免费", "要提前预约"], 0, ""]
  ], keys: [
    ["How does printing work here?", "这里怎么打印？", ""],
    ["I need some documents certified.", "我需要认证一些文件", ""],
    ["a Justice of the Peace (JP)", "治安法官（可认证文件）", ""],
    ["first come, first served", "先到先得", ""],
    ["Could you add my name to the list?", "能把我加到名单上吗？", ""]
  ]},
  // ================= 买二手车
  { u: "usedcar", tier: 1, title: "打电话问二手车广告", scene: "你在网上看到一辆二手车广告，打电话给卖家问基本情况。", roles: { A: "卖家", B: "你" }, lines: [
    ["B", "Hi, I'm calling about the Toyota Corolla you've advertised. Is it still available?", "你好，我打电话问你登广告的丰田卡罗拉，还在卖吗？"],
    ["A", "Yes, it is.", "还在。"],
    ["B", "Great. How many kilometres has it done?", "太好了。跑了多少公里？"],
    ["A", "About ninety-five thousand.", "大约九万五。"],
    ["B", "Does it have a full service history?", "有完整的保养记录吗？"],
    ["A", "Yes, it's been serviced every year at Toyota. I have all the receipts.", "有，每年都在丰田保养，收据都在。"],
    ["B", "Has it ever been in an accident?", "出过事故吗？"],
    ["A", "Just a small scratch on the back door. Nothing major.", "只有后门一道小划痕，没大问题。"],
    ["B", "Could I come and have a look at it on Saturday morning?", "我周六上午能来看看吗？"]
  ], quiz: [
    ["打电话问车。", "Hello?", ["Hi, I'm calling about the Toyota you've advertised. Is it still available?", "Car sell?", "Toyota how much?"], 0, "Is it still available? 还在卖吗？"],
    ["问里程。", "Yes, it is.", ["How many kilometres has it done?", "How old?", "Kilometres?"], 0, "has it done 跑了多少。"],
    ["service history 是什么？", "Does it have a full service history?", ["完整的保养记录", "服务态度", "车的历史故事"], 0, ""],
    ["约看车。", "Anything else?", ["Could I come and have a look at it on Saturday morning?", "I come.", "Saturday OK?"], 0, "have a look at 看一看。"]
  ], keys: [
    ["I'm calling about the car you've advertised.", "我打电话问你登广告的车", ""],
    ["Is it still available?", "还在卖吗？", ""],
    ["How many kilometres has it done?", "跑了多少公里？", ""],
    ["a full service history", "完整的保养记录", ""],
    ["Has it ever been in an accident?", "出过事故吗？", ""]
  ]},
  { u: "usedcar", tier: 2, title: "看车和试驾", scene: "你去看那辆车，要检查外观、发动机，试驾时注意问题，还要问清证件。", roles: { A: "卖家", B: "你" }, lines: [
    ["B", "Hi, I'm Ming, I called on Thursday. Thanks for letting me have a look.", "你好，我是明，周四打过电话。谢谢让我来看车。"],
    ["A", "No worries. Here it is.", "不客气，就是这辆。"],
    ["B", "Do you mind if I look under the bonnet?", "介意我看看引擎盖下面吗？"],
    ["A", "Go for it.", "随便看。"],
    ["B", "The tyres look fairly new. When were they replaced?", "轮胎看起来挺新的，什么时候换的？"],
    ["A", "About six months ago.", "大概六个月前。"],
    ["B", "Could I take it for a test drive?", "我能试驾一下吗？"],
    ["A", "Sure, I'll come with you.", "可以，我陪你一起。"],
    ["B", "I noticed it pulls a bit to the left when I brake. Have you noticed that?", "我发现刹车时车有点往左偏，你注意到了吗？"],
    ["A", "Hmm, maybe a little. It might need a wheel alignment.", "嗯，可能有一点，也许需要做四轮定位。"],
    ["B", "OK. Is the rego current, and does it come with a roadworthy certificate?", "好的。车辆登记还有效吗？有车况合格证吗？"]
  ], quiz: [
    ["想看发动机。", "Here it is.", ["Do you mind if I look under the bonnet?", "Open engine.", "Engine see."], 0, "bonnet 引擎盖（澳/英）。"],
    ["想试驾。", "Any questions?", ["Could I take it for a test drive?", "I drive now.", "Drive OK?"], 0, "take it for a test drive 试驾。"],
    ["试驾发现问题。", "How does it feel?", ["It pulls a bit to the left when I brake. Have you noticed that?", "It's bad.", "OK, good."], 0, "pull to the left 往左偏。"],
    ["roadworthy certificate 是什么？", "Does it come with a roadworthy?", ["车况合格证（过户时需要）", "保险单", "驾照"], 0, "昆州卖车需要 safety certificate / roadworthy。"]
  ], keys: [
    ["Do you mind if I look under the bonnet?", "介意我看看引擎盖下面吗？", ""],
    ["Could I take it for a test drive?", "我能试驾一下吗？", ""],
    ["It pulls to the left when I brake.", "刹车时往左偏", ""],
    ["Is the rego current?", "车辆登记还有效吗？", "rego = registration。"],
    ["a roadworthy certificate", "车况合格证", ""]
  ]},
  { u: "usedcar", tier: 3, title: "讲价、查车况、安全付款", scene: "你喜欢这辆车，但发现了几个问题。你要根据问题讲价，提出先查是否有欠款，并安排安全的付款方式。", roles: { A: "卖家", B: "你" }, lines: [
    ["B", "I'm interested, but I've found a few things. The brakes pull to the left, and the air conditioning isn't very cold.", "我有兴趣，但发现了几个问题。刹车往左偏，空调也不太冷。"],
    ["A", "They're only small things.", "都是小问题。"],
    ["B", "Maybe, but I got a quote: about four hundred dollars for the alignment and the air con regas.", "也许吧，但我问了报价：四轮定位加空调加氟大约四百。"],
    ["B", "You're asking twelve thousand. Would you take eleven thousand three hundred?", "你要价一万二，一万一千三你卖吗？"],
    ["A", "That's a bit low. I could do eleven seven.", "有点低。一万一千七可以。"],
    ["B", "How about eleven five, and I can pay this week?", "一万一千五，我这周就付款，怎么样？"],
    ["A", "OK, eleven five. Deal.", "好，一万一千五，成交。"],
    ["B", "Great. Before I pay, I'll do a PPSR check to make sure there's no money owing on it and it's not stolen.", "好。付款前我要查一下 PPSR，确认车上没有欠款也不是赃车。"],
    ["A", "That's fine, there's nothing owing.", "可以，没有欠款。"],
    ["B", "I'd prefer to pay by bank transfer when we sign the transfer form, rather than cash. Is that OK?", "我希望签过户表时用银行转账，而不是现金，可以吗？"],
    ["A", "Sure. Can you bring your licence so we can do the paperwork together?", "可以。你带上驾照，我们一起填文件。"]
  ], quiz: [
    ["根据发现的问题讲价。", "They're only small things.", ["Maybe, but I got a quote: about $400 to fix them.", "Small but bad.", "I don't want."], 0, "用维修报价作为讲价依据。"],
    ["报出你的价格。", "I'm asking $12,000.", ["Would you take $11,300?", "Too expensive!", "Cheaper please."], 0, "Would you take…? 讲价常用。"],
    ["再推一步。", "I could do $11,700.", ["How about $11,500, and I can pay this week?", "No.", "OK fine."], 0, "加上对卖家有利的条件（快速付款）。"],
    ["为什么要查 PPSR？", "Before I pay…", ["确认车没有贷款欠款、不是赃车", "查保险", "查车主地址"], 0, "车如有欠款，可能被金融公司收回。"]
  ], keys: [
    ["I've found a few things.", "我发现了几个问题", ""],
    ["Would you take…?", "……你卖吗？（讲价）", ""],
    ["How about…?", "……怎么样？", ""],
    ["no money owing on it", "车上没有欠款", ""],
    ["I'd prefer to pay by bank transfer.", "我希望银行转账", ""]
  ]},
  // ================= 在 TAFE 上课
  { u: "tafe", tier: 1, title: "到 TAFE 报名英语课", scene: "你想报名 TAFE 的英语课程，去咨询台问课程、时间和费用。", roles: { A: "工作人员", B: "你" }, lines: [
    ["B", "Hi, I'm interested in doing an English course. Can you tell me about the options?", "你好，我想上英语课，能介绍一下有哪些选择吗？"],
    ["A", "Sure. Are you a permanent resident?", "好的。您是永久居民吗？"],
    ["B", "Yes, I got my PR last year.", "是的，我去年拿到了永居。"],
    ["A", "Then you might be eligible for free classes through the AMEP program.", "那您可能符合 AMEP 项目的免费课程。"],
    ["B", "That's great. Are there evening classes? I work during the day.", "太好了。有晚上的课吗？我白天上班。"],
    ["A", "Yes, Tuesday and Thursday evenings, six to nine. There's also an online option.", "有，周二周四晚上六点到九点。也有网课。"],
    ["B", "How do I find out which level I should be in?", "我怎么知道自己该上哪个级别？"],
    ["A", "You'll do a short assessment first. I can book you in for next Monday.", "先做个简短测评。我可以帮您约下周一。"]
  ], quiz: [
    ["说明来意。", "How can I help?", ["I'm interested in doing an English course. Can you tell me about the options?", "English class.", "I want study."], 0, ""],
    ["你白天上班。", "You might be eligible for free classes.", ["Are there evening classes? I work during the day.", "Night?", "Day no."], 0, "说明原因。"],
    ["eligible 是什么意思？", "You might be eligible for free classes.", ["符合资格", "必须参加", "不能参加"], 0, ""],
    ["想知道自己的级别。", "There's also an online option.", ["How do I find out which level I should be in?", "Level?", "I am good level."], 0, "find out 弄清楚。"]
  ], keys: [
    ["I'm interested in doing an English course.", "我想上英语课", ""],
    ["Can you tell me about the options?", "能介绍一下有哪些选择吗？", ""],
    ["You might be eligible for…", "你可能符合……的条件", ""],
    ["Are there evening classes?", "有晚上的课吗？", ""],
    ["a short assessment", "简短测评", ""]
  ]},
  { u: "tafe", tier: 2, title: "作业来不及，向老师申请延期", scene: "你家里有事，作业没法按时交。你下课后找老师申请延期。", roles: { A: "老师", B: "你" }, lines: [
    ["B", "Excuse me, do you have a minute? It's about the writing assessment.", "打扰一下，您有一分钟吗？是关于写作考核的事。"],
    ["A", "Of course. What's up?", "当然。怎么了？"],
    ["B", "My mother is in hospital, and I've been visiting her every evening. I don't think I can finish by Friday.", "我妈妈住院了，我每天晚上都去看她。我觉得周五前完成不了。"],
    ["A", "I'm sorry to hear that. I hope she's OK.", "很遗憾，希望她没事。"],
    ["B", "Thank you. Would it be possible to have an extension of one week?", "谢谢。能延期一周吗？"],
    ["A", "Yes, that should be fine. You'll need to fill in an extension form, and attach something like a hospital letter if you can.", "可以。您需要填一张延期申请表，可以的话附上医院的证明之类的。"],
    ["B", "Sure, I can get a letter. And could you explain the second question again? I wasn't sure what it meant.", "好的，我可以开证明。还有，您能再解释一下第二题吗？我不太确定是什么意思。"],
    ["A", "It's asking you to compare two places you've lived. Talk about the similarities and the differences.", "它让你比较你住过的两个地方，谈相同点和不同点。"],
    ["B", "That makes sense now. Thank you so much for your help.", "现在明白了，非常感谢您的帮助。"]
  ], quiz: [
    ["找老师谈话。", "(下课后)", ["Excuse me, do you have a minute? It's about the writing assessment.", "Teacher, problem.", "I can't do homework."], 0, "先问是否有时间，再说主题。"],
    ["说明原因。", "What's up?", ["My mother is in hospital, and I don't think I can finish by Friday.", "I'm busy.", "Too hard."], 0, "具体原因 + 影响。"],
    ["提出延期请求。", "I hope she's OK.", ["Would it be possible to have an extension of one week?", "More time.", "Next week OK?"], 0, "extension 延期。"],
    ["没看懂题目。", "Anything else?", ["Could you explain the second question again? I wasn't sure what it meant.", "Question two no.", "I don't know."], 0, ""]
  ], keys: [
    ["Do you have a minute?", "您有一分钟吗？", ""],
    ["I don't think I can finish by Friday.", "我觉得周五前完成不了", ""],
    ["an extension of one week", "延期一周", ""],
    ["fill in an extension form", "填延期申请表", ""],
    ["Could you explain it again?", "能再解释一下吗？", ""]
  ]},
  { u: "tafe", tier: 3, title: "小组作业意见不合", scene: "你们三人小组要做一个演讲。一个组员什么都不做，另一个想全部自己来。你要协调分工。", roles: { A: "组员 Priya", B: "你" }, lines: [
    ["A", "Honestly, I think it's easier if I just write the whole presentation myself.", "说真的，我觉得我一个人写整个演讲更省事。"],
    ["B", "I appreciate you offering, but it's meant to be a group task, and we're all being assessed on it.", "谢谢你主动，但这是小组任务，我们每个人都要被评分。"],
    ["A", "But Tom hasn't done anything, and he doesn't answer messages.", "但 Tom 什么都没做，消息也不回。"],
    ["B", "I know, that's frustrating. Let's try once more. I'll call him tonight, rather than message him.", "我知道，很让人着急。我们再试一次，我今晚给他打电话而不是发消息。"],
    ["B", "How about we split it into three parts: introduction, main points and conclusion?", "我们把它分成三部分怎么样：开头、要点和结论？"],
    ["A", "OK, but I want to do the main points. That's the most important part.", "好，但我想做要点部分，那是最重要的。"],
    ["B", "That's fine with me. I'll do the introduction and the slides, and we'll give Tom the conclusion.", "我没问题。我做开头和幻灯片，结论给 Tom。"],
    ["A", "And if he still doesn't do it?", "如果他还是不做呢？"],
    ["B", "Then we'll talk to the teacher together by Wednesday, so it's fair for everyone.", "那我们周三前一起找老师谈，这样对每个人都公平。"],
    ["A", "That sounds reasonable. Let's set a deadline of Monday for our drafts.", "这很合理。我们定周一交初稿。"],
    ["B", "Agreed. I'll put it in the group chat so everyone's clear.", "同意。我发到群里，让大家都清楚。"]
  ], quiz: [
    ["组员想一个人包办。", "It's easier if I just write the whole thing myself.", ["I appreciate you offering, but it's meant to be a group task.", "Good, you do it.", "No, you can't."], 0, "先感谢，再说明原则。"],
    ["对另一个组员的不满。", "Tom hasn't done anything.", ["I know, that's frustrating. Let's try once more. I'll call him tonight.", "Tom is lazy.", "Forget Tom."], 0, "承认对方感受，提出新办法。"],
    ["提出分工。", "So what do we do?", ["How about we split it into three parts?", "Everyone do something.", "I don't know."], 0, "split into 分成。"],
    ["如果还是不行。", "And if he still doesn't do it?", ["Then we'll talk to the teacher together, so it's fair for everyone.", "Then we fail.", "I'll do his part."], 0, "有后备方案，公平处理。"]
  ], keys: [
    ["I appreciate you offering, but…", "谢谢你主动，但……", ""],
    ["it's meant to be a group task", "这本应是小组任务", ""],
    ["That's frustrating.", "很让人着急", ""],
    ["Let's split it into three parts.", "我们分成三部分", ""],
    ["so it's fair for everyone", "这样对每个人都公平", ""]
  ]},
  // ================= 看牙医
  { u: "dentist", tier: 1, title: "预约洗牙检查", scene: "你打电话给牙科诊所，预约检查和洗牙，问费用和医保。", roles: { A: "前台", B: "你" }, lines: [
    ["B", "Hi, I'd like to book a check-up and clean, please.", "你好，我想预约检查和洗牙。"],
    ["A", "Sure. Have you been to us before?", "好的。您以前来过吗？"],
    ["B", "No, this is my first time.", "没有，第一次。"],
    ["A", "We have an appointment on Tuesday at ten thirty, or Thursday at four.", "周二十点半或者周四四点有空。"],
    ["B", "Thursday at four would be great. How much does it cost?", "周四四点很好。多少钱？"],
    ["A", "It's two hundred and twenty dollars, including X-rays. Do you have private health insurance?", "220 元，含 X 光。您有私人医保吗？"],
    ["B", "Yes, with Bupa. Will I be able to claim on the spot?", "有，Bupa 的。能现场报销吗？"],
    ["A", "Yes, just bring your card, and you'll only pay the gap.", "可以，带上卡，您只需付差额。"]
  ], quiz: [
    ["预约洗牙检查。", "How can I help?", ["I'd like to book a check-up and clean, please.", "Teeth clean.", "Dentist please."], 0, ""],
    ["选时间。", "Tuesday at 10:30 or Thursday at 4?", ["Thursday at four would be great.", "Any.", "Tuesday no."], 0, ""],
    ["问能否现场报销。", "Do you have private health insurance?", ["Yes, with Bupa. Will I be able to claim on the spot?", "Yes.", "Insurance pay all?"], 0, "claim on the spot 现场报销。"],
    ["pay the gap 是什么意思？", "You'll only pay the gap.", ["只付保险报销后的差额", "付全款", "不用付钱"], 0, "gap 自付差额。"]
  ], keys: [
    ["I'd like to book a check-up and clean.", "我想预约检查和洗牙", ""],
    ["This is my first time.", "这是第一次", ""],
    ["private health insurance", "私人医保", ""],
    ["Can I claim on the spot?", "能现场报销吗？", ""],
    ["pay the gap", "付差额", ""]
  ]},
  { u: "dentist", tier: 2, title: "牙疼急诊", scene: "你半夜牙疼得睡不着，脸也肿了。早上一开门你就打电话，要说清症状争取当天看。", roles: { A: "前台", B: "你" }, lines: [
    ["B", "Hi, I've got a really bad toothache, and my face is swollen. Do you have any emergency appointments today?", "你好，我牙疼得厉害，脸也肿了。今天有急诊预约吗？"],
    ["A", "I'm sorry to hear that. Which side is it?", "很遗憾。是哪一边？"],
    ["B", "The lower right, at the back. It started yesterday, and I couldn't sleep at all last night.", "右下方，后面的牙。昨天开始的，昨晚一夜没睡。"],
    ["A", "Do you have a fever, or any trouble swallowing or breathing?", "有发烧吗？吞咽或呼吸困难吗？"],
    ["B", "I feel a bit hot, but I can swallow and breathe OK.", "感觉有点发热，但吞咽和呼吸都还好。"],
    ["A", "OK. We keep an emergency slot at eleven fifteen. Can you make that?", "好的。我们十一点十五分留了一个急诊名额，您能来吗？"],
    ["B", "Yes, I'll be there. Can I take anything for the pain in the meantime?", "能，我会到。这期间能吃什么止痛吗？"],
    ["A", "You can take paracetamol or ibuprofen as directed on the packet. If your swelling gets worse or you can't breathe, go to the hospital.", "可以按说明书吃扑热息痛或布洛芬。如果肿得更厉害或者呼吸困难，就去医院。"],
    ["B", "Thank you. See you at eleven fifteen.", "谢谢，十一点十五分见。"]
  ], quiz: [
    ["说明紧急情况。", "Good morning, Smile Dental.", ["I've got a really bad toothache, and my face is swollen. Do you have any emergency appointments?", "Tooth pain.", "Help, tooth!"], 0, "症状 + 需求一次说清。"],
    ["说出位置和时间。", "Which side is it?", ["The lower right, at the back. It started yesterday.", "This side.", "Right."], 0, "lower/upper 下/上；at the back 后面。"],
    ["问止痛办法。", "Can you make 11:15?", ["Yes. Can I take anything for the pain in the meantime?", "Yes, bye.", "Too late."], 0, ""],
    ["什么情况要去医院？", "Go to the hospital if…", ["肿得更厉害或者呼吸困难", "牙不疼了", "吃了药以后"], 0, "牙齿感染严重时可能危及呼吸。"]
  ], keys: [
    ["I've got a really bad toothache.", "我牙疼得厉害", ""],
    ["My face is swollen.", "我的脸肿了", ""],
    ["the lower right, at the back", "右下方后面", ""],
    ["Do you have any emergency appointments?", "有急诊预约吗？", ""],
    ["as directed on the packet", "按包装说明", ""]
  ]},
  { u: "dentist", tier: 3, title: "听懂治疗方案、比较费用", scene: "牙医说你需要根管治疗加牙冠，费用很高。你要问清必要性、其他选择、费用和分期。", roles: { A: "牙医", B: "你" }, lines: [
    ["A", "The X-ray shows the infection has reached the nerve. I'd recommend a root canal and then a crown.", "X 光显示感染已经到了神经。我建议做根管治疗，然后戴牙冠。"],
    ["B", "What does a root canal involve, and how many visits would it take?", "根管治疗是怎么做的？要来几次？"],
    ["A", "We remove the infected nerve and seal the tooth. Usually two or three visits, then the crown a few weeks later.", "我们去掉感染的神经，把牙封好。一般两三次，几周后再戴牙冠。"],
    ["B", "And roughly how much would all that cost?", "大概一共多少钱？"],
    ["A", "Around two thousand two hundred for the root canal and one thousand eight hundred for the crown.", "根管治疗约 2,200，牙冠约 1,800。"],
    ["B", "That's quite a lot. What are the other options?", "挺贵的。还有别的选择吗？"],
    ["A", "The alternative is to take the tooth out. That's about three hundred, but you'd lose the tooth and might want an implant later.", "另一个办法是拔掉，大约三百，但牙就没了，以后可能还想种牙。"],
    ["B", "If I don't do anything for now, what could happen?", "如果暂时什么都不做，会怎样？"],
    ["A", "The infection could spread, which can be dangerous. I wouldn't leave it.", "感染可能扩散，这可能很危险。我不建议拖着。"],
    ["B", "I understand. Could I have a written treatment plan with the item numbers, so I can check with my health fund?", "明白了。能给我一份带项目编号的书面治疗方案吗？我好向保险公司查询。"],
    ["A", "Of course. And we do offer payment plans if that helps.", "当然。如果有帮助，我们也提供分期付款。"]
  ], quiz: [
    ["想了解治疗过程。", "I'd recommend a root canal.", ["What does a root canal involve, and how many visits would it take?", "OK, do it.", "Is it painful? No!"], 0, "What does … involve? 包括什么步骤。"],
    ["觉得太贵，问替代方案。", "Around $4,000 in total.", ["That's quite a lot. What are the other options?", "Too expensive, bye.", "Cheaper please."], 0, ""],
    ["问不治疗的后果。", "The alternative is to take it out.", ["If I don't do anything for now, what could happen?", "I'll wait.", "OK."], 0, "了解风险再做决定。"],
    ["为什么要带项目编号的方案？", "Could I have a written treatment plan?", ["方便向私人医保查询能报多少", "为了投诉牙医", "为了翻译"], 0, "item numbers 医保报销的项目编号。"]
  ], keys: [
    ["What does it involve?", "具体是怎么做的？", ""],
    ["How many visits would it take?", "要来几次？", ""],
    ["What are the other options?", "还有别的选择吗？", ""],
    ["a written treatment plan with item numbers", "带项目编号的书面治疗方案", ""],
    ["Do you offer payment plans?", "你们提供分期付款吗？", ""]
  ]},
  // ================= 医院急诊
  { u: "ed", tier: 1, title: "急诊分诊台说明情况", scene: "你手被刀割伤，血止不住，去医院急诊。分诊护士问你情况。", roles: { A: "分诊护士", B: "你" }, lines: [
    ["A", "Hi, what's brought you in today?", "你好，今天怎么了？"],
    ["B", "I cut my hand with a kitchen knife about an hour ago. It won't stop bleeding.", "大约一小时前我被菜刀割伤了手，血止不住。"],
    ["A", "Let me have a look. How deep is it?", "我看看。有多深？"],
    ["B", "I think it's quite deep. I can't move my finger properly.", "我觉得挺深的，手指动不了。"],
    ["A", "When did you last have a tetanus shot?", "你上次打破伤风针是什么时候？"],
    ["B", "I'm not sure. Maybe more than ten years ago.", "不确定，可能十多年前了。"],
    ["A", "OK. Keep pressing on it and take a seat. A doctor will see you soon.", "好的，继续按住，先坐。医生很快会看你。"],
    ["B", "How long will the wait be, roughly?", "大概要等多久？"],
    ["A", "About an hour. If it gets worse, come back to the desk straight away.", "大概一小时。如果更严重了，马上回到这里。"]
  ], quiz: [
    ["说明伤情。", "What's brought you in today?", ["I cut my hand with a kitchen knife. It won't stop bleeding.", "Hand blood.", "Knife."], 0, "won't stop bleeding 血止不住。"],
    ["说明严重程度。", "How deep is it?", ["I think it's quite deep. I can't move my finger properly.", "Deep.", "Very very."], 0, "能不能动是医生关心的。"],
    ["tetanus shot 是什么？", "When did you last have a tetanus shot?", ["破伤风针", "流感疫苗", "止痛针"], 0, ""],
    ["问等候时间。", "A doctor will see you soon.", ["How long will the wait be, roughly?", "Now please.", "Why wait?"], 0, ""]
  ], keys: [
    ["I cut my hand with a kitchen knife.", "我被菜刀割伤了手", ""],
    ["It won't stop bleeding.", "血止不住", ""],
    ["I can't move my finger properly.", "我手指动不了", ""],
    ["a tetanus shot", "破伤风针", ""],
    ["How long will the wait be?", "要等多久？", ""]
  ]},
  { u: "ed", tier: 2, title: "带发烧的孩子看急诊", scene: "半夜两岁的孩子高烧不退、精神很差。你带他去急诊，要讲清体温、时间、吃喝和用药。", roles: { A: "护士", B: "你" }, lines: [
    ["A", "What's going on with your little one?", "宝宝怎么了？"],
    ["B", "He's had a high fever since this afternoon. It was thirty-nine point eight an hour ago.", "他从下午开始高烧，一小时前是 39.8 度。"],
    ["A", "Have you given him anything for it?", "给他吃过药吗？"],
    ["B", "Children's paracetamol at seven pm, five mils. It came down a bit, then went back up.", "晚上七点吃了儿童扑热息痛，5 毫升。降了一点，又升上去了。"],
    ["A", "Is he drinking and having wet nappies?", "他喝水吗？尿布有湿吗？"],
    ["B", "He's hardly drinking, and he's only had one wet nappy since lunch.", "他几乎不喝，午饭后只湿了一次尿布。"],
    ["A", "Any rash, vomiting or diarrhoea?", "有皮疹、呕吐或腹泻吗？"],
    ["B", "He vomited once, and I noticed some small red spots on his tummy just now.", "吐过一次，刚才我发现他肚子上有些小红点。"],
    ["A", "OK, I'm going to get the doctor to see him straight away.", "好，我马上让医生来看他。"],
    ["B", "Thank you. Is it serious?", "谢谢。严重吗？"],
    ["A", "We just want to check the rash carefully. You did the right thing bringing him in.", "我们只是要仔细检查一下皮疹。你带他来是对的。"]
  ], quiz: [
    ["说清发烧情况。", "What's going on?", ["He's had a high fever since this afternoon. It was 39.8 an hour ago.", "Hot.", "He is sick."], 0, "开始时间 + 具体体温。"],
    ["说明用药。", "Have you given him anything?", ["Children's paracetamol at 7 pm, five mils.", "Medicine.", "Yes."], 0, "药名 + 时间 + 剂量。"],
    ["说明吃喝和尿布。", "Is he drinking?", ["He's hardly drinking, and only one wet nappy since lunch.", "No.", "Little."], 0, "尿布少说明可能脱水。"],
    ["为什么护士马上叫医生？", "Any rash?", ["发烧加皮疹需要尽快排查严重感染", "因为孩子哭了", "因为排队的人少"], 0, "发烧 + 不褪色的红点要立即就医。"]
  ], keys: [
    ["He's had a high fever since this afternoon.", "他从下午开始高烧", ""],
    ["It came down, then went back up.", "降了一点又升上去了", ""],
    ["He's hardly drinking.", "他几乎不喝水", ""],
    ["wet nappies", "湿尿布", "nappy 尿布（澳/英）。"],
    ["some small red spots on his tummy", "肚子上有些小红点", ""]
  ]},
  { u: "ed", tier: 3, title: "出院时听懂医嘱", scene: "你父亲因为胸痛在急诊观察了一晚，要出院了。医生讲出院医嘱，你要确认用药、注意事项和复诊。", roles: { A: "医生", B: "你" }, lines: [
    ["A", "Good news. The tests show it wasn't a heart attack. It looks like angina, so we're happy for him to go home today.", "好消息。检查显示不是心脏病发作，看起来是心绞痛，今天可以回家了。"],
    ["B", "That's a relief. What does he need to do at home?", "那就放心了。回家后他要做什么？"],
    ["A", "We've started him on a new medication, aspirin, once a day with food. And this spray for chest pain.", "我们给他开了新药，阿司匹林，每天一次随餐吃。还有这个缓解胸痛的喷雾。"],
    ["B", "How should he use the spray?", "喷雾怎么用？"],
    ["A", "If he gets chest pain, sit down and spray once under the tongue. If it's not better in five minutes, use it again.", "如果胸痛，坐下在舌头下喷一下。五分钟不好再喷一次。"],
    ["A", "If the pain is still there five minutes after the second spray, call triple zero straight away.", "第二次喷后五分钟还疼，马上打 000。"],
    ["B", "So: sit down, one spray, wait five minutes, second spray, and if it's still there after five minutes, call triple zero.", "所以：坐下，喷一下，等五分钟，再喷一下，五分钟后还疼就打 000。"],
    ["A", "Exactly right.", "完全正确。"],
    ["B", "Does he need a follow-up appointment?", "需要复诊吗？"],
    ["A", "Yes, see his GP within a week, and we've referred him to a cardiologist. They'll call him.", "要，一周内看家庭医生，我们也转介了心脏专科，他们会打电话给他。"],
    ["B", "Can he still drive and go for his morning walks?", "他还能开车、早上散步吗？"],
    ["A", "Short walks are good. No driving for at least a couple of days, and check with the cardiologist.", "短距离散步很好。至少几天内不要开车，再问问心脏专科医生。"]
  ], quiz: [
    ["问回家注意事项。", "We're happy for him to go home.", ["That's a relief. What does he need to do at home?", "Bye, thanks.", "Is he OK?"], 0, ""],
    ["复述关键指示。", "…call triple zero straight away.", ["So: sit down, one spray, wait five minutes, second spray, and then call 000.", "OK, spray.", "Understood maybe."], 0, "复述是确认医嘱最好的方法。"],
    ["问复诊安排。", "Any other questions?", ["Does he need a follow-up appointment?", "Next time?", "Come back?"], 0, "follow-up 复诊。"],
    ["问日常活动。", "They'll call him.", ["Can he still drive and go for his morning walks?", "Can he do everything?", "Life normal?"], 0, "具体问活动，医生能具体回答。"]
  ], keys: [
    ["That's a relief.", "那就放心了", ""],
    ["once a day with food", "每天一次随餐吃", ""],
    ["spray once under the tongue", "在舌头下喷一下", ""],
    ["a follow-up appointment", "复诊", ""],
    ["We've referred him to a cardiologist.", "我们把他转介给了心脏专科", ""]
  ]},
  // ================= 邮局和快递
  { u: "post", tier: 1, title: "寄包裹回国", scene: "你在邮局寄一个包裹给中国的父母，要选寄送方式、填报关信息。", roles: { A: "工作人员", B: "你" }, lines: [
    ["B", "Hi, I'd like to send this parcel to China, please.", "你好，我想把这个包裹寄到中国。"],
    ["A", "Sure. Pop it on the scales. It's two point three kilos. Do you want standard or express?", "好的，放秤上。2.3 公斤。要普通还是快递？"],
    ["B", "What's the difference?", "有什么区别？"],
    ["A", "Standard takes two to four weeks and costs fifty-eight dollars. Express takes about a week and costs ninety-five.", "普通要二到四周，58 元；快递大约一周，95 元。"],
    ["B", "Standard is fine. It's not urgent.", "普通的就行，不急。"],
    ["A", "What's inside? You'll need to fill in this customs form.", "里面是什么？您需要填这张报关单。"],
    ["B", "Some clothes, vitamins and chocolate for my parents.", "给我父母的一些衣服、维生素和巧克力。"],
    ["A", "That's fine. Would you like tracking and insurance?", "可以。需要追踪和保险吗？"],
    ["B", "Just tracking, thanks.", "只要追踪，谢谢。"]
  ], quiz: [
    ["寄包裹。", "Next, please.", ["Hi, I'd like to send this parcel to China, please.", "China post.", "Send."], 0, ""],
    ["问两种方式的区别。", "Standard or express?", ["What's the difference?", "Cheap one.", "Fast one free?"], 0, ""],
    ["customs form 是什么？", "You'll need to fill in this customs form.", ["报关单", "收据", "会员卡"], 0, ""],
    ["说明内容物。", "What's inside?", ["Some clothes, vitamins and chocolate for my parents.", "Things.", "Secret."], 0, "如实申报。"]
  ], keys: [
    ["I'd like to send this parcel to China.", "我想把这个包裹寄到中国", ""],
    ["standard or express", "普通还是快递", ""],
    ["What's the difference?", "有什么区别？", ""],
    ["fill in a customs form", "填报关单", ""],
    ["Just tracking, thanks.", "只要追踪就好", ""]
  ]},
  { u: "post", tier: 2, title: "错过快递，去取件", scene: "你上班时快递来过，门上留了一张通知卡。你去邮局取件，但证件上的地址是旧的。", roles: { A: "工作人员", B: "你" }, lines: [
    ["B", "Hi, I got this card in my letterbox. I'd like to collect my parcel.", "你好，我信箱里收到这张卡，我来取包裹。"],
    ["A", "Can I see some photo ID, please?", "请出示带照片的证件。"],
    ["B", "Here's my driver's licence. Oh, it still has my old address. I moved last month.", "这是我的驾照。哦，上面还是旧地址，我上个月搬家了。"],
    ["A", "The name has to match, and the address should match the parcel. Do you have anything with your new address?", "名字要一致，地址也应该和包裹上的一样。您有带新地址的东西吗？"],
    ["B", "I have my electricity bill on my phone. Is that OK?", "我手机上有电费账单，可以吗？"],
    ["A", "Yes, that's fine. Here's your parcel.", "可以。这是您的包裹。"],
    ["B", "Thanks. Is there a way to stop this from happening again? I'm always at work.", "谢谢。有没有办法避免以后再这样？我总是在上班。"],
    ["A", "You can set up a free parcel locker, or choose a safe drop location in the app.", "您可以申请免费的包裹柜，或在 App 里选一个安全放置的地方。"],
    ["B", "A parcel locker sounds perfect. How do I set that up?", "包裹柜听起来很好，怎么申请？"]
  ], quiz: [
    ["来取件。", "Next, please.", ["Hi, I got this card in my letterbox. I'd like to collect my parcel.", "Parcel give me.", "Card."], 0, "collect 领取。"],
    ["证件地址是旧的。", "Can I see some photo ID?", ["Here's my licence. It still has my old address. I moved last month.", "Here.", "Old address, sorry."], 0, "主动说明情况。"],
    ["提供其他证明。", "Do you have anything with your new address?", ["I have my electricity bill on my phone. Is that OK?", "No.", "Phone?"], 0, ""],
    ["想避免再错过。", "Here's your parcel.", ["Is there a way to stop this from happening again?", "Thanks bye.", "Why you not deliver?"], 0, ""]
  ], keys: [
    ["I'd like to collect my parcel.", "我来取包裹", ""],
    ["some photo ID", "带照片的证件", ""],
    ["It still has my old address.", "上面还是旧地址", ""],
    ["Is there a way to stop this from happening again?", "有办法避免再发生吗？", ""],
    ["a parcel locker", "包裹柜", ""]
  ]},
  { u: "post", tier: 3, title: "网购包裹显示已送达但没收到", scene: "快递显示“已送达”，但你没收到，价值 400 元的耳机。你先联系快递公司，再联系卖家。", roles: { A: "客服", B: "你" }, lines: [
    ["B", "Hi, my tracking says my parcel was delivered yesterday at two pm, but I never received it.", "你好，追踪显示我的包裹昨天下午两点已送达，但我根本没收到。"],
    ["A", "I'm sorry about that. Have you checked with your neighbours and around your property?", "很抱歉。您问过邻居、在房子周围找过吗？"],
    ["B", "Yes, I've checked everywhere and asked both neighbours. Nobody has seen it.", "找遍了，也问了两边邻居，没人见过。"],
    ["A", "The driver's photo shows it was left at a front door. Is this your door?", "司机的照片显示放在一个前门口。这是您家的门吗？"],
    ["B", "No, that's not my door. Mine is blue, and that one is brown. It looks like it was delivered to the wrong address.", "不是，我家门是蓝色的，那个是棕色的。看来送错地址了。"],
    ["A", "Thanks for pointing that out. I'll open an investigation and contact the driver.", "谢谢指出。我会立案调查，联系司机。"],
    ["B", "How long will that take? The headphones were four hundred dollars.", "要多久？那副耳机 400 块。"],
    ["A", "Up to five business days. Since the sender sent it, the sender will need to claim any compensation.", "最多五个工作日。因为是寄件人寄的，赔偿需要由寄件人申请。"],
    ["B", "I see. So I should also contact the seller. Could you give me a case number to send them?", "明白了。所以我也要联系卖家。能给我一个案件号发给他们吗？"],
    ["A", "Sure, it's C-R-7-7-1-4-0.", "好的，CR77140。"],
    ["B", "Thanks. Under consumer law, the seller should send a replacement if it was never delivered to me, right?", "谢谢。根据消费者法，如果货物从没送到我手上，卖家应该补发，对吗？"]
  ], quiz: [
    ["说明问题。", "How can I help?", ["My tracking says it was delivered yesterday, but I never received it.", "Parcel gone.", "Where my parcel?"], 0, "tracking says… 追踪显示……"],
    ["你已经做过的事。", "Have you checked with your neighbours?", ["Yes, I've checked everywhere and asked both neighbours.", "No.", "Neighbours bad."], 0, "说明已经排查过。"],
    ["照片里不是你家的门。", "Is this your door?", ["No, mine is blue, and that one is brown. It was delivered to the wrong address.", "No.", "Maybe."], 0, "用具体细节证明送错了。"],
    ["问下一步谁负责赔偿。", "The sender will need to claim compensation.", ["So I should contact the seller. Could you give me a case number?", "You pay me.", "Not fair."], 0, "case number 案件号，方便卖家跟进。"]
  ], keys: [
    ["It says delivered, but I never received it.", "显示已送达，但我没收到", ""],
    ["I've checked everywhere.", "我找遍了", ""],
    ["It was delivered to the wrong address.", "送错地址了", ""],
    ["open an investigation", "立案调查", ""],
    ["Could you give me a case number?", "能给我一个案件号吗？", ""]
  ]},
  // ================= 家里被盗和保险
  { u: "burglary", tier: 1, title: "回家发现被盗，打警察非紧急热线", scene: "你下班回家发现后门被撬，笔记本电脑和首饰不见了，小偷已经走了。你打 Policelink 131 444 报案。", roles: { A: "Policelink", B: "你" }, lines: [
    ["A", "Policelink. Is anyone in danger right now?", "Policelink。现在有人有危险吗？"],
    ["B", "No, I don't think so. I just got home and someone has broken in. They've gone.", "我想没有。我刚到家发现有人闯进来过，他们已经走了。"],
    ["A", "OK. Please don't touch anything, so we can check for fingerprints. What's been taken?", "好的。请不要碰任何东西，我们要采指纹。丢了什么？"],
    ["B", "My laptop and some jewellery from the bedroom. The back door has been forced open.", "我的笔记本电脑和卧室里的一些首饰。后门被撬开了。"],
    ["A", "When did you leave home this morning?", "您今天早上几点出门的？"],
    ["B", "At about seven thirty. I got back at five forty-five.", "大约七点半，五点四十五回来的。"],
    ["A", "We'll send someone to take a report and check for evidence. It may be a few hours.", "我们会派人来做笔录、查证据，可能要几个小时。"],
    ["B", "Can I clean up in the meantime?", "这期间我能收拾吗？"],
    ["A", "Please leave the back door and bedroom as they are until the officers arrive.", "警察到之前，请保持后门和卧室原样。"]
  ], quiz: [
    ["接线员先问的是什么？", "Is anyone in danger right now?", ["现在有没有人有危险", "丢了多少钱", "你住哪里"], 0, "有危险打 000，没有危险打 131 444。"],
    ["说明情况。", "Is anyone in danger?", ["No. I just got home and someone has broken in. They've gone.", "Thief!", "I don't know."], 0, "break in 闯入（盗窃）。"],
    ["说出丢失物品和痕迹。", "What's been taken?", ["My laptop and some jewellery. The back door has been forced open.", "Many things.", "Everything!"], 0, "forced open 被撬开。"],
    ["为什么不要碰东西？", "Please don't touch anything.", ["方便警察采指纹和证据", "因为危险", "因为保险公司要来"], 0, ""]
  ], keys: [
    ["Someone has broken in.", "有人闯进来过（被盗了）", ""],
    ["What's been taken?", "丢了什么？", ""],
    ["The back door has been forced open.", "后门被撬开了", ""],
    ["check for fingerprints", "采指纹", ""],
    ["leave it as it is", "保持原样", ""]
  ]},
  { u: "burglary", tier: 2, title: "给保险公司报家财险理赔", scene: "警察来过后，你打电话给保险公司报理赔，要提供报案号、丢失清单和证明。", roles: { A: "保险公司", B: "你" }, lines: [
    ["B", "Hi, I'd like to make a claim on my contents insurance. My home was broken into on Tuesday.", "你好，我想用家财险理赔。我家周二被盗了。"],
    ["A", "I'm sorry to hear that. Have you reported it to the police?", "很遗憾。报警了吗？"],
    ["B", "Yes, the police report number is Q P two four oh one, eight eight three.", "报了，警察报案号是 QP24018883。"],
    ["A", "Thank you. What items were stolen?", "谢谢。哪些东西被偷了？"],
    ["B", "A laptop, a gold necklace, a ring and a watch. I've made a list with the approximate values.", "一台笔记本、一条金项链、一枚戒指和一块手表。我列了清单，有大概价值。"],
    ["A", "Do you have proof of ownership, like receipts or photos?", "有拥有证明吗，比如收据或照片？"],
    ["B", "I have the receipt for the laptop, and photos of the jewellery from a family wedding.", "有笔记本的收据，还有家庭婚礼时拍的首饰照片。"],
    ["A", "Great. Please upload them, along with the list. The back door damage is also covered.", "很好。请连同清单上传。后门的损坏也在保障范围内。"],
    ["B", "Do I need to pay an excess?", "我需要付自付额吗？"],
    ["A", "Yes, your excess is five hundred dollars. It'll be taken off the settlement.", "需要，您的自付额是 500 元，会从赔款中扣除。"]
  ], quiz: [
    ["报理赔。", "How can I help?", ["I'd like to make a claim on my contents insurance. My home was broken into.", "Thief, money.", "Insurance pay me."], 0, "contents insurance 家财险。"],
    ["提供报案号。", "Have you reported it to the police?", ["Yes, the police report number is QP24018883.", "Yes.", "Police slow."], 0, "保险理赔一般都要警察报案号。"],
    ["proof of ownership 是什么？", "Do you have proof of ownership?", ["证明东西是你的（收据、照片等）", "房产证", "身份证"], 0, ""],
    ["excess 是什么意思？", "Your excess is $500.", ["理赔时自己承担的部分", "额外赔偿", "保险费"], 0, ""]
  ], keys: [
    ["I'd like to make a claim.", "我想理赔", ""],
    ["contents insurance", "家财险", ""],
    ["the police report number", "警察报案号", ""],
    ["proof of ownership", "拥有证明", ""],
    ["an excess", "自付额", ""]
  ]},
  { u: "burglary", tier: 3, title: "保险赔得太少，申请复核", scene: "保险公司只赔你首饰 600 元，说没有收据。你有照片和估价证明，要求重新评估，不行就投诉到金融纠纷机构。", roles: { A: "理赔员", B: "你" }, lines: [
    ["A", "We've assessed your claim. We can offer six hundred dollars for the jewellery, since there are no receipts.", "我们评估了您的理赔。因为没有收据，首饰只能赔 600 元。"],
    ["B", "I'm disappointed with that offer. The necklace alone was worth about two thousand.", "我对这个赔偿很失望，光项链就值大约两千。"],
    ["A", "Without receipts, it's hard to confirm the value.", "没有收据很难确认价值。"],
    ["B", "I understand, but your policy says receipts are not the only proof. I've sent photos of me wearing it, and a valuation from a jeweller in two thousand nineteen.", "我理解，但你们的保单说收据不是唯一的证明。我发了戴项链的照片，还有 2019 年珠宝店的估价单。"],
    ["A", "I haven't seen the valuation. When did you send it?", "我没看到估价单。什么时候发的？"],
    ["B", "Last Thursday, with the subject line Claim C L five five three two. I'll resend it now.", "上周四，邮件标题是“理赔 CL5532”。我现在重发。"],
    ["A", "Thanks. I'll ask the assessor to review it.", "谢谢。我请评估员重新看一下。"],
    ["B", "I'd like a written decision with the reasons. If we can't agree, I'll lodge an internal complaint.", "我希望收到附理由的书面决定。如果谈不拢，我会提交内部投诉。"],
    ["A", "That's your right. You'll hear from us within ten business days.", "这是您的权利。十个工作日内会答复您。"],
    ["B", "And if I'm still not happy after the internal complaint?", "如果内部投诉后我还是不满意呢？"],
    ["A", "You can take it to AFCA, the Australian Financial Complaints Authority. It's free.", "您可以向澳洲金融投诉局 AFCA 投诉，是免费的。"]
  ], quiz: [
    ["对赔偿不满。", "We can offer $600.", ["I'm disappointed with that offer. The necklace alone was worth about $2,000.", "You are cheating!", "OK, fine."], 0, "表达失望 + 给出具体数字。"],
    ["用保单条款和证据反驳。", "Without receipts, it's hard to confirm the value.", ["Your policy says receipts aren't the only proof. I've sent photos and a valuation.", "I lost receipts, not my fault.", "Believe me."], 0, "引用对方条款 + 其他证据。"],
    ["要求书面结果。", "I'll ask the assessor to review it.", ["I'd like a written decision with the reasons.", "OK thanks.", "Quick please."], 0, "书面理由方便下一步投诉。"],
    ["AFCA 是什么？", "You can take it to AFCA.", ["免费的金融纠纷投诉机构", "警察局", "律师事务所"], 0, "保险、银行纠纷都可以找 AFCA。"]
  ], keys: [
    ["I'm disappointed with that offer.", "我对这个赔偿很失望", ""],
    ["Receipts are not the only proof.", "收据不是唯一的证明", ""],
    ["a valuation from a jeweller", "珠宝店的估价单", ""],
    ["a written decision with the reasons", "附理由的书面决定", ""],
    ["lodge an internal complaint", "提交内部投诉", ""]
  ]}
]);
})(window);
