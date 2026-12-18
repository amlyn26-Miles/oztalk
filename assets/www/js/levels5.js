/* OzTalk 生活场景扩充 2：独立场景，每个都有基础、进阶、高阶三关 */
(function (G) {
var LIB = G.LIB;
LIB.scenes = (LIB.scenes || []).concat([
  { id: "tradie", title: "请工人上门", emoji: "🔧", cat: "住房和家居" },
  { id: "childcare", title: "孩子托管", emoji: "🧸", cat: "家庭和孩子" },
  { id: "agedcare", title: "帮父母办养老服务", emoji: "👵", cat: "家庭和孩子" },
  { id: "vet", title: "看兽医", emoji: "🐶", cat: "日常生活" },
  { id: "utilities", title: "水电燃气网络", emoji: "💡", cat: "住房和家居" },
  { id: "driving", title: "学车和考驾照", emoji: "🚗", cat: "交通和出行" },
  { id: "injury", title: "工作中受伤", emoji: "🦺", cat: "学习和工作" },
  { id: "scam", title: "识破电话诈骗", emoji: "📵", cat: "安全和紧急" }
]);
LIB.levels = (LIB.levels || []).concat([
  // ================= 请工人
  { u: "tradie", tier: 1, title: "打电话请水管工报价", scene: "厨房水槽下面漏水。你打电话给水管工，描述问题、问上门费和时间。", roles: { A: "水管工", B: "你" }, lines: [
    ["A", "G'day, Steve's Plumbing.", "你好，Steve 水管。"],
    ["B", "Hi, I've got a leak under my kitchen sink. Could someone come and have a look?", "你好，我厨房水槽下面漏水，能派人来看看吗？"],
    ["A", "Sure. Is it a slow drip, or is water spraying out?", "可以。是慢慢滴，还是在喷水？"],
    ["B", "It's a slow drip, but the cupboard floor is getting wet.", "慢慢滴，但橱柜底板越来越湿了。"],
    ["A", "OK. I can come tomorrow morning between eight and ten.", "好。我明天早上八点到十点之间可以来。"],
    ["B", "That works. How much is the call-out fee?", "可以。上门费多少？"],
    ["A", "It's ninety-five, which includes the first half hour. After that it's thirty-five per quarter hour plus parts.", "95 元，含前半小时。之后每十五分钟 35 元，另加零件费。"],
    ["B", "OK, thanks. My address is fourteen Pine Street, Coopers Plains.", "好的，谢谢。我的地址是 Coopers Plains 区 Pine 街 14 号。"]
  ], quiz: [
    ["描述问题。", "Steve's Plumbing.", ["I've got a leak under my kitchen sink. Could someone come and have a look?", "Water problem.", "Come now."], 0, "leak 漏水。"],
    ["回答漏水程度。", "Is it a slow drip?", ["Yes, a slow drip, but the cupboard floor is getting wet.", "Water.", "I don't know."], 0, ""],
    ["call-out fee 是什么？", "How much is the call-out fee?", ["上门费", "电话费", "零件费"], 0, ""],
    ["parts 是什么意思？", "…plus parts.", ["另加零件费", "分几次付", "一部分"], 0, ""]
  ], keys: [
    ["I've got a leak under my kitchen sink.", "我厨房水槽下面漏水", ""],
    ["Could someone come and have a look?", "能派人来看看吗？", ""],
    ["a slow drip", "慢慢滴", ""],
    ["the call-out fee", "上门费", ""],
    ["plus parts", "另加零件费", ""]
  ]},
  { u: "tradie", tier: 2, title: "比较几份装修报价", scene: "你想换浴室的淋浴间，拿到三份报价，差别很大。你打电话问其中一家，弄清包含什么。", roles: { A: "装修师傅", B: "你" }, lines: [
    ["B", "Hi, it's Chen. Thanks for the quote for the shower. I've got a few questions before I decide.", "你好，我是陈。谢谢你淋浴间的报价，决定之前我有几个问题。"],
    ["A", "Sure, fire away.", "好，问吧。"],
    ["B", "Your quote is six thousand two hundred. Another one is four thousand five hundred. Does yours include waterproofing?", "你的报价是 6,200，另一家是 4,500。你的包括防水吗？"],
    ["A", "Yes, waterproofing, tiles, the screen and taking away the rubbish. It's all in there.", "包括，防水、瓷砖、玻璃隔断和清运垃圾都包含了。"],
    ["B", "And are you licensed with the QBCC? Is the waterproofing guaranteed?", "你有 QBCC 执照吗？防水有保修吗？"],
    ["A", "Yes, I'm licensed, and the waterproofing comes with a seven-year warranty. I'll give you a certificate.", "有执照，防水保修七年，我会给你证书。"],
    ["B", "How long will the job take? We only have one bathroom.", "工期多长？我们只有一个浴室。"],
    ["A", "About eight working days.", "大约八个工作日。"],
    ["B", "Do you need a deposit?", "要付订金吗？"],
    ["A", "Ten per cent up front, then the rest when it's finished and you're happy.", "先付 10%，完工你满意后付其余的。"],
    ["B", "That sounds fair. Could you put all of that in writing, including the start date?", "很公平。能把这些都写成书面的吗，包括开工日期？"]
  ], quiz: [
    ["报价差别大，你要问清包含什么。", "Fire away.", ["Does your quote include waterproofing?", "Why so expensive?", "Cheaper please."], 0, "比价前先确认包含的项目。"],
    ["确认资质。", "It's all in there.", ["Are you licensed with the QBCC? Is the waterproofing guaranteed?", "You are good?", "OK."], 0, "昆州建筑类工作要 QBCC 执照。"],
    ["fire away 的意思是？", "Sure, fire away.", ["请问吧", "开火", "走开"], 0, ""],
    ["问付款方式。", "About eight working days.", ["Do you need a deposit?", "When pay?", "Pay later."], 0, "deposit 订金。"]
  ], keys: [
    ["I've got a few questions before I decide.", "决定前我有几个问题", ""],
    ["Does your quote include…?", "你的报价包括……吗？", ""],
    ["Are you licensed?", "你有执照吗？", ""],
    ["a seven-year warranty", "七年保修", ""],
    ["ten per cent up front", "先付 10%", ""]
  ]},
  { u: "tradie", tier: 3, title: "活干得不好，要求返工", scene: "新淋浴间用了三周，墙角开始渗水，地砖也不平。你联系装修师傅要求返工，他推说是你们使用不当。", roles: { A: "装修师傅", B: "你" }, lines: [
    ["B", "Hi, it's Chen. I'm afraid there's a problem with the shower. Water is leaking into the hallway carpet.", "你好，我是陈。淋浴间恐怕出了问题，水渗到走廊的地毯上了。"],
    ["A", "That's strange. Are you sure you're closing the screen properly?", "奇怪。你们确定关好玻璃门了吗？"],
    ["B", "Yes, we are. The water is coming through the bottom of the wall, not the door. And some of the floor tiles aren't level, so water pools in the corner.", "确定。水是从墙底渗出来的，不是从门。有些地砖也不平，水积在角落里。"],
    ["A", "Maybe the grout just needs sealing.", "也许只是填缝剂需要密封一下。"],
    ["B", "I had a building inspector look at it yesterday. His report says the waterproofing membrane wasn't finished properly at the corner.", "我昨天请了建筑检查员来看，他的报告说角落的防水层没有做好。"],
    ["B", "Under your warranty, I'd like you to fix it at no cost, within the next two weeks.", "根据你的保修，我希望你两周内免费修好。"],
    ["A", "Two weeks is tight. I'm booked out.", "两周有点紧，我排满了。"],
    ["B", "I understand you're busy, but the leak is damaging the carpet and could cause mould. It's urgent for us.", "我理解你很忙，但漏水正在损坏地毯，还可能发霉，对我们来说很急。"],
    ["A", "OK, I can come next Wednesday to have a look.", "好吧，我下周三来看看。"],
    ["B", "Thanks. I'll email you the inspector's report today. If it can't be resolved, I'll have to lodge a complaint with the QBCC.", "谢谢。我今天把检查员报告发给你。如果解决不了，我只能向 QBCC 投诉。"],
    ["A", "Let's not go there. I'll sort it out.", "别走到那一步，我会处理好的。"]
  ], quiz: [
    ["说明问题要具体。", "Are you sure you're closing the screen?", ["Yes. The water is coming through the bottom of the wall, not the door.", "Yes, close.", "You did bad job."], 0, "具体说明水从哪里来，排除对方的推脱。"],
    ["拿出专业证据。", "Maybe the grout just needs sealing.", ["A building inspector's report says the waterproofing wasn't finished properly.", "No, it's worse.", "I don't know grout."], 0, "第三方报告最有说服力。"],
    ["提出要求和期限。", "(说明问题后)", ["Under your warranty, I'd like you to fix it at no cost, within two weeks.", "Fix it now!", "Give money back."], 0, "引用保修 + 明确期限。"],
    ["对方说没空，你说明紧急性。", "Two weeks is tight.", ["I understand you're busy, but the leak is damaging the carpet and could cause mould.", "Not my problem.", "OK, when free."], 0, "先理解，再说明后果。"]
  ], keys: [
    ["Water is leaking into the carpet.", "水渗到地毯上了", ""],
    ["The tiles aren't level.", "地砖不平", ""],
    ["a building inspector's report", "建筑检查员的报告", ""],
    ["fix it at no cost", "免费修好", ""],
    ["It's urgent for us.", "对我们来说很急", ""]
  ]},
  // ================= 孩子托管
  { u: "childcare", tier: 1, title: "参观幼儿园、问名额", scene: "你想给两岁的女儿找日托（daycare），去参观一家中心，问名额、时间和费用。", roles: { A: "园长", B: "你" }, lines: [
    ["B", "Hi, I'm looking for a place for my daughter. She's two. Do you have any vacancies?", "你好，我在给两岁的女儿找托育位置，你们有空位吗？"],
    ["A", "We have spots on Mondays, Wednesdays and Thursdays at the moment.", "我们现在周一、周三、周四有位置。"],
    ["B", "Those days would work. What are your opening hours?", "这几天可以。你们几点开门、几点关门？"],
    ["A", "Six thirty am to six pm. The daily fee is one hundred and thirty-five dollars.", "早上六点半到晚上六点。每天 135 元。"],
    ["B", "Does that include food and nappies?", "包括餐食和尿布吗？"],
    ["A", "Yes, all meals, nappies and sunscreen are included.", "包括，所有餐食、尿布和防晒霜都包含。"],
    ["B", "Can I get the Child Care Subsidy here?", "在这里能用托儿补贴吗？"],
    ["A", "Yes, we're approved. You apply through myGov, and the subsidy comes straight off your fees.", "可以，我们是认证的。通过 myGov 申请，补贴直接从费用里扣。"]
  ], quiz: [
    ["问有没有名额。", "How can I help?", ["I'm looking for a place for my daughter. Do you have any vacancies?", "Baby school.", "Place?"], 0, "vacancies 空位。"],
    ["问时间。", "We have spots on Mondays.", ["What are your opening hours?", "Open when?", "Time?"], 0, ""],
    ["问费用包含什么。", "The daily fee is $135.", ["Does that include food and nappies?", "Expensive.", "OK."], 0, ""],
    ["Child Care Subsidy 是什么？", "Can I get the Child Care Subsidy?", ["政府的托儿补贴", "幼儿园的折扣", "孩子的零花钱"], 0, "简称 CCS，通过 myGov 申请。"]
  ], keys: [
    ["Do you have any vacancies?", "你们有空位吗？", ""],
    ["What are your opening hours?", "你们的营业时间是？", ""],
    ["the daily fee", "每天的费用", ""],
    ["Does that include…?", "包括……吗？", ""],
    ["the Child Care Subsidy", "托儿补贴", ""]
  ]},
  { u: "childcare", tier: 2, title: "孩子在园里生病，要接走", scene: "你在上班，幼儿园打电话说孩子发烧，要你一小时内接走。你要问情况、安排接人。", roles: { A: "老师", B: "你" }, lines: [
    ["A", "Hi, it's Rachel from Little Gumnuts. Sorry to call you at work. Lily has a temperature of thirty-eight point five.", "你好，我是 Little Gumnuts 的 Rachel。抱歉上班时间打给你。Lily 发烧 38.5 度。"],
    ["B", "Oh no. Is she OK otherwise?", "哦不。她其他还好吗？"],
    ["A", "She's a bit quiet and didn't eat much lunch. Our policy is that children with a fever need to be picked up within an hour.", "她有点蔫，午饭没吃多少。我们规定发烧的孩子要在一小时内接走。"],
    ["B", "I understand. I'm about forty minutes away. Can my mother pick her up? She's on the authorised list.", "我理解。我离那儿四十分钟。我妈妈能来接吗？她在授权名单上。"],
    ["A", "Yes, that's fine. She'll just need to bring photo ID.", "可以，她需要带带照片的证件。"],
    ["B", "Can you give her some paracetamol in the meantime?", "这期间能给她吃点扑热息痛吗？"],
    ["A", "We can, but only with your written permission. I'll text you the form to sign on your phone.", "可以，但需要你的书面同意。我把表格发到你手机上签。"],
    ["B", "Thanks. When can she come back?", "谢谢。她什么时候能回来？"],
    ["A", "When she's been fever-free for twenty-four hours without medicine.", "不吃药不发烧满 24 小时后。"]
  ], quiz: [
    ["关心孩子的其他情况。", "Lily has a temperature of 38.5.", ["Oh no. Is she OK otherwise?", "OK, bye.", "Why?"], 0, "otherwise 其他方面。"],
    ["安排别人接。", "She needs to be picked up within an hour.", ["Can my mother pick her up? She's on the authorised list.", "I can't come.", "Later."], 0, "authorised list 授权接送名单。"],
    ["问能否用药。", "Your mother will need photo ID.", ["Can you give her some paracetamol in the meantime?", "Give medicine.", "OK."], 0, "幼儿园用药一般需要家长书面同意。"],
    ["什么时候能回园？", "When she's been fever-free for 24 hours.", ["不吃药不发烧满 24 小时", "明天", "吃了药就可以"], 0, "fever-free 不发烧。"]
  ], keys: [
    ["Is she OK otherwise?", "她其他还好吗？", ""],
    ["She needs to be picked up.", "她需要被接走", ""],
    ["She's on the authorised list.", "她在授权接送名单上", ""],
    ["with your written permission", "需要你的书面同意", ""],
    ["fever-free for 24 hours", "不发烧满 24 小时", ""]
  ]},
  { u: "childcare", tier: 3, title: "和幼儿园沟通孩子的行为问题", scene: "老师说你三岁的儿子最近经常推打别的小朋友。你要了解情况、说明家里的变化，一起商量办法。", roles: { A: "老师", B: "你" }, lines: [
    ["A", "Thanks for coming in. We wanted to talk about Leo. He's been pushing and hitting other children over the last couple of weeks.", "谢谢你过来。我们想谈谈 Leo。这两周他一直推打其他小朋友。"],
    ["B", "I'm sorry to hear that. Does it happen at any particular time?", "很抱歉。是在某个特定时间发生吗？"],
    ["A", "Mostly in the afternoons, and usually when someone takes a toy he's playing with.", "主要在下午，通常是别人拿走他正在玩的玩具的时候。"],
    ["B", "That's helpful to know. Things have changed a lot at home. His baby sister was born a month ago, and he's been sleeping badly.", "知道这个很有帮助。家里变化很大，他妹妹一个月前出生了，他一直睡不好。"],
    ["A", "That makes sense. It's very common for children to act out when a new baby arrives.", "这就说得通了。有新宝宝时孩子闹情绪很常见。"],
    ["B", "What do you do when it happens here? I'd like us to be consistent at home.", "在这里发生时你们怎么处理？我希望家里也保持一致。"],
    ["A", "We stop him calmly, name the feeling, like 'You're angry because he took your truck', and show him what to do instead.", "我们平静地制止他，说出他的感受，比如“他拿了你的卡车，你很生气”，然后教他该怎么做。"],
    ["B", "We can do the same at home. Is there anything else that might help?", "我们在家也这么做。还有什么可能有帮助的？"],
    ["A", "A quiet rest time after lunch might help, since he's tired. And some special one-on-one time with you each day.", "午饭后安排安静的休息可能有用，因为他累了。还有每天和你单独相处的时间。"],
    ["B", "Good idea. Could we check in again in two weeks to see how he's going?", "好主意。我们两周后再沟通一次看看他的情况，好吗？"],
    ["A", "Absolutely. I'll keep notes so we can compare.", "当然。我会做记录，方便我们对比。"]
  ], quiz: [
    ["了解情况，而不是辩解。", "He's been pushing other children.", ["I'm sorry to hear that. Does it happen at any particular time?", "My son is good boy.", "Other kids start it."], 0, "先了解规律，才能找到原因。"],
    ["说明家里的变化。", "Mostly when someone takes his toy.", ["Things have changed a lot at home. His baby sister was born a month ago.", "He has many toys.", "I don't know."], 0, "提供背景，老师更能理解孩子。"],
    ["希望家园一致。", "It's common when a new baby arrives.", ["What do you do when it happens here? I'd like us to be consistent at home.", "OK.", "So it's normal?"], 0, "consistent 保持一致。"],
    ["约定跟进。", "Some one-on-one time might help.", ["Could we check in again in two weeks to see how he's going?", "Thanks bye.", "OK, I try."], 0, "check in 跟进沟通。"]
  ], keys: [
    ["Does it happen at any particular time?", "是在某个特定时间发生吗？", ""],
    ["Things have changed a lot at home.", "家里变化很大", ""],
    ["act out", "（孩子）闹情绪、出现行为问题", ""],
    ["I'd like us to be consistent.", "我希望我们保持一致", ""],
    ["one-on-one time", "单独相处的时间", ""]
  ]},
  // ================= 帮父母办养老
  { u: "agedcare", tier: 1, title: "打电话给 My Aged Care", scene: "你 80 岁的母亲越来越难自己做家务。你打电话给 My Aged Care 问能得到什么帮助。", roles: { A: "工作人员", B: "你" }, lines: [
    ["A", "My Aged Care. Am I speaking with the person who needs support?", "My Aged Care。请问您是需要帮助的本人吗？"],
    ["B", "No, I'm calling for my mother. She's eighty, and she's with me now.", "不是，我替我母亲打的。她 80 岁，现在就在我旁边。"],
    ["A", "That's fine. I'll need to speak to her briefly to get her permission.", "没关系。我需要和她简短说几句，取得她的同意。"],
    ["B", "Her English isn't very good. Can we use an interpreter?", "她的英语不太好，能用翻译吗？"],
    ["A", "Of course. I'll get a Mandarin interpreter on the line. It's free.", "当然。我请一位普通话翻译接入，免费的。"],
    ["B", "Thank you. She's finding it hard to clean, shop and get to appointments.", "谢谢。她现在打扫、买东西和去看病都很吃力。"],
    ["A", "OK. The next step is an assessment at her home. Someone will call to arrange a time.", "好的。下一步是上门评估，会有人打电话约时间。"]
  ], quiz: [
    ["说明你是替父母打电话。", "Am I speaking with the person who needs support?", ["No, I'm calling for my mother. She's with me now.", "Mother.", "No."], 0, "calling for 替……打电话。"],
    ["需要翻译。", "I'll need to speak to her.", ["Her English isn't very good. Can we use an interpreter?", "She no English.", "Speak to me."], 0, "政府服务一般提供免费翻译。"],
    ["说明需要哪些帮助。", "What does she need help with?", ["She's finding it hard to clean, shop and get to appointments.", "Everything.", "She is old."], 0, "具体列出困难。"],
    ["下一步是什么？", "The next step is an assessment.", ["上门评估", "住养老院", "交费"], 0, ""]
  ], keys: [
    ["I'm calling for my mother.", "我替我母亲打电话", ""],
    ["Can we use an interpreter?", "能用翻译吗？", ""],
    ["She's finding it hard to…", "她……很吃力", ""],
    ["get to appointments", "去看病、赴约", ""],
    ["an assessment at her home", "上门评估", ""]
  ]},
  { u: "agedcare", tier: 2, title: "评估员上门，说清老人的需要", scene: "评估员来家里评估母亲。你帮着说明她的日常困难、健康情况和希望得到的服务。", roles: { A: "评估员", B: "你" }, lines: [
    ["A", "Thanks for having me. I'll ask some questions about your mum's daily life. Feel free to add anything.", "谢谢接待。我会问一些关于你妈妈日常生活的问题，有什么都可以补充。"],
    ["A", "Can she shower on her own?", "她能自己洗澡吗？"],
    ["B", "She can, but she's nervous about slipping. She had a fall in the bathroom in March.", "能，但她怕滑倒。三月份她在浴室摔过一次。"],
    ["A", "Does she take her medicines on her own?", "她自己吃药吗？"],
    ["B", "Mostly, but she sometimes forgets. She takes five different tablets.", "大部分时候是，但有时会忘。她吃五种药。"],
    ["A", "How about meals?", "吃饭呢？"],
    ["B", "I cook on weekends, but during the week she often just has toast because cooking tires her out.", "周末我做饭，但平时她常常只吃吐司，因为做饭会让她很累。"],
    ["A", "And socially? Does she get out much?", "社交方面呢？她常出门吗？"],
    ["B", "Not really. She used to go to a Chinese seniors' group, but she can't get there without a lift.", "不太出门。她以前去华人长者活动，但没人送就去不了。"],
    ["A", "Thanks. It sounds like help with showering, meals, transport and a medication check would make a big difference.", "谢谢。听起来洗澡、餐食、交通和用药检查方面的帮助会很有用。"]
  ], quiz: [
    ["说明洗澡的困难。", "Can she shower on her own?", ["She can, but she's nervous about slipping. She had a fall in March.", "Yes.", "Sometimes."], 0, "说明风险和历史。"],
    ["说明用药问题。", "Does she take her medicines on her own?", ["Mostly, but she sometimes forgets. She takes five different tablets.", "Yes, always.", "Medicine many."], 0, ""],
    ["说明饮食。", "How about meals?", ["During the week she often just has toast because cooking tires her out.", "She eats.", "Toast."], 0, "tire someone out 让人疲惫。"],
    ["说明社交需求。", "Does she get out much?", ["Not really. She can't get to her seniors' group without a lift.", "No.", "She likes home."], 0, "a lift 搭车、有人送。"]
  ], keys: [
    ["She's nervous about slipping.", "她怕滑倒", ""],
    ["She had a fall.", "她摔过一次", ""],
    ["She sometimes forgets.", "她有时会忘", ""],
    ["Cooking tires her out.", "做饭让她很累", ""],
    ["She can't get there without a lift.", "没人送她就去不了", ""]
  ]},
  { u: "agedcare", tier: 3, title: "对居家护理服务不满，提出投诉", scene: "母亲的居家护理员经常迟到、提前走，还收了全额费用。你打电话给服务机构的协调员，要求改进和调整账单。", roles: { A: "协调员", B: "你" }, lines: [
    ["B", "Hi, I'm calling about my mother's home care package. I'm not happy with the service lately.", "你好，我打电话是关于我母亲的居家护理配套服务，最近的服务我不满意。"],
    ["A", "I'm sorry to hear that. What's been happening?", "很抱歉。发生了什么？"],
    ["B", "Her carer is supposed to come for two hours on Tuesdays and Fridays. For the last four visits, she's arrived late and left early. Usually she's there for about an hour.", "她的护理员应该每周二、周五来两个小时。最近四次她都迟到早退，一般只待一个小时左右。"],
    ["A", "Do you know the dates?", "您知道具体日期吗？"],
    ["B", "Yes, I've written them down, and my mother's neighbour saw the times as well. But the statement charges for the full two hours each time.", "知道，我都记下来了，母亲的邻居也看到了时间。但账单每次都按两小时收费。"],
    ["A", "That shouldn't happen. I'll check the carer's timesheets against your notes.", "不应该这样。我会把护理员的工时表和你的记录核对。"],
    ["B", "Thank you. I'd like the charges adjusted for the time she didn't receive.", "谢谢。我希望没得到的服务时间能调整费用。"],
    ["B", "And if possible, could she have a different carer who speaks Mandarin? She'd feel much more comfortable.", "如果可以，能换一位会说普通话的护理员吗？她会自在得多。"],
    ["A", "I'll look into both. We do have a Mandarin-speaking carer with some availability on Fridays.", "两件事我都会处理。我们确实有一位会说普通话的护理员，周五有些空。"],
    ["B", "That would be great. When can I expect to hear back about the bill?", "那太好了。账单的事什么时候能给我回复？"],
    ["A", "Within five business days. And you can always contact the Aged Care Quality and Safety Commission if you're not satisfied.", "五个工作日内。如果不满意，您随时可以联系养老护理质量与安全委员会。"]
  ], quiz: [
    ["表明不满。", "How can I help?", ["I'm calling about my mother's home care package. I'm not happy with the service lately.", "Your carer is lazy!", "Bad service."], 0, "说明服务名称 + 不满。"],
    ["说明具体问题。", "What's been happening?", ["She's supposed to come for two hours, but for the last four visits, she's arrived late and left early.", "She's always late.", "Not good."], 0, "be supposed to 应该；用事实说明。"],
    ["提出要求。", "I'll check the timesheets.", ["I'd like the charges adjusted for the time she didn't receive.", "Give money back now.", "OK."], 0, "adjust the charges 调整费用。"],
    ["额外请求。", "Anything else?", ["Could she have a different carer who speaks Mandarin?", "Change person.", "Chinese please."], 0, "说明原因：她会更自在。"]
  ], keys: [
    ["a home care package", "居家护理配套服务", ""],
    ["She's supposed to come for two hours.", "她应该来两个小时", ""],
    ["arrived late and left early", "迟到早退", ""],
    ["I'd like the charges adjusted.", "我希望调整费用", ""],
    ["a carer who speaks Mandarin", "会说普通话的护理员", ""]
  ]},
  // ================= 看兽医
  { u: "vet", tier: 1, title: "带狗打疫苗", scene: "你带小狗去兽医诊所打年度疫苗，前台问基本信息。", roles: { A: "前台", B: "你" }, lines: [
    ["B", "Hi, I've got an appointment at ten for Coco. She's here for her annual vaccination.", "你好，我约了十点给 Coco 看，她来打年度疫苗。"],
    ["A", "Thanks. Is your address and phone number still the same?", "谢谢。您的地址和电话还一样吗？"],
    ["B", "Yes, nothing's changed.", "对，没变。"],
    ["A", "How's she been? Any problems since her last visit?", "她最近怎么样？上次之后有什么问题吗？"],
    ["B", "She's been fine, but she's been scratching her ears a lot.", "挺好的，但她最近经常抓耳朵。"],
    ["A", "OK, I'll let the vet know. Is she due for a worming tablet too?", "好，我会告诉兽医。她也该吃驱虫药了吗？"],
    ["B", "I think so. Can you check her records?", "我想是的。你能查一下记录吗？"],
    ["A", "Yes, she's due this month. Take a seat, and the vet will call you in.", "对，这个月该吃了。请坐，兽医会叫您。"]
  ], quiz: [
    ["说明来意。", "Can I help you?", ["I've got an appointment at ten for Coco. She's here for her vaccination.", "Dog.", "Injection."], 0, "annual vaccination 年度疫苗。"],
    ["说明宠物的问题。", "Any problems?", ["She's been scratching her ears a lot.", "Ears.", "No."], 0, ""],
    ["due for 是什么意思？", "Is she due for a worming tablet?", ["该吃（驱虫药）了", "已经吃过了", "不需要"], 0, ""],
    ["请前台查记录。", "Is she due?", ["I think so. Can you check her records?", "I don't know.", "Yes."], 0, ""]
  ], keys: [
    ["She's here for her annual vaccination.", "她来打年度疫苗", ""],
    ["Nothing's changed.", "没变", ""],
    ["She's been scratching her ears.", "她一直在抓耳朵", ""],
    ["She's due for a worming tablet.", "她该吃驱虫药了", ""],
    ["Can you check her records?", "能查一下记录吗？", ""]
  ]},
  { u: "vet", tier: 2, title: "狗吃了不该吃的东西", scene: "你的狗偷吃了一块巧克力，你很着急，打电话给兽医问怎么办。", roles: { A: "兽医护士", B: "你" }, lines: [
    ["B", "Hi, my dog has just eaten some chocolate. Is that dangerous?", "你好，我的狗刚吃了一些巧克力，危险吗？"],
    ["A", "It can be. What kind of chocolate, and how much?", "可能危险。什么巧克力，吃了多少？"],
    ["B", "Dark chocolate, about half a block, so maybe one hundred grams.", "黑巧克力，大约半块，也许一百克。"],
    ["A", "And how big is your dog?", "你的狗多大？"],
    ["B", "She's a small dog, about six kilos.", "是小型犬，大约六公斤。"],
    ["A", "That's a dangerous amount for her size. Please bring her in straight away. We may need to make her vomit.", "对她的体型来说这个量很危险。请马上带她来，我们可能要给她催吐。"],
    ["B", "OK, I'm leaving now. Should I try to make her sick at home?", "好，我马上出发。我要在家给她催吐吗？"],
    ["A", "No, please don't. Just bring the wrapper so we know exactly what she ate.", "不要。把包装带来，我们好知道她到底吃了什么。"],
    ["B", "Got it. I'll be there in fifteen minutes.", "明白。我十五分钟到。"]
  ], quiz: [
    ["紧急求助。", "Vet clinic.", ["My dog has just eaten some chocolate. Is that dangerous?", "Dog chocolate!", "Help dog."], 0, ""],
    ["说明种类和数量。", "What kind and how much?", ["Dark chocolate, about half a block, maybe 100 grams.", "Chocolate.", "Some."], 0, "黑巧克力对狗最危险。"],
    ["说明狗的体型。", "How big is your dog?", ["She's a small dog, about six kilos.", "Small.", "Big."], 0, ""],
    ["为什么要带包装？", "Bring the wrapper.", ["让兽医知道到底吃了什么", "为了扔垃圾", "为了退货"], 0, "wrapper 包装纸。"]
  ], keys: [
    ["My dog has just eaten some chocolate.", "我的狗刚吃了巧克力", ""],
    ["about half a block", "大约半块", ""],
    ["a dangerous amount", "危险的量", ""],
    ["Please bring her in straight away.", "请马上带她来", ""],
    ["Bring the wrapper.", "把包装带来", ""]
  ]},
  { u: "vet", tier: 3, title: "老狗需要大手术，问清费用和选择", scene: "你 12 岁的狗需要手术，费用很高。你要问清成功率、恢复期、费用和其他选择，做一个艰难的决定。", roles: { A: "兽医", B: "你" }, lines: [
    ["A", "The scan shows a lump on her spleen. I'd recommend surgery to remove it.", "扫描显示她脾脏上有个肿块。我建议手术切除。"],
    ["B", "How serious is it? Could it be cancer?", "有多严重？会是癌症吗？"],
    ["A", "It's possible. We won't know until it's tested. If it bleeds, it can be life-threatening.", "有可能。要化验了才知道。如果出血，可能危及生命。"],
    ["B", "What are her chances, given her age?", "以她的年纪，成功的可能性有多大？"],
    ["A", "She's in good health otherwise, so the surgery itself has a good success rate. The long-term outlook depends on the results.", "她其他方面健康状况良好，所以手术本身成功率不错。长期预后要看化验结果。"],
    ["B", "And roughly how much would it cost, including the hospital stay?", "大概要多少钱，包括住院？"],
    ["A", "Between four and five and a half thousand dollars.", "四千到五千五之间。"],
    ["B", "That's a lot for us. What would happen if we didn't operate?", "这对我们来说很多。如果不手术会怎样？"],
    ["A", "We could monitor her with medication, but there's a risk of sudden bleeding. I'd want you to understand that risk.", "可以用药物观察，但有突然出血的风险，我希望您了解这一点。"],
    ["B", "I understand. Do you offer payment plans? And is any of this covered by pet insurance if I have it?", "我明白了。你们提供分期付款吗？如果我有宠物保险，能报销吗？"],
    ["A", "We work with a payment plan provider. And if your insurance started before this problem was found, it may be covered.", "我们和一家分期付款机构合作。如果您的保险在发现这个问题之前生效，可能会赔付。"],
    ["B", "Can I have tonight to talk it over with my family? I'll call you first thing tomorrow.", "能给我今晚和家人商量一下吗？我明天一早打给你。"]
  ], quiz: [
    ["问严重程度。", "I'd recommend surgery.", ["How serious is it? Could it be cancer?", "OK, do it.", "No surgery."], 0, ""],
    ["问成功率。", "If it bleeds, it can be life-threatening.", ["What are her chances, given her age?", "Will she die?", "Old dog, no."], 0, "given her age 考虑到她的年纪。"],
    ["问不手术的后果。", "Between $4,000 and $5,500.", ["That's a lot for us. What would happen if we didn't operate?", "Too expensive!", "Cheaper vet?"], 0, "了解所有选择再决定。"],
    ["争取时间考虑。", "It may be covered.", ["Can I have tonight to talk it over with my family?", "I decide now.", "Bye."], 0, "talk it over 商量。"]
  ], keys: [
    ["How serious is it?", "有多严重？", ""],
    ["What are her chances?", "成功的可能性有多大？", ""],
    ["given her age", "考虑到她的年纪", ""],
    ["What would happen if we didn't…?", "如果不……会怎样？", ""],
    ["talk it over with my family", "和家人商量", ""]
  ]},
  // ================= 水电燃气网络
  { u: "utilities", tier: 1, title: "搬家开通电和网络", scene: "你下周搬进新家，打电话给电力公司开通用电，顺便问网络。", roles: { A: "客服", B: "你" }, lines: [
    ["B", "Hi, I'm moving house next week and I'd like to connect the electricity at my new address.", "你好，我下周搬家，想在新地址开通用电。"],
    ["A", "Sure. What's the address and your move-in date?", "好的。地址和搬入日期是？"],
    ["B", "It's eight Wattle Street, Sunnybank Hills, and I move in on Friday the twelfth.", "Sunnybank Hills 区 Wattle 街 8 号，12 号周五搬入。"],
    ["A", "Is the power on at the moment, or has it been disconnected?", "现在那里有电，还是已经断电了？"],
    ["B", "I'm not sure. The previous tenants moved out last week.", "不确定。之前的租户上周搬走了。"],
    ["A", "No problem. If a technician needs to visit, there's a connection fee of about forty dollars.", "没问题。如果需要技术员上门，开通费大约四十元。"],
    ["B", "That's fine. Do you also offer internet?", "可以。你们也提供网络吗？"],
    ["A", "Yes, we can bundle it with your electricity and save you ten dollars a month.", "有，可以和电费捆绑，每月省十元。"]
  ], quiz: [
    ["说明需求。", "How can I help?", ["I'm moving house next week and I'd like to connect the electricity.", "Electricity new house.", "Power on."], 0, "connect 开通。"],
    ["给出地址和日期。", "What's the address and your move-in date?", ["Eight Wattle Street, and I move in on Friday the twelfth.", "Next week.", "Sunnybank."], 0, ""],
    ["disconnected 是什么意思？", "Has it been disconnected?", ["断开了（断电）", "连接上了", "坏掉了"], 0, ""],
    ["bundle 是什么意思？", "We can bundle it with your electricity.", ["捆绑在一起（套餐）", "取消", "单独收费"], 0, ""]
  ], keys: [
    ["I'm moving house next week.", "我下周搬家", ""],
    ["connect the electricity", "开通用电", ""],
    ["my move-in date", "我的搬入日期", ""],
    ["a connection fee", "开通费", ""],
    ["bundle it with…", "和……捆绑", ""]
  ]},
  { u: "utilities", tier: 2, title: "水费突然翻倍，可能漏水", scene: "你的水费账单突然是平时的两倍多。你打电话问原因，对方怀疑是漏水。", roles: { A: "水务公司", B: "你" }, lines: [
    ["B", "Hi, my water bill is more than double what it usually is. I'd like to understand why.", "你好，我的水费是平时的两倍多，我想了解原因。"],
    ["A", "Let me look. Your usage has gone from about four hundred litres a day to over nine hundred.", "我看一下。您的用水量从每天约四百升涨到了九百多升。"],
    ["B", "We haven't changed anything. There are still just three of us.", "我们没做任何改变，还是三个人住。"],
    ["A", "That often means there's a leak. Have you noticed any wet patches in the garden, or a toilet that keeps running?", "这通常说明有漏水。您注意到花园里有湿的地方，或者马桶一直流水吗？"],
    ["B", "Actually, there's a soggy spot near the front tap.", "其实，前面水龙头附近有一块湿乎乎的地。"],
    ["A", "Here's a simple test: turn off every tap tonight, read your meter, and read it again in the morning. If the number has changed, you have a leak.", "简单测试一下：今晚关掉所有水龙头，读一下水表，早上再读。如果数字变了，就是漏水。"],
    ["B", "OK, I'll try that. If it is a leak, do I have to pay for all that water?", "好，我试试。如果是漏水，我要付所有这些水费吗？"],
    ["A", "If you get it fixed by a licensed plumber within thirty days, you can apply for a leak allowance, which reduces the bill.", "如果三十天内请持证水管工修好，可以申请漏水减免，降低账单。"],
    ["B", "That's good to know. What do I need to send you?", "很高兴知道这个。我需要给你们寄什么？"],
    ["A", "The plumber's invoice showing the leak was repaired.", "显示漏水已修好的水管工发票。"]
  ], quiz: [
    ["说明问题。", "How can I help?", ["My water bill is more than double what it usually is. I'd like to understand why.", "Water bill wrong!", "Too much money."], 0, "more than double 两倍多。"],
    ["说明没有变化。", "Your usage has gone up a lot.", ["We haven't changed anything. There are still just three of us.", "Not me.", "Impossible."], 0, ""],
    ["测试漏水的方法是？", "Here's a simple test…", ["关掉所有水龙头，晚上和早上各读一次水表", "打开所有水龙头", "看水的颜色"], 0, ""],
    ["leak allowance 是什么？", "You can apply for a leak allowance.", ["漏水减免", "漏水罚款", "水管保险"], 0, ""]
  ], keys: [
    ["more than double what it usually is", "是平时的两倍多", ""],
    ["Your usage has gone up.", "你的用量上涨了", ""],
    ["a toilet that keeps running", "一直流水的马桶", ""],
    ["read your meter", "读水表", ""],
    ["a leak allowance", "漏水减免", ""]
  ]},
  { u: "utilities", tier: 3, title: "账单付不起，申请困难援助", scene: "你最近失业了，冬天的电费付不起。你打电话给电力公司，要求进入困难援助计划，避免断电。", roles: { A: "客服", B: "你" }, lines: [
    ["B", "Hi, I've received a bill for six hundred and eighty dollars that's due next week, and I'm not able to pay it in full.", "你好，我收到一张 680 元的账单，下周到期，我没法一次付清。"],
    ["A", "Thanks for calling us early. Can I ask what's changed?", "谢谢您提前打电话。能问一下发生了什么变化吗？"],
    ["B", "I lost my job two months ago. I'm looking for work, but money's very tight at the moment.", "我两个月前失业了。我在找工作，但现在手头很紧。"],
    ["A", "I'm sorry to hear that. You may be eligible for our hardship program.", "很遗憾。您可能符合我们的困难援助计划。"],
    ["B", "What does that involve?", "具体包括什么？"],
    ["A", "We'd set up a payment plan you can afford, and while you're on it, we won't disconnect you or charge late fees.", "我们会制定您负担得起的付款计划，在计划期间不会断电，也不收滞纳金。"],
    ["B", "That would really help. I could manage about thirty dollars a week.", "那太有帮助了。我每周大概能付三十元。"],
    ["A", "That should be OK. We can also review your plan, because you might be on the wrong tariff for your usage.", "应该可以。我们也可以看看您的套餐，您的费率可能不适合您的用量。"],
    ["B", "Yes, please. Is there any government help I might be able to get?", "好的。有没有我可能得到的政府援助？"],
    ["A", "In Queensland, you might be eligible for a one-off Home Energy Emergency Assistance payment. I'll send you the link.", "在昆州，您可能符合一次性的家庭能源紧急援助。我把链接发给您。"],
    ["B", "Thank you so much. Could you confirm the payment plan in writing?", "非常感谢。能书面确认付款计划吗？"]
  ], quiz: [
    ["主动说明付不起。", "How can I help?", ["I've received a bill that's due next week, and I'm not able to pay it in full.", "No money.", "Don't cut my power!"], 0, "提前联系是最好的做法。"],
    ["说明原因。", "Can I ask what's changed?", ["I lost my job two months ago, and money's very tight at the moment.", "I'm poor.", "Personal."], 0, "money's tight 手头紧。"],
    ["说出你能付多少。", "We'd set up a payment plan.", ["I could manage about thirty dollars a week.", "Small money.", "Nothing."], 0, "给出具体数字，计划才实际。"],
    ["hardship program 有什么好处？", "You may be eligible for our hardship program.", ["分期付款，期间不断电、不收滞纳金", "电费全免", "马上断电"], 0, ""]
  ], keys: [
    ["I'm not able to pay it in full.", "我没法一次付清", ""],
    ["Money's very tight at the moment.", "我现在手头很紧", ""],
    ["a hardship program", "困难援助计划", ""],
    ["I could manage about $30 a week.", "我每周大概能付 30 元", ""],
    ["Could you confirm it in writing?", "能书面确认吗？", ""]
  ]},
  // ================= 学车和考驾照
  { u: "driving", tier: 1, title: "预约驾校课程", scene: "你想学开车，打电话给驾校问价格、课程和教练。", roles: { A: "驾校", B: "你" }, lines: [
    ["B", "Hi, I'd like to book some driving lessons. I've got my learner licence.", "你好，我想预约驾驶课，我已经有学习驾照了。"],
    ["A", "Great. Have you done much driving before?", "很好。您以前开过很多车吗？"],
    ["B", "Not much. Maybe five hours with my husband.", "不多，大概和我丈夫练了五个小时。"],
    ["A", "OK. Lessons are sixty-five dollars an hour, or six hundred for a package of ten.", "好的。每小时 65 元，或者十节课套餐 600 元。"],
    ["B", "I'll take the package. Do you have an instructor who speaks Mandarin?", "我买套餐。有会说普通话的教练吗？"],
    ["A", "Yes, Kevin speaks Mandarin. He's available on weekday mornings.", "有，Kevin 会说普通话，工作日上午有空。"],
    ["B", "Perfect. Can he pick me up from home?", "太好了。他能到家里接我吗？"],
    ["A", "Yes, all our lessons start and finish at your home.", "能，我们所有课都在您家开始和结束。"]
  ], quiz: [
    ["预约课程。", "How can I help?", ["I'd like to book some driving lessons. I've got my learner licence.", "Drive learn.", "Teach me car."], 0, "learner licence 学习驾照（L 牌）。"],
    ["说明经验。", "Have you done much driving?", ["Not much. Maybe five hours with my husband.", "No.", "A little."], 0, ""],
    ["要会说中文的教练。", "I'll book you in.", ["Do you have an instructor who speaks Mandarin?", "Chinese teacher.", "OK."], 0, "instructor 教练。"],
    ["问接送。", "He's available on weekday mornings.", ["Can he pick me up from home?", "Where start?", "Come my house."], 0, "pick up 接人。"]
  ], keys: [
    ["I'd like to book some driving lessons.", "我想预约驾驶课", ""],
    ["my learner licence", "我的学习驾照", ""],
    ["a package of ten", "十节课套餐", ""],
    ["an instructor who speaks Mandarin", "会说普通话的教练", ""],
    ["Can he pick me up from home?", "他能到家接我吗？", ""]
  ]},
  { u: "driving", tier: 2, title: "路考：听懂考官指令", scene: "今天是路考。考官会给你一连串指令，你要听懂、确认，没听清要敢问。", roles: { A: "考官", B: "你" }, lines: [
    ["A", "Good morning. Before we start, I'll give you directions as we go. If you're not sure, just ask.", "早上好。开始前说一下，我会一路给你指路。不确定就问。"],
    ["B", "Thank you. I'll ask if I don't catch something.", "谢谢。没听清我会问的。"],
    ["A", "At the end of the road, turn left. Then take the second street on the right.", "路尽头左转，然后右边第二条街。"],
    ["B", "Sorry, was that the second on the right?", "抱歉，是右边第二条吗？"],
    ["A", "That's right.", "对。"],
    ["A", "When it's safe, I'd like you to pull over behind the white car and do a reverse park.", "安全的时候，请在白色车后面靠边，做一个倒车入位。"],
    ["B", "OK. Pulling over now.", "好的，现在靠边。"],
    ["A", "Good. Now do a U-turn when it's safe, and head back the way we came.", "很好。安全时掉头，沿原路返回。"],
    ["A", "At the roundabout, take the third exit.", "环岛第三个出口出去。"],
    ["B", "Third exit, OK.", "第三个出口，好的。"],
    ["A", "We're finished. Pull into the car park and switch off the engine.", "结束了。开进停车场，熄火。"]
  ], quiz: [
    ["没听清方向，要确认。", "Take the second street on the right.", ["Sorry, was that the second on the right?", "(什么都不说，凭感觉开)", "What?"], 0, "考试中确认指令完全可以。"],
    ["pull over 是什么意思？", "Pull over behind the white car.", ["靠边停车", "超车", "倒车"], 0, ""],
    ["take the third exit 是什么意思？", "At the roundabout, take the third exit.", ["在环岛从第三个出口出去", "绕三圈", "第三个路口左转"], 0, ""],
    ["head back the way we came 是什么意思？", "Head back the way we came.", ["沿原路返回", "一直往前开", "回到考场"], 0, ""]
  ], keys: [
    ["I'll ask if I don't catch something.", "没听清我会问", ""],
    ["Was that the second on the right?", "是右边第二条吗？", ""],
    ["pull over", "靠边停车", ""],
    ["do a reverse park", "倒车入位", ""],
    ["take the third exit", "从第三个出口出去", ""]
  ]},
  { u: "driving", tier: 3, title: "海外驾照换澳洲驾照", scene: "你去交通部门（TMR）办理用中国驾照换昆州驾照。工作人员说你需要考试，你要问清原因和流程。", roles: { A: "工作人员", B: "你" }, lines: [
    ["B", "Hi, I'd like to convert my Chinese driver's licence to a Queensland licence.", "你好，我想把中国驾照换成昆州驾照。"],
    ["A", "Sure. Have you had your Chinese licence for more than a year?", "好的。您的中国驾照持有超过一年了吗？"],
    ["B", "Yes, for twelve years. Here's the licence and the official translation.", "是的，十二年了。这是驾照和官方翻译件。"],
    ["A", "Thank you. Since China isn't a recognised country, you'll need to pass a written road rules test and a practical driving test.", "谢谢。因为中国不在认可国家名单上，您需要通过交规笔试和路考。"],
    ["B", "I see. Even with twelve years of experience?", "明白了。即使有十二年经验也要考吗？"],
    ["A", "Yes, I'm afraid so. But your experience means you can skip the learner stage and go straight for an open licence.", "恐怕是的。但您的经验意味着可以跳过学习驾照阶段，直接考正式驾照。"],
    ["B", "That's good. Can I do the written test today? And is it available in Chinese?", "那很好。今天可以考笔试吗？有中文版吗？"],
    ["A", "Yes, you can do it today, and it's available in Simplified Chinese. There's a fee of about twenty-five dollars.", "今天可以考，有简体中文版，费用大约 25 元。"],
    ["B", "And until I pass, can I keep driving on my Chinese licence?", "考过之前，我还能用中国驾照开车吗？"],
    ["A", "As a permanent resident, you can drive on your overseas licence for three months after you arrived. After that, you can't.", "作为永久居民，您抵达后三个月内可以用海外驾照开车，之后就不行了。"],
    ["B", "I've been here longer than that, so I'd better get it done quickly. Could I book the practical test for the earliest date?", "我来了更久了，那得抓紧办。能帮我约最早的路考吗？"]
  ], quiz: [
    ["说明办理事项。", "How can I help?", ["I'd like to convert my Chinese driver's licence to a Queensland licence.", "Change licence.", "Chinese licence OK?"], 0, "convert 转换。"],
    ["对要考试感到意外，礼貌追问。", "You'll need to pass a test.", ["I see. Even with twelve years of experience?", "Unfair!", "No test."], 0, "温和地确认，不要争执。"],
    ["问能否用中文考。", "You can skip the learner stage.", ["Can I do the written test today? And is it available in Chinese?", "Test hard?", "OK."], 0, ""],
    ["了解过渡期规定。", "There's a fee of about $25.", ["Until I pass, can I keep driving on my Chinese licence?", "Can I drive?", "Bye."], 0, "很重要：超过期限用海外驾照开车可能等于无照驾驶。"]
  ], keys: [
    ["convert my licence", "换驾照", ""],
    ["the official translation", "官方翻译件", ""],
    ["a written road rules test", "交规笔试", ""],
    ["Even with twelve years of experience?", "即使有十二年经验也要？", ""],
    ["Is it available in Chinese?", "有中文版吗？", ""]
  ]},
  // ================= 工作中受伤
  { u: "injury", tier: 1, title: "向主管报告受伤", scene: "你在仓库搬箱子时扭伤了腰。你马上告诉主管，并填写事故报告。", roles: { A: "主管", B: "你" }, lines: [
    ["B", "Sorry, Mike, I've just hurt my back lifting a box in aisle three.", "抱歉 Mike，我刚在三号通道搬箱子时伤到了腰。"],
    ["A", "Oh no. Are you OK? Can you walk?", "哦不。你还好吗？能走路吗？"],
    ["B", "I can walk, but there's a sharp pain on the right side when I bend.", "能走，但弯腰时右边一阵刺痛。"],
    ["A", "Stop work for now and sit down. Our first aid officer will have a look.", "先别干了，坐下。急救员会来看看。"],
    ["B", "Thanks. Do I need to fill in a form?", "谢谢。我需要填表吗？"],
    ["A", "Yes, an incident report. Write down exactly what happened, the time and the box you were lifting.", "要，事故报告。准确写下发生了什么、时间和你搬的箱子。"],
    ["B", "OK. It was about ten past two, and the box said twenty-two kilos.", "好的。大约两点十分，箱子上写着 22 公斤。"],
    ["A", "If it's still sore tomorrow, see a doctor and tell them it happened at work.", "如果明天还疼，去看医生，告诉他们是工作中受伤的。"]
  ], quiz: [
    ["报告受伤。", "(找到主管)", ["I've just hurt my back lifting a box in aisle three.", "Back pain.", "I'm hurt."], 0, "说明部位、怎么受伤、在哪里。"],
    ["描述疼痛。", "Can you walk?", ["I can walk, but there's a sharp pain on the right side when I bend.", "Pain.", "Yes."], 0, "sharp pain 刺痛。"],
    ["incident report 是什么？", "You need to fill in an incident report.", ["事故报告", "病假单", "辞职信"], 0, "工伤要尽快填写，以后理赔需要。"],
    ["为什么要告诉医生是工作中受伤？", "Tell them it happened at work.", ["方便申请工伤赔偿（WorkCover）", "为了少付钱", "没有原因"], 0, ""]
  ], keys: [
    ["I've just hurt my back.", "我刚伤到了腰", ""],
    ["lifting a box", "搬箱子时", ""],
    ["a sharp pain when I bend", "弯腰时一阵刺痛", ""],
    ["an incident report", "事故报告", ""],
    ["It happened at work.", "这是在工作中发生的", ""]
  ]},
  { u: "injury", tier: 2, title: "看医生开工伤证明", scene: "你因工伤去看家庭医生，要说明受伤经过，并请医生开工伤证明（WorkCover 证明）。", roles: { A: "医生", B: "你" }, lines: [
    ["A", "What can I do for you today?", "今天有什么可以帮你？"],
    ["B", "I hurt my back at work yesterday. I'm a warehouse worker, and I was lifting a twenty-two kilo box.", "我昨天工作时伤了腰。我是仓库工人，当时在搬一个 22 公斤的箱子。"],
    ["A", "Where exactly is the pain, and does it go down your leg?", "具体哪里疼？会往腿上放射吗？"],
    ["B", "Lower back, on the right. It doesn't go down my leg, but I couldn't sleep last night.", "右下背部。不往腿上放射，但昨晚疼得睡不着。"],
    ["A", "OK, let me examine you… It looks like a muscle strain. You shouldn't lift anything heavy for two weeks.", "好，我检查一下……看起来是肌肉拉伤。两周内不要搬重物。"],
    ["B", "Since it happened at work, could you fill in a WorkCover certificate?", "因为是工作中受伤，能帮我开一张 WorkCover 证明吗？"],
    ["A", "Yes. I'll put you on light duties: no lifting over five kilos and no bending repeatedly.", "可以。我给你写轻工作：不搬超过五公斤的东西，不反复弯腰。"],
    ["B", "What if my employer doesn't have light duties?", "如果雇主没有轻工作可做呢？"],
    ["A", "Then you'd be off work, and WorkCover would pay a portion of your wages. Lodge your claim as soon as possible.", "那你就停工，WorkCover 会支付你一部分工资。尽快提交理赔。"],
    ["B", "Thank you. I'll give the certificate to my supervisor today.", "谢谢。我今天把证明交给主管。"]
  ], quiz: [
    ["说明受伤经过和工作。", "What can I do for you?", ["I hurt my back at work yesterday, lifting a 22-kilo box.", "Back.", "Pain."], 0, "说明是工伤很重要。"],
    ["描述疼痛位置。", "Where exactly is the pain?", ["Lower back, on the right. It doesn't go down my leg.", "Back.", "Everywhere."], 0, "go down my leg 放射到腿。"],
    ["请医生开证明。", "It looks like a muscle strain.", ["Since it happened at work, could you fill in a WorkCover certificate?", "Paper please.", "Sick note."], 0, ""],
    ["light duties 是什么意思？", "I'll put you on light duties.", ["轻工作（限制搬重物等）", "全天休息", "上夜班"], 0, ""]
  ], keys: [
    ["I hurt my back at work.", "我工作时伤了腰", ""],
    ["It doesn't go down my leg.", "不往腿上放射", ""],
    ["a muscle strain", "肌肉拉伤", ""],
    ["a WorkCover certificate", "工伤证明", ""],
    ["light duties", "轻工作", ""]
  ]},
  { u: "injury", tier: 3, title: "返岗时被安排了不合适的工作", scene: "你休完工伤假回去，主管却安排你搬重货，违反医生的限制。你要坚持医嘱，同时保持合作态度。", roles: { A: "主管", B: "你" }, lines: [
    ["A", "Welcome back. We're short-staffed today, so can you help unload the truck?", "欢迎回来。今天人手不够，你能帮忙卸货车吗？"],
    ["B", "I'd like to help, but my doctor's certificate says no lifting over five kilos for another three weeks.", "我很想帮忙，但医生证明写着接下来三周不能搬超过五公斤的东西。"],
    ["A", "It's only for an hour. You'll be fine.", "就一个小时，你没事的。"],
    ["B", "I understand you're under pressure, but if I hurt my back again, I could be off for months. That wouldn't help anyone.", "我理解你压力大，但如果我再伤到腰，可能要休好几个月，这对谁都没好处。"],
    ["B", "What I can do is scan the deliveries, check the paperwork, and label the stock. That would free someone else up to unload.", "我能做的是扫描货物、核对单据、贴标签。这样其他人就能腾出手来卸货。"],
    ["A", "Hmm, OK. That would actually help.", "嗯，好吧。这其实挺有帮助的。"],
    ["B", "Also, we were supposed to have a return-to-work plan meeting. Can we set a time this week?", "另外，我们应该开一个返岗计划会议，这周能定个时间吗？"],
    ["A", "Yes, sorry, I forgot. How about Thursday at two, with HR?", "好，抱歉我忘了。周四两点，和人事一起，怎么样？"],
    ["B", "That works. I'll bring my updated certificate, so the plan matches the doctor's advice.", "可以。我会带上最新的证明，让计划和医生的建议一致。"],
    ["A", "Good. And let me know straight away if anything aggravates it.", "好。如果有什么让伤情加重，马上告诉我。"]
  ], quiz: [
    ["主管让你做违反医嘱的工作。", "Can you help unload the truck?", ["I'd like to help, but my doctor's certificate says no lifting over five kilos.", "No, I'm injured!", "OK, I'll try."], 0, "先表达意愿，再说明医嘱限制。"],
    ["主管坚持，你说明后果。", "It's only for an hour.", ["If I hurt my back again, I could be off for months. That wouldn't help anyone.", "Rules are rules.", "You do it."], 0, "从对方的角度说明风险。"],
    ["提出你能做的事。", "So what can you do?", ["I can scan the deliveries, check the paperwork, and label the stock.", "Nothing.", "Sit."], 0, "free someone up 让别人腾出手。"],
    ["要求开返岗计划会。", "That would help.", ["We were supposed to have a return-to-work plan meeting. Can we set a time?", "OK.", "Thanks."], 0, "return-to-work plan 返岗计划，WorkCover 要求的。"]
  ], keys: [
    ["I'd like to help, but…", "我很想帮忙，但……", ""],
    ["I understand you're under pressure.", "我理解你压力大", ""],
    ["What I can do is…", "我能做的是……", ""],
    ["free someone else up", "让其他人腾出手", ""],
    ["a return-to-work plan", "返岗计划", ""]
  ]},
  // ================= 识破电话诈骗
  { u: "scam", tier: 1, title: "陌生电话说你中奖了", scene: "你接到一个电话，说你中了购物中心的大奖，只要付 50 元手续费。你要识破并挂断。", roles: { A: "来电者", B: "你" }, lines: [
    ["A", "Congratulations! You've won a two thousand dollar gift card from Westfield!", "恭喜！您赢得了 Westfield 购物中心两千元的礼品卡！"],
    ["B", "Really? I don't remember entering any competition.", "真的？我不记得参加过什么抽奖。"],
    ["A", "You were entered automatically when you shopped there. To release the prize, there's a small processing fee of fifty dollars.", "您在那购物时自动参加了。领奖需要付 50 元手续费。"],
    ["B", "Why would I have to pay to receive a prize?", "我领奖为什么要付钱？"],
    ["A", "It's just for processing. You can pay with gift cards from any supermarket.", "只是手续费。可以用任何超市的礼品卡支付。"],
    ["B", "That sounds like a scam. I'm not going to pay anything. Please don't call me again.", "这听起来像诈骗。我什么都不会付。请不要再打来。"],
    ["A", "Madam, you'll lose your prize!", "女士，您会失去奖品的！"],
    ["B", "Goodbye.", "再见。"]
  ], quiz: [
    ["对中奖表示怀疑。", "You've won a gift card!", ["Really? I don't remember entering any competition.", "Wow, thank you!", "How much?"], 0, "没参加怎么会中奖？"],
    ["对方要手续费。", "There's a small processing fee.", ["Why would I have to pay to receive a prize?", "OK, how pay?", "Only fifty? OK."], 0, "领奖要先付钱，几乎都是诈骗。"],
    ["用礼品卡付款说明什么？", "You can pay with gift cards.", ["几乎可以肯定是诈骗", "很方便", "是正规公司"], 0, "正规机构不会要求用礼品卡付款。"],
    ["果断挂断。", "You'll lose your prize!", ["Goodbye.（挂断）", "Wait, let me think.", "OK, I pay."], 0, "不用跟骗子争论，直接挂断。"]
  ], keys: [
    ["I don't remember entering any competition.", "我不记得参加过抽奖", ""],
    ["Why would I have to pay?", "我为什么要付钱？", ""],
    ["That sounds like a scam.", "这听起来像诈骗", ""],
    ["I'm not going to pay anything.", "我什么都不会付", ""],
    ["Please don't call me again.", "请不要再打来", ""]
  ]},
  { u: "scam", tier: 2, title: "冒充税务局的威胁电话", scene: "有人自称澳洲税务局（ATO），说你欠税要被逮捕，要你马上转账。你要冷静识破，并核实。", roles: { A: "来电者", B: "你" }, lines: [
    ["A", "This is the Australian Taxation Office. You owe four thousand dollars in unpaid tax. If you don't pay today, a warrant will be issued for your arrest.", "这里是澳洲税务局。您欠税四千元。如果今天不付，将发出逮捕令。"],
    ["B", "I've always done my tax returns. Can you tell me which year this is for?", "我一直都有报税。能告诉我是哪一年的吗？"],
    ["A", "There's no time for that. You need to transfer the money now to avoid arrest.", "没时间说这些了。您需要马上转账才能避免被捕。"],
    ["B", "The ATO doesn't threaten people with arrest. What's your name and staff ID?", "税务局不会用逮捕威胁人。你叫什么名字，员工编号是多少？"],
    ["A", "I'm Officer Johnson. Stay on the line, or the police will come to your house.", "我是 Johnson 官员。不要挂断，否则警察会上门。"],
    ["B", "I'm going to hang up and call the ATO myself, on the number from their official website.", "我要挂断，自己从税务局官网上找号码打过去。"],
    ["A", "If you hang up, there'll be serious consequences.", "如果您挂断，后果很严重。"],
    ["B", "I'll take that risk. Goodbye.", "我愿意承担这个风险。再见。"]
  ], quiz: [
    ["对方说你欠税要被捕。", "If you don't pay today, you'll be arrested.", ["I've always done my tax returns. Which year is this for?", "Oh no, I pay now!", "Please don't arrest me."], 0, "冷静，先问具体信息。"],
    ["识破对方的手段。", "There's no time for that.", ["The ATO doesn't threaten people with arrest.", "OK, hurry.", "Sorry, sorry."], 0, "制造紧迫感、威胁是诈骗常见手段。"],
    ["正确的核实方法是？", "Stay on the line.", ["挂断，自己从官网找号码打回去", "按对方给的号码回拨", "给对方个人信息"], 0, ""],
    ["对方继续威胁。", "There'll be serious consequences.", ["I'll take that risk. Goodbye.", "OK, I won't hang up.", "Please help me."], 0, ""]
  ], keys: [
    ["Which year is this for?", "是哪一年的？", ""],
    ["The ATO doesn't threaten people.", "税务局不会威胁人", ""],
    ["What's your staff ID?", "你的员工编号是多少？", ""],
    ["I'm going to hang up and call them myself.", "我要挂断自己打过去", ""],
    ["the number from their official website", "官网上的电话号码", ""]
  ]},
  { u: "scam", tier: 3, title: "父母被骗后，帮他们报案和止损", scene: "你母亲被“孙子换了新号码急需用钱”的短信骗了 3,000 元。你马上打银行电话，再向 Scamwatch 报告。", roles: { A: "银行", B: "你" }, lines: [
    ["B", "Hi, I'm calling with my mother. She's been scammed, and she transferred three thousand dollars about an hour ago.", "你好，我和我母亲一起打来。她被骗了，大约一小时前转了三千元。"],
    ["A", "I'm very sorry. I'll need to speak with your mother to confirm her identity, then we'll act quickly.", "非常抱歉。我需要和您母亲确认身份，然后我们会尽快处理。"],
    ["B", "Sure, she's here. She got a text from someone pretending to be her grandson, saying he'd lost his phone and needed money for rent.", "好的，她在。她收到一条短信，有人冒充她孙子，说手机丢了，需要钱交房租。"],
    ["A", "That's a very common scam. I'll contact the receiving bank now and try to recall the payment.", "这是很常见的骗局。我现在联系收款银行，尝试追回这笔钱。"],
    ["B", "What are the chances of getting it back?", "追回的可能性有多大？"],
    ["A", "It depends on whether the money is still in the account. Acting within the first few hours gives the best chance.", "要看钱是否还在那个账户里。在最初几小时内行动机会最大。"],
    ["B", "Should we change her online banking password as well?", "我们也要改她的网银密码吗？"],
    ["A", "Yes, and don't reply to that number. Did she share any codes or passwords with them?", "要，也不要回复那个号码。她把任何验证码或密码告诉对方了吗？"],
    ["B", "She says no, just the transfer.", "她说没有，只是转了账。"],
    ["A", "Good. I'd also recommend reporting it to ReportCyber and Scamwatch. It helps warn others.", "很好。我也建议向 ReportCyber 和 Scamwatch 报告，这能帮助提醒其他人。"],
    ["B", "We'll do that today. Could you give me a reference number for this report?", "我们今天就报告。能给我这次报案的参考号吗？"]
  ], quiz: [
    ["马上说明情况。", "How can I help?", ["She's been scammed, and she transferred $3,000 about an hour ago.", "Money stolen.", "Help my mum."], 0, "说明金额和时间，时间对追回很关键。"],
    ["说明骗局方式。", "What happened?", ["She got a text from someone pretending to be her grandson.", "Bad people.", "Text."], 0, "pretend to be 冒充。"],
    ["问追回可能性。", "I'll try to recall the payment.", ["What are the chances of getting it back?", "Get it back now!", "OK."], 0, ""],
    ["为什么要向 Scamwatch 报告？", "I'd recommend reporting it to Scamwatch.", ["帮助提醒更多人，追踪骗子", "可以拿回双倍的钱", "没有用"], 0, ""]
  ], keys: [
    ["She's been scammed.", "她被骗了", ""],
    ["pretending to be her grandson", "冒充她孙子", ""],
    ["recall the payment", "追回付款", ""],
    ["What are the chances of getting it back?", "追回的可能性有多大？", ""],
    ["report it to Scamwatch", "向 Scamwatch 报告", ""]
  ]}
]);
})(window);
