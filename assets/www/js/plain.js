/* OzTalk：单词都认识、合在一起却听不懂的对白句。
   来源：英语影视和日常对白里常见的说法，都是简短的通用表达，例句和讲解原创；不标片名，不用影片画面或原声。
   格式：英文|音标（留空）|真正的意思|小对话|小对话中文|字面意思 vs 真正意思 */
(function (G) {
var LIB = G.LIB;
var TIP = "这些句子每个单词都认识，合在一起意思却不一样。\n别逐词翻译，整句记：先听两遍，再跟读两遍，最后看中文默说一遍。\n每句下面的小对话告诉你什么时候说；“字面 vs 真正意思”帮你记住它为什么这么说。";
LIB.plain = [
  { id: "p-love", kind: "chunk", plain: true, tip: TIP, name: "感情和关心", icon: "💞", sub: "Always have, always will…", items: [
    "Always have, always will.||一直都是，永远都会是。（一直爱你，始终如一）|“Do you still love me?” “Always have, always will.”|“你还爱我吗？”“一直爱，永远爱。”|是 I always have (loved you), and I always will 的省略。只说助动词，后面的动词承接上文。",
    "I've got your back.||我挺你，有我在。|“I'm nervous about the meeting.” “Don't worry, I've got your back.”|“我对这个会很紧张。”“别担心，有我撑你。”|字面是“我拿着你的背”，意思是在背后支持、保护你。",
    "You had me at hello.||你一开口我就被你打动了。|“I had a whole speech ready.” “You had me at hello.”|“我准备了一大段话。”“你一说你好我就被你打动了。”|had me = 把我拿下了。用于表示对方一开始就说服了你。",
    "I'm all yours.||我现在全听你的／我有空了。|“Got a minute?” “Sure, I'm all yours.”|“有空吗？”“当然，我现在有空，你说。”|不是“我完全属于你”的表白，日常多指“我现在有空，专心听你说”。",
    "Take care of yourself.||照顾好自己。|“I'm off to the airport.” “Take care of yourself.”|“我去机场了。”“照顾好自己。”|道别时的关心，比 Bye 更暖。",
    "I'm here for you.||我在，你有我。|“I don't know what to do.” “I'm here for you.”|“我不知道该怎么办。”“有我在。”|安慰正在难过的人。",
    "Don't be a stranger.||常联系啊，别生分。|“It was great to see you.” “You too. Don't be a stranger.”|“见到你真好。”“我也是，常联系啊。”|字面“别当陌生人”，意思是以后多来往。",
    "You mean the world to me.||你对我来说就是一切。|“You mean the world to me, Mum.”|“妈妈，你对我太重要了。”|mean 在这里是“对……重要”。",
    "I'll be right here.||我就在这儿等你。|“I'll be back in a minute.” “I'll be right here.”|“我马上回来。”“我就在这等你。”|right 加强语气：就在这里。",
    "It's not you, it's me.||不是你的问题，是我的问题。|“Did I do something wrong?” “It's not you, it's me.”|“我做错什么了吗？”“不是你的问题，是我自己。”|分手或拒绝时的委婉说法，常被拿来开玩笑。",
    "We'll always have the memories.||我们永远有这些回忆。|“Whatever happens, we'll always have the memories.”|“不管发生什么，我们永远有这些回忆。”|字面就是“我们会一直拥有回忆”，电影里常在分别时说，意思是“分开了，美好的过去也不会消失”。",
    "You're the reason I'm still here.||是你让我坚持到现在。|“Thanks for everything.” “You're the reason I'm still here.”|“谢谢你做的一切。”“是你让我撑到今天。”|不是“你是我还在这里的原因”那么字面，是“没有你我早就放弃了”。",
    "Say it again.||再说一遍（我想再听一次）。|“I'm proud of you.” “Say it again.”|“我为你骄傲。”“再说一遍。”|不一定是没听清，常常是“这话我爱听”。",
    "I owe you big time.||我欠你一个大人情。|“I covered your shift.” “Thanks, I owe you big time.”|“我替你上了班。”“谢谢，我欠你个大人情。”|big time = 非常、大大地。",
    "You're one of a kind.||你是独一无二的。|“Who else would drive two hours to help me move?” “You're one of a kind.”|“谁会开两个小时车来帮我搬家？”“你真是独一无二。”|夸人特别好、特别难得。"
  ], drill: [
    ["“Do you still love me?” “Always have, always will.” What does the answer mean?", ["I've always loved you and I always will.", "I always have time for you.", "I will always have money."], 0, "省略了 loved you：I always have (loved you), and I always will (love you)."],
    ["Your friend says “I've got your back.” What do they mean?", ["They will support you.", "They are holding your back.", "They have hurt their back."], 0, "got your back = 支持你、护着你。"],
    ["Your colleague asks for a minute. You say “I'm all yours.” What do you mean?", ["I'm free to listen now.", "I belong to you.", "I'm leaving now."], 0, "I'm all yours = 我现在有空，全听你的。"]
  ]},
  { id: "p-talk", kind: "chunk", plain: true, tip: TIP, name: "聊天里的“话里有话”", icon: "💬", sub: "Tell me about it、You don't say…", items: [
    "Tell me about it.||可不是嘛！（我太懂了）|“The traffic was terrible today.” “Tell me about it.”|“今天堵车太厉害了。”“可不是嘛！”|字面“跟我讲讲”，实际意思是“我也深有体会”，不是真要你讲。",
    "You don't say.||是吗？（不怎么意外，或开玩笑）|“It's hot today.” “You don't say.”|“今天很热。”“是吗，看出来了。”|字面“你别说”，实际是“这还用说”，常带点调侃。",
    "You can say that again.||说得太对了！|“That was the best pizza ever.” “You can say that again.”|“这是我吃过最好吃的披萨。”“太对了！”|不是让你再说一遍，是完全同意。",
    "Don't get me started.||别让我开这个头（一说就停不下来）。|“How's your landlord?” “Don't get me started.”|“你房东怎么样？”“别提了，一说就来气。”|表示有一肚子话（通常是抱怨）。",
    "I hear you.||我明白你的意思。|“I'm just so tired of this job.” “I hear you.”|“这份工作我真是受够了。”“我懂。”|不只是“我听到了”，是“我理解你的感受”。",
    "Say no more.||不用说了，我懂了。|“I need a coffee before the meeting.” “Say no more. I'll make you one.”|“开会前我得来杯咖啡。”“不用说了，我给你冲。”|意思是“我马上明白并照办”。",
    "Where was I?||我刚才说到哪儿了？|“Sorry, I had to answer the door. Where was I?”|“抱歉，我去开了下门。我刚才说到哪了？”|不是问“我在哪里”，是话题被打断后接着说。",
    "Come again?||你说什么？（再说一遍）|“The rent is going up by a hundred dollars.” “Come again?”|“房租要涨一百块。”“你说啥？”|不是“再来一次”，是没听清或不敢相信。",
    "Beats me.||我也不知道。|“Why is the train late again?” “Beats me.”|“火车怎么又晚点了？”“谁知道呢。”|字面“打败了我”，意思是“把我难住了”。",
    "Search me.||我怎么知道？|“Where did Dad put the remote?” “Search me.”|“爸爸把遥控器放哪了？”“我哪知道。”|字面“搜我身”，意思是“我身上没有答案”。",
    "I'll take your word for it.||我就信你说的吧。|“This cake is really good, trust me.” “I'll take your word for it.”|“这蛋糕真的好吃，相信我。”“那我就信你。”|不去亲自验证，就相信你的话。",
    "Don't hold your breath.||别指望了。|“Do you think he'll pay me back?” “Don't hold your breath.”|“你觉得他会还我钱吗？”“别指望了。”|字面“别屏住呼吸等着”，意思是可能等不到。",
    "That's what I'm talking about!||这就对了！就是这个！|“I finished the whole report.” “That's what I'm talking about!”|“我把报告全写完了。”“这就对了！”|看到满意的结果时兴奋地说。",
    "You're telling me.||还用你说。（我早就知道）|“This hill is steep.” “You're telling me.”|“这坡好陡。”“还用你说。”|跟 Tell me about it 差不多，表示“我太清楚了”。",
    "I didn't catch that.||我没听清。|“Sorry, I didn't catch that. Could you say it again?”|“抱歉没听清，能再说一遍吗？”|catch 在这里是“听到、听懂”，不是“抓住”。",
    "Long story short…||长话短说……|“Long story short, I missed the flight.”|“长话短说，我没赶上飞机。”|跳过细节，直接说结果。",
    "Fill me in.||给我说说情况。|“I missed the meeting. Can you fill me in?”|“我没去开会，能给我说说吗？”|fill in = 把空白填上，就是“告诉我错过的信息”。",
    "Spit it out.||有话快说。|“Um, I need to tell you something…” “Spit it out.”|“嗯，我有件事要告诉你……”“有话直说。”|字面“吐出来”，语气比较随意。",
    "Keep me posted.||有消息随时告诉我。|“I'll hear back from the doctor tomorrow.” “Keep me posted.”|“明天医生会回复我。”“有消息告诉我。”|posted = 了解最新情况。",
    "Point taken.||你说得对，我接受。|“You should have called first.” “Point taken.”|“你应该先打个电话。”“好，你说得对。”|接受对方的批评或意见。"
  ], drill: [
    ["“The traffic was terrible.” “Tell me about it.” What does the second person mean?", ["I know, I had the same problem.", "Please tell me what happened.", "I don't believe you."], 0, "Tell me about it = 可不是嘛，我也深有体会。"],
    ["You ask “Why is the shop closed?” and hear “Beats me.” What does it mean?", ["I don't know.", "Someone hit me.", "I won the game."], 0, "Beats me = 我也不知道。"],
    ["Your friend says “Come again?” What should you do?", ["Say it again.", "Come back to their house.", "Leave."], 0, "Come again? = 你说什么？再说一遍。"],
    ["“Do you think he'll call?” “Don't hold your breath.” What's the meaning?", ["He probably won't call.", "Breathe slowly.", "He'll call very soon."], 0, "Don't hold your breath = 别指望了。"]
  ]},
  { id: "p-deal", kind: "chunk", plain: true, tip: TIP, name: "答应、拒绝和打赌", icon: "🤞", sub: "You're on、I'll pass…", items: [
    "You're on!||一言为定！（接受挑战）|“Bet I can beat you to the car.” “You're on!”|“打赌我比你先跑到车边。”“来就来！”|不是“你在上面”，是接受打赌或挑战。",
    "I'll pass.||我就不了。|“Want some more cake?” “I'll pass, thanks.”|“再来点蛋糕吗？”“我就不吃了，谢谢。”|字面“我跳过”，委婉地拒绝。",
    "I'm in.||算我一个。|“We're going to the beach. Who's coming?” “I'm in.”|“我们去海边，谁来？”“我去。”|相反：I'm out.",
    "Say when.||够了就说一声。|“Say when.” “When! That's plenty.”|“够了就说。”“够了！够多了。”|倒饮料、加东西时说，对方回答 When 或 That's enough。",
    "Be my guest.||请便，随便用。|“Can I use your phone?” “Be my guest.”|“能用一下你的手机吗？”“请便。”|字面“做我的客人”，意思是“你随意”。",
    "Knock yourself out.||随便你，尽管去做吧。|“Can I try fixing it?” “Knock yourself out.”|“我能试着修一下吗？”“你随便。”|不是“把自己打晕”，是“你想做就尽管做”（有时带点“我才不管”）。",
    "It's a deal.||就这么说定了。|“I'll cook if you wash up.” “It's a deal.”|“你洗碗我就做饭。”“说定了。”|deal 是“交易、约定”，答应别人的条件时说。",
    "Not on your life.||想都别想。|“Can I borrow your new car?” “Not on your life.”|“能借你的新车吗？”“想都别想。”|很强烈的拒绝。",
    "Over my dead body.||除非我死了！（坚决反对）|“We're getting a snake as a pet.” “Over my dead body.”|“我们要养条蛇当宠物。”“除非我死了！”|夸张地表示绝不同意，常带玩笑。",
    "I wouldn't say no.||那我就不客气了。|“Would you like a cup of tea?” “I wouldn't say no.”|“来杯茶吗？”“好啊，来一杯。”|字面“我不会说不”，委婉地接受。",
    "Count me out.||别算上我。|“We're going hiking at 5 am.” “Count me out.”|“我们早上五点去爬山。”“我就不去了。”|count 是“数、算”，Count me out 就是“数人的时候别数我”。和 Count me in（算我一个）相反。",
    "Go for it!||去做吧！放手干！|“Should I apply for the job?” “Go for it!”|“我该申请这份工作吗？”“去吧！”|鼓励别人大胆去做。",
    "Suit yourself.||随你便。|“I'm not coming to the party.” “Suit yourself.”|“我不去派对了。”“随你。”|字面“让你自己满意”，语气有点冷淡。",
    "I'll hold you to that.||这话我可记住了。|“I'll buy you dinner next time.” “I'll hold you to that.”|“下次我请你吃饭。”“这话我可记住了啊。”|意思是“你答应了就要做到”。",
    "You bet!||当然！|“Are you coming to the footy?” “You bet!”|“你来看球吗？”“当然！”|字面“你打赌吧”，意思是“肯定的”。",
    "I'll take it from here.||剩下的交给我。|“I've done the first part.” “Thanks, I'll take it from here.”|“前面我做完了。”“谢谢，剩下的交给我。”|take it from here = 从这里接手。",
    "No strings attached.||没有附加条件。|“It's free, no strings attached.”|“这是免费的，没有任何附加条件。”|字面“没拴绳子”，意思是“没有隐藏条件”。",
    "Take it or leave it.||要就要，不要拉倒。|“Fifty dollars. Take it or leave it.”|“五十块，要不要随你。”|不讲价了。",
    "Let's call it even.||咱们扯平了。|“You bought lunch, I bought coffee. Let's call it even.”|“你请了午饭，我请了咖啡，扯平了。”|call it even = 就算两清了，谁也不欠谁。",
    "Rain check?||改天行吗？|“Dinner tonight?” “Can I take a rain check?”|“今晚吃饭吗？”“改天行吗？”|原指下雨后补的票，现在指“这次不行，下次再约”。"
  ], drill: [
    ["“I bet you can't finish it.” “You're on!” What does “You're on!” mean?", ["I accept your challenge.", "You are on the table.", "I'm turning it on."], 0, "You're on = 接受挑战，一言为定。"],
    ["Someone pours you a drink and says “Say when.” What should you say when it's enough?", ["“When!” or “That's enough.”", "“Say what?”", "“Not yet, tomorrow.”"], 0, "够了就说 When 或 That's enough。"],
    ["“Want to come to the gym at 6 am?” “I'll pass.” What's the answer?", ["No, thanks.", "Yes, I'll pass by.", "I'll pass the test."], 0, "I'll pass = 我就不了。"],
    ["“Can I take a rain check?” means…", ["Can we do it another time?", "Is it going to rain?", "Can I check the weather?"], 0, "rain check = 改天再约。"]
  ]},
  { id: "p-feel", kind: "chunk", plain: true, tip: TIP, name: "心情和状态", icon: "😮‍💨", sub: "I'm beat、I'm over it…", items: [
    "I'm beat.||我累坏了。|“Want to go out tonight?” “No, I'm beat.”|“今晚出去吗？”“不了，我累坏了。”|不是“我被打了”。",
    "I'm over it.||我已经放下了。／我受够了。|“Are you still upset about the trip?” “No, I'm over it.”|“你还为那次旅行生气吗？”“没有，已经过去了。”|看语气：可以是“放下了”，也可以是“受够了”。",
    "I'm on cloud nine.||我高兴得飞上天了。|“She said yes! I'm on cloud nine.”|“她答应了！我高兴坏了。”|字面“我在九号云上”，意思是开心得飘起来了。",
    "I'm out of it today.||我今天有点迷糊。|“Sorry, I'm a bit out of it today.”|“抱歉，我今天有点恍惚。”|没睡好、生病时说。",
    "I've had it.||我受够了。|“I've had it with this noise!”|“这噪音我受够了！”|不是“我拥有它”。",
    "It's killing me.||这要了我的命（太难受／太好笑）。|“My back is killing me.”|“我的背疼死了。”|形容非常疼、非常累，或非常好笑。",
    "I'm dying to see it.||我特别想看。|“Have you seen the new movie?” “No, I'm dying to see it.”|“你看那部新电影了吗？”“还没，特别想看。”|dying to = 非常渴望。",
    "I'm not myself today.||我今天状态不对。|“Sorry I snapped at you. I'm not myself today.”|“抱歉冲你发火了，我今天状态不好。”|字面“我今天不是我自己”，意思是状态、情绪跟平时不一样。",
    "It's been one of those days.||今天真是诸事不顺。|“You look tired.” “It's been one of those days.”|“你看起来很累。”“今天真是倒霉的一天。”|one of those days = 什么都不顺的日子。",
    "I could eat a horse.||我饿得能吃下一匹马。|“When's dinner? I could eat a horse.”|“什么时候吃饭？我饿死了。”|夸张说法。",
    "I'm all over the place.||我乱成一团了。|“Sorry, I'm all over the place this week.”|“抱歉，这周我乱成一锅粥。”|太忙或心乱。",
    "I'm in two minds.||我拿不定主意。|“Are you taking the job?” “I'm in two minds.”|“你接受那份工作吗？”“我还在犹豫。”|字面“我有两个想法”，意思是两边都想，拿不定主意。",
    "It's not my cup of tea.||这不是我喜欢的类型。|“Do you like opera?” “It's not really my cup of tea.”|“你喜欢歌剧吗？”“不太合我胃口。”|字面“不是我那杯茶”，意思是不合我口味，比直接说 I don't like it 客气。",
    "I'm keeping my head above water.||我勉强撑着。|“How's work?” “I'm keeping my head above water.”|“工作怎么样？”“勉强应付。”|字面“把头露出水面”。",
    "My hands are full.||我手头忙不过来。|“Can you help me with this?” “Sorry, my hands are full.”|“能帮我一下吗？”“抱歉，我忙不过来。”|字面“我手满了”，可以是真拿着东西，也可以是太忙。",
    "I'm on edge.||我心里很紧张。|“I'm on edge waiting for the results.”|“等结果等得我坐立不安。”|edge 是边缘。站在边上，心里绷得紧紧的。",
    "That hit the spot.||正是我想要的（吃喝之后）。|“That coffee really hit the spot.”|“这杯咖啡太对味了。”|字面“正好打中那个点”，意思是吃的喝的正合心意。",
    "I've been there.||我也经历过。|“I'm so nervous about my first day.” “I've been there.”|“第一天上班我好紧张。”“我也经历过。”|不是“我去过那里”，是“我懂这种感受”。",
    "I'm good.||不用了，谢谢。／我挺好。|“More tea?” “I'm good, thanks.”|“还要茶吗？”“不用了，谢谢。”|拒绝时常用，不是“我很好”。",
    "I'm easy.||我都行。|“Pizza or Thai?” “I'm easy.”|“披萨还是泰国菜？”“我都行。”|不是“我很容易”，是“我随便”。"
  ], drill: [
    ["“More coffee?” “I'm good, thanks.” What does it mean?", ["No more, thanks.", "Yes, I'm feeling good.", "I'm a good person."], 0, "I'm good = 不用了。"],
    ["“Pizza or burgers?” “I'm easy.” What does it mean?", ["Either is fine with me.", "It's easy to cook.", "I'm not busy."], 0, "I'm easy = 我都行。"],
    ["Your friend says “I've been there.” What do they mean?", ["I know how you feel.", "I visited that place.", "I was there yesterday."], 0, "I've been there = 我也经历过。"],
    ["“My back is killing me.” means…", ["My back hurts a lot.", "Someone is attacking me.", "My back is very strong."], 0, "killing me = 疼死了。"]
  ]},
  { id: "p-life", kind: "chunk", plain: true, tip: TIP, name: "做事和处事", icon: "🧭", sub: "Hang in there、Let it go…", items: [
    "Don't give up on me.||别对我失去信心。|“I'm trying my best. Don't give up on me.”|“我在尽力，别对我失望。”|give up on someone = 对某人放弃希望。",
    "Let it go.||算了，放下吧。|“He was rude to me last week.” “Let it go.”|“他上周对我很没礼貌。”“算了吧。”|字面“让它走”，意思是别再计较、放下。",
    "Get a grip.||振作点，冷静下来。|“Get a grip. It's only a spider.”|“冷静点，就是只蜘蛛。”|字面“抓紧”，意思是控制好情绪。",
    "Call it a day.||今天就到这里。|“It's six o'clock. Let's call it a day.”|“六点了，今天就到这吧。”|字面“把它叫作一天”，意思是今天的工作到此为止。",
    "Sleep on it.||考虑一晚再决定。|“Don't decide now. Sleep on it.”|“别现在决定，睡一觉再说。”|字面“睡在它上面”，意思是过一晚再决定。",
    "Play it by ear.||到时候看情况再说。|“What time are we leaving?” “Let's play it by ear.”|“我们几点走？”“到时看情况。”|字面“凭耳朵演奏”，意思是不提前定死。",
    "Cut it out!||别闹了！|“Stop poking me. Cut it out!”|“别戳我了，别闹了！”|不是“剪下来”。",
    "Get over it.||别再纠结了。|“It's been a year. Get over it.”|“都一年了，放下吧。”|语气比较直接。",
    "Don't push your luck.||见好就收。|“You got a day off. Don't push your luck.”|“已经给你放了一天假，别得寸进尺。”|push 是推。运气已经不错了，别再往前推。",
    "It's now or never.||机不可失。|“The sale ends today. It's now or never.”|“打折今天结束，错过就没了。”|字面“现在或者永远不”，意思是错过这次就没机会了。",
    "What's done is done.||木已成舟，算了。|“I shouldn't have said that.” “What's done is done.”|“我真不该那么说。”“说都说了，算了。”|事情已经发生，后悔也没用。",
    "Easy does it.||慢慢来，小心点。|“Easy does it. Lift it slowly.”|“小心点，慢慢抬。”|搬东西、做精细活时说。",
    "Hold your horses.||别急，等一下。|“Hold your horses. We're not ready yet.”|“别急，我们还没准备好。”|字面“勒住马”。",
    "Keep it down.||小声点。|“Keep it down, the baby's asleep.”|“小声点，宝宝睡着了。”|it 指声音。字面“把它压低”，意思是小声点。",
    "It's not my place.||这轮不到我说。|“Should I tell her?” “It's not my place to say.”|“我该告诉她吗？”“这不是我该说的。”|place 在这里是“身份、位置”。",
    "That's the last straw.||这是最后一根稻草（忍无可忍）。|“He's late again? That's the last straw.”|“他又迟到？忍无可忍了。”|压垮骆驼的最后一根稻草：之前一直在忍，这次忍不了了。",
    "I'm not buying it.||我才不信。|“He said the dog ate his homework.” “I'm not buying it.”|“他说作业被狗吃了。”“我才不信。”|buy 在这里是“相信”，不是“买”。",
    "Don't sweat it.||别担心，小事。|“Sorry I forgot your book.” “Don't sweat it.”|“抱歉我忘了你的书。”“没事。”|字面“别为它出汗”。",
    "We'll cross that bridge when we come to it.||到时候再说。|“What if it rains?” “We'll cross that bridge when we come to it.”|“要是下雨呢？”“到时候再说。”|字面“走到桥边再过桥”。",
    "Just go with it.||顺其自然吧，别多想。|“This plan sounds crazy.” “Just go with it.”|“这计划听起来好疯狂。”“就这么着吧，别多想。”|go with the flow 也是这个意思。"
  ], drill: [
    ["“What time do we leave?” “Let's play it by ear.” What does it mean?", ["Let's decide later depending on the situation.", "Let's listen to music.", "Let's leave right now."], 0, "play it by ear = 到时候看情况。"],
    ["“Sleep on it” means…", ["Think about it overnight before deciding.", "Go to bed now.", "Put it under your pillow."], 0, "sleep on it = 考虑一晚再决定。"],
    ["“Hold your horses!” means…", ["Wait, don't rush.", "Look after your animals.", "Hold on to the rope."], 0, "hold your horses = 别急。"],
    ["“Sorry, I'm late.” “Don't sweat it.” What does it mean?", ["Don't worry about it.", "Don't exercise.", "It's very hot."], 0, "Don't sweat it = 别担心。"]
  ]},
  { id: "p-hey", kind: "chunk", plain: true, tip: TIP, name: "惊讶、玩笑和吐槽", icon: "😲", sub: "Get out of here!、No kidding…", items: [
    "Get out of here!||不会吧！（惊喜）|“I won the lottery!” “Get out of here!”|“我中彩票了！”“不会吧！”|朋友间惊讶地说，不是真的赶人走。",
    "No kidding?||真的假的？|“I'm moving to Perth.” “No kidding?”|“我要搬去珀斯了。”“真的假的？”|也可以表示“还用说”：No kidding! 意思是“那当然”。",
    "You must be joking.||你开玩笑吧。|“The car repair is three thousand dollars.” “You must be joking.”|“修车要三千块。”“你开玩笑吧。”|不是在说你真的在开玩笑，是“这太离谱了，我不敢相信”。",
    "What's the catch?||有什么陷阱？|“It's free for a year.” “What's the catch?”|“免费用一年。”“有什么猫腻？”|catch = 隐藏的问题。",
    "Look who's talking.||你还好意思说别人。|“You're always late.” “Look who's talking.”|“你总是迟到。”“你还说我？”|对方指责你的事，他自己也做。",
    "It's not rocket science.||又不是什么高深的事。|“How do I use this?” “Just press the button. It's not rocket science.”|“这个怎么用？”“按按钮就行，没那么难。”|字面“这又不是火箭科学”，意思是很简单。",
    "Who cares?||谁在乎？|“My shirt is a bit wrinkled.” “Who cares? You look fine.”|“我衬衫有点皱。”“谁在乎，你挺好看。”|不是在问“谁在乎”，意思是“没人在乎，没关系”。",
    "So what?||那又怎样？|“He's younger than you.” “So what?”|“他比你年轻。”“那又怎样？”|字面“所以呢”，意思是“那又怎样，没关系”。语气可能有点冲。",
    "Big deal.||有什么了不起的。|“I've got a new phone.” “Big deal.”|“我换新手机了。”“有啥了不起。”|带讽刺。正经说 It's a big deal 是“这是件大事”。",
    "Speak of the devil.||说曹操曹操到。|“Where's Tom?” “Speak of the devil, here he is.”|“汤姆呢？”“说曹操曹操到，他来了。”|完整说法是 Speak of the devil and he will appear，相当于中文的“说曹操曹操到”。",
    "Get real.||醒醒吧，现实点。|“I'll be a millionaire by next year.” “Get real.”|“我明年就能成百万富翁。”“醒醒吧。”|不是“变真的”，是叫人别做白日梦。",
    "Now you're talking!||这还差不多！|“How about we order pizza?” “Now you're talking!”|“要不点披萨吧？”“这还差不多！”|字面“现在你才是在说话”，意思是“这才说到点子上”。",
    "You've got to be kidding me.||你一定是在逗我。|“The flight is cancelled.” “You've got to be kidding me.”|“航班取消了。”“开什么玩笑。”|字面“你一定是在逗我”，表示不敢相信，常用于坏消息。",
    "What do you know!||真没想到！|“What do you know, the bus is on time!”|“真没想到，公交车居然准时！”|表示意外。",
    "Fancy that!||真想不到！|“They're getting married.” “Well, fancy that!”|“他们要结婚了。”“哎呀，真想不到！”|英澳说法。",
    "Go figure.||真搞不懂。|“He hates cheese but loves pizza. Go figure.”|“他讨厌奶酪却爱吃披萨，真搞不懂。”|字面“你去想吧”，意思是“这事真说不通”。",
    "It's a small world.||世界真小。|“You know my sister? It's a small world.”|“你认识我姐？世界真小。”|在意想不到的地方碰到熟人，或者发现彼此有共同的熟人时说。",
    "Just my luck.||我就是这么倒霉。|“The shop closed just as I got there. Just my luck.”|“我刚到店就关门了，真倒霉。”|字面“正是我的运气”，意思是“我总是这么倒霉”，带点自嘲。",
    "Talk about bad timing.||时机真不巧。|“It started raining as soon as we got to the beach. Talk about bad timing.”|“我们一到海边就下雨，真不巧。”|Talk about… = 真是……啊。",
    "Don't make me laugh.||别逗了。|“He said he'd be on time.” “Don't make me laugh.”|“他说他会准时。”“别逗了。”|表示根本不信。"
  ], drill: [
    ["“I got the job!” “Get out of here!” What does the second person mean?", ["Wow, really? That's great!", "Please leave the room.", "You should go to work now."], 0, "Get out of here! = 不会吧！（惊喜）"],
    ["“You're always on your phone.” “Look who's talking.” What does it mean?", ["You do the same thing.", "Look at the person talking.", "Let's talk later."], 0, "Look who's talking = 你还说我。"],
    ["“Where's Mia?” “Speak of the devil, here she comes.” What does it mean?", ["We were just talking about her and she arrived.", "She is a bad person.", "She is talking to someone."], 0, "Speak of the devil = 说曹操曹操到。"],
    ["“It's free for a year.” “What's the catch?” means…", ["What's the hidden problem?", "What did you catch?", "What's for dinner?"], 0, "catch = 隐藏的问题。"]
  ]},
  { id: "p-work", kind: "chunk", plain: true, tip: TIP, name: "上班和办事", icon: "🧑‍💼", sub: "Let's touch base、It's on me…", items: [
    "Let's touch base next week.||下周我们再碰一下。|“I'll look into it. Let's touch base next week.”|“我先查查，下周再联系。”|touch base = 简单联系一下。",
    "I'm on it.||我马上去办。|“Can you send the report?” “I'm on it.”|“能发一下报告吗？”“马上办。”|不是“我在它上面”。",
    "It's on the house.||这是店里送的（免费）。|“We didn't order this.” “It's on the house.”|“我们没点这个。”“这是店里送的。”|the house = 这家店。",
    "That's on me.||这是我的错。|“The order was wrong.” “Sorry, that's on me.”|“订单搞错了。”“抱歉，是我的错。”|on me 是“算在我身上”：请客时是“我付钱”，出错时是“是我的责任”。",
    "We're on the same page.||我们想法一致。|“Just checking we're on the same page.”|“确认一下我们想法一致。”|字面“在同一页”。",
    "Let's get the ball rolling.||我们开始吧。|“Everyone's here. Let's get the ball rolling.”|“人到齐了，开始吧。”|字面“让球滚起来”，意思是开个头、开始做。",
    "It's up in the air.||还没定下来。|“Is the trip still on?” “It's up in the air.”|“旅行还去吗？”“还没定。”|字面“悬在空中”。",
    "Don't quote me on that.||我说的不一定准，别当真。|“I think it's about two hundred dollars, but don't quote me on that.”|“我觉得大概两百块，但别当真。”|字面“别引用我的话”。",
    "Give me a heads-up.||提前跟我说一声。|“If you're running late, give me a heads-up.”|“要迟到的话提前告诉我。”|heads-up 原本是提醒别人抬头注意，现在指提前打个招呼。",
    "Can you cover for me?||你能帮我顶一下吗？|“I have to leave early. Can you cover for me?”|“我得早走，能帮我顶一下吗？”|cover 是“盖住、顶替”，意思是帮我顶一下班，或帮我打个掩护。",
    "It's not worth it.||不值得。|“Should I complain?” “It's not worth it.”|“我要投诉吗？”“不值得。”|worth 是“值得”。花的力气比得到的多，就说 not worth it。",
    "It slipped my mind.||我一下子忘了。|“Did you call the plumber?” “Sorry, it slipped my mind.”|“你给水管工打电话了吗？”“抱歉，我忘了。”|字面“从我脑子里滑走了”。",
    "Back to square one.||又回到起点了。|“The plan didn't work. Back to square one.”|“计划没成功，又得从头来。”|square one 是第一格，意思是又回到起点、从头再来。",
    "I'm running behind.||我进度落后了／要迟到了。|“Sorry, I'm running behind today.”|“抱歉，我今天有点赶不上。”|字面“我在后面跑”，意思是进度落后，或者要迟到了。",
    "Let's take five.||休息五分钟。|“We've been at this for two hours. Let's take five.”|“我们干了两个小时了，休息五分钟。”|five 指五分钟，意思是休息一下。",
    "From scratch.||从零开始。|“I made the cake from scratch.”|“这蛋糕我从头做的。”|不是买现成的。",
    "Off the top of my head…||我一下子想到的是……|“Off the top of my head, I'd say about fifty people.”|“我随口估计大概五十人。”|没仔细算，先粗略说。",
    "It's a no-brainer.||这还用想吗。|“Free training and a pay rise? It's a no-brainer.”|“免费培训还加薪？这还用想。”|字面“不用动脑子的事”，意思是答案再明显不过。",
    "Let's not get ahead of ourselves.||我们别想得太远。|“We could open a second shop!” “Let's not get ahead of ourselves.”|“我们可以开第二家店！”“先别想那么远。”|字面“别跑到自己前面去”，意思是先别想太远，一步一步来。",
    "Bear with me.||请稍等，耐心一点。|“Bear with me, I'm just finding your file.”|“请稍等，我在找你的档案。”|和熊没关系。"
  ], drill: [
    ["“Can you send the email?” “I'm on it.” What does it mean?", ["I'm doing it now.", "I'm sitting on it.", "It's on my computer."], 0, "I'm on it = 马上办。"],
    ["“Is the party still happening?” “It's up in the air.” means…", ["It's not decided yet.", "It's on the roof.", "It's cancelled."], 0, "up in the air = 还没定。"],
    ["“Bear with me” means…", ["Please be patient.", "Come and see the bear.", "Carry this for me."], 0, "bear with me = 请耐心等一下。"],
    ["“We didn't order the dessert.” “It's on the house.” means…", ["It's free.", "It's on the roof.", "It's from your house."], 0, "on the house = 店里请客，免费。"]
  ]},
  { id: "p-firm", kind: "chunk", plain: true, tip: TIP, name: "态度和分寸", icon: "🫡", sub: "I mean it、You've crossed the line…", items: [
    "I mean it.||我是认真的。|“If you're late again, you're off the team. I mean it.”|“你再迟到就别来了，我是认真的。”|mean 在这里是“当真”，不是“意思”。和 I didn't mean it（我不是故意的）正好相反。",
    "You did that on purpose.||你是故意的。|“You stepped on my foot!” “Sorry, it wasn't on purpose.”|“你踩我脚了！”“对不起，不是故意的。”|on purpose = 故意。视频原句 That's on purpose 不太自然，澳洲人说 That was on purpose 或 You did that on purpose。",
    "You've crossed the line.||你太过分了。|“I was only joking.” “Joking about my mum? You've crossed the line.”|“我只是开玩笑。”“拿我妈开玩笑？你太过分了。”|字面“你越过了那条线”，就是超出了能接受的底线。澳洲口语也常说 That's out of line。",
    "Don't get too comfortable.||别太安逸了（情况随时会变）。|“I love this new desk.” “Don't get too comfortable. We're moving offices next month.”|“我喜欢这张新桌子。”“别太舒服了，下个月要搬办公室。”|字面“别太舒服”，其实是提醒对方：现在的好状态不会一直这样。",
    "I'm not taking any chances.||我不想冒任何险。|“It's only a small cut.” “I'm not taking any chances. I'll see the GP.”|“只是个小伤口。”“我不想冒险，还是去看全科医生。”|take a chance = 冒险。加 any 更自然。",
    "That caught my eye.||那个一下子吸引了我的注意。|“Why did you buy that jacket?” “The colour caught my eye.”|“你怎么买了那件外套？”“颜色一下子吸引了我。”|字面“它抓住了我的眼睛”。澳洲拼写是 colour。",
    "You've made your point.||你的意思我明白了（不用再说了）。|“And another thing…” “OK, you've made your point.”|“还有一件事……”“好了，你的意思我懂了。”|意思是“你已经说清楚了，可以停了”，语气常带一点不耐烦。",
    "I'll keep my word.||我说话算话。|“Will you really pay me back on Friday?” “I'll keep my word.”|“你周五真的会还我钱吗？”“我说话算话。”|keep one's word = 信守承诺。视频原句 I'm keeping my word 也能说，但答应别人时 I'll keep my word 更常用。",
    "That's not surprising.||这不奇怪。|“The trains are late again.” “That's not surprising, with all this rain.”|“火车又晚点了。”“下这么大雨，不奇怪。”|口语更短的说法：No surprises there.",
    "I don't blame you.||换了我也会这样（我理解你）。|“I left the party early. It was too loud.” “I don't blame you.”|“我早早离开了派对，太吵了。”“换我也走。”|字面“我不怪你”，日常更多是表示“你这么做完全可以理解”。"
  ], drill: [
    ["“Sorry, I didn't do it on purpose.” What does “on purpose” mean?", ["deliberately", "by accident", "for a good reason"], 0, "on purpose = 故意。"],
    ["Your friend says “I left early. It was too noisy.” You reply “I don't blame you.” What do you mean?", ["I understand why you did that.", "It wasn't your fault I left.", "I'm angry with you."], 0, "I don't blame you = 换我也会这样。"],
    ["Someone keeps arguing after you agree. What can you say?", ["OK, you've made your point.", "You caught my eye.", "I'm keeping my word."], 0, "you've made your point = 你的意思我明白了。"],
    ["“Don't get too comfortable.” usually means…", ["Things may change soon.", "Sit on a harder chair.", "Please relax."], 0, "提醒对方现在的状态不会一直这样。"]
  ]}
];
})(window);
