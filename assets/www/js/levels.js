/* OzTalk 情景进阶：同一场景的「进阶」「高阶」版本。基础版就是单元里的对话。
   进阶 = 出现意外、要多说几句；高阶 = 真实生活中的麻烦、需要解释、协商、坚持立场。
   每关：lines [角色, 英文, 中文]；quiz [情景, 对方说的话, 选项, 正确序号, 解析]；keys [英文, 中文, 用法] 会进入复习。 */
(function (G) {
var LIB = G.LIB;
LIB.levels = [
  // ---------------- 超市
  { u: "u2", tier: 2, title: "收银价格不对", scene: "你在 Coles 结账，发现橙汁打折价没算上，收银员要叫主管。", roles: { A: "收银员", B: "你" }, lines: [
    ["A", "Hi there, did you find everything you were looking for?", "你好，要的东西都找到了吗？"],
    ["B", "Yes, thanks. Sorry, I think the orange juice is on special. The sign says two for seven dollars.", "找到了，谢谢。不好意思，橙汁应该在打折，标牌上写两瓶七块。"],
    ["A", "Oh, it's come up at four fifty each. Let me check that for you.", "哦，这里显示每瓶四块五，我帮你查一下。"],
    ["B", "No worries. It's on the shelf in aisle six, near the milk.", "没关系。在六号通道，牛奶旁边的货架上。"],
    ["A", "I'll just call my supervisor. It won't be a minute.", "我叫一下主管，马上就好。"],
    ["A", "Yep, you're right. The special started today. I've fixed it, so that's seven dollars for the two.", "对，你说得没错，今天开始打折。我改好了，两瓶七块。"],
    ["B", "Great, thanks for sorting that out.", "太好了，谢谢你帮我弄好。"],
    ["A", "Would you like a bag today? They're twenty cents.", "今天要袋子吗？两毛钱一个。"],
    ["B", "No thanks, I've brought my own. Can I pay with my phone?", "不用了，我自己带了。可以用手机付吗？"],
    ["A", "Sure, just tap when you're ready. Do you have a Flybuys card?", "可以，准备好了就刷。你有 Flybuys 积分卡吗？"]
  ], quiz: [
    ["收银价格比货架标签贵。", "That's $9 altogether.", ["Sorry, I think this is on special. The sign says two for seven.", "Too expensive! I don't want it.", "You are wrong."], 0, "礼貌地指出：I think this is on special + 说明标签内容。"],
    ["收银员说要叫主管核实。", "I'll just call my supervisor.", ["No worries, take your time.", "Hurry up, please.", "I am not have time."], 0, "No worries, take your time 很自然。"],
    ["问题解决了。", "I've fixed it for you.", ["Thanks for sorting that out.", "OK. Bye.", "Fix is good."], 0, "sort out 解决、处理好。"],
    ["收银员问你要不要袋子，你自己带了。", "Would you like a bag?", ["No thanks, I've brought my own.", "No, I am bring bag.", "Yes, free?"], 0, "I've brought my own (bag)."]
  ], keys: [
    ["It's on special.", "在打折", "超市打折标签常写 SPECIAL。"],
    ["I think it's come up wrong.", "我觉得价格扫错了", "come up 显示出来。"],
    ["Thanks for sorting that out.", "谢谢你帮我处理好", "sort out 解决。"],
    ["I've brought my own bag.", "我自己带了袋子", ""],
    ["Can I pay with my phone?", "可以用手机付吗？", "也可以说 Can I tap my phone?"]
  ]},
  { u: "u2", tier: 3, title: "网购送货缺货又送错", scene: "你在网上下单了一周的菜，送来缺了三样，还送错了牛奶。你打电话给客服要求退款。", roles: { A: "客服", B: "你" }, lines: [
    ["A", "Thanks for calling Woolworths online. My name's Priya. How can I help?", "感谢致电 Woolworths 网购，我是 Priya，有什么可以帮您？"],
    ["B", "Hi Priya. My delivery arrived this morning, but there are a few problems with it.", "你好 Priya。我的货今天早上到了，但是有几个问题。"],
    ["A", "I'm sorry to hear that. Can I have your order number, please?", "很抱歉。能告诉我订单号吗？"],
    ["B", "Sure, it's four seven two, nine one eight. Three items are missing: the chicken, the rice and the dishwashing liquid.", "好的，472918。少了三样：鸡肉、大米和洗洁精。"],
    ["B", "And I ordered full cream milk, but you sent skim milk. I can't use it, my son is allergic to some brands.", "而且我订的是全脂奶，送来的是脱脂奶。我用不了，我儿子对某些牌子过敏。"],
    ["A", "I can see the three items were marked as out of stock. You should have been refunded automatically.", "我看到这三样被标记为缺货，应该已经自动退款了。"],
    ["B", "I haven't received any refund yet, and nobody told me they were out of stock.", "我还没收到退款，也没人告诉我缺货。"],
    ["A", "I apologise for that. I'll process the refund now. It can take three to five business days to appear.", "非常抱歉。我现在就办退款，三到五个工作日到账。"],
    ["B", "OK. What about the milk? I'd like a refund for that too, please.", "好。那牛奶呢？也请给我退款。"],
    ["A", "Of course. You don't need to return it. I'll refund the milk and add a ten-dollar credit for the trouble.", "当然。不用退回，我给您退牛奶的钱，再补偿十块钱的额度。"],
    ["B", "That's fair. Could you send me an email to confirm, please?", "这很合理。能发封邮件确认一下吗？"],
    ["A", "Absolutely. You'll get it within the hour. Is there anything else I can help with?", "当然，一小时内您会收到。还有其他需要帮忙的吗？"]
  ], quiz: [
    ["客服问你什么问题。你要先说结论再说细节。", "How can I help?", ["My delivery arrived this morning, but there are a few problems with it.", "Your shop is very bad.", "I want money."], 0, "先概括：there are a few problems，再一条条说。"],
    ["客服说应该已经自动退款了，但你没收到。", "You should have been refunded automatically.", ["I haven't received any refund yet.", "OK, thank you, bye.", "I not receive."], 0, "现在完成时：I haven't received… yet。"],
    ["你想让对方给书面确认。", "Is there anything else?", ["Could you send me an email to confirm, please?", "Write me.", "Give paper."], 0, "confirm 确认；有书面记录更保险。"],
    ["客服补偿十块额度，你觉得可以接受。", "I'll add a ten-dollar credit for the trouble.", ["That's fair, thank you.", "Only ten?", "Credit no."], 0, "That's fair 表示接受。"]
  ], keys: [
    ["There are a few problems with my order.", "我的订单有几个问题", "投诉开头先概括。"],
    ["Three items are missing.", "少了三样东西", "missing 缺失的。"],
    ["I haven't received a refund yet.", "我还没收到退款", ""],
    ["It can take three to five business days.", "需要三到五个工作日", "business day 工作日。"],
    ["Could you send me an email to confirm?", "能发邮件确认一下吗？", "重要事情要书面确认。"]
  ]},
  // ---------------- 咖啡店 / 点餐
  { u: "u3", tier: 2, title: "点错单、要改单", scene: "你给办公室同事买咖啡，单子很长，拿到后发现有一杯做错了。", roles: { A: "咖啡师", B: "你" }, lines: [
    ["A", "Morning! What can I get for you?", "早！要点什么？"],
    ["B", "Hi, I've got a big order for the office. Is that OK?", "你好，我要给办公室点一大单，可以吗？"],
    ["A", "No problem at all. Go for it.", "完全没问题，说吧。"],
    ["B", "Two large flat whites, one regular cappuccino with oat milk, and a small long black, please.", "两杯大杯 flat white，一杯中杯燕麦奶卡布奇诺，一杯小杯 long black。"],
    ["A", "Any sugar with those?", "要加糖吗？"],
    ["B", "One sugar in one of the flat whites, please. Could you write the names on the cups?", "其中一杯 flat white 加一包糖。能在杯子上写名字吗？"],
    ["A", "Sure. That's twenty-two eighty. They'll be about five minutes.", "可以，一共 22.80，大概五分钟。"],
    ["B", "Sorry, I think this cappuccino is made with normal milk. I asked for oat milk.", "不好意思，这杯卡布奇诺好像是普通牛奶，我点的是燕麦奶。"],
    ["A", "Oh, I'm so sorry about that. I'll make you a new one straight away.", "哦，太抱歉了，我马上给你重做一杯。"],
    ["B", "Thanks, I appreciate it. Could I grab a tray as well?", "谢谢，麻烦了。能给我一个杯托吗？"]
  ], quiz: [
    ["你要点很多杯，先跟店员打招呼。", "What can I get for you?", ["I've got a big order for the office. Is that OK?", "Many coffee.", "Give me coffees."], 0, "提前说明大单，很礼貌。"],
    ["发现咖啡做错了。", "(你拿到咖啡)", ["Sorry, I think this is made with normal milk. I asked for oat milk.", "Wrong! Again!", "This bad."], 0, "Sorry, I think… + I asked for…"],
    ["店员说马上重做。", "I'll make you a new one straight away.", ["Thanks, I appreciate it.", "You must.", "OK, fast."], 0, "I appreciate it 表示感谢。"],
    ["你需要一个杯托方便拿。", "Anything else?", ["Could I grab a tray as well?", "I want a holder thing.", "Tray, tray."], 0, "grab 口语：拿一个。"]
  ], keys: [
    ["I've got a big order. Is that OK?", "我要点一大单，可以吗？", ""],
    ["Could you write the names on the cups?", "能在杯子上写名字吗？", ""],
    ["I asked for oat milk.", "我点的是燕麦奶", "指出做错时用 I asked for…"],
    ["I appreciate it.", "非常感谢", "比 thank you 更正式一点。"],
    ["Could I grab a tray?", "能给我一个杯托吗？", "grab 口语：拿一个。"]
  ]},
  { u: "u3", tier: 3, title: "带过敏的家人去餐厅", scene: "你带对花生严重过敏的孙子去餐厅吃饭，需要跟服务员把过敏情况讲清楚，确认厨房能做到。", roles: { A: "服务员", B: "你" }, lines: [
    ["A", "Are you ready to order?", "可以点单了吗？"],
    ["B", "Almost. Before we order, my grandson has a severe peanut allergy. Can the kitchen handle that?", "差不多。点之前说一下，我孙子对花生严重过敏，厨房能处理吗？"],
    ["A", "Thanks for letting me know. Our menu has allergy symbols, but I'll double-check with the chef.", "谢谢告知。菜单上有过敏标志，不过我会再跟厨师确认。"],
    ["B", "He'd like the chicken burger. Is there any peanut oil or satay sauce in it?", "他想要鸡肉汉堡。里面有花生油或者沙爹酱吗？"],
    ["A", "The burger itself is fine, but the chips are fried in the same oil as the satay chicken.", "汉堡本身没问题，但薯条和沙爹鸡用的是同一锅油。"],
    ["B", "Then could he have a side salad instead of chips? And please make sure the dressing has no nuts.", "那能把薯条换成配菜沙拉吗？请确认酱汁里没有坚果。"],
    ["A", "Of course. I'll put an allergy alert on the order so the chef prepares it separately.", "当然。我会在订单上标过敏提醒，让厨师单独做。"],
    ["B", "Thank you. Sorry to be fussy, but it's really serious for him.", "谢谢。不好意思这么麻烦，但对他来说真的很严重。"],
    ["A", "Not at all. It's better to be safe. And for you?", "一点也不麻烦，安全第一。您要什么？"],
    ["B", "I'll have the grilled barramundi, please, with the sauce on the side.", "我要烤尖吻鲈，酱汁请分开放。"]
  ], quiz: [
    ["点菜前要先说过敏情况。", "Are you ready to order?", ["Before we order, my grandson has a severe peanut allergy.", "Peanut no.", "He allergy."], 0, "先说再点，severe 严重的。"],
    ["服务员说薯条和含花生的菜共用油锅。", "The chips are fried in the same oil.", ["Could he have a side salad instead of chips?", "OK, it's fine.", "Chips no oil."], 0, "instead of 代替。"],
    ["你觉得自己要求太多，想表示歉意。", "I'll put an allergy alert on the order.", ["Sorry to be fussy, but it's really serious for him.", "You must do it.", "Thanks, bye."], 0, "fussy 挑剔；说明原因更易获得配合。"],
    ["你想把酱汁分开放。", "And for you?", ["The barramundi, please, with the sauce on the side.", "Fish, no sauce in.", "Barramundi sauce away."], 0, "on the side 放在旁边。"]
  ], keys: [
    ["He has a severe peanut allergy.", "他对花生严重过敏", "allergy 过敏；allergic to 对……过敏。"],
    ["Can the kitchen handle that?", "厨房能处理吗？", ""],
    ["Could he have a salad instead of chips?", "能把薯条换成沙拉吗？", "instead of 代替。"],
    ["Sorry to be fussy.", "不好意思这么挑剔", ""],
    ["with the sauce on the side", "酱汁分开放", ""]
  ]},
  // ---------------- 看医生
  { u: "u4", tier: 2, title: "描述症状和用药史", scene: "你咳嗽了两周还没好，去看 GP，要说清楚症状、时间、吃过什么药。", roles: { A: "医生", B: "你" }, lines: [
    ["A", "Come in, have a seat. What brings you in today?", "请进，坐。今天哪里不舒服？"],
    ["B", "I've had a cough for about two weeks, and it's not getting better.", "我咳嗽两周了，一直不见好。"],
    ["A", "Is it a dry cough, or are you coughing anything up?", "是干咳，还是有痰？"],
    ["B", "It started dry, but now there's some yellow phlegm. It's worse at night.", "开始是干咳，现在有点黄痰，晚上更厉害。"],
    ["A", "Any fever or shortness of breath?", "有发烧或者呼吸急促吗？"],
    ["B", "I had a slight temperature last weekend, but not now. I get a bit puffed on the stairs.", "上周末有点低烧，现在没有了。爬楼梯有点喘。"],
    ["A", "Have you taken anything for it?", "吃过什么药吗？"],
    ["B", "Just cough syrup from the chemist. I also take blood pressure tablets every morning.", "只吃了药房买的止咳糖浆。我每天早上还吃降压药。"],
    ["A", "OK, I'll have a listen to your chest. Take a deep breath in… and out.", "好，我听一下胸部。深吸气……呼气。"],
    ["A", "There's a bit of a crackle. I'll send you for a chest X-ray, just to be safe.", "有一点杂音。为了保险，我开个胸片检查。"],
    ["B", "Do I need to make an appointment for that, or can I just walk in?", "拍片需要预约吗，还是直接去就行？"]
  ], quiz: [
    ["医生问你哪里不舒服。", "What brings you in today?", ["I've had a cough for about two weeks.", "I cough two week.", "Cough."], 0, "现在完成时 + for 说持续时间。"],
    ["医生问有没有痰。", "Are you coughing anything up?", ["Yes, some yellow phlegm.", "Yes, cough up.", "No, cough down."], 0, "phlegm /flem/ 痰。"],
    ["你要主动告诉医生你在吃的其他药。", "Have you taken anything for it?", ["Just cough syrup. I also take blood pressure tablets.", "No.", "Medicine yes."], 0, "说清长期用药很重要。"],
    ["医生让你去拍片，你想知道要不要预约。", "I'll send you for a chest X-ray.", ["Do I need to make an appointment, or can I just walk in?", "Where X-ray?", "OK."], 0, "walk in 直接去，无需预约。"]
  ], keys: [
    ["I've had a cough for two weeks.", "我咳嗽两周了", "现在完成时 + for。"],
    ["It's worse at night.", "晚上更严重", ""],
    ["I get a bit puffed on the stairs.", "爬楼梯有点喘", "puffed 澳洲口语：喘。"],
    ["I take blood pressure tablets.", "我在吃降压药", "tablets 药片。"],
    ["Can I just walk in?", "可以直接去吗（不用预约）？", ""]
  ]},
  { u: "u4", tier: 3, title: "看专科、问检查结果和费用", scene: "GP 给你开了转诊信去看专科。你打电话给专科诊所预约，问清楚费用、Medicare 报销和等待时间。", roles: { A: "前台", B: "你" }, lines: [
    ["A", "Good morning, Southside Cardiology, Emma speaking.", "早上好，Southside 心脏专科，我是 Emma。"],
    ["B", "Hi Emma. My GP has given me a referral to see Dr Patel. I'd like to make an appointment.", "你好 Emma。我的家庭医生给我开了转诊信看 Patel 医生，我想预约。"],
    ["A", "Sure. The next available appointment is in six weeks, on the fourteenth.", "好的，最近能约的是六周后，14 号。"],
    ["B", "Six weeks is quite a long wait. My GP said it's fairly urgent. Is there a waiting list for cancellations?", "六周有点久，我的医生说比较急。有取消名单可以排吗？"],
    ["A", "Yes, I can put you on the cancellation list. We'll call you if something comes up earlier.", "可以，我把您放在取消名单上，有早一点的空位就打给您。"],
    ["B", "Thank you. Can I ask how much the first consultation costs?", "谢谢。请问第一次面诊多少钱？"],
    ["A", "It's three hundred and twenty dollars. You'll get about a hundred and fifty back from Medicare.", "320 块，Medicare 大概能报 150。"],
    ["B", "So the out-of-pocket cost is about a hundred and seventy dollars?", "那自付大概是 170 块？"],
    ["A", "That's right. If you need tests on the day, like an echo, that's charged separately.", "对。如果当天要做检查，比如心脏彩超，另外收费。"],
    ["B", "I see. Do I need to bring anything?", "明白了。需要带什么吗？"],
    ["A", "Your referral, your Medicare card, and a list of all the medicines you take.", "转诊信、Medicare 卡，还有您在吃的所有药的清单。"],
    ["B", "Great. Could you text me the address and the date, please?", "好的。能把地址和日期发短信给我吗？"]
  ], quiz: [
    ["等待时间太长，你想争取早一点。", "The next appointment is in six weeks.", ["My GP said it's fairly urgent. Is there a cancellation list?", "Too long! No!", "OK, six weeks."], 0, "说明原因 + 提出可行办法。"],
    ["你想算清楚自付多少。", "You'll get about $150 back from Medicare.", ["So the out-of-pocket cost is about $170?", "Medicare pay all?", "Money back how?"], 0, "out-of-pocket 自付部分。"],
    ["前台说检查另外收费。", "Tests are charged separately.", ["I see. Do I need to bring anything?", "Why?", "Not fair."], 0, "接受信息，继续问下一步。"],
    ["你想要书面信息。", "Anything else?", ["Could you text me the address and the date?", "Write.", "Send."], 0, "text 作动词：发短信。"]
  ], keys: [
    ["My GP has given me a referral.", "我的家庭医生给我开了转诊信", "referral 转诊信。"],
    ["Is there a cancellation list?", "有取消名单可以排吗？", ""],
    ["What's the out-of-pocket cost?", "自付多少钱？", "out-of-pocket 自掏腰包。"],
    ["Is that charged separately?", "那个另外收费吗？", ""],
    ["Could you text me the details?", "能把信息发短信给我吗？", ""]
  ]},
  // ---------------- 打电话
  { u: "u5", tier: 2, title: "电话里听不清、要人重复", scene: "你打电话到电力公司问账单，对方说话快、有口音，你要礼貌地请对方慢一点、拼出来。", roles: { A: "客服", B: "你" }, lines: [
    ["A", "You're through to Energy Australia, this is Brody. Can I start with your account number?", "这里是 Energy Australia，我是 Brody。先告诉我您的账号好吗？"],
    ["B", "Sorry, could you speak a bit more slowly? English is my second language.", "不好意思，能说慢一点吗？英语是我的第二语言。"],
    ["A", "Of course, no worries. Could I please have your account number?", "当然，没问题。请告诉我您的账号。"],
    ["B", "Yes, it's three three oh eight, one five six two.", "好的，3308 1562。"],
    ["A", "Thanks. I can see your last bill was higher because of an estimated reading.", "谢谢。我看到您上一期账单偏高是因为估算读数。"],
    ["B", "Sorry, an estimated what? Could you spell that for me?", "不好意思，估算什么？能拼一下吗？"],
    ["A", "Reading: R-E-A-D-I-N-G. We couldn't get to your meter, so we guessed how much power you used.", "读数：R-E-A-D-I-N-G。我们进不去看电表，所以估了一个用电量。"],
    ["B", "Oh, I see. So what do I need to do?", "哦，明白了。那我需要做什么？"],
    ["A", "You can send us a photo of your meter, and we'll adjust the bill.", "您拍一张电表照片发给我们，我们会调整账单。"],
    ["B", "Let me just check I've got that right: I send a photo of the meter, and you fix the bill?", "我确认一下：我发电表照片，你们改账单，对吗？"],
    ["A", "Exactly right.", "完全正确。"]
  ], quiz: [
    ["对方说得太快。", "Can I start with your account number?", ["Sorry, could you speak a bit more slowly?", "What? What?", "Slowly!"], 0, "礼貌请求 + 说明原因效果最好。"],
    ["你没听懂一个词。", "…because of an estimated reading.", ["Sorry, an estimated what? Could you spell that?", "I don't know.", "Pardon pardon."], 0, "重复听懂的部分 + what，对方就知道哪里没听清。"],
    ["你想确认自己理解对了。", "We'll adjust the bill.", ["Let me just check I've got that right…", "OK bye.", "Right right."], 0, "复述一遍最保险。"],
    ["数字要怎么读才清楚？", "What's your phone number?", ["Oh-four-one-two, three-four-five…（分组慢读）", "Four hundred and twelve thousand…", "（一口气读完）"], 0, "电话号码一个个数字分组读，0 读 oh。"]
  ], keys: [
    ["Could you speak a bit more slowly?", "能说慢一点吗？", ""],
    ["Could you spell that for me?", "能帮我拼一下吗？", ""],
    ["Sorry, a what?", "不好意思，什么？", "重复听懂的部分加 what。"],
    ["Let me check I've got that right.", "我确认一下我理解得对不对", ""],
    ["English is my second language.", "英语是我的第二语言", "说出来对方通常会放慢。"]
  ]},
  { u: "u5", tier: 3, title: "被转来转去，坚持要解决", scene: "你的网络断了三天，打客服被转了两次。你要冷静地说明情况、要求补偿、记下工单号。", roles: { A: "客服", B: "你" }, lines: [
    ["A", "Hi, you've reached technical support. How can I help?", "你好，这里是技术支持，有什么可以帮您？"],
    ["B", "Hi. I've already been transferred twice, so I'd really appreciate it if you could help me this time.", "你好。我已经被转接两次了，希望这次你能帮我解决。"],
    ["A", "I'm sorry about that. What's the issue?", "很抱歉。是什么问题？"],
    ["B", "My internet has been down for three days. I work from home, so this is affecting my job.", "我的网断了三天了。我在家办公，这已经影响到我的工作。"],
    ["A", "I can see there's an outage in your area. Technicians are working on it.", "我看到您所在区域有故障，技术人员在处理。"],
    ["B", "When do you expect it to be fixed? Is there an estimated time?", "预计什么时候修好？有预估时间吗？"],
    ["A", "It should be back up by tomorrow afternoon.", "应该明天下午能恢复。"],
    ["B", "OK. Since I've been without service for four days by then, I'd like a credit on my bill.", "好。到那时我就断网四天了，我希望账单上能给我抵扣。"],
    ["A", "That's reasonable. I'll apply a credit for the days you've been affected.", "这很合理。我会按受影响的天数给您抵扣。"],
    ["B", "Thank you. Could I have a reference number for this call, please?", "谢谢。能给我这通电话的工单号吗？"],
    ["A", "Sure, it's T-K-9-9-0-4-2.", "好的，TK99042。"],
    ["B", "T K nine nine oh four two. And if it's not fixed by tomorrow, who should I contact?", "TK99042。如果明天还没修好，我该联系谁？"]
  ], quiz: [
    ["你已经被转接两次，想让对方认真处理。", "How can I help?", ["I've already been transferred twice, so I'd appreciate it if you could help me this time.", "Why you transfer me!", "Help me now."], 0, "说事实、提期望，语气冷静。"],
    ["说明问题的严重性。", "What's the issue?", ["My internet has been down for three days. I work from home, so this is affecting my job.", "Internet bad.", "No internet, angry."], 0, "事实 + 影响，更容易得到重视。"],
    ["要求补偿。", "It should be back up tomorrow.", ["Since I've been without service for four days, I'd like a credit on my bill.", "Give me money.", "Free month!"], 0, "说出依据再提要求。"],
    ["结束前一定要做的事。", "Anything else?", ["Could I have a reference number for this call?", "No, bye.", "Thanks."], 0, "reference number 工单号，以后跟进要用。"]
  ], keys: [
    ["I've already been transferred twice.", "我已经被转接两次了", ""],
    ["It's affecting my job.", "这已经影响到我的工作", ""],
    ["When do you expect it to be fixed?", "预计什么时候修好？", ""],
    ["I'd like a credit on my bill.", "我希望账单上给我抵扣", "credit 抵扣额。"],
    ["Could I have a reference number?", "能给我工单号吗？", ""]
  ]},
  // ---------------- 孩子的学校
  { u: "u6", tier: 2, title: "孩子在学校被欺负", scene: "孩子说在学校被同学欺负。你约班主任谈，既要说清楚，又要保持礼貌、合作。", roles: { A: "老师", B: "你" }, lines: [
    ["A", "Thanks for coming in, Mrs Zhang. You said you wanted to talk about Lucy?", "张太太，谢谢您过来。您说想谈谈 Lucy？"],
    ["B", "Yes. Lucy's been quite upset lately. She told me some kids have been teasing her at lunchtime.", "是的。Lucy 最近很难过，她说有几个孩子午饭时间一直取笑她。"],
    ["A", "I'm sorry to hear that. Do you know what they've been saying?", "听到这个很难过。您知道他们说了什么吗？"],
    ["B", "They make fun of her accent and her lunchbox. She doesn't want to come to school anymore.", "他们取笑她的口音和她带的饭。她都不想来上学了。"],
    ["A", "That's not OK, and I'm glad you told us. We take bullying very seriously.", "这是不对的，很高兴您告诉我们。我们非常重视欺凌问题。"],
    ["B", "What will the school do about it?", "学校会怎么处理？"],
    ["A", "I'll speak with the teachers on duty at lunch and talk to the students involved.", "我会跟午饭值班老师沟通，也会找相关学生谈话。"],
    ["B", "Could you also keep an eye on her and let me know how she's going?", "也请您多关注她，告诉我她的情况好吗？"],
    ["A", "Absolutely. Let's check in again next Friday.", "当然。我们下周五再沟通一次。"],
    ["B", "Thank you. I really appreciate your help.", "谢谢，非常感谢您的帮助。"]
  ], quiz: [
    ["向老师说明情况。", "You wanted to talk about Lucy?", ["Lucy's been upset lately. Some kids have been teasing her.", "Your school is bad.", "Lucy cry."], 0, "现在完成进行时说最近一直发生的事。"],
    ["老师问具体情况。", "Do you know what they've been saying?", ["They make fun of her accent and her lunchbox.", "Bad words.", "I don't know nothing."], 0, "make fun of 取笑。"],
    ["你想知道学校的处理办法。", "We take bullying seriously.", ["What will the school do about it?", "You must punish them!", "OK."], 0, "问具体措施。"],
    ["请老师跟进。", "I'll talk to the students involved.", ["Could you keep an eye on her and let me know how she's going?", "Watch her always.", "Tell me."], 0, "keep an eye on 留意。"]
  ], keys: [
    ["Some kids have been teasing her.", "有几个孩子一直取笑她", "tease 取笑。"],
    ["They make fun of her accent.", "他们取笑她的口音", ""],
    ["What will the school do about it?", "学校会怎么处理？", ""],
    ["Could you keep an eye on her?", "能多关注她一下吗？", ""],
    ["Let's check in again next week.", "下周再沟通一次", "check in 跟进、碰头。"]
  ]},
  { u: "u6", tier: 3, title: "家长会：成绩、学习困难和建议", scene: "家长会上，老师说孩子数学跟不上、上课不专心。你要了解原因、讨论解决方案，并表达你的看法。", roles: { A: "老师", B: "你" }, lines: [
    ["A", "Overall, Jack's doing well in English, but he's falling behind in maths.", "总体来说 Jack 英语不错，但数学跟不上了。"],
    ["B", "I've noticed that too. He finds homework hard. Is it a particular topic?", "我也注意到了，他觉得作业很难。是某个特定内容吗？"],
    ["A", "Mainly fractions and word problems. He also seems distracted in class.", "主要是分数和应用题。他上课好像也不太专心。"],
    ["B", "I think part of the problem is the word problems. His reading in English is still developing.", "我觉得部分原因是应用题，他的英语阅读还在提高中。"],
    ["A", "That's a good point. He might understand the maths but not the question.", "说得有道理。他可能懂数学，但看不懂题目。"],
    ["B", "Exactly. Is there any extra support available, like a tutoring program?", "没错。学校有额外辅导吗，比如补习项目？"],
    ["A", "Yes, we have a free homework club on Tuesdays and Thursdays after school.", "有，每周二、周四放学后有免费的作业俱乐部。"],
    ["B", "That sounds great. And about him being distracted, where does he sit in class?", "太好了。至于不专心，他在班里坐哪儿？"],
    ["A", "Near the back, next to his best friend.", "靠后，挨着他最好的朋友。"],
    ["B", "Would it be possible to move him closer to the front? I think that might help.", "能把他调到前面一点吗？我觉得可能有帮助。"],
    ["A", "I'm happy to try that. Let's review his progress at the end of the term.", "我愿意试试。学期末我们再看看他的进步。"]
  ], quiz: [
    ["老师说孩子数学落后，你想了解具体问题。", "He's falling behind in maths.", ["Is it a particular topic?", "Why you no teach?", "Maths is hard."], 0, "先问具体内容再找办法。"],
    ["你提出自己的分析。", "Mainly word problems.", ["I think part of the problem is his reading in English.", "He is lazy.", "I don't know."], 0, "I think part of the problem is… 礼貌表达看法。"],
    ["询问资源。", "He might not understand the question.", ["Is there any extra support available?", "You help him.", "Teach more."], 0, "extra support 额外支持。"],
    ["提出建议。", "He sits near the back.", ["Would it be possible to move him closer to the front?", "Move him now.", "Back is bad."], 0, "Would it be possible to… 很委婉。"]
  ], keys: [
    ["He's falling behind in maths.", "他数学跟不上了", "fall behind 落后。"],
    ["Is it a particular topic?", "是某个特定内容吗？", ""],
    ["I think part of the problem is…", "我觉得部分原因是……", ""],
    ["Is there any extra support available?", "有额外的辅导支持吗？", ""],
    ["Would it be possible to…?", "能不能……？", "很委婉地提要求。"]
  ]},
  // ---------------- 交通
  { u: "u7", tier: 2, title: "火车停运，改坐替代巴士", scene: "周末火车线路维修，你要去城里，需要问工作人员怎么坐替代巴士、要多久。", roles: { A: "工作人员", B: "你" }, lines: [
    ["B", "Excuse me, the trains aren't running today. How do I get to the city?", "打扰一下，今天火车不开，我怎么去市中心？"],
    ["A", "There's trackwork this weekend. You'll need to catch a rail replacement bus.", "这周末轨道维修，您需要坐火车替代巴士。"],
    ["B", "Where do I catch it from?", "在哪儿坐？"],
    ["A", "Out the front, on the left. Look for the bus with the 'Rail Replacement' sign.", "出站往左，找挂着“Rail Replacement”牌子的巴士。"],
    ["B", "Do I need a different ticket, or can I use my go card?", "需要另外买票吗，还是可以用交通卡？"],
    ["A", "Just tap on and off as usual.", "照常上下车刷卡就行。"],
    ["B", "How long will it take to get to Central?", "到 Central 要多久？"],
    ["A", "The bus goes to Bowen Hills, then you change to a train. Allow an extra forty minutes.", "巴士到 Bowen Hills，然后换火车。多预留四十分钟。"],
    ["B", "Forty minutes! I've got an appointment at eleven. Is there a faster way?", "四十分钟！我十一点有约。有更快的办法吗？"],
    ["A", "You could catch the 333 express bus from the stop across the road. It's a bit quicker.", "可以去马路对面车站坐 333 快线巴士，会快一点。"],
    ["B", "Thanks, I'll try that. Across the road, you said?", "谢谢，我试试。您说是在马路对面？"]
  ], quiz: [
    ["火车停运，你要问路。", "(车站里)", ["Excuse me, the trains aren't running today. How do I get to the city?", "Train where?", "No train, why?"], 0, "先说情况再问怎么走。"],
    ["你不确定票是否通用。", "You'll need to catch a rail replacement bus.", ["Do I need a different ticket, or can I use my go card?", "Ticket?", "Free bus?"], 0, "or 连接两个选项，问得更清楚。"],
    ["时间来不及，想找更快的方法。", "Allow an extra forty minutes.", ["I've got an appointment at eleven. Is there a faster way?", "Too slow.", "Oh no."], 0, "说明原因 + 问替代方案。"],
    ["确认对方说的位置。", "From the stop across the road.", ["Across the road, you said?", "What road?", "OK."], 0, "重复关键信息确认。"]
  ], keys: [
    ["The trains aren't running today.", "今天火车不开", ""],
    ["rail replacement bus", "火车替代巴士", "轨道维修时常见。"],
    ["Just tap on and off as usual.", "照常上下车刷卡", "tap on / tap off 刷卡。"],
    ["Allow an extra forty minutes.", "多预留四十分钟", "allow 预留。"],
    ["Is there a faster way?", "有更快的办法吗？", ""]
  ]},
  { u: "u7", tier: 3, title: "收到交通罚单，要申诉", scene: "你收到一张火车逃票罚单，可是你明明刷了卡（卡出了故障）。你打电话申诉，要讲清事实、提供证据。", roles: { A: "客服", B: "你" }, lines: [
    ["A", "TransLink, this is Sam. How can I help?", "TransLink，我是 Sam，有什么可以帮您？"],
    ["B", "Hi Sam. I received a fine for not having a valid ticket, but I believe it's a mistake.", "你好 Sam。我收到一张无有效车票的罚单，但我认为这是个错误。"],
    ["A", "OK, can you tell me what happened?", "好的，能说说发生了什么吗？"],
    ["B", "On the twelfth, I tapped on at Sunnybank as usual. The reader beeped, but later the inspector said my card wasn't tapped on.", "12 号我照常在 Sunnybank 刷卡上车，读卡器响了，但后来查票员说我没刷上。"],
    ["A", "Sometimes a card can be faulty. Do you have your card number?", "有时候卡会出故障。您有卡号吗？"],
    ["B", "Yes. And I've checked my travel history online. It shows I tapped off at Roma Street, but there's no tap-on.", "有。我在网上查了出行记录，显示我在 Roma Street 刷了下车，但没有上车记录。"],
    ["A", "That does suggest the card didn't register. You can lodge a review online.", "这确实说明卡没读上。您可以在网上提交复核申请。"],
    ["B", "What evidence should I include?", "我需要附上什么证据？"],
    ["A", "A screenshot of your travel history, and your bank statement showing your top-ups.", "出行记录截图，还有显示充值的银行流水。"],
    ["B", "I'll do that today. Will I have to pay the fine while it's being reviewed?", "我今天就提交。复核期间我需要先交罚款吗？"],
    ["A", "No, the payment is put on hold until there's a decision.", "不用，在出结果之前罚款暂缓。"],
    ["B", "That's a relief. And could you replace my card, since it might be faulty?", "那就放心了。既然卡可能有问题，能给我换张卡吗？"]
  ], quiz: [
    ["开口说明来意。", "How can I help?", ["I received a fine, but I believe it's a mistake.", "Your fine is wrong!", "I no pay."], 0, "I believe it's a mistake 立场明确又礼貌。"],
    ["你要提供有力的事实。", "Can you tell me what happened?", ["I've checked my travel history. It shows a tap-off but no tap-on.", "I'm honest person.", "I always tap."], 0, "用记录说话，比保证更有说服力。"],
    ["你问需要什么证据。", "You can lodge a review online.", ["What evidence should I include?", "OK, bye.", "How?"], 0, "evidence 证据；lodge 提交。"],
    ["你担心复核期间要先交钱。", "Include a screenshot.", ["Will I have to pay the fine while it's being reviewed?", "I pay now?", "Money?"], 0, "while it's being reviewed 复核期间。"]
  ], keys: [
    ["I believe it's a mistake.", "我认为这是个错误", ""],
    ["The reader beeped.", "读卡器响了", ""],
    ["I've checked my travel history.", "我查过出行记录了", ""],
    ["What evidence should I include?", "我需要附上什么证据？", "evidence 证据。"],
    ["lodge a review", "提交复核申请", "lodge 正式提交。"]
  ]},
  // ---------------- 租房报修
  { u: "u8", tier: 2, title: "报修拖了很久，再次催", scene: "你两周前报修漏水，中介一直没派人。你再次打电话，要求给出具体时间。", roles: { A: "中介", B: "你" }, lines: [
    ["A", "Ray White Property Management, Hannah speaking.", "Ray White 物业管理，我是 Hannah。"],
    ["B", "Hi Hannah, it's Wei from unit three, eighteen Elm Street. I reported a leaking tap two weeks ago, and nobody has come yet.", "你好 Hannah，我是 Elm 街 18 号 3 单元的 Wei。两周前我报修水龙头漏水，到现在没人来。"],
    ["A", "Sorry about that. Let me look it up. Yes, I can see the request here.", "抱歉，我查一下。是的，我看到这个报修了。"],
    ["B", "It's getting worse. Water is dripping into the cupboard, and the wood is starting to swell.", "情况越来越严重了，水滴进橱柜，木头都开始变形了。"],
    ["A", "Oh, that's not good. I'll chase up the plumber today.", "哦，这可不好。我今天就去催水管工。"],
    ["B", "Could you give me a specific day and time? I need to arrange to be home.", "能给我一个具体的日期和时间吗？我需要安排在家。"],
    ["A", "I'll call the plumber now and get back to you within the hour.", "我现在就打给水管工，一小时内回复您。"],
    ["B", "Thanks. Could you also confirm it in writing, by email?", "谢谢。也能发邮件书面确认一下吗？"],
    ["A", "Yes, of course.", "当然可以。"],
    ["B", "I'm worried about the damage to the cupboard. I don't want to be blamed for it when I move out.", "我担心橱柜的损坏，不想搬走时被算到我头上。"],
    ["A", "Don't worry, it's on record that you reported it. I'll note the damage on your file.", "别担心，您报修过是有记录的。我会把损坏情况记在您的档案里。"]
  ], quiz: [
    ["再次催修时，开头要说清楚。", "Hannah speaking.", ["I reported a leaking tap two weeks ago, and nobody has come yet.", "You never fix!", "Tap broken."], 0, "说明时间、问题和现状。"],
    ["你想要具体时间。", "I'll chase up the plumber.", ["Could you give me a specific day and time?", "When when?", "Quick please."], 0, "specific 具体的。"],
    ["担心退租时被扣押金。", "Anything else?", ["I don't want to be blamed for the damage when I move out.", "Not my problem.", "No money."], 0, "be blamed for 被责怪。"],
    ["为保护自己，最好要什么？", "I'll get back to you.", ["Could you confirm it in writing, by email?", "OK, thanks.", "Call me."], 0, "书面记录很重要。"]
  ], keys: [
    ["I reported it two weeks ago.", "我两周前就报修了", ""],
    ["It's getting worse.", "情况越来越严重了", ""],
    ["Could you give me a specific day and time?", "能给个具体日期和时间吗？", ""],
    ["Could you confirm it in writing?", "能书面确认一下吗？", ""],
    ["I don't want to be blamed for it.", "我不想被算在我头上", ""]
  ]},
  { u: "u8", tier: 3, title: "退租检查：押金被扣，据理力争", scene: "退租后中介说要扣 600 元押金清洁和修墙。你有入住报告和照片，要有理有据地反驳。", roles: { A: "中介", B: "你" }, lines: [
    ["A", "We've done the final inspection. We'll need to keep six hundred dollars from your bond for cleaning and wall repairs.", "我们做了最终检查，需要从押金扣 600 块做清洁和修墙。"],
    ["B", "I'm surprised to hear that. I had the carpets professionally cleaned, and I have the receipt.", "这让我很意外。我请了专业清洁地毯，有收据。"],
    ["A", "The oven and the windows weren't up to standard.", "烤箱和窗户没达到标准。"],
    ["B", "Could you send me photos of the areas you're concerned about?", "能把您认为有问题的地方拍照发给我吗？"],
    ["A", "Sure. And there are marks on the living room wall.", "可以。还有，客厅墙上有痕迹。"],
    ["B", "Those marks were already there when I moved in. They're listed in the entry condition report, on page three.", "那些痕迹我入住时就有了，写在入住检查报告第三页上。"],
    ["A", "Let me check… Yes, I can see some marks were noted.", "我查一下……是的，确实记录了一些痕迹。"],
    ["B", "Also, after five years, some wear and tear is normal. I don't think I should pay for that.", "另外，住了五年，一些正常损耗是难免的，我认为不该由我付。"],
    ["A", "OK. I'll remove the wall repairs. But I still think the oven needs cleaning.", "好吧，我把修墙那项去掉。但我还是认为烤箱需要清洁。"],
    ["B", "If you send me the photos and the cleaner's quote, I'm happy to consider it. Otherwise, I'll apply to the RTA for dispute resolution.", "如果您把照片和清洁报价发给我，我愿意考虑。否则我会向租房管理局申请纠纷调解。"],
    ["A", "I'll email them to you this afternoon.", "我今天下午发邮件给您。"]
  ], quiz: [
    ["中介说要扣押金，你有证据。", "We'll need to keep $600 from your bond.", ["I'm surprised to hear that. I had the carpets professionally cleaned, and I have the receipt.", "No! Give my money!", "OK."], 0, "先表达态度，再拿证据。"],
    ["墙上痕迹入住时就有。", "There are marks on the wall.", ["Those were there when I moved in. They're in the entry condition report.", "Not me.", "Maybe."], 0, "entry condition report 入住检查报告，最有力的证据。"],
    ["正常损耗不该租客付。", "The carpet is a bit worn.", ["After five years, some wear and tear is normal.", "Carpet old.", "I don't care."], 0, "fair wear and tear 正常损耗。"],
    ["谈不拢时的下一步。", "I still think you should pay.", ["Otherwise, I'll apply to the RTA for dispute resolution.", "I'll call police.", "I'm angry."], 0, "昆州租房纠纷找 RTA。"]
  ], keys: [
    ["I'm surprised to hear that.", "听到这个我很意外", "委婉表示不同意。"],
    ["I have the receipt.", "我有收据", ""],
    ["It's in the entry condition report.", "入住检查报告里写着", ""],
    ["Some wear and tear is normal.", "一些正常损耗是难免的", "wear and tear 损耗。"],
    ["I'll apply for dispute resolution.", "我会申请纠纷调解", ""]
  ]},
  // ---------------- 上班
  { u: "u9", tier: 2, title: "任务太多，跟主管沟通优先级", scene: "主管又给你加了一个急活，你手上已经有两项要今天完成，需要礼貌地商量先做哪个。", roles: { A: "主管", B: "你" }, lines: [
    ["A", "Hey, could you pack the Henderson order before lunch? They need it today.", "嘿，午饭前能把 Henderson 的单子打包吗？他们今天要。"],
    ["B", "Sure, I can help. Just so you know, I'm still doing the stocktake and the returns.", "可以帮忙。不过跟您说一下，我手上还有盘点和退货在做。"],
    ["A", "Oh, right. How long will those take?", "哦，对。那些要多久？"],
    ["B", "The stocktake will take about two hours, and the returns maybe one.", "盘点大概两个小时，退货可能一小时。"],
    ["B", "Which one would you like me to do first?", "您希望我先做哪个？"],
    ["A", "The Henderson order is the priority. Can the returns wait until tomorrow?", "Henderson 的单优先。退货能等到明天吗？"],
    ["B", "Yes, the returns can wait. But the stocktake has to be finished today for the end-of-month report.", "退货可以等。但盘点今天必须做完，月底报表要用。"],
    ["A", "Fair enough. I'll ask Tom to help you with the stocktake this afternoon.", "有道理。我让 Tom 下午帮你盘点。"],
    ["B", "That would be great. I'll start on the Henderson order now.", "那太好了。我现在就开始做 Henderson 的单。"],
    ["A", "Thanks, I appreciate you being flexible.", "谢谢，感谢你这么灵活配合。"]
  ], quiz: [
    ["主管加活，你手上已经很满。", "Could you pack this order before lunch?", ["Sure, I can help. Just so you know, I'm still doing the stocktake.", "No, I'm busy.", "Too much work!"], 0, "先答应，再说明现状。"],
    ["让主管决定优先级。", "How long will those take?", ["Which one would you like me to do first?", "I do all.", "You decide everything."], 0, "把选择交给主管，很专业。"],
    ["说明哪项不能拖。", "Can it wait until tomorrow?", ["The returns can wait, but the stocktake has to be finished today.", "No wait.", "Maybe."], 0, "说明原因：for the end-of-month report。"],
    ["主管安排了帮手。", "I'll ask Tom to help you.", ["That would be great. I'll start now.", "OK whatever.", "Tom is slow."], 0, "积极回应。"]
  ], keys: [
    ["Just so you know, …", "跟您说一下……", "温和地提出信息。"],
    ["Which one would you like me to do first?", "您希望我先做哪个？", ""],
    ["It can wait until tomorrow.", "可以等到明天", ""],
    ["It has to be finished today.", "今天必须做完", ""],
    ["the priority", "优先事项", ""]
  ]},
  { u: "u9", tier: 3, title: "被同事抢功，私下沟通", scene: "开会时同事把你的改进方案说成是自己的。会后你私下找他，冷静表达不满并商量以后怎么合作。", roles: { A: "同事", B: "你" }, lines: [
    ["B", "Hey Mark, have you got a minute? I wanted to talk about the meeting.", "嘿 Mark，有空吗？想聊聊刚才的会。"],
    ["A", "Sure, what's up?", "可以，怎么了？"],
    ["B", "When you presented the new packing system, you didn't mention that it was my idea.", "你介绍新打包流程时，没有提到那是我的主意。"],
    ["A", "Oh. I didn't mean to take credit. I just thought we were working on it together.", "哦。我不是想抢功劳，我以为是我们一起做的。"],
    ["B", "I understand we both worked on it, but I came up with the plan and did the trial.", "我知道我们都参与了，但方案是我想出来的，试运行也是我做的。"],
    ["B", "It's important to me, because I'm hoping to apply for the team leader role.", "这对我很重要，因为我想申请组长职位。"],
    ["A", "Fair enough. I'm sorry, I should have said that.", "有道理。对不起，我应该说清楚的。"],
    ["B", "Thanks for understanding. Could you mention it to the manager when you send the report?", "谢谢理解。你发报告给经理时能提一下吗？"],
    ["A", "Yeah, I'll put both our names on it.", "好，我把我们俩的名字都写上。"],
    ["B", "Great. And next time, maybe we can agree on who presents what before the meeting.", "好。下次我们可以开会前先商量好谁讲哪部分。"],
    ["A", "Good idea. Let's do that.", "好主意，就这么办。"]
  ], quiz: [
    ["想私下谈，开场要轻松。", "(会后)", ["Hey Mark, have you got a minute? I wanted to talk about the meeting.", "Mark, you stole my idea!", "Come here."], 0, "先约时间，语气平和。"],
    ["说明问题时，用事实不用指责。", "What's up?", ["When you presented the system, you didn't mention it was my idea.", "You are a liar.", "Everyone knows you steal."], 0, "When you… + 具体行为，不贴标签。"],
    ["对方说是一起做的。", "I thought we were working on it together.", ["I understand we both worked on it, but I came up with the plan.", "No, only me.", "Whatever."], 0, "先承认对方的部分，再坚持事实。"],
    ["提出以后怎么避免。", "I'll put both our names on it.", ["Next time, maybe we can agree on who presents what before the meeting.", "Never again!", "OK, fine."], 0, "着眼未来的解决办法。"]
  ], keys: [
    ["Have you got a minute?", "你有空吗？", ""],
    ["I didn't mean to take credit.", "我不是想抢功劳", "take credit 揽功。"],
    ["I came up with the plan.", "方案是我想出来的", "come up with 想出。"],
    ["Thanks for understanding.", "谢谢理解", ""],
    ["Let's agree on who does what.", "我们商量好谁做什么", ""]
  ]},
  // ---------------- 银行
  { u: "u11", tier: 2, title: "卡被盗刷，紧急冻结", scene: "你发现账户里有几笔不认识的网购扣款，立刻打电话给银行。", roles: { A: "银行", B: "你" }, lines: [
    ["A", "Commonwealth Bank, fraud team. How can I help?", "联邦银行反欺诈部门，有什么可以帮您？"],
    ["B", "Hi, I've just noticed three transactions on my card that I didn't make.", "你好，我刚发现我卡上有三笔不是我做的交易。"],
    ["A", "I'm sorry to hear that. First, I'll lock your card so no more payments can go through.", "很遗憾。我先锁定您的卡，防止再有扣款。"],
    ["B", "Thank you. They're all online purchases from overseas, about four hundred dollars in total.", "谢谢。都是境外网购，一共大概四百块。"],
    ["A", "Do you still have your card with you?", "卡还在您身上吗？"],
    ["B", "Yes, it's in my wallet. I haven't lost it.", "在，在钱包里，没丢。"],
    ["A", "Then your card details were probably stolen online. Have you shared your details with anyone recently?", "那可能是卡信息在网上被盗了。您最近把卡信息告诉过别人吗？"],
    ["B", "I got a text last week about a parcel delivery, and I entered my card details. Was that a scam?", "上周我收到一条快递短信，我输入了卡信息。那是诈骗吗？"],
    ["A", "Unfortunately, yes. That's a common scam. I'll raise a dispute for the three transactions.", "很遗憾，是的，这是常见骗局。我会为这三笔交易提出争议。"],
    ["B", "Will I get my money back?", "钱能退回来吗？"],
    ["A", "In most cases, yes. We'll send you a new card within five to seven business days.", "大多数情况可以。我们会在五到七个工作日内寄新卡给您。"]
  ], quiz: [
    ["发现不明扣款，第一句话。", "How can I help?", ["I've just noticed three transactions on my card that I didn't make.", "Money gone!", "Somebody take my money."], 0, "transactions I didn't make 不是我做的交易。"],
    ["银行问卡是否还在。", "Do you still have your card?", ["Yes, it's in my wallet. I haven't lost it.", "Yes card.", "Maybe."], 0, ""],
    ["你怀疑自己被骗了。", "Have you shared your details with anyone?", ["I entered my card details after a delivery text. Was that a scam?", "No never.", "I don't know."], 0, "如实说明，银行才能帮你。"],
    ["你最关心的问题。", "I'll raise a dispute.", ["Will I get my money back?", "Money now.", "Thanks bye."], 0, ""]
  ], keys: [
    ["transactions that I didn't make", "不是我做的交易", ""],
    ["Please lock my card.", "请锁定我的卡", "也说 block / freeze。"],
    ["Was that a scam?", "那是诈骗吗？", "scam 诈骗。"],
    ["raise a dispute", "提出争议（申请追回款项）", ""],
    ["Will I get my money back?", "钱能退回来吗？", ""]
  ]},
  { u: "u11", tier: 3, title: "申请房贷前咨询", scene: "你和家人想买房，第一次去银行见贷款专员，问借款能力、首付、利率和费用。", roles: { A: "贷款专员", B: "你" }, lines: [
    ["A", "Thanks for coming in. So you're thinking about buying your first home?", "感谢您过来。您是在考虑买第一套房？"],
    ["B", "Yes. We'd like to know how much we could borrow, and what the process looks like.", "是的。我们想知道能借多少，以及流程是怎样的。"],
    ["A", "Sure. It depends on your income, your expenses and any other debts.", "好的。这取决于您的收入、支出和其他债务。"],
    ["B", "My wife and I both work full-time. We earn about a hundred and forty thousand together, and we have no other loans.", "我和妻子都全职工作，合计年收入约 14 万，没有其他贷款。"],
    ["A", "Great. Roughly, you might be able to borrow around six hundred thousand. How much have you saved for a deposit?", "很好。粗略估计能借 60 万左右。首付存了多少？"],
    ["B", "About eighty thousand. Is that enough, or do we need twenty per cent?", "大约八万。够吗，还是需要两成？"],
    ["A", "With less than twenty per cent, you'd usually pay Lenders Mortgage Insurance. But as first home buyers, you may be eligible for a government scheme.", "首付不到两成通常要付贷款保险，但作为首次购房者，你们可能符合政府计划。"],
    ["B", "Could you explain the difference between a fixed and a variable interest rate?", "能解释一下固定利率和浮动利率的区别吗？"],
    ["A", "A fixed rate stays the same for a set period. A variable rate can go up or down with the market.", "固定利率在一段时间内不变；浮动利率随市场上下浮动。"],
    ["B", "And apart from interest, what other fees should we expect?", "除了利息，还要准备哪些费用？"],
    ["A", "Stamp duty, legal fees, and building and pest inspections. First home buyers may get a stamp duty concession.", "印花税、律师费，还有房屋和虫害检查。首次购房者可能有印花税减免。"],
    ["B", "That's really helpful. Could we get pre-approval before we start looking?", "很有帮助。我们可以在看房前先拿预批吗？"]
  ], quiz: [
    ["开门见山说出需求。", "You're thinking about buying your first home?", ["Yes. We'd like to know how much we could borrow.", "Yes, give loan.", "House yes."], 0, "how much we could borrow 能借多少。"],
    ["专员问首付，你不清楚规则。", "How much have you saved for a deposit?", ["About eighty thousand. Is that enough, or do we need twenty per cent?", "Some.", "Not much, sorry."], 0, "给出数字再问清规则。"],
    ["想了解利率类型。", "Do you have any questions?", ["Could you explain the difference between a fixed and a variable rate?", "Rate what?", "Cheap one."], 0, "the difference between A and B。"],
    ["想提前知道所有费用。", "That covers the loan.", ["Apart from interest, what other fees should we expect?", "No more money.", "OK."], 0, "apart from 除了。"]
  ], keys: [
    ["How much could we borrow?", "我们能借多少？", ""],
    ["a deposit", "首付", ""],
    ["fixed and variable interest rates", "固定利率和浮动利率", ""],
    ["What other fees should we expect?", "还要准备哪些费用？", ""],
    ["Could we get pre-approval?", "我们能先拿预批吗？", "pre-approval 贷款预批。"]
  ]},
  // ---------------- 药房
  { u: "u12", tier: 2, title: "问药剂师用药安全", scene: "你在吃降压药，想买感冒药，需要问药剂师会不会冲突。", roles: { A: "药剂师", B: "你" }, lines: [
    ["B", "Hi, I've got a bad cold. Can you recommend something?", "你好，我感冒很重，能推荐点药吗？"],
    ["A", "Sure. What are your symptoms?", "可以，有什么症状？"],
    ["B", "A blocked nose, a sore throat and a headache.", "鼻塞、喉咙痛、头痛。"],
    ["A", "Are you taking any other medication?", "您在吃其他药吗？"],
    ["B", "Yes, I take tablets for high blood pressure. Is that a problem?", "是的，我在吃降压药。有影响吗？"],
    ["A", "Good that you mentioned it. Some cold and flu tablets can raise your blood pressure, so I'd avoid those.", "幸好您说了。有些感冒药会升高血压，所以我建议避开。"],
    ["A", "I'd suggest paracetamol for the headache, a saline nasal spray, and throat lozenges.", "我建议头痛吃扑热息痛，用生理盐水鼻喷，喉咙痛含润喉片。"],
    ["B", "How often should I take the paracetamol?", "扑热息痛多久吃一次？"],
    ["A", "Two tablets every four to six hours, and no more than eight in twenty-four hours.", "每四到六小时两片，24 小时内不超过八片。"],
    ["B", "And if it's not better in a few days?", "如果几天后还不好呢？"],
    ["A", "Then see your GP, especially if you get a fever or chest pain.", "那就去看家庭医生，特别是发烧或胸痛的话。"]
  ], quiz: [
    ["药剂师问你在吃什么药，你有高血压。", "Are you taking any other medication?", ["Yes, I take tablets for high blood pressure. Is that a problem?", "No.", "Some."], 0, "一定要主动说明，避免药物冲突。"],
    ["问清用量。", "I'd suggest paracetamol.", ["How often should I take it?", "How many money?", "OK."], 0, "How often 多久一次。"],
    ["药剂师说每天不能超过八片，是什么意思？", "No more than eight in twenty-four hours.", ["24 小时内最多八片", "至少吃八片", "每次吃八片"], 0, "no more than = 不超过。"],
    ["问后续怎么办。", "Here you go.", ["And if it's not better in a few days?", "Bye.", "Better tomorrow?"], 0, ""]
  ], keys: [
    ["Can you recommend something?", "能推荐点什么吗？", ""],
    ["Are you taking any other medication?", "你在吃其他药吗？", ""],
    ["Is that a problem?", "有影响吗？", ""],
    ["How often should I take it?", "多久吃一次？", ""],
    ["no more than eight in 24 hours", "24 小时内不超过八片", ""]
  ]},
  { u: "u12", tier: 3, title: "帮老人整理用药、办处方续开", scene: "你帮父亲在药房办处方续开，他吃六种药，你想做用药审查（medication review），还要问 PBS 优惠。", roles: { A: "药剂师", B: "你" }, lines: [
    ["B", "Hi, I'm picking up my father's repeat prescriptions. He's eighty-two and takes six different medicines.", "你好，我来帮父亲拿续开的处方药。他 82 岁，吃六种药。"],
    ["A", "No problem. Do you have his Medicare card and concession card?", "没问题。有他的 Medicare 卡和优惠卡吗？"],
    ["B", "Yes, here they are. Sometimes he forgets whether he's taken his tablets. Is there anything that can help?", "有，给你。他有时忘了自己吃没吃药，有什么办法吗？"],
    ["A", "We can make him a Webster-pak. It's a weekly blister pack with his tablets sorted by day and time.", "我们可以给他做一个 Webster 药盒，按天和时间分好的一周泡罩药板。"],
    ["B", "That sounds perfect. Is there a cost for that?", "太好了。要收费吗？"],
    ["A", "It's six dollars a week. Also, he might be eligible for a free Home Medicines Review.", "每周六块。另外他可能有资格免费做居家用药审查。"],
    ["B", "What does that involve?", "具体是什么？"],
    ["A", "A pharmacist visits him at home, checks all his medicines and makes sure they work well together. His GP needs to refer him.", "药剂师上门检查他所有的药，确保药物搭配合理。需要他的家庭医生转介。"],
    ["B", "Great, I'll ask his GP. One more thing: he's spending a lot on medicines this year. Is there a limit?", "好，我去问他的医生。还有一件事：他今年药费花得很多，有上限吗？"],
    ["A", "Yes, the PBS Safety Net. Once he reaches the threshold, his medicines become free or cheaper for the rest of the year.", "有，PBS 安全网。达到门槛后，当年剩下时间的药就免费或更便宜。"],
    ["B", "How do we keep track of that?", "我们怎么记录呢？"],
    ["A", "If he uses this pharmacy, we'll track it for him. Just make sure all the family is registered together.", "如果他固定在本店拿药，我们会帮他记录。记得把全家登记在一起。"]
  ], quiz: [
    ["父亲常忘记吃药。", "Do you have his cards?", ["Sometimes he forgets whether he's taken his tablets. Is there anything that can help?", "He forget.", "Old man no remember."], 0, "whether 是否。"],
    ["药剂师推荐用药审查，你想了解。", "He might be eligible for a Home Medicines Review.", ["What does that involve?", "Free?", "OK."], 0, "What does that involve? 具体包括什么。"],
    ["药费太多，问有没有上限。", "Anything else?", ["He's spending a lot on medicines this year. Is there a limit?", "Too expensive.", "Discount?"], 0, "PBS Safety Net 药费安全网。"],
    ["你想知道怎么记录。", "Once he reaches the threshold…", ["How do we keep track of that?", "Threshold?", "Good."], 0, "keep track of 记录、跟踪。"]
  ], keys: [
    ["repeat prescriptions", "续开的处方", ""],
    ["Is there anything that can help?", "有什么办法能帮忙吗？", ""],
    ["What does that involve?", "具体包括什么？", ""],
    ["He might be eligible for…", "他可能有资格……", "eligible 符合条件的。"],
    ["How do we keep track of that?", "我们怎么记录？", ""]
  ]},
  // ---------------- 退换投诉
  { u: "u14", tier: 2, title: "没有小票也要退换", scene: "你买的电热毯用了一周就坏了，小票找不到了，但有银行卡记录。", roles: { A: "店员", B: "你" }, lines: [
    ["B", "Hi, I bought this electric blanket here last week, and it's stopped working.", "你好，我上周在这里买的电热毯，现在不热了。"],
    ["A", "Sorry to hear that. Do you have the receipt?", "很抱歉。有小票吗？"],
    ["B", "Unfortunately I can't find it. But I paid by card, and here's the transaction on my banking app.", "很遗憾找不到了。但我是刷卡付的，这是手机银行里的交易记录。"],
    ["A", "That's fine, that works as proof of purchase.", "可以，这可以作为购买凭证。"],
    ["A", "Would you like a replacement or a refund?", "您想换新的还是退款？"],
    ["B", "I'd prefer a refund, please. I'm a bit worried another one might have the same problem.", "我想退款。我有点担心换一个也会有同样的问题。"],
    ["A", "Sure. Did it come with the box?", "好的。包装盒还在吗？"],
    ["B", "No, I threw the box away. Is that a problem?", "没了，我把盒子扔了。有影响吗？"],
    ["A", "Not for a faulty item. Under Australian Consumer Law, you're entitled to a refund.", "商品有质量问题的话没关系。根据澳洲消费者法，您有权退款。"],
    ["B", "Great, thank you. Can it go back on the same card?", "太好了，谢谢。能退回原卡吗？"]
  ], quiz: [
    ["没有小票。", "Do you have the receipt?", ["I can't find it, but here's the transaction on my banking app.", "No receipt, sorry, bye.", "Receipt no have."], 0, "银行记录可作 proof of purchase。"],
    ["选择退款并说明理由。", "Replacement or refund?", ["I'd prefer a refund. I'm worried another one might have the same problem.", "Money.", "Refund now."], 0, "I'd prefer… 更礼貌。"],
    ["包装盒扔了，担心不给退。", "Did it come with the box?", ["No, I threw the box away. Is that a problem?", "Box no.", "Why box?"], 0, ""],
    ["店员说你有权退款，依据是？", "You're entitled to a refund.", ["Australian Consumer Law（澳洲消费者法）", "商店规定", "店员心情"], 0, "质量问题受消费者法保护。"]
  ], keys: [
    ["It's stopped working.", "它坏了／不工作了", ""],
    ["I can't find the receipt.", "我找不到小票了", ""],
    ["proof of purchase", "购买凭证", ""],
    ["I'd prefer a refund.", "我更想退款", ""],
    ["You're entitled to a refund.", "你有权退款", "entitled to 有权。"]
  ]},
  { u: "u14", tier: 3, title: "商家拒绝保修，坚持维权", scene: "买了 14 个月的洗衣机坏了，商家说一年保修已过不管。你知道消费者法保障“合理使用年限”，要坚持维权。", roles: { A: "店长", B: "你" }, lines: [
    ["A", "I'm sorry, but the manufacturer's warranty is only twelve months. Your machine is fourteen months old.", "抱歉，厂家保修只有十二个月，您的洗衣机已经十四个月了。"],
    ["B", "I understand the warranty has finished. But a washing machine that costs nine hundred dollars should last more than fourteen months.", "我知道保修期过了。但一台九百块的洗衣机不应该只用十四个月。"],
    ["A", "That's our policy, I'm afraid.", "恐怕这是我们的规定。"],
    ["B", "Under the Australian Consumer Law, products must be of acceptable quality for a reasonable time, even after the warranty ends.", "根据澳洲消费者法，即使保修期结束，产品也必须在合理时间内质量合格。"],
    ["A", "Hmm. What's wrong with it exactly?", "嗯……具体是什么问题？"],
    ["B", "It won't spin, and it shows an error code: E twenty-one. A technician said the motor has failed.", "它不脱水，显示错误代码 E21。技术员说是电机坏了。"],
    ["B", "I've used it normally, for a family of three. I have the technician's report here.", "我是正常使用，三口之家。这是技术员的报告。"],
    ["A", "OK. I'll need to check with the manufacturer.", "好吧，我需要跟厂家确认。"],
    ["B", "That's fine. I'd like a repair at no cost, or a replacement if it can't be repaired. When can you let me know?", "可以。我希望免费维修，修不好就换新。什么时候能给我答复？"],
    ["A", "Give me until Friday.", "给我到周五。"],
    ["B", "OK. If I don't hear back by Friday, I'll lodge a complaint with the Office of Fair Trading.", "好。周五前没有回复的话，我会向公平贸易办公室投诉。"],
    ["A", "Understood. I'll call you by Friday.", "明白了，周五前给您打电话。"]
  ], quiz: [
    ["商家说保修过了。", "The warranty is only twelve months.", ["I understand, but a $900 washing machine should last more than fourteen months.", "I don't care warranty.", "OK, sorry."], 0, "先承认事实，再提出合理期望。"],
    ["商家说是公司规定。", "That's our policy, I'm afraid.", ["Under the Australian Consumer Law, products must be of acceptable quality for a reasonable time.", "Your policy is stupid.", "Then I go."], 0, "法律高于店规。"],
    ["证明自己是正常使用。", "What's wrong with it?", ["I've used it normally. I have the technician's report here.", "It's broken.", "Not my fault!"], 0, "有报告就拿出来。"],
    ["给对方期限并说明后果。", "Give me until Friday.", ["If I don't hear back by Friday, I'll lodge a complaint with Fair Trading.", "Friday or I kill you.", "OK any time."], 0, "坚定但不威胁。"]
  ], keys: [
    ["It should last more than…", "它应该能用不止……", ""],
    ["That's our policy, I'm afraid.", "恐怕这是我们的规定", "商家常用的推辞。"],
    ["acceptable quality for a reasonable time", "在合理时间内质量合格", "消费者法核心说法。"],
    ["If I don't hear back by Friday, …", "如果周五前没有回复……", ""],
    ["lodge a complaint", "正式投诉", ""]
  ]},
  // ---------------- 手机套餐
  { u: "u15", tier: 2, title: "账单莫名多收费", scene: "你的手机账单比平时多了 45 块，原来是数据超额和一个你没订的订阅服务。", roles: { A: "客服", B: "你" }, lines: [
    ["B", "Hi, my bill this month is forty-five dollars more than usual. Could you explain why?", "你好，我这个月账单比平时多了 45 块。能解释一下吗？"],
    ["A", "Let me have a look. You went over your data by three gigabytes, which is fifteen dollars.", "我看一下。您数据超了 3G，是 15 块。"],
    ["B", "I see. What's the other thirty dollars?", "明白了。那另外 30 块呢？"],
    ["A", "That's a subscription to a games service, ten dollars a week.", "那是一个游戏服务的订阅，每周十块。"],
    ["B", "I've never signed up for that. I don't even play games.", "我从来没订过，我都不玩游戏。"],
    ["A", "Sometimes it happens if someone taps an ad. Could anyone else use your phone?", "有时候点了广告会这样。还有其他人用您的手机吗？"],
    ["B", "My grandson sometimes plays on it. But I didn't agree to any subscription.", "我孙子有时会玩。但我没同意任何订阅。"],
    ["A", "I'll cancel it and refund the thirty dollars. I can also block all premium services on your number.", "我帮您取消并退还 30 块，还可以帮您的号码屏蔽所有增值服务。"],
    ["B", "Yes, please block them. And is there a plan with more data for about the same price?", "好的，请屏蔽。还有，有没有差不多价钱但数据更多的套餐？"],
    ["A", "There's a forty-dollar plan with forty gigabytes, instead of your current twenty.", "有一个 40 块 40G 的套餐，比您现在的 20G 多一倍。"]
  ], quiz: [
    ["账单不对，你想问原因。", "How can I help?", ["My bill is $45 more than usual. Could you explain why?", "Bill wrong! Fix!", "Why money?"], 0, "说出具体数字 + 请对方解释。"],
    ["你没订过某服务。", "That's a subscription to a games service.", ["I've never signed up for that. I don't even play games.", "Games? Haha.", "OK."], 0, "sign up for 注册、订阅。"],
    ["防止以后再发生。", "I'll cancel it and refund you.", ["Please block all premium services on my number.", "Thanks bye.", "Never again."], 0, "block premium services 屏蔽增值服务。"],
    ["想换更划算的套餐。", "Anything else?", ["Is there a plan with more data for about the same price?", "Cheaper.", "More data free?"], 0, ""]
  ], keys: [
    ["It's more than usual.", "比平时多", ""],
    ["Could you explain why?", "能解释一下原因吗？", ""],
    ["I've never signed up for that.", "我从来没订过那个", ""],
    ["I didn't agree to any subscription.", "我没同意任何订阅", ""],
    ["Please block premium services.", "请屏蔽增值服务", ""]
  ]},
  { u: "u15", tier: 3, title: "合约期内想解约换运营商", scene: "你的合约还有 8 个月，但信号一直很差。你打电话要求免违约金解约，对方先挽留你。", roles: { A: "客服", B: "你" }, lines: [
    ["B", "Hi, I'd like to cancel my contract. The coverage at my new address is really poor.", "你好，我想解约。我新地址的信号非常差。"],
    ["A", "I'm sorry to hear that. You still have eight months left, so there would be an early termination fee of two hundred dollars.", "很遗憾。您还有八个月合约，提前解约要付 200 块违约金。"],
    ["B", "I understand there's normally a fee. But I'm paying for a service I can't use. I can't make calls inside my own home.", "我知道通常有违约金。但我在为一项用不了的服务付钱，我在自己家里都打不了电话。"],
    ["A", "Have you tried turning on Wi-Fi calling?", "您试过开 Wi-Fi 通话吗？"],
    ["B", "Yes, it helps a little, but outside the house I have no signal at all. I've reported it three times.", "试过，有一点用，但出了门就完全没信号。我已经报告过三次了。"],
    ["A", "I can see the reports. Let me offer you fifty per cent off for the next three months.", "我看到了报告记录。我可以给您接下来三个月打五折。"],
    ["B", "Thanks for the offer, but a discount doesn't fix the problem. I need a phone that works.", "谢谢，但打折解决不了问题，我需要能用的手机。"],
    ["A", "I understand. In that case, since the service isn't adequate at your address, I can waive the termination fee.", "理解。既然您地址的服务确实不达标，我可以免掉违约金。"],
    ["B", "I appreciate that. Can I keep my number when I move to another provider?", "非常感谢。我换运营商时能保留号码吗？"],
    ["A", "Yes. Just give your new provider your account number, and they'll transfer it.", "可以，把您的账号给新运营商，他们会帮您转号。"],
    ["B", "Could you please confirm in writing that the fee has been waived?", "能书面确认违约金已免除吗？"]
  ], quiz: [
    ["对方说要付违约金。", "There would be a $200 fee.", ["I understand there's normally a fee, but I'm paying for a service I can't use.", "No pay! Never!", "OK I pay."], 0, "承认规则，再指出对方没履约。"],
    ["对方提出打折挽留。", "Let me offer you 50% off.", ["Thanks for the offer, but a discount doesn't fix the problem.", "Yes! Cheap!", "No."], 0, "礼貌拒绝 + 说明真正诉求。"],
    ["你想保留原号码。", "I can waive the fee.", ["Can I keep my number when I move to another provider?", "New number?", "Bye."], 0, "keep my number 携号转网。"],
    ["最后一定要做的。", "Anything else?", ["Could you please confirm in writing that the fee has been waived?", "No.", "Thanks."], 0, "waive 免除；要书面确认。"]
  ], keys: [
    ["The coverage is really poor.", "信号覆盖很差", ""],
    ["early termination fee", "提前解约费", ""],
    ["I'm paying for a service I can't use.", "我在为用不了的服务付钱", ""],
    ["Thanks for the offer, but…", "谢谢您的提议，但是……", "礼貌拒绝。"],
    ["waive the fee", "免除费用", ""]
  ]}
];

// 记忆方法：给忙碌的成年人（工作 + 家庭）设计的记忆技巧
LIB.memTips = [
  { icon: "⏱️", t: "5 分钟碎片学习", d: "不用整块时间。等车、排队、做饭等水开时打开“5 分钟快练”，系统只挑最需要复习的几条。每天 2–3 次 5 分钟，比周末突击 1 小时记得牢。" },
  { icon: "🔁", t: "间隔重复：快忘时再见一次", d: "刚学完第 1 天、第 3 天、第 7 天、第 2–3 周各复习一次，记忆曲线就被“拉平”。App 会自动算好每条的复习时间，你只要每天清空“待复习”。" },
  { icon: "🎭", t: "换题型：同一句换着法练", d: "同一句话今天听辨、明天拼句、后天看中文说出来。大脑从不同方向“提取”一次，记忆就多一条路。做错的会更快再出现。" },
  { icon: "🗣️", t: "开口说出来：说一遍胜过看十遍", d: "默读只用眼睛；大声说要动嘴、听自己，记忆更深。每次复习至少说一句，App 会自动打分。" },
  { icon: "🧩", t: "整块记：记句子不记单词", d: "背 “Could you speak a bit more slowly?” 整句，比单背 slowly 有用得多。生活里一张嘴就是整句，不用临时拼语法。" },
  { icon: "🔗", t: "联想到自己的生活", d: "学一句就想：我什么时候会用？比如 “I'd like a credit on my bill” → 想起上个月网络断了。和自己的经历挂钩的句子最难忘。" },
  { icon: "🖼️", t: "画面法：把单词变成画面", d: "budget 想成 “把(bud)钱装进(get)钱包”，fluff the pillow 想象拍打枕头“噗噗”的样子。画面越夸张越好记。" },
  { icon: "🔊", t: "谐音和发音钩子（慎用）", d: "用相近的中文音帮你记住发音，比如 yawn 像“哟恩”打哈欠的声音。只当钩子，最后一定要跟着原音纠正。" },
  { icon: "📝", t: "睡前 3 句：一天的收尾", d: "睡前回想今天学的 3 句，大声说一遍。睡眠会帮你巩固白天学的内容。" },
  { icon: "🎯", t: "易错本：专攻记不住的", d: "错了两次以上的内容会进“易错本”。每周花 5 分钟专门过一遍，通常能消灭一半。" },
  { icon: "👨‍👩‍👧", t: "教给家人：教一遍记一辈子", d: "晚饭时把今天学的一句教给孩子或爱人，或者用英语跟他们说一句。教别人是最强的复习。" },
  { icon: "📅", t: "固定时间、固定地点", d: "把学习绑在已有习惯上：早上喝第一口咖啡时、坐上公交后、洗碗后。习惯一旦固定，不用靠意志力。" }
];
})(window);
