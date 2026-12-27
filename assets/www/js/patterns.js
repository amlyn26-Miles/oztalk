/* OzTalk 万能句型：一个句型换几个词，就能说出很多句。例句全部原创，按澳洲日常说法。
   items 格式：英文（方括号里是可以替换的部分）|中文|用法说明（可空）
   注册时去掉方括号，并用方括号里的词自动出“换词填空”题。 */
(function (G) {
var LIB = G.LIB;
LIB.patCats = [
  ["没了、缺了、不够", "🧺"], ["想要、打算", "🎯"], ["请求和帮忙", "🙏"], ["问问题", "❓"],
  ["建议和邀请", "🤝"], ["感受和状态", "💭"], ["经历和习惯", "🕰️"], ["说明情况", "📣"]
];
LIB.patterns = [
  // ---- 没了、缺了、不够
  { id: "y-outof", cat: 0, pat: "We're out of …", zh: "……用完了，没有……了", tip: "We're out of + 东西 = 家里（店里）的这个东西用完了。\n口语里 out of 连读成 outta（读作“奥他”），短视频和歌词里常写成 we're outta food；正式书写一定要写 out of。\n把 We're 换成 I'm，就是“我没……了”：I'm out of cash.", items: [
    "We're out of [sugar].|家里没糖了。|",
    "We're out of [bread].|面包吃完了。|",
    "We're out of [toilet paper].|卫生纸用完了。|",
    "Sorry, we're out of [the large size].|抱歉，大号卖完了。|店员常这样说。",
    "I'm out of [cash]. Can I pay by card?|我没现金了，能刷卡吗？|We're 换成 I'm 就是“我没……了”。"
  ]},
  { id: "y-runout", cat: 0, pat: "I've run out of …", zh: "我的……用光了", tip: "run out of = 慢慢用光了。I've run out of… 强调“已经用完，现在没有”。\n也能说东西本身：The milk has run out.", items: [
    "I've run out of [petrol].|我车没油了。|澳洲说 petrol。",
    "I've run out of [data] on my phone.|我手机流量用完了。|",
    "I've run out of [time].|我没时间了。|",
    "I've run out of [ideas].|我想不出办法了。|",
    "I've run out of [my blood pressure tablets].|我的降压药吃完了。|找医生开药时用。"
  ]},
  { id: "y-lowon", cat: 0, pat: "We're running low on …", zh: "……快用完了", tip: "running low on = 快没了，还剩一点。比 out of 早一步提醒。\n去超市前列清单很好用。", items: [
    "We're running low on [eggs].|鸡蛋快没了。|",
    "We're running low on [coffee].|咖啡快喝完了。|",
    "My phone's running low on [battery].|我手机快没电了。|",
    "We're running low on [dog food].|狗粮快没了。|",
    "The shop's running low on [bottled water].|店里瓶装水快卖完了。|风暴前常听到。"
  ]},
  { id: "y-left", cat: 0, pat: "There's no … left.", zh: "一点……都不剩了", tip: "There's no + 东西 + left = 一点都不剩了。\n可数的复数用 There are no … left：There are no seats left.", items: [
    "There's no [milk] left.|一点牛奶都没了。|",
    "There's no [hot water] left.|热水用完了。|",
    "There's no [room] left in the car.|车里没位置了。|",
    "There are no [seats] left.|没有座位了。|复数用 There are no。",
    "There are no [tickets] left for Saturday.|周六的票卖光了。|"
  ]},
  { id: "y-enough", cat: 0, pat: "We don't have enough …", zh: "……不够", tip: "We don't have enough + 东西 = ……不够。\n反过来：We've got plenty of… = ……多得是。", items: [
    "We don't have enough [chairs].|椅子不够。|",
    "We don't have enough [time] to finish today.|今天时间不够，做不完。|",
    "I don't have enough [money] for that.|我钱不够买那个。|",
    "We don't have enough [staff] today.|今天人手不够。|",
    "Don't worry, we've got plenty of [food].|别担心，吃的多得是。|反义：plenty of。"
  ]},
  // ---- 想要、打算
  { id: "y-feellike", cat: 1, pat: "I feel like …", zh: "我想……（想吃、想做）", tip: "I feel like + 名词 / 动词-ing = 我有点想……\n比 I want 更随意、更自然：I feel like pizza tonight.\n不想：I don't feel like going out.", items: [
    "I feel like [a cup of tea].|我想喝杯茶。|",
    "I feel like [Thai] tonight.|今晚我想吃泰国菜。|",
    "I feel like [going for a walk].|我想出去走走。|",
    "I don't feel like [cooking] tonight.|今晚不想做饭。|",
    "I feel like [staying home] this weekend.|这周末我想待在家里。|"
  ]},
  { id: "y-dying", cat: 1, pat: "I'm dying for …", zh: "我特别想要……", tip: "I'm dying for + 名词 = 特别想要（夸张说法）。\nI'm dying to + 动词 = 特别想做：I'm dying to see it.", items: [
    "I'm dying for [a coffee].|我太想喝咖啡了。|",
    "I'm dying for [a cold drink].|我太想喝冰饮料了。|",
    "I'm dying for [a holiday].|我太想放个假了。|",
    "I'm dying to [see the photos].|我太想看照片了。|dying to + 动词。",
    "I'm dying to [meet her].|我太想见她了。|"
  ]},
  { id: "y-gonna", cat: 1, pat: "I'm going to …", zh: "我打算……，我要……", tip: "I'm going to + 动词 = 已经打算好要做。\n口语连读成 I'm gonna（读“爱木 gonna”），书写用 going to。", items: [
    "I'm going to [call the landlord].|我打算给房东打电话。|",
    "I'm going to [book a GP appointment].|我要约个全科医生。|",
    "I'm going to [have a shower].|我去洗个澡。|",
    "We're going to [visit my sister] on Sunday.|我们周日去看我姐。|",
    "It's going to [be hot] this arvo.|今天下午要下雨。|arvo = afternoon。"
  ]},
  { id: "y-thinking", cat: 1, pat: "I'm thinking of …", zh: "我在考虑……", tip: "I'm thinking of + 动词-ing = 还没决定，正在考虑。\n比 I'm going to 更不确定。", items: [
    "I'm thinking of [moving to the Gold Coast].|我在考虑搬去黄金海岸。|",
    "I'm thinking of [getting a dog].|我在考虑养条狗。|",
    "I'm thinking of [doing a TAFE course].|我在考虑上个 TAFE 课程。|",
    "We're thinking of [selling the car].|我们在考虑把车卖了。|",
    "I'm thinking of [changing my phone plan].|我在考虑换个手机套餐。|"
  ]},
  { id: "y-rather", cat: 1, pat: "I'd rather …", zh: "我宁愿……，我更想……", tip: "I'd rather + 动词原形 = 我更愿意……（比较两个选择）。\n可以加 than：I'd rather walk than wait for the bus.\n委婉拒绝：I'd rather not.", items: [
    "I'd rather [stay home].|我宁愿待在家里。|",
    "I'd rather [walk] than wait for the bus.|我宁愿走路，也不想等公交。|",
    "I'd rather [pay by card].|我更想刷卡。|",
    "I'd rather [sit outside].|我更想坐外面。|",
    "I'd rather not [talk about it].|这事我不太想说。|I'd rather not = 委婉拒绝。"
  ]},
  // ---- 请求和帮忙
  { id: "y-couldyou", cat: 2, pat: "Could you … , please?", zh: "能请你……吗？", tip: "Could you + 动词原形 + please? 是最安全的客气请求，对谁都能用。\n比 Can you 更礼貌。", items: [
    "Could you [say that again], please?|能请你再说一遍吗？|",
    "Could you [speak a bit slower], please?|能请你说慢一点吗？|",
    "Could you [write it down], please?|能请你写下来吗？|",
    "Could you [help me with this bag], please?|能帮我拿一下这个包吗？|",
    "Could you [send me an email], please?|能给我发个邮件吗？|"
  ]},
  { id: "y-mind", cat: 2, pat: "Would you mind …?", zh: "你介意……吗？（很客气的请求）", tip: "Would you mind + 动词-ing? 非常客气。\n注意回答：同意帮忙要说 No, not at all（不介意）。", items: [
    "Would you mind [closing the window]?|你介意把窗关上吗？|",
    "Would you mind [waiting a minute]?|你介意等一下吗？|",
    "Would you mind [taking a photo of us]?|能帮我们拍张照吗？|",
    "Would you mind [moving your car]?|能请你挪一下车吗？|",
    "Would you mind [turning the music down]?|能把音乐关小点吗？|"
  ]},
  { id: "y-ineed", cat: 2, pat: "I need to …", zh: "我需要……，我得……", tip: "I need to + 动词 = 我得去做。\nI need + 名词 = 我需要某样东西：I need a hand.", items: [
    "I need to [renew my rego].|我得续车辆注册了。|rego = 车辆注册（registration）。",
    "I need to [pick up the kids] at three.|我三点得去接孩子。|",
    "I need to [see a doctor].|我得去看医生。|",
    "I need to [top up my go card].|我得给交通卡充值。|go card 是昆州的公交卡。",
    "I need [a hand] with this.|这个我需要人帮把手。|need + 名词。"
  ]},
  { id: "y-wheretobuy", cat: 2, pat: "Where can I …?", zh: "我在哪里可以……？", tip: "Where can I + 动词 = 问在哪里能做某事。\n问在哪里买东西：Where can I get…?", items: [
    "Where can I [get a SIM card]?|在哪里能买到电话卡？|",
    "Where can I [charge my phone]?|我在哪里能给手机充电？|",
    "Where can I [pay this bill]?|这张账单在哪里交？|",
    "Where can I [find the toilets]?|厕所在哪里？|",
    "Where can I [get a Medicare card]?|在哪里办 Medicare 卡？|"
  ]},
  { id: "y-isitok", cat: 2, pat: "Is it OK if I …?", zh: "我……可以吗？", tip: "Is it OK if I + 动词 = 请求允许，自然又礼貌。\n同样意思：Do you mind if I…?", items: [
    "Is it OK if I [sit here]?|我坐这里可以吗？|",
    "Is it OK if I [leave a bit early] today?|我今天早点走可以吗？|",
    "Is it OK if I [bring my husband]?|我带我先生来可以吗？|",
    "Is it OK if I [open the window]?|我开一下窗可以吗？|",
    "Do you mind if I [use your charger]?|我用一下你的充电器你介意吗？|同义句型。"
  ]},
  // ---- 问问题
  { id: "y-howabout", cat: 3, pat: "How do I …?", zh: "我怎么……？", tip: "How do I + 动词 = 问做法、步骤。\n比 How to… 更完整，是真正的问句。", items: [
    "How do I [get to the station]?|去车站怎么走？|",
    "How do I [turn this off]?|这个怎么关？|",
    "How do I [apply]?|怎么申请？|",
    "How do I [change my address]?|怎么改地址？|",
    "How do I [log in to myGov]?|myGov 怎么登录？|"
  ]},
  { id: "y-howlong", cat: 3, pat: "How long does it take to …?", zh: "……要多长时间？", tip: "How long does it take to + 动词 = 做某事要多久。\n回答：It takes about twenty minutes.", items: [
    "How long does it take to [get to the city]?|去市中心要多久？|",
    "How long does it take to [fix it]?|修好要多久？|",
    "How long does it take to [get the results]?|出结果要多久？|",
    "How long does it take to [walk there]?|走过去要多久？|",
    "How long will it take to [get a new card]?|补一张新卡要多久？|将来用 will。"
  ]},
  { id: "y-isthere", cat: 3, pat: "Is there a … near here?", zh: "附近有……吗？", tip: "Is there a + 地点 + near here? 问附近有没有。\n复数：Are there any… near here?", items: [
    "Is there a [chemist] near here?|附近有药店吗？|澳洲说 chemist。",
    "Is there a [bus stop] near here?|附近有公交站吗？|",
    "Is there an [ATM] near here?|附近有取款机吗？|元音开头用 an。",
    "Is there a [public toilet] near here?|附近有公共厕所吗？|",
    "Are there any [good cafés] near here?|附近有好的咖啡店吗？|复数用 Are there any。"
  ]},
  { id: "y-doyouhave", cat: 3, pat: "Do you have this in …?", zh: "这个有……的吗？（买东西）", tip: "Do you have this in + 颜色 / 尺码？ 买衣服鞋子必用。\n口语也说 Have you got this in…?", items: [
    "Do you have this in [blue]?|这个有蓝色的吗？|",
    "Do you have this in [a size up]?|这个有大一号的吗？|",
    "Do you have this in [size ten]?|这个有 10 码的吗？|",
    "Do you have this in [black]?|这个有黑色的吗？|",
    "Have you got this in [a large]?|这个有大号的吗？|澳洲口语常说 Have you got。"
  ]},
  { id: "y-whatif", cat: 3, pat: "What if …?", zh: "要是……怎么办？", tip: "What if + 句子 = 要是……呢？用来担心或设想。", items: [
    "What if [it rains]?|要是下雨怎么办？|",
    "What if [the bus is late]?|要是公交晚点呢？|",
    "What if [I get lost]?|要是我迷路了怎么办？|",
    "What if [nobody comes]?|要是没人来呢？|",
    "What if [we leave a bit earlier]?|要不我们早点出发？|也能用来提建议。"
  ]},
  { id: "y-doyouknow", cat: 3, pat: "Do you know where …?", zh: "你知道……在哪吗？", tip: "Do you know where + 主语 + 动词？注意后半句是陈述语序：\nDo you know where the toilet is?（不说 where is the toilet）", items: [
    "Do you know where [the toilet is]?|你知道厕所在哪吗？|",
    "Do you know where [I can buy stamps]?|你知道哪里能买邮票吗？|",
    "Do you know where [the nearest bank is]?|你知道最近的银行在哪吗？|",
    "Do you know where [she lives]?|你知道她住哪吗？|",
    "Do you know when [the shop opens]?|你知道店几点开门吗？|where 换成 when 就问时间。"
  ]},
  // ---- 建议和邀请
  { id: "y-howaboutn", cat: 4, pat: "How about …?", zh: "……怎么样？（提建议）", tip: "How about + 名词 / 动词-ing = 提建议。\n同义：What about…?", items: [
    "How about [Friday]?|周五怎么样？|",
    "How about [a barbie] on Sunday?|周日烧烤怎么样？|barbie = 烧烤。",
    "How about [going to the beach]?|去海边怎么样？|",
    "How about [we meet at ten]?|我们十点见怎么样？|也能接整句。",
    "What about [the blue one]?|那个蓝的怎么样？|同义：What about。"
  ]},
  { id: "y-whydont", cat: 4, pat: "Why don't we …?", zh: "我们不如……吧", tip: "Why don't we + 动词 = 我们……吧（友好的建议），不是在问原因。\nWhy don't you… = 你不如……", items: [
    "Why don't we [get takeaway] tonight?|今晚不如叫外卖吧。|",
    "Why don't we [go for a drive]?|我们不如开车出去转转吧。|",
    "Why don't we [ask the staff]?|我们不如问问店员吧。|",
    "Why don't you [have a rest]?|你不如休息一下吧。|",
    "Why don't you [give her a call]?|你不如给她打个电话吧。|"
  ]},
  { id: "y-letsgo", cat: 4, pat: "Let's …", zh: "我们……吧", tip: "Let's + 动词 = 我们一起……吧。\n不要做：Let's not…", items: [
    "Let's [grab a coffee].|我们去喝杯咖啡吧。|grab = 随便买、顺手拿。",
    "Let's [take the train].|我们坐火车吧。|",
    "Let's [have a break].|我们休息一下吧。|",
    "Let's [split the bill].|我们分开付吧。|",
    "Let's not [worry about it].|这事我们先别操心了。|"
  ]},
  { id: "y-youshould", cat: 4, pat: "You should …", zh: "你应该……，你最好……", tip: "You should + 动词 = 建议。\n更强烈：You'd better…（不然会有麻烦）。", items: [
    "You should [see a doctor].|你应该去看医生。|",
    "You should [try the fish and chips].|你应该尝尝炸鱼薯条。|",
    "You should [bring a jumper]. It gets cold.|你最好带件毛衣，会冷。|",
    "You shouldn't [swim here].|你不应该在这里游泳。|",
    "You'd better [hurry], the bus is coming.|你最好快点，公交来了。|You'd better 语气更强。"
  ]},
  { id: "y-wanna", cat: 4, pat: "Do you want to …?", zh: "你想……吗？（邀请）", tip: "Do you want to + 动词？ 朋友间最常用的邀请。\n口语连读成 Wanna…?；更客气：Would you like to…?", items: [
    "Do you want to [come over] for dinner?|想来我家吃饭吗？|",
    "Do you want to [watch the footy]?|想看橄榄球赛吗？|",
    "Do you want to [share a taxi]?|想一起打车吗？|",
    "Would you like to [join us]?|你想跟我们一起吗？|更客气。",
    "Would you like to [leave a message]?|您要留言吗？|电话里常听到。"
  ]},
  // ---- 感受和状态
  { id: "y-sickof", cat: 5, pat: "I'm sick of …", zh: "我受够了……", tip: "I'm sick of + 名词 / 动词-ing = 受够了，烦透了。\n同义：I'm tired of… / I'm fed up with…", items: [
    "I'm sick of [the rain].|这雨我受够了。|",
    "I'm sick of [waiting].|我等烦了。|",
    "I'm sick of [eating noodles].|面条我吃腻了。|",
    "I'm tired of [the noise].|这噪音我受够了。|同义：tired of。",
    "I'm fed up with [this traffic].|这交通我烦透了。|同义：fed up with。"
  ]},
  { id: "y-worried", cat: 5, pat: "I'm worried about …", zh: "我担心……", tip: "I'm worried about + 名词 / 动词-ing = 我担心……\n安慰别人：Don't worry about it.", items: [
    "I'm worried about [my mum].|我担心我妈妈。|",
    "I'm worried about [the bill].|我担心这张账单。|",
    "I'm worried about [the storm].|我担心这场风暴。|",
    "I'm worried about [missing the bus].|我怕赶不上公交。|",
    "Don't worry about [the dishes].|碗不用管了。|"
  ]},
  { id: "y-lookfwd", cat: 5, pat: "I'm looking forward to …", zh: "我很期待……", tip: "I'm looking forward to + 名词 / 动词-ing。注意 to 后面不是动词原形：\nI'm looking forward to seeing you.（不说 to see you）", items: [
    "I'm looking forward to [the weekend].|我很期待周末。|",
    "I'm looking forward to [seeing you].|我很期待见到你。|to 后接 -ing。",
    "I'm looking forward to [the holidays].|我很期待放假。|",
    "I'm looking forward to [meeting the new baby].|我很期待见到小宝宝。|",
    "I look forward to [hearing from you].|期待你的回复。|写邮件结尾用。"
  ]},
  { id: "y-usedto2", cat: 5, pat: "I'm used to …", zh: "我习惯了……", tip: "I'm used to + 名词 / 动词-ing = 已经习惯了。\n正在适应：I'm getting used to…\n注意和 I used to（以前常常）不一样。", items: [
    "I'm used to [the heat] now.|我现在习惯这种热了。|",
    "I'm used to [getting up early].|我习惯早起了。|",
    "I'm getting used to [driving on the left].|我在慢慢习惯靠左开车。|getting used to = 正在适应。",
    "I'm not used to [the accent] yet.|我还不太习惯这个口音。|",
    "I'm getting used to [the food here].|我在慢慢习惯这里的饮食。|"
  ]},
  { id: "y-cantwait", cat: 5, pat: "I can't wait to …", zh: "我等不及要……", tip: "I can't wait to + 动词 = 特别期待，等不及了。\nI can't wait for + 名词：I can't wait for Christmas.", items: [
    "I can't wait to [see you].|我等不及要见你了。|",
    "I can't wait to [go home].|我等不及要回家了。|",
    "I can't wait to [try it].|我等不及要试试了。|",
    "I can't wait for [the school holidays].|我等不及放假了。|can't wait for + 名词。",
    "I can't wait for [summer].|好期待夏天。|"
  ]},
  // ---- 经历和习惯
  { id: "y-everbeen", cat: 6, pat: "Have you ever …?", zh: "你……过吗？", tip: "Have you ever + 过去分词？ 问有没有这个经历。\n回答：Yes, I have. / No, never.", items: [
    "Have you ever [been to Cairns]?|你去过凯恩斯吗？|",
    "Have you ever [seen a koala]?|你见过考拉吗？|",
    "Have you ever [tried Vegemite]?|你尝过 Vegemite 吗？|",
    "Have you ever [driven in the city]?|你在市区开过车吗？|",
    "I've never [been camping].|我从来没露营过。|回答用 I've never…"
  ]},
  { id: "y-usedto", cat: 6, pat: "I used to …", zh: "我以前常常……（现在不了）", tip: "I used to + 动词原形 = 以前常这样，现在不了。\n问别人：Did you use to…?", items: [
    "I used to [be a teacher].|我以前是老师。|",
    "I used to [live in Sydney].|我以前住在悉尼。|",
    "I used to [smoke], but I quit.|我以前抽烟，后来戒了。|",
    "We used to [go fishing] every weekend.|我们以前每个周末都去钓鱼。|",
    "I didn't use to [like coffee].|我以前不喜欢咖啡。|否定用 didn't use to。"
  ]},
  { id: "y-ijust", cat: 6, pat: "I've just …", zh: "我刚刚……", tip: "I've just + 过去分词 = 刚刚做完。\n还没做：I haven't … yet.", items: [
    "I've just [got home].|我刚到家。|",
    "I've just [finished work].|我刚下班。|",
    "I've just [missed the bus].|我刚错过了公交。|",
    "I've just [sent you the photos].|我刚把照片发给你了。|",
    "I haven't [had lunch] yet.|我还没吃午饭。|还没：haven't … yet。"
  ]},
  { id: "y-takes", cat: 6, pat: "It takes me … to …", zh: "我做……要花……时间", tip: "It takes me + 时间 + to + 动词 = 我做某事要花多久。", items: [
    "It takes me [twenty minutes] to get to work.|我上班要二十分钟。|",
    "It takes me [an hour] to cook dinner.|我做晚饭要一个小时。|",
    "It took me [three years] to learn to drive.|我学开车用了三年。|过去用 took。",
    "It takes [ages] to find a park here.|这里找车位要找半天。|ages = 很久；park = 车位。",
    "It only takes [five minutes].|只要五分钟。|"
  ]},
  { id: "y-whenever", cat: 6, pat: "Every time I …, …", zh: "每次我……，就……", tip: "Every time + 句子, + 句子 = 每次……就……\n同义：Whenever I…", items: [
    "Every time I [call], it goes to voicemail.|每次我打电话都转到语音信箱。|",
    "Every time I [go to the shops], I forget something.|每次去买东西都会忘点什么。|",
    "Every time I [see that photo], I smile.|每次看到那张照片我都会笑。|",
    "Every time it [rains], the road floods.|每次下雨那条路都会淹。|",
    "Whenever I [feel stressed], I go for a walk.|每次压力大，我就去散步。|同义：Whenever。"
  ]},
  // ---- 说明情况
  { id: "y-problem", cat: 7, pat: "There's a problem with …", zh: "……有问题", tip: "There's a problem with + 东西 = ……出问题了。打电话报修、投诉的开头句。\n具体说：The … isn't working.", items: [
    "There's a problem with [my bill].|我的账单有问题。|",
    "There's a problem with [the hot water].|热水有问题。|",
    "There's a problem with [my order].|我的订单有问题。|",
    "The [air con] isn't working.|空调坏了。|具体说哪里坏了。",
    "The [toilet] keeps running.|马桶一直在漏水。|keeps + -ing = 一直。"
  ]},
  { id: "y-tryingto", cat: 7, pat: "I'm trying to …", zh: "我正想办法……", tip: "I'm trying to + 动词 = 我正在努力做。打电话说明来意很有用：I'm trying to pay my bill online, but…", items: [
    "I'm trying to [pay my bill online].|我想在网上交账单。|",
    "I'm trying to [find this address].|我在找这个地址。|",
    "I'm trying to [lose some weight].|我在努力减肥。|",
    "I'm trying to [save money].|我在努力存钱。|",
    "I'm trying to [get through to Centrelink].|我在想办法打通 Centrelink 的电话。|get through = 打通电话。"
  ]},
  { id: "y-supposed", cat: 7, pat: "I'm supposed to …", zh: "我本来应该……", tip: "I'm supposed to + 动词 = 按规定、按计划应该做（但可能没做成）。\nYou're not supposed to… = 按规定不能……", items: [
    "I'm supposed to [be at work] by nine.|我九点前该到单位。|",
    "I'm supposed to [take this with food].|这个药应该饭后吃。|",
    "We're supposed to [meet at the station].|我们本来约在车站见。|",
    "It's supposed to [be sunny] tomorrow.|明天应该是晴天。|天气预报用。",
    "You're not supposed to [park here].|这里不能停车。|"
  ]},
  { id: "y-ithink", cat: 7, pat: "I think I've …", zh: "我好像……了", tip: "I think I've + 过去分词 = 我好像（出了什么事）。说不太确定的坏消息很常用。", items: [
    "I think I've [lost my keys].|我好像把钥匙弄丢了。|",
    "I think I've [locked myself out].|我好像把自己锁在门外了。|",
    "I think I've [caught a cold].|我好像感冒了。|",
    "I think I've [been overcharged].|我好像被多收钱了。|",
    "I think I've [got the wrong number].|我好像打错电话了。|"
  ]},
  { id: "y-itsabout", cat: 7, pat: "I'm calling about …", zh: "我打电话是关于……", tip: "I'm calling about + 事情 = 打电话一开口就说明来意。\n也可以说 I'm ringing about…（澳洲常说 ring）。", items: [
    "I'm calling about [my car service].|我打电话问一下我的车保养的事。|",
    "I'm calling about [the job ad].|我打电话是关于招聘广告的。|",
    "I'm calling about [the unit for rent].|我打电话问一下出租的公寓。|",
    "I'm ringing about [my water bill].|我打电话是关于水费账单的。|澳洲常说 ring。",
    "I'm calling about [a parcel] I haven't received.|我打电话问一个还没收到的包裹。|"
  ]},
  { id: "y-sorryfor", cat: 7, pat: "Sorry for …", zh: "抱歉……", tip: "Sorry for + 名词 / 动词-ing = 为……道歉。\n也说 Sorry about…", items: [
    "Sorry for [the delay].|抱歉耽误了。|",
    "Sorry for [being late].|抱歉我迟到了。|",
    "Sorry for [the mess].|抱歉，屋里有点乱。|",
    "Sorry for [calling so late].|抱歉这么晚打电话。|",
    "Sorry about [that].|那事抱歉了。|同义：Sorry about。"
  ]}
];
})(window);
