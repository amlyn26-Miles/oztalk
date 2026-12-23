/* OzTalk 昆士兰情景：9 个场景，每个三关（基础、进阶、高阶）。对话原创，事实参考昆州政府公开资料（CC BY 4.0，见 qld-data.js） */
(function (G) {
var LIB = G.LIB;
LIB.scenes = (LIB.scenes || []).concat([
  { id: "interp", title: "要求口译员", emoji: "🗣️", cat: "社区和政府", from: "昆州" },
  { id: "engroup", title: "图书馆英语角", emoji: "☕", cat: "社交和文化", from: "昆州" },
  { id: "storm", title: "暴雨、洪水和气旋", emoji: "🌀", cat: "安全和紧急", from: "昆州" },
  { id: "nurse", title: "打护士热线 13 HEALTH", emoji: "🩺", cat: "医疗和健康", from: "昆州" },
  { id: "jp", title: "找 JP 认证文件", emoji: "🖋️", cat: "社区和政府", from: "昆州" },
  { id: "recycle", title: "瓶罐回收换钱", emoji: "♻️", cat: "日常生活", from: "昆州" },
  { id: "stinger", title: "海边玩：水母和鳄鱼", emoji: "🏖️", cat: "安全和紧急", from: "昆州" },
  { id: "heat", title: "高温天干活", emoji: "🥵", cat: "学习和工作", from: "昆州" },
  { id: "enrol", title: "给孩子报名上学", emoji: "🎒", cat: "家庭和孩子", from: "昆州" }
]);
LIB.levels = (LIB.levels || []).concat([
  // ================= 口译员
  { u: "interp", tier: 1, title: "在服务台要一位口译员", scene: "你去政府服务中心办事，工作人员说得很快，你听不懂重要的部分。", roles: { A: "工作人员", B: "你" }, lines: [
    ["A", "You'll need to lodge this form with your supporting documents.", "您需要把这份表格和证明材料一起提交。"],
    ["B", "Sorry, could you speak a bit more slowly, please?", "不好意思，您能说慢一点吗？"],
    ["A", "Of course. You need to give us this form and some papers.", "当然。您需要交这份表格和一些文件。"],
    ["B", "I understand some of it, but not everything.", "我听懂了一部分，但不是全部。"],
    ["B", "Could I have a Mandarin interpreter, please?", "能给我找一位普通话口译员吗？"],
    ["A", "Sure. I can call one on the phone. It's free for you.", "可以，我打电话帮您接一位，对您免费。"],
    ["B", "Great. How long will it take?", "太好了，要等多久？"],
    ["A", "Just a few minutes. Please take a seat.", "几分钟就好，请坐。"],
    ["B", "Thank you. I really appreciate it.", "谢谢，非常感谢。"]
  ], quiz: [
    ["对方说得太快。", "You'll need to lodge this form with your supporting documents.", ["Sorry, could you speak a bit more slowly, please?", "Yes, yes, OK.", "You talk too fast."], 0, "没听懂就别说 yes。Could you…please 最礼貌。"],
    ["你想要一位口译员。", "Is that clearer?", ["Could I have a Mandarin interpreter, please?", "You should speak Chinese.", "Never mind, I'll just sign it."], 0, "没弄懂的文件不要签。"],
    ["工作人员要帮你接口译。", "I can call one on the phone.", ["Great. How long will it take?", "No, I hate phones.", "Which phone do you have?"], 0, "接受并问等待时间。"],
    ["“supporting documents” 是什么？", "Bring your supporting documents.", ["证明材料", "技术支持", "感谢信"], 0, "支持你申请的材料，比如护照、账单。"]
  ], keys: [
    ["Could you speak a bit more slowly, please?", "您能说慢一点吗？", "比 slower 更规范，两种都有人说"],
    ["I understand some of it, but not everything.", "我听懂了一部分，但不是全部", ""],
    ["Could I have a Mandarin interpreter, please?", "能给我找一位普通话口译员吗？", ""],
    ["Please take a seat.", "请坐", "比 sit down 客气"],
    ["I really appreciate it.", "非常感谢", ""]
  ]},
  { u: "interp", tier: 2, title: "通过电话口译打给电力公司", scene: "你的电费单不对。你先打全国口译热线，请口译员帮你转接电力公司。", roles: { A: "接线员", B: "你" }, lines: [
    ["A", "Interpreting service. What language do you need?", "口译服务，您需要什么语言？"],
    ["B", "Mandarin, please.", "普通话，谢谢。"],
    ["A", "And which organisation would you like to call?", "您想打给哪个机构？"],
    ["B", "My electricity company. I have the number here.", "我的电力公司，号码我这里有。"],
    ["A", "No problem. What's the call about?", "没问题，是关于什么事？"],
    ["B", "My bill is much higher than usual, and I'd like to know why.", "我的账单比平时高很多，我想知道原因。"],
    ["A", "Do you have your account number ready?", "您的账号准备好了吗？"],
    ["B", "Yes, it's at the top of the bill.", "准备好了，在账单最上面。"],
    ["A", "Thanks. Please hold the line while I connect you.", "谢谢，请不要挂断，我帮您转接。"],
    ["B", "Before you go, is there a cost for the interpreter?", "转接之前问一下，口译要收费吗？"],
    ["A", "The company usually covers it, but I'll check for you.", "一般由公司承担，我帮您确认一下。"]
  ], quiz: [
    ["接线员问你要什么语言。", "What language do you need?", ["Mandarin, please.", "I'm from China.", "English is hard."], 0, "直接说语言名。"],
    ["说明打电话的原因。", "What's the call about?", ["My bill is much higher than usual, and I'd like to know why.", "It's about my phone.", "They are bad people."], 0, "事实 + 你想要什么。"],
    ["你想先弄清费用。", "I'll connect you now.", ["Before you go, is there a cost for the interpreter?", "How much money do you make?", "Hang up, please."], 0, "先问清费用，合理又礼貌。"],
    ["“Please hold the line” 是要你？", "Please hold the line while I connect you.", ["别挂电话，等一下", "抓住电线", "排队"], 0, "hold the line = 别挂断。"]
  ], keys: [
    ["What's the call about?", "您打电话是关于什么事？", ""],
    ["My bill is much higher than usual.", "我的账单比平时高很多", "than usual 比平时"],
    ["Please hold the line.", "请不要挂断", ""],
    ["Is there a cost for the interpreter?", "口译要收费吗？", ""],
    ["I'll check for you.", "我帮您确认一下", ""]
  ]},
  { u: "interp", tier: 3, title: "医院想让孩子当翻译，你坚持要口译员", scene: "你陪母亲看专科。医生很忙，建议让你 12 岁的女儿帮忙翻译。你觉得不合适，要坚持请专业口译员。", roles: { A: "医生", B: "你" }, lines: [
    ["A", "We're running behind today. Can your daughter translate for Grandma?", "我们今天进度落后了，能让您女儿帮外婆翻译吗？"],
    ["B", "I understand you're busy, but I'm not comfortable with that.", "我理解您很忙，但我觉得这样不合适。"],
    ["A", "It'll only take five minutes.", "只要五分钟就好。"],
    ["B", "She's only twelve, and this is about surgery. She might get something wrong.", "她才 12 岁，而且这是关于手术的事，她可能会翻错。"],
    ["A", "I see your point. Did you ask for an interpreter when you booked?", "您说得有道理。预约时您要求口译员了吗？"],
    ["B", "Yes, I did. I asked twice, and it should be on her file.", "要求了，我说了两次，她的档案里应该有记录。"],
    ["A", "You're right, it's here. I'm sorry, we missed it.", "您说得对，这里有记录。抱歉，我们漏掉了。"],
    ["B", "Could we do it by phone today instead of waiting for another appointment?", "今天能改用电话口译吗？这样就不用再约了。"],
    ["A", "Yes, let me ring the phone service now.", "可以，我现在就打电话口译。"],
    ["B", "Thank you. I just want to make sure Mum understands the risks.", "谢谢。我只是想确保妈妈明白风险。"],
    ["A", "That's fair enough. That's her right.", "完全应该，这是她的权利。"]
  ], quiz: [
    ["医生建议让孩子翻译，你不同意。", "Can your daughter translate for Grandma?", ["I understand you're busy, but I'm not comfortable with that.", "Are you serious? That's stupid.", "OK, she can try."], 0, "先表示理解，再清楚拒绝。"],
    ["医生说只要五分钟。", "It'll only take five minutes.", ["This is about surgery. She might get something wrong.", "Five minutes is too long.", "Then do it quickly."], 0, "讲出理由：事情重大，可能翻错。"],
    ["提出今天就能解决的办法。", "I'm sorry, we missed it.", ["Could we do it by phone today instead?", "Then we're leaving.", "You always miss it."], 0, "提方案比抱怨有用。"],
    ["“I see your point” 表示？", "I see your point.", ["你说得有道理", "我看见你指的地方", "我不同意"], 0, "承认对方有道理。"]
  ], keys: [
    ["I'm not comfortable with that.", "我觉得这样不合适", "礼貌拒绝的万能句"],
    ["She might get something wrong.", "她可能会弄错", ""],
    ["It should be on her file.", "她的档案里应该有记录", "file 病历、档案"],
    ["Could we do it by phone today?", "今天能改用电话吗？", ""],
    ["I just want to make sure Mum understands the risks.", "我只是想确保妈妈明白风险", ""]
  ]},
  // ================= 英语角
  { u: "engroup", tier: 1, title: "第一次去英语角", scene: "你第一次参加图书馆的英语会话小组，志愿者 Karen 在门口迎接你。", roles: { A: "Karen（志愿者）", B: "你" }, lines: [
    ["A", "Hi there! Are you here for the conversation group?", "你好！你是来参加会话小组的吗？"],
    ["B", "Yes. It's my first time. Do I need to book?", "是的，我第一次来，需要预约吗？"],
    ["A", "No, just turn up. I'm Karen. What's your name?", "不用，直接来就行。我叫 Karen，你叫什么？"],
    ["B", "I'm Lin. Nice to meet you, Karen.", "我叫 Lin，很高兴认识你，Karen。"],
    ["A", "Lovely to meet you, Lin. Grab a cuppa and have a seat.", "很高兴认识你，Lin。去倒杯茶，找个位子坐吧。"],
    ["B", "Thanks. I'm a bit nervous. My English isn't great.", "谢谢。我有点紧张，我英语不太好。"],
    ["A", "You're doing really well! Everyone here is learning.", "你说得很好啊！大家都是来学习的。"],
    ["B", "What do you usually talk about?", "你们一般聊什么？"],
    ["A", "Today it's food. What do you like to cook?", "今天聊吃的，你喜欢做什么菜？"],
    ["B", "I like making dumplings with my family.", "我喜欢和家人一起包饺子。"]
  ], quiz: [
    ["志愿者跟你打招呼。", "Are you here for the conversation group?", ["Yes. It's my first time.", "No English.", "I am conversation."], 0, "说第一次来，对方会主动照顾你。"],
    ["你想知道平时聊什么。", "Everyone here is learning.", ["What do you usually talk about?", "Why are they learning?", "I'm going home."], 0, "用问题接话，聊天就能继续。"],
    ["回答问题时多说一点。", "What do you like to cook?", ["I like making dumplings with my family.", "Food.", "Yes, I do."], 0, "加上和谁一起，对方就有话接。"],
    ["“Grab a cuppa” 是什么意思？", "Grab a cuppa and have a seat.", ["去倒杯茶", "拿个杯子蛋糕", "抢座位"], 0, "cuppa = a cup of tea。"]
  ], keys: [
    ["It's my first time.", "我第一次来", ""],
    ["Do I need to book?", "需要预约吗？", ""],
    ["Grab a cuppa.", "去倒杯茶吧", "澳洲、英国口语"],
    ["I'm a bit nervous.", "我有点紧张", ""],
    ["What do you usually talk about?", "你们一般聊什么？", ""]
  ]},
  { u: "engroup", tier: 2, title: "聊着聊着没话说了", scene: "小组分成两人一组。你的搭档 Omar 话不多，冷场了，你来把聊天接下去。", roles: { A: "Omar（组员）", B: "你" }, lines: [
    ["A", "So… yeah. The weather's hot.", "嗯……是啊，天气挺热的。"],
    ["B", "It sure is! Is it this hot where you're from?", "可不是嘛！你老家也这么热吗？"],
    ["A", "Hotter, but dry. Here it's so humid.", "更热，不过干燥。这里太潮了。"],
    ["B", "Same here. How long have you been in Brisbane?", "我也觉得。你来布里斯班多久了？"],
    ["A", "Eight months. I came for my wife's job.", "八个月，因为我太太的工作来的。"],
    ["B", "Oh, nice! What does she do?", "哦，不错！她做什么工作？"],
    ["A", "She's an engineer. I'm still looking for work.", "她是工程师，我还在找工作。"],
    ["B", "That can be tough. What kind of work did you do before?", "那挺不容易的。你以前做什么工作？"],
    ["A", "I was a baker. I love making bread.", "我以前是面包师，我喜欢做面包。"],
    ["B", "Really? You should bring some next week!", "真的吗？下周你该带点来！"],
    ["A", "Ha! Good idea. I will.", "哈！好主意，我带。"]
  ], quiz: [
    ["对方说完天气就冷场了。", "The weather's hot.", ["It sure is! Is it this hot where you're from?", "Yes.", "I know that already."], 0, "先附和，再问一个和对方有关的问题。"],
    ["Omar 说他还在找工作。", "I'm still looking for work.", ["That can be tough. What kind of work did you do before?", "Why can't you find a job?", "I have a good job."], 0, "先表示理解，再问他以前的经历。"],
    ["Omar 说喜欢做面包。", "I love making bread.", ["Really? You should bring some next week!", "Bread is bad for you.", "OK."], 0, "表现出兴趣，顺便约下一次。"],
    ["让聊天继续的最好办法是？", "So… yeah.", ["附和一句 + 问一个开放的问题", "看手机", "换一个搭档"], 0, "What、How 开头的问题最容易聊开。"]
  ], keys: [
    ["Is it this hot where you're from?", "你老家也这么热吗？", ""],
    ["How long have you been in Brisbane?", "你来布里斯班多久了？", "用现在完成时"],
    ["That can be tough.", "那挺不容易的", "表示理解"],
    ["What kind of work did you do before?", "你以前做什么工作？", ""],
    ["You should bring some next week!", "下周你该带点来！", ""]
  ]},
  { u: "engroup", tier: 3, title: "小组里有人总抢话", scene: "你参加了两个月。有位组员每次都说个不停，新来的人插不上话。你私下和志愿者 Karen 商量怎么办。", roles: { A: "Karen（志愿者）", B: "你" }, lines: [
    ["B", "Karen, have you got a minute? It's about the group.", "Karen，你有空吗？是关于小组的事。"],
    ["A", "Of course. What's on your mind?", "当然，怎么了？"],
    ["B", "I really enjoy it, but some of the newer people aren't getting a chance to speak.", "我很喜欢这个小组，但有些新来的人没机会说话。"],
    ["A", "I've noticed that too. Someone tends to take over.", "我也注意到了，有人总爱主导谈话。"],
    ["B", "I'm sure he means well. I just think we could share the time better.", "我相信他是好意，只是觉得时间可以分得更均匀。"],
    ["A", "Do you have any ideas?", "你有什么想法吗？"],
    ["B", "What if we worked in pairs for the first half? Then everyone gets a go.", "前半段两人一组怎么样？这样每个人都有机会。"],
    ["A", "I like that. And maybe a timer, two minutes each?", "我喜欢这个主意。也许再用计时器，每人两分钟？"],
    ["B", "That'd work well. It's fair, and nobody feels singled out.", "那很好，公平，也不会让谁觉得被针对。"],
    ["A", "Great. Would you mind helping me explain it next Thursday?", "太好了。下周四你愿意帮我一起说明吗？"],
    ["B", "Happy to. It'll be good practice for me.", "乐意，对我也是很好的练习。"]
  ], quiz: [
    ["提出问题，但不想伤人。", "What's on your mind?", ["Some of the newer people aren't getting a chance to speak.", "That man is so annoying.", "Nothing. Forget it."], 0, "讲现象，不攻击某个人。"],
    ["给出建议。", "Do you have any ideas?", ["What if we worked in pairs for the first half?", "You must kick him out.", "It's your job, not mine."], 0, "What if we + 过去式：委婉地提建议。"],
    ["说明这样做的好处。", "Maybe a timer, two minutes each?", ["It's fair, and nobody feels singled out.", "He will be angry, good.", "Timers are expensive."], 0, "single out = 单独挑出来针对。"],
    ["“He means well” 是说？", "I'm sure he means well.", ["他是好意", "他身体很好", "他很有钱"], 0, "mean well 出于好意。"]
  ], keys: [
    ["Have you got a minute?", "你有空吗？", "私下谈事的开场白"],
    ["I'm sure he means well.", "我相信他是好意", ""],
    ["What if we worked in pairs?", "两人一组怎么样？", "委婉建议"],
    ["Then everyone gets a go.", "这样每个人都有机会", "go 在这里是“一次机会”"],
    ["Nobody feels singled out.", "不会让谁觉得被针对", ""]
  ]},
  // ================= 暴雨洪水气旋
  { u: "storm", tier: 1, title: "暴风雨前，邻居来提醒", scene: "天气预报说傍晚有强雷暴和冰雹。邻居 Bruce 过来提醒你。", roles: { A: "Bruce（邻居）", B: "你" }, lines: [
    ["A", "G'day! Have you seen the storm warning?", "你好！看到暴风雨警报了吗？"],
    ["B", "No, I haven't. Is it serious?", "没有，严重吗？"],
    ["A", "Could be. They're saying big hail around five.", "有可能，说五点左右有大冰雹。"],
    ["B", "Oh no. What should I do first?", "糟了，我该先做什么？"],
    ["A", "Move your car under cover, and bring those chairs inside.", "把车停到有遮挡的地方，把那些椅子搬进去。"],
    ["B", "OK, I'll do that now. Do I need sandbags?", "好，我现在就去。需要沙袋吗？"],
    ["A", "Not here, we're up high. But charge your phone in case the power goes out.", "这里不用，我们地势高。不过把手机充满电，以防停电。"],
    ["B", "Good idea. I've got a torch as well.", "好主意，我也有手电筒。"],
    ["A", "Beauty. Give us a yell if you need anything.", "很好，需要什么就喊一声。"],
    ["B", "Thanks for letting me know, Bruce.", "谢谢你告诉我，Bruce。"]
  ], quiz: [
    ["邻居问你看到警报没有。", "Have you seen the storm warning?", ["No, I haven't. Is it serious?", "I like storms.", "Yes, tomorrow."], 0, "Have you…? 用 I haven't 回答。"],
    ["你想知道先做什么。", "They're saying big hail around five.", ["What should I do first?", "What is five?", "I'm not at home."], 0, "first 让对方给你最重要的一步。"],
    ["谢谢邻居提醒。", "Give us a yell if you need anything.", ["Thanks for letting me know.", "Don't yell at me.", "I don't need you."], 0, "give us a yell 是友好的说法，us = me。"],
    ["“in case the power goes out” 意思是？", "Charge your phone in case the power goes out.", ["以防停电", "停电之后", "因为停电了"], 0, "in case 以防万一。"]
  ], keys: [
    ["Is it serious?", "严重吗？", ""],
    ["What should I do first?", "我该先做什么？", ""],
    ["Move your car under cover.", "把车停到有遮挡的地方", ""],
    ["in case the power goes out", "以防停电", "in case 以防"],
    ["Thanks for letting me know.", "谢谢你告诉我", ""]
  ]},
  { u: "storm", tier: 2, title: "屋顶漏水，打 SES 求助", scene: "暴风雨把屋顶的瓦片吹掉了，雨水往屋里灌。没有人受伤，你打给 SES。", roles: { A: "SES 接线员", B: "你" }, lines: [
    ["A", "SES, how can we help?", "SES，请问需要什么帮助？"],
    ["B", "Hi, the storm has damaged our roof and water's coming in.", "你好，暴风雨把我们的屋顶弄坏了，正在进水。"],
    ["A", "Is anyone hurt or in danger?", "有人受伤或有危险吗？"],
    ["B", "No, we're all safe, but it's getting worse.", "没有，我们都安全，但越来越严重。"],
    ["A", "OK. What's the address?", "好的，地址是？"],
    ["B", "It's nine Wattle Street, Ipswich. It's a low-set brick house.", "Ipswich 的 Wattle 街 9 号，一栋单层砖房。"],
    ["A", "Is the water near any lights or power points?", "水靠近电灯或插座吗？"],
    ["B", "Yes, it's dripping near a light in the hallway.", "是的，在走廊的一盏灯旁边滴水。"],
    ["A", "Turn the power off at the switchboard if it's safe to do so. Don't get on the roof.", "如果安全，请在配电箱把电关掉。不要上屋顶。"],
    ["B", "Got it. How long until someone can come?", "明白了，多久能有人来？"],
    ["A", "We're very busy, so it may be a few hours. Put buckets under the leaks for now.", "我们很忙，可能要几个小时。先在漏水处放水桶。"]
  ], quiz: [
    ["说清楚发生了什么。", "SES, how can we help?", ["The storm has damaged our roof and water's coming in.", "Help! Come now!", "It's raining today."], 0, "原因 + 现在的状况。"],
    ["有人受伤吗？", "Is anyone hurt or in danger?", ["No, we're all safe, but it's getting worse.", "The roof is hurt.", "I don't know, maybe."], 0, "先回答安全，再说趋势。"],
    ["说明水的位置。", "Is the water near any lights or power points?", ["Yes, it's dripping near a light in the hallway.", "Water is everywhere water.", "The light is nice."], 0, "power point = 插座，这关系到触电危险。"],
    ["接线员叫你千万别做什么？", "Don't get on the roof.", ["爬上屋顶", "关电", "放水桶"], 0, "风雨中上屋顶非常危险。"]
  ], keys: [
    ["Water's coming in.", "正在进水", ""],
    ["It's getting worse.", "越来越严重了", ""],
    ["It's dripping near a light.", "在一盏灯旁边滴水", "drip 滴"],
    ["Turn the power off at the switchboard.", "在配电箱把电关掉", "switchboard 配电箱"],
    ["How long until someone can come?", "多久能有人来？", ""]
  ]},
  { u: "storm", tier: 3, title: "气旋要来了，说服父母撤离", scene: "你住在汤斯维尔。气旋今晚登陆，你家在低洼区，官方要求撤离。你的老邻居 Frank 不肯走，你要说服他。", roles: { A: "Frank（老邻居）", B: "你" }, lines: [
    ["A", "I've been through plenty of cyclones. I'm staying put.", "我经历过的气旋多了，我哪儿也不去。"],
    ["B", "I know you have, Frank, but this one's different. They've told our whole street to leave.", "我知道，Frank，但这次不一样，他们通知整条街都要走。"],
    ["A", "They always make a fuss. The house is solid.", "他们总是大惊小怪，房子很结实。"],
    ["B", "It's not just the wind. It's the storm surge. The water could come up to the windows.", "不只是风，还有风暴潮，水可能涨到窗户那么高。"],
    ["A", "And what about Molly? They won't take a dog.", "那 Molly 怎么办？他们不收狗。"],
    ["B", "I rang the evacuation centre. They've got a spot for pets this time.", "我给避难中心打过电话，这次有地方安置宠物。"],
    ["A", "Hmm. I don't want to be a burden on anyone.", "嗯……我不想给别人添麻烦。"],
    ["B", "You're not a burden. You helped us when we moved in. Now it's our turn.", "你不是麻烦。我们搬来时你帮了我们，现在轮到我们了。"],
    ["A", "All right, you win. What do I need to bring?", "好吧，听你的。我要带什么？"],
    ["B", "Your tablets, your glasses and your papers. We have to go before the roads close.", "药、眼镜和证件。我们得在封路之前走。"],
    ["A", "Give me ten minutes.", "给我十分钟。"]
  ], quiz: [
    ["Frank 说他经历过很多次。", "I'm staying put.", ["I know you have, but this one's different.", "You're too old to stay.", "Fine, good luck."], 0, "先认可对方的经验，再说这次不同。"],
    ["Frank 觉得房子够结实。", "The house is solid.", ["It's not just the wind. It's the storm surge.", "Your house is old.", "I don't believe you."], 0, "用事实讲清他没想到的危险。"],
    ["Frank 怕给人添麻烦。", "I don't want to be a burden on anyone.", ["You helped us when we moved in. Now it's our turn.", "Yes, but it's OK.", "Then don't be."], 0, "讲感情，让他接受帮助。"],
    ["“I'm staying put” 意思是？", "I'm staying put.", ["我待在原地不走", "我要把东西放好", "我马上走"], 0, "stay put 待着不动。"]
  ], keys: [
    ["I'm staying put.", "我哪儿也不去", "口语"],
    ["This one's different.", "这次不一样", ""],
    ["The water could come up to the windows.", "水可能涨到窗户那么高", ""],
    ["Now it's our turn.", "现在轮到我们了", "turn 轮次"],
    ["We have to go before the roads close.", "我们得在封路之前走", ""]
  ]},
  // ================= 护士热线
  { u: "nurse", tier: 1, title: "手烫伤了，打电话问护士", scene: "你做饭时手被烫了，不确定要不要去医院，打 13 HEALTH 问护士。", roles: { A: "护士", B: "你" }, lines: [
    ["A", "13 HEALTH, you're speaking with Anna. Is this an emergency?", "13 HEALTH，我是 Anna。这是紧急情况吗？"],
    ["B", "No, I don't think so. I've burnt my hand.", "我想不是，我烫伤了手。"],
    ["A", "I'm sorry to hear that. When did it happen?", "真不好受。什么时候发生的？"],
    ["B", "About ten minutes ago. It was hot oil.", "大约十分钟前，是热油。"],
    ["A", "Have you put it under cool running water?", "你用凉的流水冲了吗？"],
    ["B", "Yes, but only for a minute.", "冲了，但只冲了一分钟。"],
    ["A", "Keep it under cool running water for twenty minutes. Don't use ice.", "用凉的流水冲二十分钟，不要用冰。"],
    ["B", "Twenty minutes. OK. Should I see a doctor?", "二十分钟，好的。我该看医生吗？"],
    ["A", "How big is the burn?", "烫伤的面积有多大？"],
    ["B", "It's about the size of a coin, and it's a bit red.", "大约硬币那么大，有点红。"],
    ["A", "Cool it first. If it blisters or gets more painful, see your GP today.", "先降温。如果起水泡或更疼，今天就去看全科医生。"]
  ], quiz: [
    ["护士问是不是紧急情况。", "Is this an emergency?", ["No, I don't think so. I've burnt my hand.", "Emergency is where?", "Maybe yes maybe no."], 0, "回答 + 说明问题。"],
    ["说清时间和原因。", "When did it happen?", ["About ten minutes ago. It was hot oil.", "In the kitchen.", "It hurts."], 0, "ago 用过去式。"],
    ["说烫伤的大小。", "How big is the burn?", ["It's about the size of a coin.", "Very hot.", "My hand is small."], 0, "about the size of… 大约……那么大。"],
    ["护士让你怎么处理烫伤？", "Keep it under cool running water for twenty minutes.", ["凉的流水冲 20 分钟", "敷冰块", "涂牙膏"], 0, "cool running water；不要用冰和牙膏。"]
  ], keys: [
    ["I've burnt my hand.", "我烫伤了手", ""],
    ["About ten minutes ago.", "大约十分钟前", ""],
    ["Keep it under cool running water.", "用凉的流水冲", ""],
    ["Should I see a doctor?", "我该看医生吗？", ""],
    ["It's about the size of a coin.", "大约硬币那么大", "描述大小的好办法"]
  ]},
  { u: "nurse", tier: 2, title: "半夜孩子发烧，问护士", scene: "凌晨一点，你三岁的儿子发烧、呕吐。你打护士热线，护士问得很细。", roles: { A: "护士", B: "你" }, lines: [
    ["A", "How old is your son, and what's his temperature?", "您儿子多大，体温多少？"],
    ["B", "He's three. It was thirty-nine about half an hour ago.", "三岁，半小时前量是 39 度。"],
    ["A", "Is he drinking? Any wet nappies tonight?", "他喝水吗？今晚尿布湿过吗？"],
    ["B", "He's had a few sips, but he can't keep much down.", "他喝了几小口，但喝下去大多会吐。"],
    ["A", "Does he have a rash, a stiff neck or trouble breathing?", "有疹子、脖子僵硬或呼吸困难吗？"],
    ["B", "No rash. He's breathing normally, but he's very sleepy.", "没有疹子，呼吸正常，但很嗜睡。"],
    ["A", "Can you wake him easily?", "容易叫醒吗？"],
    ["B", "Yes, he wakes up and talks to me.", "可以，叫醒后会跟我说话。"],
    ["A", "Good. Has he had any medicine?", "好的，吃过药吗？"],
    ["B", "I gave him children's paracetamol at eleven. Can I give him more?", "十一点给他吃了儿童扑热息痛，可以再吃吗？"],
    ["A", "Wait at least four hours. Give small sips often. If he gets hard to wake or stops drinking, go straight to emergency.", "至少隔四小时。少量多次喂水。如果很难叫醒或不喝水了，直接去急诊。"],
    ["B", "So, small sips, and emergency if he's hard to wake. Thank you.", "就是少量多次喂水，难叫醒就去急诊。谢谢。"]
  ], quiz: [
    ["说年龄和体温。", "How old is your son, and what's his temperature?", ["He's three. It was thirty-nine about half an hour ago.", "He is hot.", "Three thirty-nine."], 0, "两个问题都要答，还带上测量时间。"],
    ["说他喝水的情况。", "Is he drinking?", ["He's had a few sips, but he can't keep much down.", "He likes juice.", "Drinking is bad."], 0, "keep down = 吃喝下去不吐。"],
    ["结束前确认要点。", "If he gets hard to wake, go straight to emergency.", ["So, small sips, and emergency if he's hard to wake.", "OK bye.", "Can you come here?"], 0, "重复一遍要点，防止听错。"],
    ["下一次退烧药最早什么时候吃？", "Wait at least four hours. (He had some at eleven.)", ["凌晨三点", "半夜十二点", "凌晨一点"], 0, "11 点 + 4 小时 = 3 点。实际用药以说明书和医生为准。"]
  ], keys: [
    ["He can't keep much down.", "他吃喝下去大多会吐", ""],
    ["He's breathing normally.", "他呼吸正常", ""],
    ["Can you wake him easily?", "容易叫醒吗？", ""],
    ["Give small sips often.", "少量多次喂水", "sip 一小口"],
    ["Go straight to emergency.", "直接去急诊", ""]
  ]},
  { u: "nurse", tier: 3, title: "父亲胸口不舒服，却不肯叫救护车", scene: "你 70 岁的父亲胸口发闷，他说休息一下就好。你打给护士，护士让你立刻叫救护车。", roles: { A: "护士", B: "你" }, lines: [
    ["B", "I'm calling about my dad. He's seventy and his chest feels tight.", "我想问我爸的情况，他 70 岁，胸口发闷。"],
    ["A", "How long has he had the tightness?", "发闷多久了？"],
    ["B", "Since dinner, so about forty minutes. He says it's just indigestion.", "从晚饭开始，大约四十分钟。他说只是消化不良。"],
    ["A", "Is he sweating, or does he have pain in his arm or jaw?", "他出汗吗？手臂或下巴疼吗？"],
    ["B", "He's sweating, and he's rubbing his left arm.", "在出汗，而且一直揉左臂。"],
    ["A", "This could be his heart. Please hang up and call Triple Zero now.", "这可能是心脏问题，请马上挂断，拨打 000。"],
    ["B", "He's refusing to go. He's worried about the cost.", "他不肯去，担心费用。"],
    ["A", "Tell him the nurse said this can't wait. Paramedics can start treating him on the way.", "告诉他护士说这不能等。急救人员在路上就能开始处理。"],
    ["B", "OK, I'll tell him. Should I drive him instead?", "好，我告诉他。我开车送他行吗？"],
    ["A", "No, don't drive. Paramedics can start treatment at your home.", "不要开车。急救员可以在你家就开始治疗。"],
    ["B", "Understood. I'm calling them right now.", "明白，我现在就打。"]
  ], quiz: [
    ["讲清楚病人是谁、怎么了。", "How can I help?", ["He's seventy and his chest feels tight.", "My dad is not good.", "I want some advice, please hurry."], 0, "年龄 + 症状，两句话说完。"],
    ["说出关键细节。", "Is he sweating, or does he have pain in his arm or jaw?", ["He's sweating, and he's rubbing his left arm.", "He's fine, he says.", "He's a strong man."], 0, "说你看到的事实，不只是他说的话。"],
    ["护士让你马上叫救护车。", "Please hang up and call Triple Zero now.", ["Understood. I'm calling them right now.", "I'll wait until morning.", "Can I ask one more thing about vitamins?"], 0, "马上行动。胸痛不能等。"],
    ["为什么不要自己开车送？", "Paramedics can start treatment at your home.", ["急救员到家就能开始治疗", "停车太贵", "医院关门了"], 0, "paramedic 急救员。"]
  ], keys: [
    ["His chest feels tight.", "他胸口发闷", "tight 发紧"],
    ["He's rubbing his left arm.", "他在揉左臂", ""],
    ["He's refusing to go.", "他不肯去", "refuse 拒绝"],
    ["This can't wait.", "这不能等", ""],
    ["Should I drive him instead?", "我开车送他行吗？", "instead 代替"]
  ]},
  // ================= JP
  { u: "jp", tier: 1, title: "在图书馆找 JP 盖章", scene: "你要交一份护照的认证复印件，来到图书馆的 JP 服务台。", roles: { A: "JP", B: "你" }, lines: [
    ["A", "Good morning. What can I do for you?", "早上好，需要办什么？"],
    ["B", "I need a certified copy of my passport, please.", "我需要护照的认证复印件。"],
    ["A", "No worries. Do you have the original with you?", "没问题，原件带了吗？"],
    ["B", "Yes, here's the original and one copy.", "带了，这是原件和一份复印件。"],
    ["A", "Thanks. Let me compare them.", "谢谢，我核对一下。"],
    ["B", "Is there a fee for this?", "这个收费吗？"],
    ["A", "No, it's free. JPs are volunteers.", "不收费，JP 都是志愿者。"],
    ["B", "That's great. How long will it take?", "太好了，要多久？"],
    ["A", "Two minutes. I'll sign it and stamp it here.", "两分钟。我在这里签名、盖章。"],
    ["B", "Thank you so much for your help.", "非常感谢您的帮助。"]
  ], quiz: [
    ["说明来意。", "What can I do for you?", ["I need a certified copy of my passport, please.", "Give me a stamp.", "I lost my passport."], 0, "certified copy = 经认证的复印件。"],
    ["对方问原件。", "Do you have the original with you?", ["Yes, here's the original and one copy.", "It's at home.", "Original from China."], 0, "没有原件就不能认证。"],
    ["问要不要钱。", "Let me compare them.", ["Is there a fee for this?", "You're so slow.", "How much do you earn?"], 0, "fee 服务费。"],
    ["“JPs are volunteers” 说明？", "It's free. JPs are volunteers.", ["他们不收钱", "他们是警察", "他们是律师"], 0, "volunteer 志愿者。"]
  ], keys: [
    ["I need a certified copy of my passport.", "我需要护照的认证复印件", ""],
    ["Do you have the original with you?", "原件带了吗？", ""],
    ["Is there a fee for this?", "这个收费吗？", ""],
    ["Let me compare them.", "我核对一下", ""],
    ["I'll sign it and stamp it.", "我来签名、盖章", "stamp 盖章"]
  ]},
  { u: "jp", tier: 2, title: "表格提前签了名，怎么办", scene: "你要做一份法定声明，但来之前已经签了名。JP 说必须当面签。", roles: { A: "JP", B: "你" }, lines: [
    ["B", "Hi, could you witness this statutory declaration for me?", "你好，能帮我见证这份法定声明吗？"],
    ["A", "Sure. Oh, you've already signed it.", "可以。哦，你已经签过名了。"],
    ["B", "Yes. Is that a problem?", "是的，有问题吗？"],
    ["A", "I'm afraid so. I have to see you sign it.", "恐怕有。我必须看着你签名。"],
    ["B", "I'm sorry, I didn't realise. Can I fix it here?", "抱歉，我不知道。能在这里补救吗？"],
    ["A", "The easiest way is to fill in a new form.", "最简单的办法是重新填一份。"],
    ["B", "Do you have a blank one, or should I print it?", "您有空白表吗，还是我去打印？"],
    ["A", "You can print one at that computer. It's twenty cents a page.", "那台电脑可以打印，每页两毛钱。"],
    ["B", "Great. I'll fill it in, but I won't sign it until I'm with you.", "好的，我先填好，到您面前再签名。"],
    ["A", "Perfect. And have some photo ID ready, please.", "很好，请准备好带照片的证件。"],
    ["B", "Will my driver's licence do?", "驾照可以吗？"],
    ["A", "That'll do nicely.", "完全可以。"]
  ], quiz: [
    ["JP 说你提前签了名不行。", "I have to see you sign it.", ["I'm sorry, I didn't realise. Can I fix it here?", "But I signed it, look!", "That's a silly rule."], 0, "承认 + 问怎么解决。"],
    ["说清楚你会怎么做。", "You can print one at that computer.", ["I'll fill it in, but I won't sign it until I'm with you.", "I'll sign it first again.", "I don't like computers."], 0, "not… until…：直到……才……。"],
    ["确认证件行不行。", "Have some photo ID ready, please.", ["Will my driver's licence do?", "I have a photo of my dog.", "My ID is secret."], 0, "Will … do? = ……可以吗？"],
    ["“I'm afraid so” 在这里的意思是？", "I'm afraid so.", ["恐怕是这样", "我很害怕", "我不知道"], 0, "委婉地给出不好的答复。"]
  ], keys: [
    ["Could you witness this for me?", "能帮我见证这个吗？", "witness 见证签名"],
    ["I didn't realise.", "我不知道、没意识到", "澳式拼写 realise"],
    ["I won't sign it until I'm with you.", "到您面前我再签", "not … until"],
    ["Have some photo ID ready.", "准备好带照片的证件", ""],
    ["Will my driver's licence do?", "驾照可以吗？", "do 在这里是“行、够用”"]
  ]},
  { u: "jp", tier: 3, title: "亲戚催你签看不懂的担保文件", scene: "表哥请你给他的生意贷款做担保，催你今天找 JP 签字。你看不懂条款，要顶住压力。", roles: { A: "表哥 Kevin", B: "你" }, lines: [
    ["A", "It's just a formality. Sign here and the JP will stamp it.", "只是走个形式，在这儿签，JP 盖章就行。"],
    ["B", "Hang on. What exactly am I agreeing to?", "等一下，我到底同意了什么？"],
    ["A", "You're just helping me get the loan. The bank needs one more name.", "就是帮我拿到贷款，银行还要一个名字。"],
    ["B", "So if you can't pay it back, do I have to pay?", "那如果你还不上，是不是要我还？"],
    ["A", "Well, technically, but that won't happen.", "嗯，理论上是，但不会发生的。"],
    ["B", "I want to help you, but I can't sign something I don't fully understand.", "我想帮你，但没完全弄懂的东西，我不能签。"],
    ["A", "The JP can explain it to you.", "JP 可以给你解释。"],
    ["B", "A JP only witnesses the signature. They can't give legal advice.", "JP 只见证签名，不能提供法律意见。"],
    ["A", "I need it by five today!", "我今天五点前就要！"],
    ["B", "I'm sorry about the rush, but I need to get independent legal advice first.", "很抱歉你这么急，但我得先找独立的律师咨询。"],
    ["A", "Don't you trust me?", "你不相信我吗？"],
    ["B", "It's not about trust. My home could be at risk, so I have to be careful.", "这和信任无关。我的房子可能受影响，我必须谨慎。"]
  ], quiz: [
    ["表哥催你签字。", "It's just a formality.", ["Hang on. What exactly am I agreeing to?", "OK, if you say so.", "Where's the pen?"], 0, "先问清楚自己承担什么。"],
    ["说出拒绝的理由，又不伤感情。", "The bank needs one more name.", ["I want to help you, but I can't sign something I don't fully understand.", "You're trying to cheat me.", "Ask somebody else, I'm busy."], 0, "先说愿意帮忙，再说底线。"],
    ["表哥说你不相信他。", "Don't you trust me?", ["It's not about trust. My home could be at risk.", "No, I don't.", "OK, OK, I'll sign."], 0, "把话题从感情拉回到风险。"],
    ["JP 能不能解释合同的法律后果？", "The JP can explain it to you.", ["不能，JP 只见证签名", "能，JP 是律师", "能，但要付费"], 0, "法律问题要找律师或 Legal Aid。"]
  ], keys: [
    ["What exactly am I agreeing to?", "我到底同意了什么？", "签字前必问"],
    ["I can't sign something I don't fully understand.", "没完全弄懂的东西我不能签", ""],
    ["I need to get independent legal advice first.", "我得先找独立的律师咨询", ""],
    ["It's not about trust.", "这和信任无关", ""],
    ["My home could be at risk.", "我的房子可能受影响", "at risk 有风险"]
  ]},
  // ================= 瓶罐回收
  { u: "recycle", tier: 1, title: "第一次去回收点", scene: "你攒了两袋饮料瓶罐，去回收点换钱，每个 10 分。", roles: { A: "工作人员", B: "你" }, lines: [
    ["A", "Morning! First time here?", "早上好！第一次来吗？"],
    ["B", "Yes. How does it work?", "是的，怎么操作？"],
    ["A", "Easy. You get ten cents for each bottle or can.", "很简单，每个瓶子或罐子十分钱。"],
    ["B", "Do I need to take the lids off?", "要把盖子拧下来吗？"],
    ["A", "It's best to, because some places won't take them with lids on. And make sure they're empty.", "最好拧下来，有些回收点不收带盖的。还要倒空。"],
    ["B", "What about wine bottles? Do you take those?", "葡萄酒瓶呢？你们收吗？"],
    ["A", "We take most drink containers. I'll check them for you.", "大多数饮料容器都收，我帮你看看。"],
    ["B", "Thanks. Can I get the money in cash?", "谢谢，可以拿现金吗？"],
    ["A", "Sure can. That's a hundred and forty, so fourteen dollars.", "当然可以。一共 140 个，14 块钱。"],
    ["B", "Awesome! See you next month.", "太棒了！下个月见。"]
  ], quiz: [
    ["你不知道怎么操作。", "First time here?", ["Yes. How does it work?", "Give me money.", "No, thank you."], 0, "How does it work? 问流程的万能句。"],
    ["问某一类收不收。", "Make sure they're empty.", ["What about wine bottles? Do you take those?", "I like wine.", "You must take all."], 0, "What about…? ……呢？"],
    ["你想拿现金。", "I'll check them for you.", ["Can I get the money in cash?", "Cash is me.", "I want card number."], 0, "in cash 用现金。"],
    ["140 个瓶罐，每个 10 分，一共多少？", "That's a hundred and forty.", ["$14", "$140", "$1.40"], 0, "140 × 0.10 = 14。"]
  ], keys: [
    ["How does it work?", "怎么操作？", "问流程的万能句"],
    ["Do I need to take the lids off?", "要把盖子拧下来吗？", ""],
    ["Make sure they're empty.", "一定要倒空", ""],
    ["Do you take those?", "那些你们收吗？", ""],
    ["Can I get the money in cash?", "可以拿现金吗？", ""]
  ]},
  { u: "recycle", tier: 2, title: "机器吞了瓶子却少算钱", scene: "自动回收机数错了，少算了二十多个。你去找工作人员。", roles: { A: "工作人员", B: "你" }, lines: [
    ["B", "Excuse me, I think the machine counted wrong.", "请问，我觉得机器数错了。"],
    ["A", "Oh? What does your receipt say?", "哦？小票上写多少？"],
    ["B", "It says fifty-eight, but I put in more than eighty.", "写着 58 个，但我放了八十多个。"],
    ["A", "Did it reject any of them?", "它退回来过吗？"],
    ["B", "A few, because the labels were damaged. But not twenty.", "有几个，因为标签坏了，但没有二十个那么多。"],
    ["A", "It can't scan them if the barcode's gone. Were any others damaged?", "条码没了就扫不出来。还有别的坏了吗？"],
    ["B", "Yes, some of the cans were squashed. I didn't know that mattered.", "有，一些罐子压扁了，我不知道有影响。"],
    ["A", "That's probably it. Next time, bring the damaged ones to me.", "多半就是这个原因，下次把坏的直接拿给我。"],
    ["B", "OK, that makes sense. Is there anything you can do about today's count?", "好的，有道理。今天的数量还能处理一下吗？"],
    ["A", "Tell you what, I'll open it up and count them by hand.", "这样吧，我打开机器手工数一下。"],
    ["B", "Thanks, I'd appreciate that.", "谢谢，非常感谢。"]
  ], quiz: [
    ["礼貌地指出错误。", "Can I help you?", ["Excuse me, I think the machine counted wrong.", "Your machine is a thief.", "Give me my money."], 0, "I think… 让语气缓和。"],
    ["用数字说清楚。", "What does your receipt say?", ["It says fifty-eight, but I put in more than eighty.", "It's wrong, all wrong.", "I lost it, but it's bad."], 0, "小票数字 + 你的数字。"],
    ["原因弄清了，还想争取一下。", "Next time, bring the damaged ones to me.", ["Is there anything you can do about today's count?", "You should have told me!", "Then pay me double."], 0, "Is there anything you can do? 礼貌争取。"],
    ["为什么有些罐子扫不出来？", "It can't scan them if the barcode's gone.", ["条码坏了或看不见", "机器没电", "罐子太多"], 0, "barcode 条码。"]
  ], keys: [
    ["I think the machine counted wrong.", "我觉得机器数错了", ""],
    ["What does your receipt say?", "小票上写多少？", ""],
    ["I didn't know that mattered.", "我不知道这有影响", "matter 有关系"],
    ["That makes sense.", "有道理", ""],
    ["Is there anything you can do about it?", "这个能处理一下吗？", "礼貌争取"]
  ]},
  { u: "recycle", tier: 3, title: "组织公寓一起回收，为社区筹款", scene: "你在公寓业主会上建议放一个回收箱，把退瓶的钱捐给社区中心。有人反对。", roles: { A: "业主 Glenda", B: "你" }, lines: [
    ["B", "I'd like to suggest a collection bin for bottles and cans near the garage.", "我想建议在车库旁放一个瓶罐收集箱。"],
    ["A", "Won't that attract ants and cockroaches?", "那不会招蚂蚁和蟑螂吗？"],
    ["B", "It's a fair concern. We'd ask people to rinse everything, and we'd empty it every week.", "这个担心有道理。我们会请大家冲洗干净，每周清空一次。"],
    ["A", "And who's going to do that? Not me.", "那谁来做？我可不做。"],
    ["B", "Three of us have already offered. We'll take turns.", "已经有三个人愿意，我们轮流来。"],
    ["A", "What happens to the money?", "钱怎么处理？"],
    ["B", "It would all go to the neighbourhood centre. We'd put the receipts on the noticeboard.", "全部给社区中心，收据会贴在公告栏上。"],
    ["A", "How much are we really talking about?", "到底能有多少钱？"],
    ["B", "If each unit saves ten a week, that's about a thousand dollars a year.", "每户每周攒十个，一年大约一千块。"],
    ["A", "Hmm, that's more than I expected.", "嗯，比我想的多。"],
    ["B", "Why don't we try it for three months and see how it goes?", "不如先试三个月，看看效果？"],
    ["A", "All right, a trial. I can live with that.", "好吧，试行，我能接受。"]
  ], quiz: [
    ["有人担心招虫子。", "Won't that attract ants and cockroaches?", ["It's a fair concern. We'd ask people to rinse everything.", "No, it won't.", "There are already cockroaches here."], 0, "先承认担心合理，再给办法。"],
    ["说明钱的去向，让人放心。", "What happens to the money?", ["It would all go to the neighbourhood centre, and we'd show the receipts.", "Don't worry about it.", "I'll keep it safe."], 0, "公开透明最能打消疑虑。"],
    ["降低对方的心理门槛。", "That's more than I expected.", ["Why don't we try it for three months and see how it goes?", "So you were wrong.", "We have to decide forever now."], 0, "提议试行，比要求一次定下来容易。"],
    ["“I can live with that” 表示？", "I can live with that.", ["可以接受", "我要搬来住", "我非常喜欢"], 0, "不算热情，但同意了。"]
  ], keys: [
    ["I'd like to suggest a collection bin.", "我想建议放一个收集箱", ""],
    ["It's a fair concern.", "这个担心有道理", "回应反对意见的好开头"],
    ["We'll take turns.", "我们轮流来", ""],
    ["Why don't we try it for three months?", "不如先试三个月？", ""],
    ["I can live with that.", "我能接受", "勉强同意"]
  ]},
  // ================= 海边
  { u: "stinger", tier: 1, title: "问救生员今天能不能游泳", scene: "你带家人到凯恩斯附近的海滩，下水前先问救生员。", roles: { A: "救生员", B: "你" }, lines: [
    ["B", "Hi, is it safe to swim here today?", "你好，今天这里可以安全游泳吗？"],
    ["A", "Yep, as long as you stay inside the net, between the flags.", "可以，只要待在防护网里、旗子之间。"],
    ["B", "What's the net for?", "这个网是做什么的？"],
    ["A", "It helps keep the stingers out. It's stinger season.", "帮忙挡住水母，现在是水母季。"],
    ["B", "Do we need special suits?", "我们需要穿特别的衣服吗？"],
    ["A", "I'd wear one, especially the kids. You can hire them over there.", "我建议穿，特别是孩子。那边可以租。"],
    ["B", "OK. What should we do if someone gets stung?", "好的，如果有人被蜇了该怎么办？"],
    ["A", "Come straight to us. We've got vinegar.", "直接来找我们，我们有醋。"],
    ["B", "And are there any crocodiles?", "那有鳄鱼吗？"],
    ["A", "Not seen today, but never swim near the creek.", "今天没发现，但千万不要在小河口附近游泳。"],
    ["B", "Thanks. We'll stay between the flags.", "谢谢，我们会待在旗子之间。"]
  ], quiz: [
    ["下水前先问。", "Morning! Can I help you?", ["Is it safe to swim here today?", "Where is the shark?", "I can swim."], 0, "在昆州北部，先问再下水。"],
    ["问网的用途。", "Stay inside the net.", ["What's the net for?", "I don't like nets.", "Is it a fishing shop?"], 0, "What's … for? ……是做什么用的？"],
    ["问万一被蜇了怎么办。", "You can hire them over there.", ["What should we do if someone gets stung?", "I'm not scared.", "Is it expensive to be stung?"], 0, "What should we do if…? 问应急办法。"],
    ["救生员叫你不要在哪里游泳？", "Never swim near the creek.", ["小河口附近", "旗子之间", "网里面"], 0, "creek 小河、溪，可能有鳄鱼。"]
  ], keys: [
    ["Is it safe to swim here today?", "今天这里可以安全游泳吗？", ""],
    ["as long as you stay between the flags", "只要你待在旗子之间", "as long as 只要"],
    ["What's the net for?", "这个网是做什么的？", ""],
    ["What should we do if someone gets stung?", "如果有人被蜇了该怎么办？", ""],
    ["Come straight to us.", "直接来找我们", ""]
  ]},
  { u: "stinger", tier: 2, title: "有人被水母蜇伤，打 000", scene: "在汤斯维尔的海滩，你朋友的腿被水母蜇伤，很痛。附近没有救生员，你打 000。", roles: { A: "接线员", B: "你" }, lines: [
    ["A", "Ambulance. What's the address of the emergency?", "救护车，紧急情况的地址是？"],
    ["B", "We're at Pallarenda Beach in Townsville, next to the boat ramp.", "我们在汤斯维尔的 Pallarenda 海滩，船只下水坡道旁边。"],
    ["A", "Tell me exactly what happened.", "请告诉我具体发生了什么。"],
    ["B", "My friend's been stung by a jellyfish. He's in a lot of pain.", "我朋友被水母蜇了，非常疼。"],
    ["A", "Is he out of the water? Is he awake and breathing?", "他离开水了吗？清醒、有呼吸吗？"],
    ["B", "Yes, he's on the sand. He's awake, but he's breathing fast.", "是的，在沙滩上，清醒，但呼吸很快。"],
    ["A", "Is there any vinegar? There's often a station near the beach entrance.", "有醋吗？海滩入口附近常有醋站。"],
    ["B", "I can see it. My wife's getting it now.", "我看到了，我太太正去拿。"],
    ["A", "Pour it over the sting for at least thirty seconds. Don't rub it.", "把醋倒在伤处至少 30 秒，不要揉。"],
    ["B", "OK, we're pouring it on now. How far away is the ambulance?", "好，正在倒。救护车还有多远？"],
    ["A", "It's on its way. Stay on the line and tell me if he gets worse.", "已经在路上。别挂电话，他情况变差就告诉我。"]
  ], quiz: [
    ["说清地点。", "What's the address of the emergency?", ["We're at Pallarenda Beach, next to the boat ramp.", "On the beach.", "Come quickly, please!"], 0, "海滩名 + 旁边的标志物。"],
    ["说发生了什么。", "Tell me exactly what happened.", ["My friend's been stung by a jellyfish. He's in a lot of pain.", "Jellyfish! Jellyfish!", "He went swimming because he likes it."], 0, "谁 + 怎么了 + 现在怎样。"],
    ["回答是否清醒。", "Is he awake and breathing?", ["He's awake, but he's breathing fast.", "He's on holiday.", "I'm not a doctor."], 0, "清醒程度和呼吸最重要。"],
    ["伤处应该怎么处理？", "Pour it over the sting for at least thirty seconds. Don't rub it.", ["倒醋至少 30 秒，不要揉", "用沙子搓", "用热毛巾包"], 0, "pour 倒；rub 揉搓。"]
  ], keys: [
    ["My friend's been stung by a jellyfish.", "我朋友被水母蜇了", ""],
    ["He's in a lot of pain.", "他非常疼", ""],
    ["He's awake, but he's breathing fast.", "他清醒，但呼吸很快", ""],
    ["Pour it over the sting.", "把它倒在伤处", ""],
    ["Tell me if he gets worse.", "他情况变差就告诉我", ""]
  ]},
  { u: "stinger", tier: 3, title: "旅行社取消出海，争取退款", scene: "你订了大堡礁一日游。早上因为大风取消，旅行社只肯给代金券，但你明天就回布里斯班了。", roles: { A: "旅行社", B: "你" }, lines: [
    ["A", "I'm sorry, today's reef trip has been cancelled because of the wind.", "很抱歉，今天的大堡礁行程因大风取消了。"],
    ["B", "I understand. Safety comes first. What are my options?", "我理解，安全第一。我有哪些选择？"],
    ["A", "We can give you a voucher. It's valid for twelve months.", "我们可以给您代金券，12 个月有效。"],
    ["B", "The thing is, we fly home tomorrow, so a voucher's no use to us.", "问题是我们明天就飞回去了，代金券对我们没用。"],
    ["A", "Our policy is vouchers only, I'm afraid.", "恐怕我们的规定是只给代金券。"],
    ["B", "Could you show me where it says that in the booking terms?", "能给我看看预订条款里哪里写了吗？"],
    ["A", "Let me see. It says, 'If we cancel, you may choose a refund or a new date.'", "我看看。写的是：“如由我方取消，您可以选择退款或改期。”"],
    ["B", "Right, so I'd like the refund, please, for all four tickets.", "好的，那我选退款，四张票都退。"],
    ["A", "Fair enough. It'll take five business days.", "好的，需要五个工作日。"],
    ["B", "Could you email me a confirmation while I'm here?", "我在这儿的时候，您能发一封确认邮件给我吗？"],
    ["A", "Done. Again, I'm sorry about the mix-up.", "发好了。再次为弄错道歉。"],
    ["B", "No hard feelings. We'll try again next year.", "没关系，我们明年再来。"]
  ], quiz: [
    ["行程取消，先问选择。", "Today's reef trip has been cancelled.", ["I understand. What are my options?", "This is your fault!", "OK, never mind the money."], 0, "先表示理解，再问方案。"],
    ["解释代金券为什么不行。", "We can give you a voucher.", ["We fly home tomorrow, so a voucher's no use to us.", "I hate vouchers.", "Vouchers are for children."], 0, "具体理由最有说服力。"],
    ["对方说规定如此。", "Our policy is vouchers only.", ["Could you show me where it says that in the booking terms?", "Your policy is rubbish.", "Oh, OK then."], 0, "礼貌地要求看条款。"],
    ["“No hard feelings” 意思是？", "No hard feelings.", ["没关系，不介意", "我心里很难受", "身体不舒服"], 0, "表示不记仇。"]
  ], keys: [
    ["What are my options?", "我有哪些选择？", "遇到取消、故障时先问这句"],
    ["A voucher's no use to us.", "代金券对我们没用", ""],
    ["Could you show me where it says that?", "能给我看看哪里这么写的吗？", ""],
    ["Could you email me a confirmation?", "能发封确认邮件给我吗？", ""],
    ["No hard feelings.", "没关系，不介意", ""]
  ]},
  // ================= 高温天干活
  { u: "heat", tier: 1, title: "头晕了，跟主管说", scene: "一月，你在黄金海岸的仓库搬货，突然头晕。你告诉主管 Tracey。", roles: { A: "Tracey（主管）", B: "你" }, lines: [
    ["B", "Tracey, I'm not feeling well. I'm really dizzy.", "Tracey，我不舒服，头很晕。"],
    ["A", "OK, stop what you're doing and sit down here.", "好，停下手里的活，坐到这里来。"],
    ["B", "I think it's the heat.", "我想是因为太热了。"],
    ["A", "Probably. When did you last have some water?", "很可能。你上次喝水是什么时候？"],
    ["B", "About two hours ago. I was trying to finish the truck.", "大约两小时前，我想把那辆车的货卸完。"],
    ["A", "The truck can wait. Take small sips of this.", "车可以等。小口喝这个。"],
    ["B", "Thanks. My head hurts a bit too.", "谢谢，我头也有点疼。"],
    ["A", "I'll get the first aider to look at you.", "我叫急救员来看看你。"],
    ["B", "Sorry to be a bother.", "不好意思，给你添麻烦了。"],
    ["A", "Don't be silly. I'm glad you said something.", "别这么说，你说出来我很高兴。"]
  ], quiz: [
    ["不舒服，马上说。", "How's it going over there?", ["I'm not feeling well. I'm really dizzy.", "Good, good, no problem.", "It's a hot job."], 0, "别硬撑，说出具体症状。"],
    ["主管问你上次喝水的时间。", "When did you last have some water?", ["About two hours ago.", "I like water.", "Tomorrow."], 0, "When did you last…? 上次……是什么时候？"],
    ["告诉主管另一个症状。", "Take small sips of this.", ["Thanks. My head hurts a bit too.", "I don't like this water.", "Can I go back to the truck?"], 0, "症状都说出来，方便判断。"],
    ["Tracey 说 “I'm glad you said something” 是？", "I'm glad you said something.", ["你说出来是对的", "你话太多了", "你该早点下班"], 0, "鼓励你及时说。"]
  ], keys: [
    ["I'm not feeling well.", "我不舒服", ""],
    ["I think it's the heat.", "我想是因为太热了", ""],
    ["Take small sips.", "小口喝", ""],
    ["My head hurts a bit too.", "我头也有点疼", ""],
    ["I'm glad you said something.", "你说出来我很高兴", ""]
  ]},
  { u: "heat", tier: 2, title: "报告隐患：风扇坏了、地上有水", scene: "仓库的大风扇坏了三天，制冷机还漏水，地面很滑。你向主管报告，并提出办法。", roles: { A: "Tracey（主管）", B: "你" }, lines: [
    ["B", "Tracey, I'd like to report a couple of hazards.", "Tracey，我想报告几处隐患。"],
    ["A", "Sure, what's going on?", "好，什么情况？"],
    ["B", "The big fan's been broken since Monday, and the cooler's leaking near bay four.", "大风扇从周一就坏了，四号货位旁的制冷机在漏水。"],
    ["A", "Is anyone walking through there?", "有人从那儿走吗？"],
    ["B", "Yes, all day. Someone nearly slipped this morning.", "有，整天都有人走，今早有人差点滑倒。"],
    ["A", "Right. Can you put a cone there while I call maintenance?", "好，我叫维修，你先在那儿放个警示锥好吗？"],
    ["B", "I've already put one out and mopped the floor.", "我已经放了一个，也拖过地了。"],
    ["A", "Good on you. What about the fan?", "干得好。那风扇呢？"],
    ["B", "Until it's fixed, could we bring in the two small ones from the office?", "修好之前，能把办公室那两台小的搬过来吗？"],
    ["A", "Good thinking. I'll write it up in the hazard log.", "想得周到，我记到隐患登记本里。"],
    ["B", "Thanks. Can you let me know when it's been fixed?", "谢谢，修好了能告诉我一声吗？"]
  ], quiz: [
    ["说清楚是什么、在哪里、多久了。", "What's going on?", ["The big fan's been broken since Monday, and the cooler's leaking near bay four.", "It's bad in there.", "Nobody fixes anything here."], 0, "现在完成时 + since Monday：从周一到现在。"],
    ["说明有多危险。", "Is anyone walking through there?", ["Yes, all day. Someone nearly slipped this morning.", "I walk every day for exercise.", "Not my business."], 0, "nearly slipped 差点滑倒，具体例子最有力。"],
    ["提一个临时办法。", "What about the fan?", ["Until it's fixed, could we bring in the two small ones?", "Buy a new one now.", "I'll wait at home."], 0, "until it's fixed 修好之前。"],
    ["“Good on you” 是在？", "Good on you.", ["夸你做得好", "说你穿得好看", "叫你站上去"], 0, "澳洲人最常用的称赞。"]
  ], keys: [
    ["I'd like to report a couple of hazards.", "我想报告几处隐患", ""],
    ["Someone nearly slipped this morning.", "今早有人差点滑倒", ""],
    ["I've already put one out.", "我已经放了一个", ""],
    ["Until it's fixed, could we use the small ones?", "修好之前，能先用小的吗？", ""],
    ["Good on you.", "干得好", "澳洲口语"]
  ]},
  { u: "heat", tier: 3, title: "39 度还要上屋顶，你说不", scene: "你在工地干活，今天预报 39 度。包工头要你下午两点上铁皮屋顶赶工，你觉得有严重危险，要坚持更安全的安排。", roles: { A: "Dean（包工头）", B: "你" }, lines: [
    ["A", "I need you up on that roof at two. We're behind schedule.", "两点你得上那个屋顶，我们进度落后了。"],
    ["B", "I know we're behind, but it'll be thirty-nine by then. The metal will be dangerously hot.", "我知道落后了，但那时有 39 度，铁皮会烫得很危险。"],
    ["A", "We've all done it before, mate.", "兄弟，我们以前都干过。"],
    ["B", "Maybe, but Sam got heat stroke doing that last summer.", "也许吧，但去年夏天 Sam 就是这么中暑的。"],
    ["A", "So what, we just stop work?", "那怎么办，就停工？"],
    ["B", "No. I'm happy to start at five tomorrow and finish the roof before it gets hot.", "不是。我愿意明天五点开工，赶在热起来之前把屋顶做完。"],
    ["A", "And this afternoon?", "那今天下午呢？"],
    ["B", "We could do the inside work. The frames still need finishing.", "我们可以做室内的活，框架还没弄完。"],
    ["A", "The client wants it done today.", "客户要求今天完成。"],
    ["B", "I get that. But I'm not willing to go up there when there's a serious risk to my health.", "我明白。但对我健康有严重风险时，我不愿意上去。"],
    ["A", "Fine. Five o'clock sharp, then.", "行吧，那明早五点整。"],
    ["B", "I'll be here. Thanks for hearing me out.", "我会到的，谢谢你听我说完。"]
  ], quiz: [
    ["说出顾虑，用事实。", "I need you up on that roof at two.", ["It'll be thirty-nine by then. The metal will be dangerously hot.", "I don't feel like it.", "You go up first."], 0, "具体温度 + 后果。"],
    ["对方问难道要停工。", "So what, we just stop work?", ["No. I'm happy to start at five tomorrow and finish before it gets hot.", "Yes, everyone go home.", "That's your problem."], 0, "拒绝的同时给出能完成工作的方案。"],
    ["对方继续施压。", "The client wants it done today.", ["I get that. But I'm not willing to go up there when there's a serious risk to my health.", "OK, sorry, I'll do it.", "The client is an idiot."], 0, "I get that 表示理解，but 后面守住底线。"],
    ["“Thanks for hearing me out” 是说？", "Thanks for hearing me out.", ["谢谢你听我把话说完", "谢谢你送我出去", "谢谢你的耳朵"], 0, "hear someone out 听完某人的话。"]
  ], keys: [
    ["We're behind schedule.", "我们进度落后了", "反义 ahead of schedule"],
    ["I'm happy to start at five tomorrow.", "我愿意明天五点开工", ""],
    ["I get that.", "我明白", "表示理解"],
    ["There's a serious risk to my health.", "对我的健康有严重风险", ""],
    ["Thanks for hearing me out.", "谢谢你听我说完", ""]
  ]},
  // ================= 学校报名
  { u: "enrol", tier: 1, title: "打电话问学校名额", scene: "你家刚搬来，打电话给附近的公立小学，想给儿子报名上 Prep。", roles: { A: "学校办公室", B: "你" }, lines: [
    ["A", "Good morning, Banksia State School.", "早上好，Banksia 公立学校。"],
    ["B", "Hi, I'd like to enrol my son in Prep for next year.", "你好，我想给儿子报名上明年的 Prep。"],
    ["A", "Lovely. When's his birthday?", "好的，他生日是哪天？"],
    ["B", "He turns five in March.", "他三月满五岁。"],
    ["A", "Perfect. He needs to be five by the thirtieth of June. And where do you live?", "正好，六月三十日前满五岁就行。你们住哪里？"],
    ["B", "On Coral Street. Are we in the catchment?", "Coral 街，我们在学区内吗？"],
    ["A", "Yes, you are. I'll email you the enrolment form.", "在的，我把报名表发到您邮箱。"],
    ["B", "Thank you. What documents do we need?", "谢谢，需要什么材料？"],
    ["A", "His birth certificate or passport, and something that shows your address.", "他的出生证明或护照，还有能证明住址的材料。"],
    ["B", "Is a power bill OK?", "电费单可以吗？"],
    ["A", "A power bill's fine.", "电费单可以。"]
  ], quiz: [
    ["说明来电目的。", "Good morning, Banksia State School.", ["I'd like to enrol my son in Prep for next year.", "I want school.", "My son is a good boy."], 0, "enrol someone in…：给某人报名。"],
    ["问是不是学区。", "Where do you live?", ["On Coral Street. Are we in the catchment?", "In a house.", "Near my friend."], 0, "catchment 学区。"],
    ["问需要什么材料。", "I'll email you the enrolment form.", ["What documents do we need?", "Do you need money?", "I don't like email."], 0, "一次问清，少跑一趟。"],
    ["在昆州，上当年 Prep 要在哪天前满 5 岁？", "He needs to be five by the thirtieth of June.", ["6 月 30 日", "1 月 1 日", "12 月 31 日"], 0, "参考 qld.gov.au。"]
  ], keys: [
    ["I'd like to enrol my son in Prep.", "我想给儿子报名上 Prep", ""],
    ["He turns five in March.", "他三月满五岁", "turn + 年龄"],
    ["Are we in the catchment?", "我们在学区内吗？", ""],
    ["What documents do we need?", "需要什么材料？", ""],
    ["Is a power bill OK?", "电费单可以吗？", ""]
  ]},
  { u: "enrol", tier: 2, title: "报名面谈：介绍孩子的情况", scene: "你带女儿去报名面谈。副校长问孩子的性格、健康和英语情况。", roles: { A: "副校长", B: "你" }, lines: [
    ["A", "So, tell me a bit about Yuki.", "给我讲讲 Yuki 吧。"],
    ["B", "She's seven. She's quiet at first, but once she knows you, she never stops talking.", "她七岁。一开始很安静，熟了以后说个不停。"],
    ["A", "That's sweet. How's her English?", "真可爱。她英语怎么样？"],
    ["B", "She understands simple instructions, but she's not confident speaking yet.", "简单的指令能听懂，但还不太敢说。"],
    ["A", "That's fine. We have an extra teacher who helps small groups.", "没关系，我们有一位老师专门带小组辅导。"],
    ["B", "That's a relief. How often would she get that help?", "那我就放心了。多久辅导一次？"],
    ["A", "Usually two or three times a week. Any allergies or health issues?", "一般每周两三次。有过敏或健康问题吗？"],
    ["B", "She's allergic to peanuts. She carries an EpiPen.", "她对花生过敏，随身带肾上腺素笔。"],
    ["A", "We'll need a plan from your doctor for that.", "那需要医生出一份行动方案。"],
    ["B", "I'll get one this week. Who should I give it to?", "我这周去办，交给谁？"],
    ["A", "The office. Would you like to see her classroom?", "交到办公室。想看看她的教室吗？"],
    ["B", "We'd love to.", "非常想。"]
  ], quiz: [
    ["介绍孩子的性格。", "Tell me a bit about Yuki.", ["She's quiet at first, but once she knows you, she never stops talking.", "She's seven and has a bag.", "She is no problem."], 0, "一开始……熟了以后……，老师马上有画面。"],
    ["说英语水平，要如实。", "How's her English?", ["She understands simple instructions, but she's not confident speaking yet.", "Very bad, sorry.", "Perfect, no help needed."], 0, "说能做什么、还不能做什么，学校才好安排。"],
    ["说过敏情况。", "Any allergies or health issues?", ["She's allergic to peanuts. She carries an EpiPen.", "She doesn't like peanuts.", "She was sick last year."], 0, "allergic to 过敏，和不喜欢完全不同。"],
    ["“That's a relief” 表示？", "That's a relief.", ["松了一口气", "很遗憾", "太贵了"], 0, "担心的事解决了。"]
  ], keys: [
    ["She's quiet at first.", "她一开始很安静", "at first 起初"],
    ["She's not confident speaking yet.", "她还不太敢说", ""],
    ["That's a relief.", "那我就放心了", ""],
    ["She's allergic to peanuts.", "她对花生过敏", ""],
    ["Who should I give it to?", "我该交给谁？", ""]
  ]},
  { u: "enrol", tier: 3, title: "学区外申请被拒，争取机会", scene: "你家在学区外两条街，学校说满员了。你女儿的哥哥已经在这所学校。你约了校长面谈。", roles: { A: "校长", B: "你" }, lines: [
    ["A", "As you know, you're outside our catchment, and Year 2 is full.", "您知道，你们在学区外，而且二年级满员了。"],
    ["B", "I understand. Thanks for making time to see us anyway.", "我理解，还是谢谢您抽时间见我们。"],
    ["A", "What did you want to discuss?", "您想谈什么？"],
    ["B", "Her brother's already in Year 5 here, and I can't be at two schools at three o'clock.", "她哥哥已经在这里读五年级，三点钟我没法同时去两所学校接人。"],
    ["A", "I can see that's difficult. Siblings do matter, but I can't make a place that isn't there.", "我能体会这很难。有兄弟姐妹确实会考虑，但没有名额我也变不出来。"],
    ["B", "Of course. Is there a waiting list, and how does it work?", "当然。有候补名单吗？怎么排？"],
    ["A", "There is. Siblings go near the top.", "有，有兄弟姐妹的排在前面。"],
    ["B", "Then could you please add her today? And could I get that in writing?", "那今天能把她加上吗？可以给我书面确认吗？"],
    ["A", "Yes, the office can email you.", "可以，办公室会发邮件给您。"],
    ["B", "When do places usually come up?", "一般什么时候会有名额？"],
    ["A", "Often in the first two weeks of term, when families move.", "通常是开学头两周，有家庭搬走的时候。"],
    ["B", "Great. I'll check back then. I really appreciate your honesty.", "好的，到时我再来问。非常感谢您坦诚相告。"]
  ], quiz: [
    ["校长说满员了，开场怎么接？", "Year 2 is full.", ["I understand. Thanks for making time to see us anyway.", "That's not fair!", "I'll call the newspaper."], 0, "先缓和气氛，再谈理由。"],
    ["说出最有力的理由。", "What did you want to discuss?", ["Her brother's already here, and I can't be at two schools at three o'clock.", "Your school is the best.", "We really, really want it."], 0, "具体困难比恳求更有说服力。"],
    ["没有名额，退一步。", "I can't make a place that isn't there.", ["Is there a waiting list, and how does it work?", "Then make the class bigger.", "OK, goodbye."], 0, "问清下一步能做什么。"],
    ["“places come up” 的意思是？", "When do places usually come up?", ["空出名额", "地方变高", "学校搬家"], 0, "come up 出现。"]
  ], keys: [
    ["Thanks for making time to see us.", "谢谢您抽时间见我们", ""],
    ["Is there a waiting list?", "有候补名单吗？", ""],
    ["Could I get that in writing?", "可以给我书面确认吗？", ""],
    ["When do places usually come up?", "一般什么时候会有名额？", ""],
    ["I'll check back then.", "到时我再来问", "check back 再来查问"]
  ]}
]);
})(window);
