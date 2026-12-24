/* OzTalk 情景喜剧《6B 合租屋》（Flat 6B）——原创剧本。
   风格参考经典美剧情景喜剧：六个好朋友、合租公寓、楼下咖啡馆。角色、剧情、台词全部原创，不使用任何现有剧集的台词。
   故事发生在悉尼 Newtown，口语以澳洲英语为准。 */
(function (G) {
var LIB = G.LIB;
LIB.sitcom = {
  title: "6B 合租屋",
  titleEn: "Flat 6B",
  intro: "悉尼 Newtown 一栋老公寓的 6B 室，住着几个合租的朋友，楼下是他们天天泡着的咖啡馆 The Daily Grind。每一集都是一段完整的生活喜剧：搬家、约会、做饭翻车、找工作、吵架和好……你会扮演其中一个角色，把剧里的地道口语练到能脱口而出。",
  cast: [
    { name: "Mia", zh: "米娅", emoji: "☕", role: "楼下咖啡馆的咖啡师，一直想当作家，刚搬进 6B" },
    { name: "Jack", zh: "杰克", emoji: "🎭", role: "演员，至今只演过广告里的“路人甲”，自信爆棚" },
    { name: "Priya", zh: "普丽娅", emoji: "🩺", role: "医院护士，爱整理、爱列清单，是大家的“妈”" },
    { name: "Leo", zh: "利奥", emoji: "💻", role: "程序员，爱讲冷笑话，社交有点笨拙" },
    { name: "Sophie", zh: "苏菲", emoji: "🍳", role: "餐厅厨师，热情又冒失，总把事情搞砸一点点" },
    { name: "Dan", zh: "丹", emoji: "🔧", role: "电工，地道澳洲老哥，开一辆旧 ute，口头禅 no worries" }
  ],
  episodes: [
  // ------------------------------------------------------------ 1
  { id: "e1", title: "新室友搬进来", titleEn: "The New Flatmate", me: "Mia",
    scene: "米娅拖着两个大箱子搬进 6B。普丽娅已经给她列好了“合租守则”，杰克和利奥在沙发上抢遥控器。",
    lines: [
      ["Priya", "You must be Mia! Come in, come in. Make yourself at home.", "你一定是米娅吧！快进来。就当自己家。"],
      ["Mia", "Thanks! Sorry I'm late. The lift is out of order.", "谢谢！抱歉来晚了，电梯坏了。"],
      ["Jack", "Six floors with two suitcases? You're a legend.", "拎两个箱子爬六楼？你太牛了。"],
      ["Mia", "I'm completely out of breath. Is there any water?", "我快喘不上气了。有水吗？"],
      ["Leo", "Tap's over there. Fun fact: it's the only thing in this flat that works.", "水龙头在那边。冷知识：这是这屋里唯一好使的东西。"],
      ["Priya", "Ignore him. Okay, house rules. I made a list.", "别理他。好，合租规矩，我列了个清单。"],
      ["Mia", "A list? Wow, you're very organised.", "清单？哇，你真有条理。"],
      ["Priya", "Rule number one: label your food. Jack eats everything.", "第一条：吃的东西贴上名字。杰克什么都吃。"],
      ["Jack", "That's not fair. I only eat things that look lonely.", "这不公平。我只吃看起来很孤单的东西。"],
      ["Mia", "Got it. Label my food and hide the chocolate.", "明白。吃的贴名字，巧克力藏起来。"],
      ["Leo", "Rule number two: don't touch the thermostat. It's a long story.", "第二条：别碰温控器。说来话长。"],
      ["Mia", "Fair enough. Anything else I should know?", "行吧。还有什么我该知道的吗？"],
      ["Priya", "Rent's due on Fridays, and we do a group dinner every Sunday.", "周五交房租，每周日一起吃饭。"],
      ["Mia", "Sounds great. Count me in!", "听起来不错。算我一个！"]
    ],
    keys: [
      ["Make yourself at home.", "就当自己家，别客气。", "招呼客人或新室友的标准说法。"],
      ["out of order", "（机器）坏了，不能用", "电梯、ATM、售货机坏了都用 out of order。"],
      ["It's a long story.", "说来话长。", "不想细说或者故事很复杂时用。"],
      ["Fair enough.", "有道理／行吧。", "澳洲人超常用：接受对方的说法。"],
      ["Count me in!", "算我一个！", "反义：Count me out. 别算我。"]
    ],
    quiz: [
      ["Why was Mia late?", ["The lift was out of order, so she took the stairs.", "She got lost.", "She was buying coffee downstairs."], 0, "米娅为什么迟到？电梯坏了：The lift is out of order。"],
      ["What is Priya's first house rule?", ["Label your food.", "No loud talking.", "Clean the flat on Fridays."], 0, "第一条规矩：吃的贴名字。label = 贴标签。"],
      ["“Count me in!” 表示米娅……", ["愿意参加周日聚餐", "不想参加", "要算一下房租"], 0, "count me in = 算我一个。"]
    ] },
  // ------------------------------------------------------------ 2
  { id: "e2", title: "超复杂的咖啡", titleEn: "The Coffee Order", me: "Jack",
    scene: "楼下咖啡馆 The Daily Grind。杰克明天有试镜，紧张得点了一杯超级复杂的咖啡，米娅在柜台后面。",
    lines: [
      ["Mia", "Morning, Jack. The usual?", "早啊杰克。老样子？"],
      ["Jack", "Not today. Today I need something special. I've got an audition tomorrow.", "今天不行。今天得来点特别的，我明天有试镜。"],
      ["Mia", "Okay. What can I get you?", "好。要点什么？"],
      ["Jack", "A large oat latte, extra hot, half strength, with a little bit of cinnamon.", "一杯大杯燕麦拿铁，特别烫，一半浓度，加一点点肉桂。"],
      ["Mia", "Half strength? Aren't you trying to stay awake?", "一半浓度？你不是想提神吗？"],
      ["Jack", "I'm trying to stay calm. There's a difference.", "我是想保持冷静。这不一样。"],
      ["Dan", "Mate, just get a flat white like a normal person.", "兄弟，像正常人一样点杯馥芮白不行吗。"],
      ["Jack", "Actors aren't normal people, Dan. We're artists.", "演员不是正常人，丹。我们是艺术家。"],
      ["Mia", "That'll be six fifty, artist.", "六块五，艺术家。"],
      ["Jack", "Can I pay with my card? I'm a bit short on cash.", "能刷卡吗？我现金有点不够。"],
      ["Mia", "Sure. Tap whenever you're ready.", "可以。准备好就拍卡。"],
      ["Jack", "Wait, can you make it a small instead? I'm watching my budget.", "等等，能改成小杯吗？我在控制开销。"],
      ["Dan", "You're watching your budget with a half strength oat latte?", "你喝半浓度燕麦拿铁还说控制开销？"],
      ["Jack", "Don't judge me. It's been a long week.", "别评判我。这一周太累了。"]
    ],
    keys: [
      ["The usual?", "老样子？", "熟客点单时店员常这么问。"],
      ["What can I get you?", "要点什么？", "店员问点单。顾客可以答 Can I get a …?"],
      ["short on cash", "现金不够／手头紧", "be short on + 东西 = 缺……"],
      ["I'm watching my budget.", "我在控制开销。", "watch 在这里是“留意、控制”。"],
      ["Don't judge me.", "别评判我／别笑我。", "自嘲时常用，语气轻松。"]
    ],
    quiz: [
      ["Why does Jack want a special coffee today?", ["He's got an audition tomorrow and he's nervous.", "It's his birthday.", "He wants to buy Mia a coffee."], 0, "他明天有试镜：I've got an audition tomorrow。"],
      ["丹建议杰克点什么？", ["flat white", "oat latte", "long black"], 0, "Just get a flat white like a normal person."],
      ["“I'm a bit short on cash” 的意思是", ["现金有点不够", "钱包丢了", "不想付钱"], 0, "short on cash = 现金不够。"]
    ] },
  // ------------------------------------------------------------ 3
  { id: "e3", title: "被锁在门外", titleEn: "Locked Out", me: "Leo",
    scene: "早上七点，利奥只围着一条浴巾出门拿快递，门“咔哒”一声关上了。走廊里只有刚下夜班的普丽娅。",
    lines: [
      ["Priya", "Leo? Why are you standing in the hallway in a towel?", "利奥？你怎么围着浴巾站在走廊里？"],
      ["Leo", "Long story short, I'm locked out.", "长话短说，我被锁在外面了。"],
      ["Priya", "Where are your keys?", "你钥匙呢？"],
      ["Leo", "Inside, on the kitchen bench, next to my dignity.", "在里面，厨房台面上，跟我的尊严放在一起。"],
      ["Priya", "I just finished a night shift. I'm too tired for this.", "我刚下夜班，没力气管这事。"],
      ["Leo", "Please tell me you have a spare key.", "求你告诉我你有备用钥匙。"],
      ["Priya", "I do, but it's at my sister's place.", "有，但在我姐家。"],
      ["Leo", "Can you call the building manager for me? My phone is also inside.", "你能帮我给物业经理打个电话吗？我手机也在里面。"],
      ["Priya", "Fine. But you owe me a coffee.", "行。但你欠我一杯咖啡。"],
      ["Leo", "I owe you ten coffees. Thank you so much.", "我欠你十杯。太谢谢了。"],
      ["Priya", "He says he can come in about an hour.", "他说大概一小时后能来。"],
      ["Leo", "An hour? What am I supposed to do for an hour?", "一小时？我这一小时该干嘛？"],
      ["Priya", "Here, take my jacket. And try to look casual.", "给，穿我的外套。尽量显得自然点。"],
      ["Leo", "Casual. Right. I can do casual.", "自然。好的。我可以很自然。"]
    ],
    keys: [
      ["Long story short,", "长话短说，……", "跳过细节直接说结果。"],
      ["I'm locked out.", "我被锁在外面了。", "lock yourself out 把自己锁在门外。"],
      ["a spare key", "备用钥匙", "spare = 备用的，spare tyre 备胎。"],
      ["You owe me one.", "你欠我个人情。", "本集说 you owe me a coffee。回答：I owe you one."],
      ["What am I supposed to do?", "我该怎么办？", "be supposed to 本应该／该。"]
    ],
    quiz: [
      ["Where are Leo's keys?", ["Inside, on the kitchen bench", "With Priya", "At the parcel pick-up point"], 0, "钥匙在屋里厨房台面上：on the kitchen bench。"],
      ["Where is Priya's spare key?", ["At her sister's place", "Under the doormat", "With the building manager"], 0, "备用钥匙在她姐家：It's at my sister's place。"],
      ["When can the building manager come?", ["In about an hour", "Right now", "Tomorrow"], 0, "大约一小时后：in about an hour。"]
    ] },
  // ------------------------------------------------------------ 4
  { id: "e4", title: "相亲约会", titleEn: "The Blind Date", me: "Priya",
    scene: "苏菲给普丽娅安排了一次相亲。晚上回到家，大家围着普丽娅想听细节。",
    lines: [
      ["Sophie", "So? How did it go? Spill!", "怎么样？快说说！"],
      ["Priya", "Honestly? It was a disaster.", "说实话？简直是灾难。"],
      ["Jack", "Oh no. What happened?", "不会吧，怎么了？"],
      ["Priya", "First, he was forty minutes late. Then he talked about his ex the whole time.", "首先他迟到了四十分钟。然后整场都在讲他前任。"],
      ["Sophie", "Okay, that's a red flag.", "好吧，这是危险信号。"],
      ["Priya", "And when the bill came, he said he'd left his wallet at home.", "账单来了，他说钱包忘在家里了。"],
      ["Leo", "Classic. Did you split it?", "经典套路。你们 AA 了吗？"],
      ["Priya", "No. I paid for both of us. Can you believe it?", "没有，两个人都是我付的。你敢信？"],
      ["Sophie", "I'm so sorry. He seemed really nice on the phone.", "真对不起。电话里他看起来人挺好的。"],
      ["Priya", "It's not your fault. But next time, I'll find my own date.", "不怪你。不过下次我自己找约会对象。"],
      ["Dan", "Want me to have a word with him?", "要不要我去跟他聊聊？"],
      ["Priya", "No, thanks. I just want to forget the whole thing.", "不用了，谢谢。我只想把这事全忘了。"],
      ["Jack", "Ice cream and a movie?", "冰淇淋加电影？"],
      ["Priya", "Now you're talking.", "这还差不多。"]
    ],
    keys: [
      ["How did it go?", "进展怎么样？", "问约会、面试、考试结果都可以。"],
      ["Spill!", "快说！（八卦）", "spill the tea / spill the beans 说出秘密。"],
      ["a red flag", "危险信号", "约会、工作中让人警惕的迹象。"],
      ["It's not your fault.", "不怪你。", "安慰别人。"],
      ["Now you're talking.", "这还差不多／说到点子上了。", "对方提出你喜欢的主意时说。"]
    ],
    quiz: [
      ["How late was Priya's date?", ["Forty minutes", "Fourteen minutes", "Four hours"], 0, "forty（40）和 fourteen（14）要听清：重音不同，FORty / fourTEEN。"],
      ["结账时发生了什么？", ["对方说钱包忘带，普丽娅付了两人的钱", "两人 AA", "对方请客"], 0, "I paid for both of us."],
      ["“a red flag” 在这里是", ["危险信号", "红色旗子", "好兆头"], 0, "red flag = 让人警惕的信号。"]
    ] },
  // ------------------------------------------------------------ 5
  { id: "e5", title: "周日晚餐翻车", titleEn: "The Burnt Roast", me: "Sophie",
    scene: "轮到苏菲做周日晚餐。她做了烤羊腿，却一直在跟大家聊天，忘了看烤箱……",
    lines: [
      ["Dan", "What's that smell? Is something burning?", "什么味道？是不是什么烧着了？"],
      ["Sophie", "Oh no, the lamb! I totally forgot about it!", "糟了，羊肉！我完全忘了！"],
      ["Priya", "Open the window before the smoke alarm goes off.", "快开窗，别让烟雾报警器响了。"],
      ["Sophie", "It's not that bad. It's just a little crispy.", "没那么糟。就是有点脆。"],
      ["Leo", "Sophie, it's black. It looks like a piece of coal.", "苏菲，它是黑的。看着像一块煤。"],
      ["Sophie", "I'm a professional chef. This has never happened before.", "我可是专业厨师。以前从没出过这种事。"],
      ["Jack", "Don't worry. The potatoes look amazing.", "别担心，土豆看起来很棒。"],
      ["Sophie", "Thanks, Jack. That's the nicest thing you've ever said.", "谢谢杰克，这是你说过最好听的话。"],
      ["Mia", "Why don't we just order pizza? My shout.", "要不叫披萨吧？我请。"],
      ["Sophie", "No way. I'm not giving up. I can save this.", "不行。我不放弃，我能救回来。"],
      ["Dan", "How are you going to save it?", "你打算怎么救？"],
      ["Sophie", "Lots of gravy. Gravy fixes everything.", "多浇肉汁。肉汁能解决一切。"],
      ["Priya", "Okay. But if the alarm goes off, we're ordering pizza.", "行。但要是警报响了，我们就叫披萨。"],
      ["Sophie", "Deal.", "成交。"]
    ],
    keys: [
      ["Is something burning?", "是不是什么烧着了？", "闻到焦味时说。"],
      ["go off", "（警报、闹钟）响起", "The alarm went off at six. 闹钟六点响了。"],
      ["My shout.", "我请客。", "澳洲说法：It's my shout / Your shout next time."],
      ["No way.", "不行／绝不。", "也可以表示惊讶：不会吧！"],
      ["Deal.", "成交／就这么定了。", "It's a deal."]
    ],
    quiz: [
      ["What happened to the lamb?", ["It got burnt.", "It wasn't cooked.", "It fell on the floor."], 0, "羊肉烤焦了：It's black. It looks like a piece of coal。"],
      ["“My shout” 的意思是", ["我请客", "我来喊", "我来做饭"], 0, "澳洲口语：my shout = 我请客。"],
      ["How does Sophie plan to save the lamb?", ["With lots of gravy", "By cooking a new one", "By ordering pizza"], 0, "多浇肉汁：Lots of gravy. Gravy fixes everything。"]
    ] },
  // ------------------------------------------------------------ 6
  { id: "e6", title: "借车风波", titleEn: "Borrowing the Ute", me: "Dan",
    scene: "杰克想借丹的旧 ute 去拉一张二手沙发。丹很宝贝这辆车。",
    lines: [
      ["Jack", "Dan, buddy, can I ask you a favour?", "丹，兄弟，能帮我个忙吗？"],
      ["Dan", "Depends. What do you need?", "看情况。你要干嘛？"],
      ["Jack", "Can I borrow your ute on Saturday? I bought a couch online.", "周六能借你的 ute 吗？我网上买了个沙发。"],
      ["Dan", "My ute? She's twenty years old. She's got feelings.", "我的 ute？它都二十岁了，它有感情的。"],
      ["Jack", "I'll be really careful. I promise.", "我会特别小心，我保证。"],
      ["Dan", "Have you ever driven a manual?", "你开过手动挡吗？"],
      ["Jack", "Sort of. In a video game.", "算是吧。在游戏里。"],
      ["Dan", "Yeah, nah. I'll drive. You can do the heavy lifting.", "那算了。我来开，你负责搬重的。"],
      ["Jack", "Deal. The couch is in Parramatta.", "成交。沙发在 Parramatta。"],
      ["Dan", "Parramatta? On a Saturday? The traffic will be a nightmare.", "Parramatta？周六？交通会堵成噩梦。"],
      ["Jack", "I'll buy you lunch. And petrol.", "我请你吃午饭，再加油钱。"],
      ["Dan", "Now we're talking. What time?", "这还差不多。几点？"],
      ["Jack", "Early. Like seven?", "早点，七点？"],
      ["Dan", "Seven? Mate, it's the weekend. Make it nine.", "七点？兄弟，这是周末。九点吧。"]
    ],
    keys: [
      ["Can I ask you a favour?", "能帮我个忙吗？", "也说 Can you do me a favour?"],
      ["Depends.", "看情况。", "It depends. 回答不确定的请求。"],
      ["Yeah, nah.", "那算了／不行。", "超澳洲的说法，意思是 no（先礼貌附和再拒绝）。"],
      ["do the heavy lifting", "干重活", "也比喻承担最难的部分。"],
      ["Make it nine.", "改成九点吧。", "make it + 时间/数量 = 定成……"]
    ],
    quiz: [
      ["Why does Jack want to borrow Dan's ute?", ["To pick up a couch he bought online", "To pick someone up from the airport", "To go to the beach"], 0, "去拉网上买的沙发：I bought a couch online。"],
      ["“Yeah, nah” 在澳洲英语里的意思是", ["不行／算了", "可以", "也许"], 0, "Yeah, nah = no。"],
      ["What time do they agree to leave?", ["Nine", "Seven", "Midday"], 0, "Make it nine. 改成九点。"]
    ] },
  // ------------------------------------------------------------ 7
  { id: "e7", title: "试镜前夜", titleEn: "The Audition", me: "Mia",
    scene: "杰克终于拿到一个电视剧小角色的试镜机会，拉着米娅帮他对台词，却越来越紧张。",
    lines: [
      ["Jack", "Mia, can you help me run my lines? The audition is tomorrow.", "米娅，能帮我对一下台词吗？试镜就在明天。"],
      ["Mia", "Sure. What's the role?", "当然。什么角色？"],
      ["Jack", "A doctor. I only have one line, but it's a big one.", "医生。我只有一句台词，但很重要。"],
      ["Mia", "Okay, I'm all ears. Go for it.", "好，我洗耳恭听。来吧。"],
      ["Jack", "The patient is stable, but we're not out of the woods yet.", "病人情况稳定，但还没脱离危险。"],
      ["Mia", "That was really good! Very convincing.", "很好啊！很有说服力。"],
      ["Jack", "Really? You're not just saying that?", "真的？你不是安慰我吧？"],
      ["Mia", "No, I mean it. Maybe slow down a little.", "不是，我是认真的。也许稍微慢一点。"],
      ["Jack", "What if I forget the line? What if I freeze?", "要是我忘词了呢？要是我僵住了呢？"],
      ["Mia", "Take a deep breath. You've practised this a hundred times.", "深呼吸。你已经练了一百遍了。"],
      ["Jack", "A hundred and twelve, actually.", "其实是一百一十二遍。"],
      ["Mia", "See? You've got this. Just be yourself.", "看吧？你没问题的。做你自己就好。"],
      ["Jack", "Thanks, Mia. I owe you one.", "谢谢米娅，我欠你个人情。"],
      ["Mia", "Break a leg tomorrow!", "明天祝你好运！"]
    ],
    keys: [
      ["I'm all ears.", "我洗耳恭听。", "表示认真听对方说。"],
      ["not out of the woods yet", "还没脱离危险／还没度过难关", "out of the woods 脱离困境。"],
      ["You're not just saying that?", "你不是随口安慰我吧？", "回答：No, I mean it. 我是认真的。"],
      ["You've got this.", "你没问题的。", "给人打气的常用语。"],
      ["Break a leg!", "祝你好运！（演出前）", "演员之间的传统祝福，不是真的摔断腿。"]
    ],
    quiz: [
      ["What role is Jack auditioning for?", ["A doctor", "A police officer", "A chef"], 0, "医生：A doctor。"],
      ["What advice does Mia give Jack?", ["Slow down a little.", "Speak louder.", "Change the line."], 0, "稍微慢一点：Maybe slow down a little。"],
      ["“Break a leg!” 是什么意思？", ["祝演出顺利", "小心摔倒", "快点离开"], 0, "演出前的祝福语。"]
    ] },
  // ------------------------------------------------------------ 8
  { id: "e8", title: "吵闹的邻居", titleEn: "The Noisy Neighbour", me: "Priya",
    scene: "凌晨一点，楼上 7B 的新邻居在开派对，音乐震天响。第二天一早普丽娅还要上班。",
    lines: [
      ["Leo", "It's one in the morning. Is that a drum kit?", "凌晨一点了。那是架子鼓吗？"],
      ["Priya", "I start work at seven. I can't take this anymore.", "我七点要上班，我受不了了。"],
      ["Leo", "Should we call the council?", "要不要打电话给市政？"],
      ["Priya", "Let's try talking to them first. Come with me.", "先试试跟他们谈谈。跟我来。"],
      ["Neighbour", "Hey! Come in, the party's just getting started!", "嘿！进来吧，派对才刚开始！"],
      ["Priya", "Hi. Sorry to bother you, but could you keep it down a bit?", "你好，抱歉打扰，能小点声吗？"],
      ["Neighbour", "Oh, is it too loud? We just moved in. We're celebrating.", "哦，太吵了吗？我们刚搬来，在庆祝。"],
      ["Priya", "Congratulations. But some of us have to work early.", "恭喜。但我们有人得早起上班。"],
      ["Neighbour", "My bad. We'll turn it down. Sorry about that.", "我的错。我们调小点，抱歉。"],
      ["Priya", "Thanks. I really appreciate it.", "谢谢，真的很感激。"],
      ["Neighbour", "Hey, why don't you come over next Saturday? We'll start earlier.", "嘿，下周六过来玩吧？我们早点开始。"],
      ["Priya", "That sounds lovely. We'll bring dessert.", "听起来不错。我们带甜点来。"],
      ["Leo", "That went well. You're a natural.", "很顺利嘛。你天生会处理这种事。"],
      ["Priya", "Being polite works. Most of the time.", "礼貌管用。大多数时候。"]
    ],
    keys: [
      ["I can't take this anymore.", "我受不了了。", "take 在这里是“忍受”。"],
      ["Sorry to bother you, but…", "抱歉打扰，但是……", "礼貌提出请求的开头。"],
      ["keep it down", "小声点", "Could you keep it down a bit? 礼貌说法。"],
      ["My bad.", "我的错。", "口语，承认小错误。"],
      ["I really appreciate it.", "真的很感激。", "比 thanks 更正式真诚。"]
    ],
    quiz: [
      ["Why is Priya upset about the noise?", ["She starts work at seven.", "She has an exam.", "She's waiting for a phone call."], 0, "她七点要上班：I start work at seven。"],
      ["What does Priya do first?", ["She goes and talks to the neighbours.", "She calls the police.", "She calls the council."], 0, "先去跟邻居谈：Let's try talking to them first。"],
      ["What do the neighbours do in the end?", ["They apologise, turn the music down and invite them over.", "They ignore them.", "They keep the music loud."], 0, "邻居道歉、调小音乐，还邀请他们下周来玩：My bad. We'll turn it down。"]
    ] },
  // ------------------------------------------------------------ 9
  { id: "e9", title: "神秘圣诞老人", titleEn: "Secret Santa", me: "Leo",
    scene: "圣诞节前，大家玩 Secret Santa 抽签送礼物，上限二十块。利奥抽到了丹，却完全不知道送什么。",
    lines: [
      ["Leo", "Priya, I need help. I got Dan for Secret Santa.", "普丽娅，救命。我 Secret Santa 抽到了丹。"],
      ["Priya", "That's easy. He loves fishing, footy, and his ute.", "这还不简单。他喜欢钓鱼、看球和他的 ute。"],
      ["Leo", "I don't know anything about fishing or footy.", "我对钓鱼和球赛一窍不通。"],
      ["Priya", "What about something for the ute? Like a phone holder?", "给车买点东西呢？比如手机支架？"],
      ["Leo", "That's actually a great idea. What's the limit again?", "这主意真不错。金额上限是多少来着？"],
      ["Priya", "Twenty dollars. Don't go over.", "二十块，别超。"],
      ["Leo", "What if I make him something? Like an app?", "要不我给他做个东西？比如做个 app？"],
      ["Priya", "Leo, he still uses his phone as a torch. Keep it simple.", "利奥，他手机还只拿来当手电筒用。简单点。"],
      ["Leo", "Fair point. Phone holder it is.", "有道理。就手机支架了。"],
      ["Dan", "What are you two whispering about?", "你们俩嘀咕什么呢？"],
      ["Leo", "Nothing! We're talking about… the weather.", "没什么！我们在聊……天气。"],
      ["Dan", "Right. It's thirty five degrees. Not much to talk about.", "好吧。今天三十五度，没什么好聊的。"],
      ["Priya", "Smooth, Leo. Very smooth.", "利奥，真圆滑。非常圆滑。"],
      ["Leo", "I panicked. I'm a terrible liar.", "我慌了。我太不会撒谎了。"]
    ],
    keys: [
      ["What's the limit again?", "上限是多少来着？", "again 放句尾：再问一次忘了的信息。"],
      ["Don't go over.", "别超过。", "go over budget 超预算。"],
      ["Keep it simple.", "简单点就好。", "别搞太复杂。"],
      ["Fair point.", "有道理。", "接受对方观点，类似 fair enough。"],
      ["I'm a terrible liar.", "我太不会撒谎了。", "terrible at… 很不擅长……"]
    ],
    quiz: [
      ["What's the limit for the Secret Santa gift?", ["Twenty dollars", "Fifty dollars", "There's no limit"], 0, "上限二十块：Twenty dollars. Don't go over。"],
      ["利奥最后决定送什么？", ["车用手机支架", "一个 app", "钓鱼竿"], 0, "Phone holder it is."],
      ["When Dan asks what they're talking about, what does Leo say?", ["The weather", "The present", "Work"], 0, "利奥说在聊天气，其实是撒谎：We're talking about… the weather。"]
    ] },
  // ------------------------------------------------------------ 10
  { id: "e10", title: "我们得谈谈", titleEn: "We Need to Talk", me: "Jack",
    scene: "杰克的女朋友发来一条短信：“We need to talk.” 杰克以为要被分手了，整个下午都在客厅里转圈。",
    lines: [
      ["Jack", "She texted me. We need to talk. Full stop. No emoji.", "她给我发短信：我们得谈谈。句号，没表情。"],
      ["Sophie", "Okay, don't jump to conclusions.", "好，别急着下结论。"],
      ["Jack", "No emoji means it's serious. Everyone knows that.", "没表情就说明很严重，大家都知道。"],
      ["Mia", "Maybe she just wants to talk about dinner plans.", "也许她只是想聊晚饭吃什么。"],
      ["Jack", "Nobody says we need to talk about dinner plans.", "没人会说“我们得谈谈晚饭”。"],
      ["Sophie", "Why don't you just call her and ask?", "你干嘛不直接打给她问问？"],
      ["Jack", "What if she breaks up with me on the phone?", "要是她在电话里跟我分手呢？"],
      ["Mia", "Then at least you'll know. Go on, call her.", "那至少你知道了。去吧，打给她。"],
      ["Jack", "Hi, it's me. You wanted to talk? Okay. Okay. Really?", "嗨，是我。你想谈谈？好的。好的。真的吗？"],
      ["Sophie", "Well? What did she say?", "怎么样？她说什么了？"],
      ["Jack", "She wants me to meet her parents.", "她想让我见她爸妈。"],
      ["Mia", "See? That's good news!", "看吧？这是好消息！"],
      ["Jack", "Good news? That's even scarier!", "好消息？这更吓人了！"],
      ["Sophie", "You'll be fine. Just don't tell them you're an actor.", "你会没事的。只是别告诉他们你是演员。"]
    ],
    keys: [
      ["We need to talk.", "我们得谈谈。", "严肃谈话的开场白，常让人紧张。"],
      ["Don't jump to conclusions.", "别急着下结论。", "jump to conclusions 妄下结论。"],
      ["Why don't you just…?", "你干嘛不直接……？", "给建议的语气。"],
      ["at least", "至少", "Then at least you'll know."],
      ["You'll be fine.", "你会没事的。", "安慰和鼓励。"]
    ],
    quiz: [
      ["Why is Jack nervous?", ["His girlfriend texted \"We need to talk\" and he thinks she'll break up with him.", "He lost his job.", "He forgot a date."], 0, "女朋友发短信“我们得谈谈”，他以为要分手。"],
      ["What did his girlfriend really want to talk about?", ["She wants him to meet her parents.", "She wants to break up.", "She wants to change their dinner plans."], 0, "她想让杰克见她父母：She wants me to meet her parents。"],
      ["“Don't jump to conclusions” 的意思是", ["别急着下结论", "别跳来跳去", "别结束谈话"], 0, "jump to conclusions = 妄下结论。"]
    ] },
  // ------------------------------------------------------------ 11
  { id: "e11", title: "面试", titleEn: "The Interview", me: "Mia",
    scene: "米娅申请了一家杂志社的初级编辑工作。面试前一晚，普丽娅扮演面试官帮她模拟。",
    lines: [
      ["Priya", "Okay, I'm the interviewer. Tell me a little bit about yourself.", "好，我是面试官。简单介绍一下你自己。"],
      ["Mia", "I'm a barista, but I've been writing short stories for five years.", "我是咖啡师，但我写短篇小说已经五年了。"],
      ["Priya", "Good. Why do you want this job?", "不错。你为什么想要这份工作？"],
      ["Mia", "I love telling stories, and I want to learn from experienced editors.", "我热爱讲故事，也想向有经验的编辑学习。"],
      ["Priya", "What's your biggest weakness?", "你最大的缺点是什么？"],
      ["Mia", "I can be a bit of a perfectionist. I'm working on it.", "我有点完美主义，我在改。"],
      ["Priya", "Everyone says that. Give me a real one.", "人人都这么说。说个真的。"],
      ["Mia", "Okay. I'm not great with deadlines, so I use a planner now.", "好吧。我不太擅长赶截止日期，所以现在用计划本。"],
      ["Priya", "Much better. Honest, and you showed how you're improving.", "好多了。诚实，还说明了你怎么改进。"],
      ["Mia", "Do you think I should ask them any questions?", "你觉得我该问他们问题吗？"],
      ["Priya", "Definitely. Ask what a typical day looks like.", "当然。问问一天的工作通常是什么样。"],
      ["Mia", "What does a typical day look like for this role?", "这个职位一天的工作通常是什么样的？"],
      ["Priya", "Perfect. You're going to nail it.", "完美。你一定能拿下。"],
      ["Mia", "Fingers crossed!", "希望好运！"]
    ],
    keys: [
      ["Tell me a little bit about yourself.", "简单介绍一下你自己。", "面试第一题，准备 30 秒的回答。"],
      ["I'm working on it.", "我正在改进。", "承认问题并表示在努力。"],
      ["I'm not great with…", "我不太擅长……", "比 I'm bad at… 更委婉。"],
      ["a typical day", "通常的一天", "面试时可以问：What does a typical day look like?"],
      ["nail it", "搞定／完美完成", "You're going to nail it! 你一定能行！"],
      ["Fingers crossed!", "祈祷好运！", "可以真的交叉手指。"]
    ],
    quiz: [
      ["What job is Mia applying for?", ["A junior editor at a magazine", "A café manager", "A nurse"], 0, "杂志社初级编辑：junior editor。"],
      ["Why is Mia's second answer about her weakness better?", ["It's honest and shows how she's improving.", "It sounds like a strength.", "It's shorter."], 0, "诚实，并说明了怎么改进：Honest, and you showed how you're improving。"],
      ["What does Priya suggest Mia ask at the end of the interview?", ["What a typical day looks like in the role", "How much the pay is", "When she can take holidays"], 0, "问这个职位一天的工作是什么样：What does a typical day look like?"]
    ] },
  // ------------------------------------------------------------ 12
  { id: "e12", title: "要搬走了？", titleEn: "Moving Out?", me: "Dan",
    scene: "季终集。房东要涨房租，大家坐在客厅里讨论：是付更多钱，还是各自搬走？",
    lines: [
      ["Priya", "The landlord wants to put the rent up by fifty dollars a week.", "房东要把房租每周涨五十块。"],
      ["Jack", "Fifty? I can barely afford it now.", "五十？我现在都快付不起了。"],
      ["Dan", "Hang on. Let's not panic. Let's look at our options.", "等等，先别慌，看看我们有什么选择。"],
      ["Leo", "Option one: we pay. Option two: we move. Option three: we cry.", "选择一：付钱。选择二：搬走。选择三：哭。"],
      ["Dan", "What if we offer to sign a longer lease? Landlords love that.", "要是我们提出签更长的租约呢？房东都喜欢这个。"],
      ["Priya", "That's not a bad idea. We could ask for a smaller increase.", "这主意不错。我们可以争取少涨一点。"],
      ["Dan", "And I can fix the broken stuff myself. That saves him money.", "而且坏的东西我自己能修，帮他省钱。"],
      ["Mia", "You'd do that for us?", "你愿意为我们这么做？"],
      ["Dan", "Of course. You lot are like family.", "当然。你们就像我的家人。"],
      ["Sophie", "Okay, I'm not crying. You're crying.", "好吧，我没哭，是你在哭。"],
      ["Priya", "So, who's going to call him?", "那谁去给他打电话？"],
      ["Dan", "Leave it to me. I'll give him a ring tomorrow.", "交给我。我明天给他打电话。"],
      ["Leo", "And if it doesn't work, I still like option three.", "要是不成，我还是选第三个。"],
      ["Dan", "No worries. We'll sort it out together.", "没事。我们一起把它搞定。"]
    ],
    keys: [
      ["put the rent up", "涨房租", "put up = 提高（价格）。"],
      ["I can barely afford it.", "我快负担不起了。", "barely = 勉强、几乎不。"],
      ["Let's look at our options.", "看看我们有哪些选择。", "冷静分析问题的说法。"],
      ["a lease", "租约", "sign a lease 签租约；break a lease 提前退租。"],
      ["Leave it to me.", "交给我吧。", "主动承担任务。"],
      ["give someone a ring", "给某人打电话", "澳洲／英式口语，= call someone。"]
    ],
    quiz: [
      ["What does the landlord want to do?", ["Put the rent up by fifty dollars a week", "Sell the flat", "Make them move out straight away"], 0, "房东要每周涨五十块房租：put the rent up。"],
      ["What's Dan's idea?", ["Offer to sign a longer lease and fix things themselves", "Everyone moves out", "Stop paying rent"], 0, "签更长的租约，并自己维修：sign a longer lease + fix the broken stuff。"],
      ["“I'll give him a ring” 的意思是", ["我会给他打电话", "我会送他戒指", "我会去敲门"], 0, "give someone a ring = 打电话。"]
    ] }
  ]
};
})(window);
