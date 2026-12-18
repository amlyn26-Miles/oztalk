/* OzTalk 情景进阶 2：第 1、10、13、16–24 单元的进阶 / 高阶版本 */
(function (G) {
var LIB = G.LIB;
LIB.levels = (LIB.levels || []).concat([
  // ---------------- u1 打招呼和自我介绍
  { u: "u1", tier: 2, title: "第一天上 TAFE 课的自我介绍", scene: "TAFE 英语班第一天，老师请每个人做一分钟自我介绍，同学还会追问。", roles: { A: "老师", B: "你" }, lines: [
    ["A", "Welcome, everyone. Let's go around the room. Could you tell us a bit about yourself?", "欢迎大家。我们轮流来，能介绍一下你自己吗？"],
    ["B", "Sure. Hi everyone, I'm Li. I'm originally from Chengdu in China, and I've been in Brisbane for about two years.", "好的。大家好，我叫李，来自中国成都，在布里斯班大概两年了。"],
    ["B", "I live in Sunnybank with my husband and our two kids. I work part-time in a bakery.", "我和丈夫、两个孩子住在 Sunnybank，在一家面包店做兼职。"],
    ["A", "Lovely. And why did you decide to do this course?", "很好。你为什么选这门课？"],
    ["B", "I can get by in English, but I'd like to speak more confidently, especially on the phone and at my kids' school.", "我的英语能应付日常，但想说得更自信，特别是打电话和在孩子学校的时候。"],
    ["A", "That's a great goal. Does anyone have a question for Li?", "很好的目标。有人想问李问题吗？"],
    ["A", "What do you miss most about Chengdu?", "你最想念成都的什么？"],
    ["B", "Definitely the food! Chengdu is famous for spicy food. I still cook it at home every week.", "当然是美食！成都以辣出名，我现在每周还在家做。"],
    ["A", "Thanks, Li. Nice to have you in the class.", "谢谢你，李。欢迎加入这个班。"]
  ], quiz: [
    ["介绍来自哪里、来了多久。", "Tell us a bit about yourself.", ["I'm originally from Chengdu, and I've been in Brisbane for about two years.", "I from Chengdu, two years Brisbane.", "I am come from China since two years."], 0, "be originally from + have been in … for …"],
    ["说明学习目的。", "Why did you decide to do this course?", ["I can get by in English, but I'd like to speak more confidently.", "Because English.", "I want learn."], 0, "get by 勉强应付；I'd like to… 我想……"],
    ["同学问你想念什么。", "What do you miss most?", ["Definitely the food!", "Yes, I miss.", "Miss is food."], 0, "Definitely… 当然是……，口语里很自然。"],
    ["老师欢迎你。", "Nice to have you in the class.", ["Thanks, I'm glad to be here.", "Me too have.", "OK."], 0, "I'm glad to be here 很得体。"]
  ], keys: [
    ["I'm originally from…", "我来自……（原籍）", "比 I come from 更自然。"],
    ["I've been in Brisbane for two years.", "我在布里斯班两年了", "现在完成时 + for。"],
    ["I work part-time in a bakery.", "我在面包店做兼职", ""],
    ["I can get by in English.", "我的英语能应付日常", "get by 勉强应付。"],
    ["I'd like to speak more confidently.", "我想说得更自信", ""]
  ]},
  { u: "u1", tier: 3, title: "社区活动上主动认识人、保持聊天", scene: "你参加社区的周末活动，一个人都不认识。你要主动搭话、找共同话题，最后交换联系方式。", roles: { A: "Karen", B: "你" }, lines: [
    ["B", "Hi, mind if I join you? I don't really know anyone here yet.", "你好，介意我加入吗？我在这儿还谁都不认识。"],
    ["A", "Of course not! I'm Karen. Is this your first time at the community garden?", "当然不介意！我是 Karen。你第一次来社区花园吗？"],
    ["B", "Yes, it is. I'm Ming. I saw the flyer at the library and thought I'd give it a go.", "是的。我叫明。我在图书馆看到传单，想来试试。"],
    ["A", "Good on you. Do you have a garden at home?", "好样的。你家里有花园吗？"],
    ["B", "Just a small balcony, but I grow herbs and chillies. Actually, I was hoping to pick up some tips here.", "只有个小阳台，种些香草和辣椒。其实我就是想来学点经验。"],
    ["A", "You've come to the right place. Old Bill over there knows everything about tomatoes.", "你来对地方了。那边的老 Bill 对种番茄无所不知。"],
    ["B", "That's great. How long have you been coming here?", "太好了。你来这儿多久了？"],
    ["A", "About five years. It's a nice way to meet people, especially if you live alone.", "大概五年了。这是认识人的好方式，尤其是一个人住的话。"],
    ["B", "I can imagine. It's been hard to make friends since we moved here. Would you mind if I got your number? Maybe we could swap some plants.", "我能理解。我们搬来后一直很难交朋友。能留个电话吗？也许我们可以交换些植物。"],
    ["A", "I'd love that. And there's a working bee next Saturday if you're free.", "好啊。下周六有个义务劳动日，你有空可以来。"]
  ], quiz: [
    ["想加入陌生人的聊天。", "(活动现场)", ["Hi, mind if I join you? I don't really know anyone here yet.", "Hello, I sit here.", "Can I talk?"], 0, "Mind if I join you? 礼貌又自然。"],
    ["对方问你怎么知道这个活动的。", "Is this your first time here?", ["Yes, I saw the flyer at the library and thought I'd give it a go.", "Yes, first.", "No know."], 0, "give it a go 试试看，澳洲人常说。"],
    ["你想让聊天继续，反问对方。", "Old Bill knows everything about tomatoes.", ["That's great. How long have you been coming here?", "OK.", "Who is Bill?"], 0, "反问对方的经历，话题就不会断。"],
    ["想留联系方式。", "It's a nice way to meet people.", ["Would you mind if I got your number? Maybe we could swap some plants.", "Give me phone.", "Your number please now."], 0, "给出理由，要电话就不突兀。"]
  ], keys: [
    ["Mind if I join you?", "介意我加入吗？", ""],
    ["I thought I'd give it a go.", "我想来试试", "give it a go 试一试。"],
    ["I was hoping to pick up some tips.", "我想来学点经验", "pick up 学到。"],
    ["How long have you been coming here?", "你来这儿多久了？", ""],
    ["Would you mind if I got your number?", "能留个电话吗？", ""]
  ]},
  // ---------------- u10 邻居
  { u: "u10", tier: 2, title: "邻居装修太吵，礼貌沟通", scene: "隔壁邻居连续两周早上 6 点半就开始装修，你上夜班睡不好。你去敲门沟通。", roles: { A: "邻居 Dave", B: "你" }, lines: [
    ["B", "Hi Dave, sorry to bother you. Have you got a minute?", "嗨 Dave，不好意思打扰。有空吗？"],
    ["A", "Yeah, sure. What's up?", "有啊，怎么了？"],
    ["B", "I know you're renovating, and I'm sure it'll look great. It's just that the noise starts at about six thirty.", "我知道你在装修，肯定会很漂亮。只是噪音大概六点半就开始了。"],
    ["B", "I work night shifts, so I usually sleep until ten. I've been struggling a bit.", "我上夜班，一般睡到十点。这阵子有点吃不消。"],
    ["A", "Oh, mate, I had no idea. The builders like to start early before it gets too hot.", "哎呀，我完全不知道。工人喜欢趁天不热早点开工。"],
    ["B", "I understand. Would it be possible for them to do the quiet jobs first, and the loud stuff after nine?", "我理解。能不能让他们先做安静的活，吵的活九点以后再做？"],
    ["A", "That sounds fair. I'll have a word with them today.", "这很公平。我今天就跟他们说。"],
    ["B", "Thanks, I really appreciate it. How much longer will the work go on?", "谢谢，非常感谢。还要装修多久？"],
    ["A", "About three more weeks. I'll give you a heads-up before any really noisy days.", "大概还有三周。特别吵的日子我会提前告诉你。"]
  ], quiz: [
    ["开口先礼貌。", "(敲门)", ["Hi Dave, sorry to bother you. Have you got a minute?", "Dave! Too noisy!", "You are loud."], 0, "先道歉打扰，再进入正题。"],
    ["说明问题时先肯定对方。", "What's up?", ["I know you're renovating, and I'm sure it'll look great. It's just that the noise starts early.", "Stop the noise.", "I will call council."], 0, "先肯定，再用 It's just that… 引出问题。"],
    ["提出具体可行的办法。", "The builders like to start early.", ["Would it be possible for them to do the loud stuff after nine?", "No early!", "OK, I'll move."], 0, "具体方案更容易被接受。"],
    ["邻居说会提前告知。", "I'll give you a heads-up.", ["Thanks, I really appreciate it.", "You must.", "Whatever."], 0, "heads-up 提前通知。"]
  ], keys: [
    ["Sorry to bother you.", "不好意思打扰你", ""],
    ["It's just that…", "只是……", "委婉引出问题。"],
    ["I work night shifts.", "我上夜班", ""],
    ["Would it be possible to…?", "能不能……？", ""],
    ["give someone a heads-up", "提前告诉某人", ""]
  ]},
  { u: "u10", tier: 3, title: "共用围栏要换，商量分摊费用", scene: "你和邻居之间的木围栏被暴风雨吹倒了一段。邻居想换贵的砖墙，你想换普通围栏，要商量费用和方案。", roles: { A: "邻居 Sue", B: "你" }, lines: [
    ["A", "So, about the fence. I was thinking we could replace it with a rendered brick wall. It'd last forever.", "关于围栏，我想换成抹灰砖墙，能用一辈子。"],
    ["B", "I can see why you'd like that. Do you have an idea of the cost?", "我理解你为什么想要。你知道大概多少钱吗？"],
    ["A", "The quote is about twelve thousand dollars, so six thousand each.", "报价大概一万二，一人六千。"],
    ["B", "That's a bit more than I can afford right now. A new Colorbond fence would be around three thousand in total.", "这超出我现在的承受能力了。新的 Colorbond 钢围栏总共大概三千。"],
    ["A", "But a brick wall would add value to both houses.", "但砖墙能让两家房子都增值。"],
    ["B", "That's true. As I understand it, neighbours usually split the cost of a basic fence equally.", "确实。据我了解，邻居通常平摊一个基本围栏的费用。"],
    ["B", "How about this: we put up a Colorbond fence and split it fifty-fifty. If you'd still like a brick wall, you could pay the difference.", "这样如何：我们装 Colorbond 围栏，一人一半。如果你还是想要砖墙，差价你来付。"],
    ["A", "Hmm, that seems reasonable. Can we get a couple of quotes first?", "嗯，听起来合理。我们能先多拿几个报价吗？"],
    ["B", "Good idea. I'll ask two companies this week. Let's put the agreement in writing once we decide.", "好主意。我这周问两家公司。定下来后我们把协议写下来。"],
    ["A", "Fair enough. And did your house insurance cover any of the storm damage?", "好的。你的房屋保险赔了暴风雨的损失吗？"]
  ], quiz: [
    ["邻居提了贵的方案，你先回应。", "We could replace it with a brick wall.", ["I can see why you'd like that. Do you have an idea of the cost?", "No, too expensive!", "Yes, OK."], 0, "先理解对方，再问关键信息。"],
    ["说明自己的经济情况。", "It's six thousand each.", ["That's a bit more than I can afford right now.", "I'm poor.", "No money, sorry."], 0, "more than I can afford 委婉说负担不起。"],
    ["提出折中方案。", "But a brick wall adds value.", ["How about we split a basic fence fifty-fifty, and you pay the difference for brick?", "Brick is stupid.", "You pay all."], 0, "How about this… 提出双方都能接受的方案。"],
    ["为避免以后有纠纷。", "That seems reasonable.", ["Let's put the agreement in writing once we decide.", "OK, done.", "Trust me."], 0, "in writing 书面形式。"]
  ], keys: [
    ["I can see why you'd like that.", "我理解你为什么想要", ""],
    ["That's more than I can afford.", "这超出我的承受能力", ""],
    ["split the cost fifty-fifty", "费用一人一半", ""],
    ["You could pay the difference.", "差价你来付", ""],
    ["Let's put it in writing.", "我们写成书面的吧", ""]
  ]},
  // ---------------- u13 餐厅
  { u: "u13", tier: 2, title: "订位出错、菜上错", scene: "你提前订了 6 人位庆祝生日，到了餐厅却说没有记录，好不容易安排好，又上错了菜。", roles: { A: "领班", B: "你" }, lines: [
    ["B", "Hi, we have a booking for six at seven o'clock, under the name Chen.", "你好，我们订了七点的六人位，名字是 Chen。"],
    ["A", "Let me check… I'm sorry, I can't see a booking under that name.", "我查一下……抱歉，我查不到这个名字的预订。"],
    ["B", "I booked online last Tuesday. Here's the confirmation email on my phone.", "我上周二在网上订的，这是手机上的确认邮件。"],
    ["A", "Ah, I see. There must have been a problem with the system. Give me a moment and I'll set up a table for you.", "啊，我明白了，系统肯定出了问题。稍等，我给你们安排桌子。"],
    ["B", "Thank you. It's my mum's seventieth birthday, so we'd like somewhere a bit quiet if possible.", "谢谢。今天是我妈妈七十岁生日，可以的话想要安静一点的位置。"],
    ["A", "Of course. How about the table by the window, away from the bar?", "当然。靠窗、离吧台远一点的那桌怎么样？"],
    ["B", "Perfect. Excuse me, I think this is the wrong dish. We ordered the lamb shanks, not the steak.", "太好了。打扰一下，这道菜好像上错了，我们点的是羊腿，不是牛排。"],
    ["A", "I'm so sorry. I'll take that back and get the lamb out as quickly as I can.", "非常抱歉。我拿回去，尽快把羊腿送来。"],
    ["B", "Thanks. Also, would it be possible to bring out the cake at the end? We brought our own.", "谢谢。另外，最后能把蛋糕端出来吗？我们自己带的。"],
    ["A", "No problem. There's a small cakeage fee of three dollars per person. Is that OK?", "没问题。蛋糕服务费每人三块，可以吗？"]
  ], quiz: [
    ["餐厅说查不到预订，你有证据。", "I can't see a booking under that name.", ["I booked online last Tuesday. Here's the confirmation email.", "You lost it!", "We booked, we booked."], 0, "拿出确认邮件最有效。"],
    ["提出座位要求。", "I'll set up a table for you.", ["It's my mum's birthday, so we'd like somewhere quiet if possible.", "Quiet table.", "Good table please."], 0, "说明原因，对方更愿意帮忙。"],
    ["上错菜。", "(服务员端上菜)", ["Excuse me, I think this is the wrong dish. We ordered the lamb shanks.", "Wrong! Take away!", "This not me."], 0, "I think this is the wrong dish 礼貌指出。"],
    ["自带蛋糕要收费，什么意思？", "There's a cakeage fee of $3 per person.", ["每人收 3 元蛋糕服务费", "蛋糕 3 元一块", "不能带蛋糕"], 0, "cakeage 自带蛋糕的服务费。"]
  ], keys: [
    ["We have a booking under the name Chen.", "我们用 Chen 这个名字订了位", ""],
    ["Here's the confirmation email.", "这是确认邮件", ""],
    ["somewhere a bit quiet", "安静一点的位置", ""],
    ["I think this is the wrong dish.", "这道菜好像上错了", ""],
    ["a cakeage fee", "蛋糕服务费", "自带蛋糕的收费。"]
  ]},
  { u: "u13", tier: 3, title: "饭后结账：账单有误、分账", scene: "和 5 个朋友吃完饭，账单多收了两瓶酒，大家还想按各自点的分开付。", roles: { A: "服务员", B: "你" }, lines: [
    ["B", "Excuse me, could we have the bill, please?", "打扰一下，买单。"],
    ["A", "Here you go. That's three hundred and forty dollars altogether.", "给您。一共 340 块。"],
    ["B", "Sorry, could you check it? I think we've been charged for two bottles of wine, but we only had one.", "不好意思，能核对一下吗？好像收了两瓶酒的钱，我们只喝了一瓶。"],
    ["A", "Let me look… You're right, that was the next table's. I'll take it off. That's two ninety-two now.", "我看看……您说得对，那是隔壁桌的，我去掉。现在是 292。"],
    ["B", "Thanks. Is it possible to split the bill? Some of us want to pay separately.", "谢谢。可以分开付吗？有几个人想各付各的。"],
    ["A", "We can split it evenly, but we can't do separate items for groups of more than four, sorry.", "可以平分，但四人以上不能按菜分开算，抱歉。"],
    ["B", "OK, that's fine. Then could you split it six ways? That's about forty-nine each.", "好，没问题。那能分成六份吗？每人大概 49。"],
    ["A", "Sure. Is there a surcharge on Sundays you're aware of? It's ten per cent.", "可以。您知道周日有附加费吗？10%。"],
    ["B", "Oh, I didn't see that on the menu. Where is it mentioned?", "哦，我没在菜单上看到。写在哪里？"],
    ["A", "It's at the bottom of the back page, in small print.", "在最后一页底部，小字。"],
    ["B", "I see. I think it should be clearer, but OK. Can we pay by card at the table?", "明白了。我觉得应该写得更清楚些，不过好吧。可以在桌边刷卡吗？"]
  ], quiz: [
    ["账单多收了。", "That's $340 altogether.", ["Sorry, could you check it? I think we've been charged for two bottles, but we only had one.", "Wrong bill!", "Too much, no pay."], 0, "被动语态 we've been charged for…"],
    ["想分开付。", "That's $292 now.", ["Is it possible to split the bill?", "Everybody pay.", "Separate."], 0, "split the bill 分账。"],
    ["餐厅只能平分，你接受。", "We can only split it evenly.", ["OK, then could you split it six ways?", "No, unfair!", "Why?"], 0, "split it six ways 分成六份。"],
    ["你没看到附加费。", "There's a 10% Sunday surcharge.", ["I didn't see that on the menu. Where is it mentioned?", "I don't pay that.", "What is surcharge?"], 0, "先问清楚依据。"]
  ], keys: [
    ["Could we have the bill, please?", "买单", ""],
    ["We've been charged for two bottles.", "我们被收了两瓶的钱", ""],
    ["Can we split the bill?", "可以分开付吗？", ""],
    ["split it six ways", "分成六份", ""],
    ["a Sunday surcharge", "周日附加费", "澳洲餐厅周末、公共假日常加收。"]
  ]},
  // ---------------- u16 理发和生活服务
  { u: "u16", tier: 2, title: "说清楚想要的发型", scene: "你去一家新的理发店，要把想要的发型说清楚：长度、层次、刘海，还要问价格。", roles: { A: "理发师", B: "你" }, lines: [
    ["A", "Hi, take a seat. What are we doing today?", "你好，请坐。今天想怎么剪？"],
    ["B", "I'd like a trim, but not too short. Just take about two centimetres off the length.", "修一修，别太短，长度剪掉两厘米左右就好。"],
    ["A", "Sure. Do you want some layers to take the weight out?", "好。要不要打点层次，显得轻薄些？"],
    ["B", "Yes, please, but keep it soft. Last time it was too choppy.", "要，但要柔和一点。上次剪得太碎了。"],
    ["A", "Got it. And the fringe?", "明白。刘海呢？"],
    ["B", "Just tidy it up so it's out of my eyes. I'll show you a photo of what I'd like.", "修整一下，别挡眼睛就行。我给你看张照片。"],
    ["A", "That's a nice style. Your hair's thicker, so it'll look slightly different, but I can get it close.", "很好看的发型。你头发更厚，效果会稍有不同，但我能剪得很接近。"],
    ["B", "That's fine. How much will that be?", "没关系。多少钱？"],
    ["A", "Cut and blow-dry is sixty-five. If you don't need the blow-dry, it's forty-five.", "剪加吹 65，不吹的话 45。"],
    ["B", "Just the cut, thanks. I'll let it dry naturally.", "只剪就好，谢谢。我让它自然干。"]
  ], quiz: [
    ["说你想修一修、别太短。", "What are we doing today?", ["I'd like a trim, but not too short. Just take two centimetres off.", "Cut hair.", "Short short."], 0, "trim 修剪；take … off 剪掉多少。"],
    ["上次剪得太碎，你想要柔和一点。", "Do you want some layers?", ["Yes, but keep it soft. Last time it was too choppy.", "Layers no good.", "Yes many layers."], 0, "choppy 碎、不整齐。"],
    ["刘海只要修整。", "And the fringe?", ["Just tidy it up so it's out of my eyes.", "Fringe cut.", "No touch."], 0, "fringe 刘海（澳/英）；美国叫 bangs。"],
    ["不要吹干，省点钱。", "Cut and blow-dry is $65.", ["Just the cut, thanks.", "Too expensive.", "Blow-dry free?"], 0, ""]
  ], keys: [
    ["I'd like a trim.", "我想修一修", ""],
    ["Not too short.", "别太短", ""],
    ["Take about two centimetres off.", "剪掉两厘米左右", ""],
    ["Just tidy up the fringe.", "刘海修整一下", "fringe 刘海。"],
    ["Just the cut, thanks.", "只剪就好", ""]
  ]},
  { u: "u16", tier: 3, title: "剪坏了，要求补救", scene: "理发师把你的头发剪得太短而且一边长一边短。你要冷静地指出问题、要求修正或退款。", roles: { A: "店长", B: "你" }, lines: [
    ["B", "Excuse me, can I speak to the manager, please?", "打扰一下，我能和店长谈谈吗？"],
    ["A", "That's me. Is everything OK?", "我就是。有什么问题吗？"],
    ["B", "Not really. I asked for two centimetres off, but it's much shorter than that, and the left side is longer than the right.", "不太好。我说剪两厘米，但剪得短多了，而且左边比右边长。"],
    ["A", "I'm sorry to hear that. Let me have a look… Yes, I can see it's uneven.", "很抱歉。我看看……是的，确实不平。"],
    ["B", "I have a family wedding on Saturday, so I'm quite upset about it.", "我周六有个家庭婚礼，所以挺难过的。"],
    ["A", "I completely understand. I can fix the uneven side now, free of charge. Unfortunately we can't add length back.", "完全理解。我现在可以免费把不平的那边修好。可惜剪掉的长度补不回来。"],
    ["B", "I appreciate that. Could you also style it so it looks a bit fuller?", "谢谢。能不能再做个造型，让它看起来蓬一点？"],
    ["A", "Of course. And I'll refund today's cut as well.", "当然。今天的剪发费我也退给你。"],
    ["B", "Thank you, that's fair. Could I book with you next time, rather than the other stylist?", "谢谢，这很公道。下次能约你剪，而不是另一位吗？"],
    ["A", "Absolutely. I'll put a note on your profile.", "当然。我在你的资料里备注一下。"]
  ], quiz: [
    ["想找负责人。", "(剪完后)", ["Excuse me, can I speak to the manager, please?", "Boss! Come!", "I want complain."], 0, "can I speak to the manager 礼貌要求。"],
    ["描述问题要具体。", "Is everything OK?", ["I asked for two centimetres off, but it's much shorter, and it's uneven.", "Very bad.", "Ugly hair!"], 0, "说出要求和实际结果的差别。"],
    ["说明对你的影响。", "Let me have a look.", ["I have a family wedding on Saturday, so I'm quite upset.", "I'm angry!", "You ruin me."], 0, "说明影响，对方更愿意补救。"],
    ["对方免费修 + 退款。", "I'll refund today's cut as well.", ["Thank you, that's fair.", "Not enough.", "OK bye."], 0, "That's fair 接受合理的补偿。"]
  ], keys: [
    ["Can I speak to the manager?", "我能和店长谈谈吗？", ""],
    ["It's much shorter than I asked for.", "比我要求的短多了", ""],
    ["The left side is longer than the right.", "左边比右边长", ""],
    ["free of charge", "免费", ""],
    ["That's fair.", "这很公道", ""]
  ]},
  // ---------------- u17 紧急情况
  { u: "u17", tier: 2, title: "家里老人摔倒，叫救护车", scene: "你父亲在家里摔倒，头流血、有点糊涂。你打 000 叫救护车，要回答接线员的问题并按指示做。", roles: { A: "接线员", B: "你" }, lines: [
    ["A", "Ambulance. What's the address of the emergency?", "救护车。紧急情况的地址是？"],
    ["B", "Twelve Rose Street, Runcorn. My father has fallen and hit his head.", "Runcorn 区 Rose 街 12 号。我父亲摔倒撞到了头。"],
    ["A", "How old is he? Is he awake and breathing?", "他多大？清醒吗？有呼吸吗？"],
    ["B", "He's seventy-eight. He's awake and breathing, but he seems confused and there's blood on his forehead.", "78 岁。他醒着，有呼吸，但好像有点糊涂，额头有血。"],
    ["A", "OK. Help is on the way. Don't move him unless he's in danger.", "好的，救护车已在路上。除非有危险，不要移动他。"],
    ["A", "Get a clean cloth or towel and press firmly on the wound.", "拿块干净的布或毛巾，用力按住伤口。"],
    ["B", "OK, I'm doing that now. He takes blood thinners. Is that important?", "好，我正在按。他在吃抗凝血药，这重要吗？"],
    ["A", "Yes, that's very important. Tell the paramedics when they arrive, and get his medicines ready.", "是的，非常重要。救护人员到了告诉他们，把他的药准备好。"],
    ["A", "Is the front door unlocked, and is there a light on outside?", "前门开着吗？外面的灯开了吗？"],
    ["B", "I'll unlock it and turn the light on now. Please hurry.", "我现在就去开门、开灯。请快点。"]
  ], quiz: [
    ["接线员先问地址。", "What's the address of the emergency?", ["Twelve Rose Street, Runcorn. My father has fallen and hit his head.", "Help! Help!", "My father fall."], 0, "先报地址（含区名），再说发生了什么。"],
    ["描述病人状态。", "Is he awake and breathing?", ["He's awake and breathing, but he seems confused.", "He is OK maybe.", "I don't know."], 0, "清醒、呼吸、出血，这是接线员最关心的。"],
    ["说出重要的用药信息。", "Press firmly on the wound.", ["He takes blood thinners. Is that important?", "Blood is a lot.", "OK."], 0, "blood thinners 抗凝血药，影响止血。"],
    ["接线员要你做准备。", "Is the front door unlocked?", ["I'll unlock it and turn the light on now.", "Why?", "Door is door."], 0, "方便救护人员快速找到和进门。"]
  ], keys: [
    ["My father has fallen and hit his head.", "我父亲摔倒撞到了头", ""],
    ["He's awake and breathing.", "他醒着，有呼吸", ""],
    ["He seems confused.", "他好像有点糊涂", ""],
    ["press firmly on the wound", "用力按住伤口", ""],
    ["He takes blood thinners.", "他在吃抗凝血药", ""]
  ]},
  { u: "u17", tier: 3, title: "山火撤离：听懂警报并安排家人", scene: "收音机发布了山火紧急警报，你打电话给社区服务热线，要问清撤离路线、疏散中心，以及怎么帮行动不便的邻居。", roles: { A: "热线", B: "你" }, lines: [
    ["A", "Community recovery hotline. How can I help?", "社区灾后热线，有什么可以帮您？"],
    ["B", "Hi. I just heard an emergency warning for our area, Mount Cotton. Do we need to leave now?", "你好。我刚听到我们 Mount Cotton 区的紧急警报。我们现在要撤离吗？"],
    ["A", "Yes. The warning says leave now if your path is clear. Don't wait for the fire to arrive.", "是的。警报说如果道路畅通就立刻离开，不要等火来。"],
    ["B", "Which way should we go? I don't want to drive towards the fire.", "我们往哪个方向走？我不想朝着火的方向开。"],
    ["A", "Head north on Valley Road towards Capalaba. The evacuation centre is at the Capalaba sports centre.", "沿 Valley 路往北开向 Capalaba，疏散中心在 Capalaba 体育中心。"],
    ["B", "Can we bring our dog?", "可以带狗吗？"],
    ["A", "Yes, pets are allowed. Bring a lead, food and water for it.", "可以带宠物。带上牵引绳、狗粮和水。"],
    ["B", "My elderly neighbour lives alone and doesn't drive. What should I do?", "我的老邻居一个人住，不会开车。我该怎么办？"],
    ["A", "If it's safe, you can take her with you. If not, give me her address and we'll arrange help.", "如果安全，你可以带上她。如果不行，告诉我地址，我们安排人帮忙。"],
    ["B", "I'll take her with us. What should we pack?", "我带她一起走。要带什么？"],
    ["A", "Medicines, important documents, phone chargers, water, and wear long sleeves and solid shoes.", "药、重要证件、手机充电器、水，穿长袖和结实的鞋。"],
    ["B", "Got it. Medicines, documents, chargers, water. We'll leave in ten minutes.", "明白。药、证件、充电器、水。我们十分钟后出发。"]
  ], quiz: [
    ["听到警报，想确认要不要走。", "How can I help?", ["I just heard an emergency warning for our area. Do we need to leave now?", "Fire! What do?", "Is fire big?"], 0, "说出区名和听到的警报级别。"],
    ["警报的意思是？", "Leave now if your path is clear.", ["如果路上安全就马上走", "等火来了再走", "留在家里"], 0, "path is clear 道路畅通。"],
    ["帮助邻居。", "Pets are allowed.", ["My elderly neighbour lives alone and doesn't drive. What should I do?", "Neighbour old.", "OK thanks bye."], 0, "主动说出需要帮助的人。"],
    ["复述要带的东西。", "Medicines, documents, chargers, water.", ["Got it. Medicines, documents, chargers, water.", "Many things.", "What?"], 0, "复述关键信息，确保没听错。"]
  ], keys: [
    ["an emergency warning", "紧急警报", "澳洲山火警报的最高一级。"],
    ["Do we need to leave now?", "我们现在要撤离吗？", ""],
    ["the evacuation centre", "疏散中心", ""],
    ["She lives alone and doesn't drive.", "她一个人住，不会开车", ""],
    ["important documents", "重要证件", ""]
  ]},
  // ---------------- u18 找工作
  { u: "u18", tier: 2, title: "电话面试：回答经验和时间", scene: "你申请了一份超市夜班理货工作，招聘人员打电话做初步面试，问你的经验、能上的班次和期望。", roles: { A: "招聘", B: "你" }, lines: [
    ["A", "Hi, is that Hong? It's Amy from Coles recruitment. Is now a good time to talk?", "你好，是红吗？我是 Coles 招聘部的 Amy。现在方便说话吗？"],
    ["B", "Yes, it's a good time. Thanks for calling.", "方便，谢谢你打来。"],
    ["A", "Great. Can you tell me about your experience in retail?", "很好。能说说你的零售经验吗？"],
    ["B", "I worked in a supermarket in China for four years, mainly stacking shelves and checking stock. Here, I've been working in a café for a year.", "我在中国的超市工作过四年，主要是理货和查库存。在这边我在咖啡馆工作了一年。"],
    ["A", "This role is nights, from ten pm to six am. Are you available for that?", "这个职位是夜班，晚十点到早六点。你可以吗？"],
    ["B", "Yes, I can work nights from Sunday to Thursday. Fridays are difficult because of family commitments.", "可以，周日到周四的夜班都行。周五因为家里的事比较难。"],
    ["A", "That's fine. The work involves lifting up to fifteen kilos. Is that OK?", "没问题。工作要搬最重 15 公斤的东西，可以吗？"],
    ["B", "Yes, I'm fit and used to physical work.", "可以，我身体好，习惯体力活。"],
    ["A", "Do you have any questions for me?", "你有问题要问我吗？"],
    ["B", "Yes. Is there any training at the start, and when would you expect someone to begin?", "有。开始时有培训吗？你们希望什么时候到岗？"]
  ], quiz: [
    ["确认方便通话。", "Is now a good time to talk?", ["Yes, it's a good time. Thanks for calling.", "Yes, talk.", "Who are you?"], 0, "简洁、礼貌。"],
    ["介绍经验要具体。", "Tell me about your experience in retail.", ["I worked in a supermarket for four years, mainly stacking shelves and checking stock.", "I have experience.", "Many years job."], 0, "年数 + 具体工作内容。"],
    ["说明可上的班次和限制。", "Are you available for nights?", ["Yes, Sunday to Thursday. Fridays are difficult because of family commitments.", "Maybe.", "No Friday never."], 0, "family commitments 家庭事务。"],
    ["面试官问你有没有问题。", "Do you have any questions for me?", ["Is there any training at the start?", "No.", "How much money?"], 0, "问培训显得积极；工资可以之后再问。"]
  ], keys: [
    ["Is now a good time to talk?", "现在方便说话吗？", ""],
    ["mainly stacking shelves", "主要是理货", "stack shelves 上货。"],
    ["I'm available Sunday to Thursday.", "我周日到周四有空", ""],
    ["family commitments", "家庭事务", ""],
    ["Is there any training at the start?", "开始时有培训吗？", ""]
  ]},
  { u: "u18", tier: 3, title: "行为面试题：讲一个解决问题的例子", scene: "正式面试中，经理用“讲一个例子”的方式提问。你要用“情况—任务—行动—结果”讲清楚。", roles: { A: "经理", B: "你" }, lines: [
    ["A", "Can you tell me about a time you dealt with a difficult customer?", "能讲一次你应对难缠顾客的经历吗？"],
    ["B", "Sure. At the café, a customer complained loudly that his coffee was cold and said he'd been waiting twenty minutes.", "好的。在咖啡馆时，一位顾客大声投诉咖啡是凉的，还说等了二十分钟。"],
    ["B", "My job was to calm him down and keep the queue moving, because we were very busy.", "我的任务是让他平静下来，同时让队伍继续走，因为当时很忙。"],
    ["B", "First, I apologised and listened without interrupting. Then I asked the barista to remake his coffee straight away.", "首先我道歉，并且不打断地听他说。然后让咖啡师马上重做。"],
    ["B", "I also gave him a voucher for a free coffee next time.", "我还给了他一张下次免费咖啡的券。"],
    ["A", "And what was the result?", "结果呢？"],
    ["B", "He calmed down and thanked me. He's now a regular, and my manager used it as an example in team training.", "他平静下来并谢谢我。现在他是常客，经理还把这件事当作团队培训的例子。"],
    ["A", "Great. What would you do differently next time?", "很好。下次你会有什么不同做法？"],
    ["B", "I'd check on waiting customers earlier during busy times, so problems don't build up.", "高峰期我会更早留意等候的顾客，免得问题积累。"],
    ["A", "That shows good reflection. Thanks, Hong.", "这说明你很会反思。谢谢你，红。"]
  ], quiz: [
    ["回答“讲一个例子”的第一步是？", "Tell me about a time you dealt with a difficult customer.", ["先讲当时的情况（Situation）", "直接说结果", "说自己从没遇到过"], 0, "STAR：情况、任务、行动、结果。"],
    ["讲你的行动时，用什么词串起来？", "What did you do?", ["First, I apologised… Then I asked… I also…", "I do everything.", "I fixed it."], 0, "First / Then / Also 让步骤清楚。"],
    ["面试官问结果。", "And what was the result?", ["He calmed down and is now a regular.", "Good.", "Finished."], 0, "结果最好有具体好处。"],
    ["问你下次会怎么做。", "What would you do differently?", ["I'd check on waiting customers earlier during busy times.", "Nothing, I was perfect.", "I don't know."], 0, "展示反思能力，用 I'd…"]
  ], keys: [
    ["Can you tell me about a time…?", "能讲一次……的经历吗？", "行为面试常见开头。"],
    ["My job was to…", "我的任务是……", ""],
    ["I listened without interrupting.", "我没打断地听", ""],
    ["And what was the result?", "结果怎样？", ""],
    ["What would you do differently?", "你会有什么不同做法？", ""]
  ]},
  // ---------------- u19 政府服务
  { u: "u19", tier: 2, title: "Centrelink 要补交材料", scene: "你收到 Centrelink 的信，说家庭补助申请缺材料，要在 14 天内提交。你打电话问清楚。", roles: { A: "工作人员", B: "你" }, lines: [
    ["B", "Hi, I got a letter saying I need to provide more documents for my Family Tax Benefit claim.", "你好，我收到信说家庭税务补助申请需要补交材料。"],
    ["A", "I can help with that. Can I confirm your name and date of birth?", "我可以帮您。请确认姓名和出生日期。"],
    ["B", "Wang Fang, the third of March, nineteen eighty-two.", "王芳，1982 年 3 月 3 日。"],
    ["A", "Thanks. We need proof of your income for the last financial year and your rental agreement.", "谢谢。我们需要您上一财年的收入证明和租房合同。"],
    ["B", "What counts as proof of income? I have payslips and my tax return.", "什么算收入证明？我有工资单和报税单。"],
    ["A", "Your tax return or notice of assessment is best.", "报税单或税务评估通知最好。"],
    ["B", "How do I send them? I'm not good with computers.", "怎么提交？我不太会用电脑。"],
    ["A", "You can upload photos through the Centrelink app, or bring copies to any service centre.", "可以用 Centrelink App 上传照片，或者拿复印件到任何服务中心。"],
    ["B", "I'll go to the service centre. What if I can't get them in fourteen days?", "我去服务中心。如果 14 天内准备不齐呢？"],
    ["A", "Call us before the due date and we can give you an extension.", "截止日期前打电话给我们，可以给您延期。"]
  ], quiz: [
    ["说明来电原因。", "How can I help?", ["I got a letter saying I need to provide more documents for my claim.", "Letter, what?", "I don't understand letter."], 0, "a letter saying… 一封信说……"],
    ["你不确定哪些材料算数。", "We need proof of income.", ["What counts as proof of income?", "I don't have.", "OK."], 0, "What counts as…? 什么算……？"],
    ["不会用电脑。", "You can upload them.", ["I'm not good with computers. Can I bring copies in?", "Computer no.", "Hard."], 0, "说明困难 + 问替代方式。"],
    ["担心来不及。", "You have fourteen days.", ["What if I can't get them in fourteen days?", "Too short!", "Fourteen what?"], 0, "What if…? 如果……怎么办？"]
  ], keys: [
    ["I need to provide more documents.", "我需要补交材料", ""],
    ["proof of income", "收入证明", ""],
    ["What counts as…?", "什么算……？", ""],
    ["I'm not good with computers.", "我不太会用电脑", ""],
    ["Can I get an extension?", "可以延期吗？", ""]
  ]},
  { u: "u19", tier: 3, title: "被要求还“多付的补助”，申请复核", scene: "Centrelink 说你去年多领了 2,400 元补助要还。你觉得计算有错（他们用了错误的收入），要申请复核和分期。", roles: { A: "工作人员", B: "你" }, lines: [
    ["B", "Hi, I've received a debt notice for two thousand four hundred dollars, and I don't think it's correct.", "你好，我收到一份 2,400 元的欠款通知，我认为不对。"],
    ["A", "I'm sorry to hear that. Can you tell me why you think it's wrong?", "很遗憾。能说说为什么您觉得不对吗？"],
    ["B", "The letter says my income was sixty-eight thousand, but my tax return shows fifty-two. I think my husband's income was added twice.", "信上说我收入 6.8 万，但报税单是 5.2 万。我觉得是把我丈夫的收入重复算了。"],
    ["A", "I can see your partner's income here as well. It does look like it might have been counted twice.", "我这里也看到您伴侣的收入，确实可能被算了两次。"],
    ["B", "Could you correct it, or do I need to request a formal review?", "你能直接改吗，还是我要申请正式复核？"],
    ["A", "I'll ask for an internal review. That means another officer will check the decision.", "我会申请内部复核，就是由另一位官员核查这个决定。"],
    ["B", "While that's happening, do I still have to start repaying?", "复核期间，我还要开始还钱吗？"],
    ["A", "You can ask to pause repayments until the review is finished. I'll put that request in for you.", "您可以要求复核结束前暂停还款，我帮您提交这个请求。"],
    ["B", "Thank you. And if it turns out I do owe some money, can I pay it off in instalments?", "谢谢。如果最后我确实欠一些钱，可以分期还吗？"],
    ["A", "Yes, we can set up a payment plan that you can afford.", "可以，我们能制定您负担得起的还款计划。"],
    ["B", "Great. Could you give me a reference number, and how long does a review usually take?", "好的。能给我一个参考号吗？复核一般要多久？"]
  ], quiz: [
    ["表明你不同意欠款。", "How can I help?", ["I've received a debt notice, and I don't think it's correct.", "I no pay!", "Debt? Why?"], 0, "冷静表明立场。"],
    ["拿出具体证据。", "Why do you think it's wrong?", ["The letter says $68,000, but my tax return shows $52,000.", "It's wrong, believe me.", "Too much."], 0, "用两个数字对比最清楚。"],
    ["复核期间担心要还钱。", "Another officer will check the decision.", ["While that's happening, do I still have to start repaying?", "OK.", "When finish?"], 0, "While that's happening 在此期间。"],
    ["如果真的欠钱。", "We'll pause the repayments.", ["If I do owe money, can I pay it off in instalments?", "I won't pay.", "Free?"], 0, "instalments 分期付款。"]
  ], keys: [
    ["a debt notice", "欠款通知", ""],
    ["I don't think it's correct.", "我认为不对", ""],
    ["It's been counted twice.", "被重复计算了", ""],
    ["request a formal review", "申请正式复核", ""],
    ["pay it off in instalments", "分期还清", ""]
  ]},
  // ---------------- u20 开车修车保险
  { u: "u20", tier: 2, title: "送修车：听懂技师的建议", scene: "你的车刹车有响声，送去修车厂。技师说除了刹车片还有别的问题，你要问清哪些必须修、哪些可以等。", roles: { A: "技师", B: "你" }, lines: [
    ["A", "We've had a look at your car. The brake pads are worn down, so they need replacing.", "我们检查了你的车。刹车片磨损了，需要换。"],
    ["B", "OK. How much will that be?", "好的。要多少钱？"],
    ["A", "About two eighty for the front pads. We also noticed the tyres are getting low and there's an oil leak.", "前刹车片大约 280。我们还发现轮胎快磨平了，还有个漏油。"],
    ["B", "Which of those are urgent, and which can wait?", "哪些是紧急的，哪些可以等？"],
    ["A", "The brakes are a safety issue, so do them today. The tyres have maybe two thousand kilometres left.", "刹车是安全问题，今天就要修。轮胎大概还能开两千公里。"],
    ["B", "And the oil leak?", "那漏油呢？"],
    ["A", "It's minor. Keep an eye on the oil level and we can fix it at your next service.", "很小。注意机油量，下次保养时再修。"],
    ["B", "OK, please just do the brakes today. Could you give me a written quote for the tyres?", "好，今天只修刹车。轮胎能给我一个书面报价吗？"],
    ["A", "Sure. The car will be ready by four o'clock.", "可以。车四点能好。"],
    ["B", "Great. Can you text me when it's done?", "好。修好了能发短信给我吗？"]
  ], quiz: [
    ["技师说了好几个问题，你想分清轻重。", "We also noticed the tyres and an oil leak.", ["Which of those are urgent, and which can wait?", "Fix all.", "Too much problem."], 0, "问清优先级，避免花冤枉钱。"],
    ["技师说刹车是安全问题。", "The brakes are a safety issue.", ["Please just do the brakes today.", "Brakes later.", "Safety what?"], 0, "safety issue 安全问题，要马上修。"],
    ["想比价。", "The tyres have 2,000 km left.", ["Could you give me a written quote for the tyres?", "Tyres free?", "OK, change now."], 0, "written quote 书面报价，可以比价。"],
    ["keep an eye on the oil level 的意思是？", "Keep an eye on the oil level.", ["注意观察机油量", "马上加机油", "不用管机油"], 0, "keep an eye on 留意。"]
  ], keys: [
    ["The brake pads are worn down.", "刹车片磨损了", ""],
    ["Which are urgent, and which can wait?", "哪些紧急，哪些可以等？", ""],
    ["It's a safety issue.", "这是安全问题", ""],
    ["Could you give me a written quote?", "能给我书面报价吗？", ""],
    ["at your next service", "下次保养时", "service 车辆保养。"]
  ]},
  { u: "u20", tier: 3, title: "车祸后打保险理赔电话", scene: "你停车时被后面的车追尾，对方承认是他的错。你打电话给保险公司报案，要说清经过、交换的信息和你的需求。", roles: { A: "保险公司", B: "你" }, lines: [
    ["A", "RACQ claims, this is Josh. How can I help?", "RACQ 理赔部，我是 Josh，有什么可以帮您？"],
    ["B", "Hi Josh. I'd like to make a claim. Someone drove into the back of my car this morning.", "你好 Josh。我想报案理赔。今天早上有人追尾了我的车。"],
    ["A", "I'm sorry to hear that. Is anyone hurt?", "很遗憾。有人受伤吗？"],
    ["B", "No, thankfully. I was stopped at a red light on Logan Road, and the other driver didn't brake in time.", "幸好没有。我在 Logan 路等红灯，对方没及时刹车。"],
    ["A", "Did you exchange details with the other driver?", "你们交换信息了吗？"],
    ["B", "Yes. I have his name, phone number, rego and his insurance company. He admitted it was his fault.", "交换了。我有他的姓名、电话、车牌和保险公司，他承认是他的错。"],
    ["A", "Good. Did you take any photos?", "很好。拍照了吗？"],
    ["B", "Yes, of both cars, the number plates and the intersection. Should I email them to you?", "拍了，两辆车、车牌和路口都拍了。要发邮件给你吗？"],
    ["A", "Yes, please. Since you weren't at fault, you shouldn't have to pay an excess.", "请发。既然不是您的责任，您应该不用付自付额。"],
    ["B", "That's good to hear. I need my car for work. Will I get a hire car while mine's being repaired?", "那太好了。我上班要用车，修车期间有代步车吗？"],
    ["A", "For not-at-fault claims, yes. I'll arrange it with the repairer.", "非责任方理赔有的，我和修理厂安排。"],
    ["B", "Thanks. What's my claim number, and what happens next?", "谢谢。我的理赔号是多少？接下来怎么办？"]
  ], quiz: [
    ["说明来电目的。", "How can I help?", ["I'd like to make a claim. Someone drove into the back of my car.", "Car accident, help.", "Car broken."], 0, "make a claim 报案理赔；drive into the back of 追尾。"],
    ["讲清经过，说明不是你的错。", "Is anyone hurt?", ["No. I was stopped at a red light, and the other driver didn't brake in time.", "No hurt, he is bad driver.", "I don't know."], 0, "客观描述事实。"],
    ["说明交换了哪些信息。", "Did you exchange details?", ["Yes, his name, phone number, rego and insurance company.", "Yes, name.", "No need."], 0, "rego 车牌/车辆登记（澳洲口语）。"],
    ["你需要代步车。", "You shouldn't have to pay an excess.", ["I need my car for work. Will I get a hire car?", "Good, bye.", "Excess what?"], 0, "excess 自付额；hire car 租用代步车。"]
  ], keys: [
    ["I'd like to make a claim.", "我想报案理赔", ""],
    ["Someone drove into the back of my car.", "有人追尾了我的车", ""],
    ["We exchanged details.", "我们交换了信息", ""],
    ["He admitted it was his fault.", "他承认是他的错", ""],
    ["Will I get a hire car?", "有代步车吗？", ""]
  ]},
  // ---------------- u21 看房和租房申请
  { u: "u21", tier: 2, title: "看房时问对问题", scene: "周六看房，中介很忙，人很多。你要抓紧时间问清房租、包含什么、问题和申请流程。", roles: { A: "中介", B: "你" }, lines: [
    ["B", "Hi, I'm interested in this place. Could I ask a few quick questions?", "你好，我对这套房子感兴趣，能问几个问题吗？"],
    ["A", "Go ahead, but I've only got a minute.", "问吧，不过我只有一分钟。"],
    ["B", "Is the rent five hundred and twenty a week, and does that include water?", "房租是每周 520 吗？含水费吗？"],
    ["A", "Yes, five twenty. Water usage is charged separately.", "对，520。用水另算。"],
    ["B", "I noticed some mould in the bathroom ceiling. Will that be fixed before we move in?", "我注意到浴室天花板有霉。入住前会处理吗？"],
    ["A", "I'll pass that on to the owner. It should be cleaned before the new lease starts.", "我会转告房东，新租约开始前应该会清理。"],
    ["B", "Are pets allowed? We have a small, quiet dog.", "能养宠物吗？我们有一只安静的小狗。"],
    ["A", "The owner will consider it. Just mention it in your application.", "房东会考虑，在申请里写上就行。"],
    ["B", "How do we apply, and when will you make a decision?", "怎么申请？什么时候出结果？"],
    ["A", "Apply online through the link on the listing. We'll decide by Wednesday.", "通过房源页面的链接在线申请，周三前决定。"]
  ], quiz: [
    ["中介很忙，你开门见山。", "(看房时)", ["Hi, I'm interested in this place. Could I ask a few quick questions?", "Hello, tell me everything.", "This house how much?"], 0, "a few quick questions 表示你会很快。"],
    ["问房租包含什么。", "Go ahead.", ["Does the rent include water?", "Water free?", "Money water?"], 0, "include 包含。"],
    ["发现问题，要求处理。", "Any other questions?", ["I noticed some mould in the bathroom. Will that be fixed before we move in?", "Bathroom dirty.", "Mould, no good."], 0, "入住前提出，以后少纠纷。"],
    ["问申请流程。", "The owner will consider pets.", ["How do we apply, and when will you make a decision?", "I want it now.", "OK."], 0, ""]
  ], keys: [
    ["Could I ask a few quick questions?", "能问几个问题吗？", ""],
    ["Does the rent include water?", "房租含水费吗？", ""],
    ["Will that be fixed before we move in?", "入住前会处理吗？", ""],
    ["Are pets allowed?", "能养宠物吗？", ""],
    ["When will you make a decision?", "什么时候出结果？", ""]
  ]},
  { u: "u21", tier: 3, title: "申请被拒后，争取下一套房", scene: "你连续被拒了三套房。这次你给中介打电话，问被拒的原因，并说明自己的优势，争取一套新房源。", roles: { A: "中介", B: "你" }, lines: [
    ["B", "Hi, it's Lin. I applied for the unit on King Street, but I was told it went to someone else.", "你好，我是林。我申请了 King 街的公寓，但被告知租给别人了。"],
    ["B", "Could I ask if there was anything in my application that I could improve?", "能问一下我的申请有什么需要改进的地方吗？"],
    ["A", "Your application was good. The owner chose someone who could move in sooner.", "您的申请不错。房东选了能更早入住的人。"],
    ["B", "I see. I'm actually flexible now. My current lease ends in two weeks, but I can break it early if needed.", "明白了。其实我现在时间很灵活，现在的租约两周后到期，需要的话也可以提前解约。"],
    ["A", "That's useful to know. We have a two-bedroom in Holland Park coming up next week.", "这个信息很有用。下周 Holland Park 有一套两居室要出租。"],
    ["B", "That would be great. I've been in my current place for four years and always paid on time. My agent can give a reference.", "太好了。我在现在的房子住了四年，一直按时交租，我的中介可以写推荐。"],
    ["A", "That helps a lot. Do you have proof of income?", "这很有帮助。您有收入证明吗？"],
    ["B", "Yes, my last three payslips and an employment letter. I could also offer to pay two weeks' rent in advance.", "有，最近三份工资单和雇主证明。我也可以预付两周房租。"],
    ["A", "OK. I'll send you the inspection time. If you like it, apply the same day.", "好的。我把看房时间发给您。喜欢的话当天就申请。"],
    ["B", "Will do. Could you let me know if the owner has any particular preferences, like no pets or a long lease?", "好的。能告诉我房东有什么特别偏好吗，比如不要宠物或长租约？"]
  ], quiz: [
    ["被拒后，想知道原因。", "It went to someone else.", ["Could I ask if there was anything in my application I could improve?", "Why not me?!", "Unfair."], 0, "虚心请教，中介更愿意帮你。"],
    ["说明自己的灵活性。", "The owner chose someone who could move in sooner.", ["I'm flexible now. I can break my lease early if needed.", "I move later.", "OK, sad."], 0, "针对被拒原因调整。"],
    ["说出你的优势。", "We have a two-bedroom coming up.", ["I've been in my current place for four years and always paid on time.", "I'm good person.", "I want it."], 0, "租房历史是最有力的优势。"],
    ["了解房东偏好。", "Apply the same day.", ["Could you let me know if the owner has any particular preferences?", "OK bye.", "Owner nice?"], 0, "提前知道偏好，申请更有针对性。"]
  ], keys: [
    ["Is there anything I could improve?", "有什么我能改进的吗？", ""],
    ["I'm flexible.", "我时间很灵活", ""],
    ["I've always paid on time.", "我一直按时交租", ""],
    ["My agent can give a reference.", "我的中介可以写推荐", ""],
    ["pay two weeks' rent in advance", "预付两周房租", ""]
  ]},
  // ---------------- u22 机场和旅行
  { u: "u22", tier: 2, title: "航班取消，改签", scene: "你回国的航班因天气取消，柜台前排长队。你要尽快改签，并问清住宿和餐食。", roles: { A: "地勤", B: "你" }, lines: [
    ["A", "Next, please. I'm sorry about the delay.", "下一位。很抱歉延误了。"],
    ["B", "Hi. My flight to Guangzhou has been cancelled. What are my options?", "你好。我去广州的航班取消了，我有什么选择？"],
    ["A", "The next available flight is tomorrow at ten forty am. Or there's one tonight via Singapore.", "最近的航班是明天上午 10:40。或者今晚经新加坡转机。"],
    ["B", "How long is the stopover in Singapore?", "在新加坡转机要停多久？"],
    ["A", "About seven hours. You'd arrive around the same time as the morning flight.", "大约七小时，到达时间和明早那班差不多。"],
    ["B", "Then I'll take tomorrow's direct flight, please. Will the airline provide accommodation tonight?", "那我坐明天的直飞。航空公司今晚提供住宿吗？"],
    ["A", "Since it's due to weather, we're not required to, but we can offer a discounted hotel rate.", "因为是天气原因，我们没有义务提供，但可以给您酒店优惠价。"],
    ["B", "I see. Is there a meal voucher at least?", "明白了。至少有餐券吗？"],
    ["A", "Yes, here's a twenty-dollar voucher for the food court.", "有，这是一张 20 元的美食广场餐券。"],
    ["B", "Thanks. Is my checked bag transferred automatically, or do I need to collect it?", "谢谢。我的托运行李会自动转过去，还是要我去取？"],
    ["A", "You'll need to collect it from carousel four.", "需要您到 4 号转盘取。"]
  ], quiz: [
    ["航班取消，问怎么办。", "Next, please.", ["My flight has been cancelled. What are my options?", "Why cancel?!", "Flight no."], 0, "What are my options? 很实用。"],
    ["比较两个方案。", "There's one tonight via Singapore.", ["How long is the stopover in Singapore?", "OK any.", "Singapore no."], 0, "stopover 中转停留。"],
    ["问住宿。", "I'll book you on tomorrow's flight.", ["Will the airline provide accommodation tonight?", "Where I sleep?", "Hotel free!"], 0, "provide accommodation 提供住宿。"],
    ["航空公司为什么不负责住宿？", "It's due to weather.", ["因为是天气原因，不是航空公司的责任", "因为酒店满了", "因为你买的是便宜票"], 0, "due to weather 由于天气。"]
  ], keys: [
    ["My flight has been cancelled.", "我的航班取消了", ""],
    ["What are my options?", "我有什么选择？", ""],
    ["How long is the stopover?", "转机要停多久？", ""],
    ["Will you provide accommodation?", "你们提供住宿吗？", ""],
    ["a meal voucher", "餐券", ""]
  ]},
  { u: "u22", tier: 3, title: "行李丢失，填报告并争取补偿", scene: "到达后你的托运行李没出来。你去行李服务台报失，要描述行李、留联系方式，并问清赔偿和临时用品报销。", roles: { A: "行李服务台", B: "你" }, lines: [
    ["B", "Hi, my suitcase didn't come out on the carousel. I was on the flight from Shanghai.", "你好，我的行李箱没从转盘上出来，我坐的是上海来的航班。"],
    ["A", "I'm sorry. Can I see your boarding pass and baggage tag?", "很抱歉。能看看您的登机牌和行李条吗？"],
    ["B", "Here you are. It's a large, dark blue hard-shell suitcase with a red ribbon on the handle.", "给你。是一个大号深蓝色硬壳箱，把手上系了红丝带。"],
    ["A", "Thanks. It looks like it was left in Shanghai. It should arrive on tomorrow's flight.", "谢谢。看起来是留在上海了，应该明天的航班到。"],
    ["B", "Will you deliver it to my home? I live about an hour from the airport.", "你们会送到我家吗？我住的地方离机场一个小时。"],
    ["A", "Yes, we deliver free of charge. Please fill in this form with your address and phone number.", "会的，免费送。请在表上填地址和电话。"],
    ["B", "My medicine and work clothes are in that bag. Can I buy essentials and be reimbursed?", "我的药和工作服在箱子里。我可以买必需品然后报销吗？"],
    ["A", "Yes, reasonable essentials up to one hundred and fifty dollars. Keep all your receipts.", "可以，合理的必需品最多 150 元，保留所有收据。"],
    ["B", "And if it's damaged or doesn't arrive at all?", "如果箱子损坏或者一直没到呢？"],
    ["A", "Then you can make a claim within twenty-one days. Here's your file reference.", "那您可以在 21 天内索赔。这是您的档案编号。"],
    ["B", "Thank you. I'll keep this reference. Is there a number I can call to track it?", "谢谢，我会保存好编号。有电话可以查进度吗？"]
  ], quiz: [
    ["报告行李没到。", "(行李服务台)", ["My suitcase didn't come out on the carousel. I was on the flight from Shanghai.", "Bag lost!", "Where my bag?"], 0, "说明航班信息。"],
    ["描述行李。", "What does it look like?", ["A large, dark blue hard-shell suitcase with a red ribbon on the handle.", "Blue bag.", "Normal suitcase."], 0, "大小、颜色、材质、特征。"],
    ["需要买临时用品。", "It should arrive tomorrow.", ["My medicine is in that bag. Can I buy essentials and be reimbursed?", "I need medicine now!", "OK."], 0, "reimbursed 报销。"],
    ["报销要注意什么？", "Keep all your receipts.", ["保留所有收据", "买什么都可以", "不用收据"], 0, "receipts 收据。"]
  ], keys: [
    ["My suitcase didn't come out.", "我的行李箱没出来", ""],
    ["a dark blue hard-shell suitcase", "深蓝色硬壳行李箱", ""],
    ["Can I be reimbursed?", "可以报销吗？", "reimburse 报销。"],
    ["Keep all your receipts.", "保留所有收据", ""],
    ["make a claim within 21 days", "21 天内索赔", ""]
  ]},
  // ---------------- u23 运动、海滩和周末
  { u: "u23", tier: 2, title: "报名社区运动队", scene: "你想让孩子和自己参加社区足球俱乐部，打电话问年龄组、费用、训练时间和装备。", roles: { A: "俱乐部", B: "你" }, lines: [
    ["B", "Hi, I'm calling about registration for the soccer club. My son is nine, and I'm interested in the adult social team too.", "你好，我想问足球俱乐部报名。我儿子九岁，我自己也想参加成人休闲队。"],
    ["A", "Great! Your son would be in the under-tens. Training is Tuesday and Thursday at four thirty.", "好啊！您儿子在十岁以下组，周二周四四点半训练。"],
    ["B", "And when are the games?", "比赛什么时候？"],
    ["A", "Saturday mornings. The season runs from April to August.", "周六上午。赛季从四月到八月。"],
    ["B", "How much are the fees?", "费用多少？"],
    ["A", "Two hundred and twenty for juniors, which includes the uniform. You might be able to use a FairPlay voucher.", "青少年 220，含队服。您可能可以用 FairPlay 体育券。"],
    ["B", "What's a FairPlay voucher?", "什么是 FairPlay 体育券？"],
    ["A", "It's a government voucher that takes up to one hundred and fifty dollars off kids' sport fees, if you have a concession card.", "是政府发的券，有优惠卡的话，孩子运动费最多减 150 元。"],
    ["B", "That's helpful, thanks. What does he need to bring?", "很有用，谢谢。他要带什么？"],
    ["A", "Boots, shin pads and a water bottle. And for the adult team, just turn up on Wednesday night for a run.", "球鞋、护腿板和水壶。成人队的话周三晚上直接来踢就行。"]
  ], quiz: [
    ["说明来电目的。", "(俱乐部接电话)", ["I'm calling about registration. My son is nine.", "Soccer, my son.", "I want soccer."], 0, "I'm calling about… 说明来意。"],
    ["under-tens 是什么意思？", "He'd be in the under-tens.", ["十岁以下组", "十人一队", "十号球衣"], 0, "under-10s 年龄组。"],
    ["你不知道某个词。", "You might be able to use a FairPlay voucher.", ["What's a FairPlay voucher?", "OK.", "Voucher no."], 0, "直接问 What's a…? 很正常。"],
    ["问装备。", "That's helpful.", ["What does he need to bring?", "Bring what?", "Need?"], 0, ""]
  ], keys: [
    ["I'm calling about registration.", "我打电话问报名的事", ""],
    ["the under-tens", "十岁以下组", ""],
    ["The season runs from April to August.", "赛季从四月到八月", ""],
    ["What's a…?", "……是什么？", ""],
    ["just turn up", "直接来就行", "turn up 出现、到场。"]
  ]},
  { u: "u23", tier: 3, title: "海滩上有人遇险", scene: "你在海滩上看到一个孩子被离岸流冲出去。你要马上找救生员，说清位置和情况。", roles: { A: "救生员", B: "你" }, lines: [
    ["B", "Excuse me! There's a kid in trouble out there, near the rocks, past the red and yellow flags!", "打扰一下！那边有个孩子遇险了，在礁石附近，红黄旗外面！"],
    ["A", "Where exactly? Point to them for me.", "具体在哪儿？指给我看。"],
    ["B", "There, about fifty metres out. Blue rash vest. He's waving his arm and going under.", "那里，大约五十米外。蓝色泳衣。他在挥手，人在往下沉。"],
    ["A", "Got it. Keep your eyes on him and keep pointing. Don't go in yourself.", "看到了。盯着他，一直指着，你自己别下水。"],
    ["A", "Rescue in progress, north of the flags, one child.", "（对讲机）正在救援，旗子北边，一名儿童。"],
    ["B", "His dad's over there. Should I get him?", "他爸爸在那边，要我去叫他吗？"],
    ["A", "Yes, bring him to the tower, and tell him we've got it under control.", "好，带他到瞭望塔，告诉他我们在处理。"],
    ["B", "Is the kid OK?", "孩子没事吧？"],
    ["A", "He's on the board now. He's breathing and talking. We'll check him over at the tower.", "他已经在救生板上了，有呼吸，能说话。我们在塔上给他检查。"],
    ["B", "Thank goodness. Why did he get pulled out so fast?", "谢天谢地。他怎么被冲得那么快？"],
    ["A", "That's a rip current. It's why you should always swim between the flags.", "那是离岸流。这就是为什么一定要在旗子之间游泳。"]
  ], quiz: [
    ["发现有人遇险，第一句话。", "(看到救生员)", ["There's a kid in trouble out there, near the rocks, past the flags!", "Help, help, help!", "Somebody water!"], 0, "in trouble 遇险；说出位置。"],
    ["描述被困者。", "Where exactly?", ["About fifty metres out. Blue rash vest. He's waving and going under.", "In the water.", "Small boy."], 0, "距离 + 衣服颜色 + 状态。"],
    ["救生员的指示是？", "Keep your eyes on him. Don't go in yourself.", ["一直盯着他，自己不要下水", "马上下水救人", "去打电话"], 0, "旁观者下水救人很危险。"],
    ["为什么要在旗子之间游泳？", "That's a rip current.", ["旗子之间是救生员看守的安全区域", "旗子之间水更暖", "旗子之间不能冲浪"], 0, "red and yellow flags 救生员巡逻区。"]
  ], keys: [
    ["There's a kid in trouble out there.", "那边有个孩子遇险了", ""],
    ["past the red and yellow flags", "在红黄旗外面", ""],
    ["He's going under.", "他在往下沉", ""],
    ["a rip current", "离岸流", "澳洲海滩最常见的危险。"],
    ["Always swim between the flags.", "一定要在旗子之间游泳", ""]
  ]},
  // ---------------- u24 节日和澳洲文化
  { u: "u24", tier: 2, title: "受邀参加澳洲朋友的圣诞午餐", scene: "同事邀请你全家去圣诞午餐。你要问带什么、着装和时间，还要礼貌说明饮食限制。", roles: { A: "同事 Kate", B: "你" }, lines: [
    ["A", "We're having a few people over for Christmas lunch. Would you and your family like to come?", "我们圣诞节请几个人来吃午饭，你和家人想来吗？"],
    ["B", "We'd love to! Thanks for thinking of us. What time should we come?", "很乐意！谢谢想着我们。我们几点到？"],
    ["A", "Around twelve. It's pretty casual, just a barbecue and a swim.", "十二点左右。很随意，就是烧烤加游泳。"],
    ["B", "Should we bring anything?", "我们需要带什么吗？"],
    ["A", "Maybe a salad or a dessert, and whatever you'd like to drink.", "带个沙拉或甜点吧，再带点你们想喝的。"],
    ["B", "Sure. I'll make some dumplings too, if that's OK. And just so you know, my husband doesn't eat pork.", "好的。可以的话我再做点饺子。顺便说一下，我丈夫不吃猪肉。"],
    ["A", "Thanks for letting me know. There'll be prawns, chicken and lamb, so plenty for him.", "谢谢告诉我。会有大虾、鸡肉和羊肉，他有很多可以吃。"],
    ["B", "Perfect. Should the kids bring their swimmers?", "太好了。孩子们要带泳衣吗？"],
    ["A", "Definitely, and sunscreen and hats. It's going to be thirty-four degrees.", "当然，还有防晒霜和帽子。那天 34 度。"],
    ["B", "Great. We're really looking forward to it.", "好的，我们非常期待。"]
  ], quiz: [
    ["接受邀请。", "Would you like to come?", ["We'd love to! Thanks for thinking of us.", "Yes, come.", "OK, maybe."], 0, "We'd love to + 感谢。"],
    ["问需要带什么。", "It's pretty casual.", ["Should we bring anything?", "Food free?", "What eat?"], 0, "澳洲聚会常会让客人带一道菜（bring a plate）。"],
    ["说明饮食限制。", "Maybe a salad or a dessert.", ["Just so you know, my husband doesn't eat pork.", "No pork!", "Pork bad."], 0, "Just so you know 顺便告诉你。"],
    ["swimmers 是什么？", "Should the kids bring their swimmers?", ["泳衣", "游泳的人", "拖鞋"], 0, "澳洲口语 swimmers / cossie / togs = 泳衣。"]
  ], keys: [
    ["We'd love to!", "很乐意！", ""],
    ["Thanks for thinking of us.", "谢谢想着我们", ""],
    ["Should we bring anything?", "我们需要带什么吗？", ""],
    ["Just so you know, …", "顺便告诉你……", ""],
    ["We're really looking forward to it.", "我们非常期待", ""]
  ]},
  { u: "u24", tier: 3, title: "向澳洲同事介绍春节", scene: "午休时同事问你春节怎么过。你要介绍习俗、解释背后的意义，还要回答他们的问题。", roles: { A: "同事", B: "你" }, lines: [
    ["A", "So, Lunar New Year is coming up. What do you usually do?", "农历新年快到了。你们一般怎么过？"],
    ["B", "It's the biggest festival of the year for us, a bit like Christmas here. The most important part is the family dinner on New Year's Eve.", "这是我们一年里最大的节日，有点像这里的圣诞节。最重要的是除夕的团圆饭。"],
    ["A", "What do you eat?", "吃什么？"],
    ["B", "In the north, people make dumplings because they look like old gold ingots, so they stand for wealth. We also have a whole fish.", "北方人包饺子，因为饺子像古代的金元宝，象征财富。我们还有一整条鱼。"],
    ["A", "Why a fish?", "为什么是鱼？"],
    ["B", "Because the word for fish sounds like the word for 'surplus'. It means you'll have more than enough next year.", "因为“鱼”和“余”同音，意思是来年有余。"],
    ["A", "That's clever. I've seen the red envelopes too. What are they for?", "很有意思。我也见过红包，那是做什么的？"],
    ["B", "Older people give them to children with money inside, for good luck. Red is a lucky colour.", "长辈给孩子装钱的红包，图个吉利。红色是吉祥的颜色。"],
    ["A", "Do people still do that if they live overseas?", "住在国外的人还这么做吗？"],
    ["B", "Yes, though these days a lot of people send them on their phones. Actually, you're welcome to join us at the Sunnybank festival this year.", "会的，不过现在很多人用手机发。其实，欢迎你今年来 Sunnybank 的庆典。"]
  ], quiz: [
    ["用对方熟悉的东西来类比。", "What do you usually do?", ["It's the biggest festival of the year for us, a bit like Christmas here.", "Chinese New Year is Chinese.", "Eat and eat."], 0, "a bit like… 拿对方熟悉的东西类比。"],
    ["解释习俗的意义。", "Why a fish?", ["Because the word for fish sounds like the word for 'surplus'.", "Fish is nice.", "Tradition."], 0, "sounds like 发音像。"],
    ["介绍红包。", "What are the red envelopes for?", ["Older people give them to children with money inside, for good luck.", "Money.", "Red is red."], 0, "for good luck 图吉利。"],
    ["邀请同事参加。", "Do people still do that overseas?", ["Yes. Actually, you're welcome to join us at the festival this year.", "Yes.", "Maybe no."], 0, "you're welcome to… 欢迎你……"]
  ], keys: [
    ["It's a bit like Christmas here.", "有点像这里的圣诞节", ""],
    ["They stand for wealth.", "它们象征财富", "stand for 代表。"],
    ["It sounds like the word for…", "它和……发音很像", ""],
    ["for good luck", "图个吉利", ""],
    ["You're welcome to join us.", "欢迎你加入我们", ""]
  ]}
]);
})(window);
