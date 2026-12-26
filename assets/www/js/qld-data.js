/* OzTalk 昆士兰生活英语：词句分组、听力阅读、学习方法、免费学习网站
   内容全部原创。安全、租房、驾照等事实参考昆士兰州政府公开资料（© State of Queensland，CC BY 4.0），见 LIB.qldCredit。
   词句格式与 LIB.tafe 相同：英文|音标|中文|例句|例句中文|用法说明 */
(function (G) {
var LIB = G.LIB;
LIB.qld = [
  { id: "q-form", kind: "word", name: "填表必备词", icon: "📝", sub: "surname、given names、postcode…", lv: "零基础", tip: "在昆州看病、上学、租房、办卡都要填表。表格用词是固定的，认识下面这些词，大部分表格就能自己填。\n三个容易错的地方：\n① surname 填姓，given names 填名\n② 日期是“日/月/年”：3/12 是 12 月 3 日\n③ 表格常写 BLOCK LETTERS，意思是全部用大写字母", drill: [
      ["Surname 这一栏，王小明应该填？", ["Wang", "Xiaoming", "Wang Xiaoming"], 0, "surname = family name 姓。"],
      ["On an Australian form, what date is 05/11/2026?", ["The fifth of November", "The eleventh of May", "You can't tell"], 0, "澳洲先写日、再写月：05/11 = 11 月 5 日。"],
      ["“Please use BLOCK LETTERS” 是什么意思？", ["全部用大写字母写", "写在方框外面", "用铅笔写"], 0, "block letters / capital letters 大写字母。"],
      ["“Delete whichever does not apply” 要你做什么？", ["把不符合的选项划掉", "把整张表删掉", "全部打勾"], 0, "apply 在这里是“适用”。"]
    ], items: [
      "surname|ˈsɜːneɪm|姓|Please write your surname first.|请先写您的姓。|也叫 family name 或 last name。",
      "given names|ˈɡɪvən neɪmz|名字（不含姓）|Write your given names as they appear on your passport.|名字请按护照上的写法填。|也叫 first name。",
      "date of birth|ˌdeɪt əv ˈbɜːθ|出生日期|What's your date of birth?|您的出生日期是？|常缩写成 DOB，按日/月/年写。",
      "postcode|ˈpəʊstkəʊd|邮编|The postcode for Brisbane City is four thousand.|布里斯班市中心的邮编是 4000。|澳洲邮编是四位数，昆州多以 4 开头。",
      "signature|ˈsɪɡnətʃə|签名|We need your signature at the bottom.|需要您在底部签名。|动词是 sign：Please sign here。",
      "next of kin|ˌnekst əv ˈkɪn|最近的亲属|Who is your next of kin?|您最近的亲属是谁？|医院表格常见，一般填配偶、父母或成年子女。",
      "emergency contact|ɪˌmɜːdʒənsi ˈkɒntækt|紧急联系人|My wife is my emergency contact.|我的紧急联系人是我太太。|要填姓名、关系和电话。",
      "occupation|ˌɒkjəˈpeɪʃən|职业|Please write your occupation here.|请在这里写您的职业。|就是问你做什么工作。",
      "country of birth|ˌkʌntri əv ˈbɜːθ|出生国家|My country of birth is China.|我的出生国是中国。|",
      "optional|ˈɒpʃənəl|选填的|This question is optional.|这个问题可以不填。|反义词是 required 或 mandatory 必填的。",
      "tick the box|ˌtɪk ðə ˈbɒks|在方框里打勾|Please tick the box that applies to you.|请在符合您情况的方框里打勾。|美式说 check the box。",
      "attach|əˈtætʃ|附上|Please attach a copy of your visa.|请附上签证复印件。|名词 attachment 附件。"
    ]},
  { id: "q-help", kind: "chunk", name: "听不懂怎么办、要口译员", icon: "🗣️", sub: "Could I have an interpreter?", lv: "零基础", tip: "听不懂不丢脸，不懂装懂才容易出事，尤其是看病、签合同、见警察的时候。\n按这个顺序来：\n① 请对方说慢一点\n② 请对方写下来\n③ 重复一遍自己的理解，请对方确认\n④ 还是不行，就要求口译员\n全国口译电话 TIS National：131 450，24 小时有人接。很多政府机构会承担口译费，先问一句。", drill: [
      ["想请对方说慢一点，最礼貌的是？", ["Could you speak a bit more slowly, please?", "Speak slow!", "You are too fast."], 0, "Could you… please? 最稳妥。"],
      ["确认自己有没有听对，用哪句开头？", ["So, just to check…", "By the way…", "No worries…"], 0, "Just to check 后面接你的理解。"],
      ["TIS National 131 450 提供什么服务？", ["电话口译", "免费律师", "救护车"], 0, "TIS = Translating and Interpreting Service。"],
      ["interpreter 和 translator 的区别？", ["前者口译，后者笔译", "前者笔译，后者口译", "完全一样"], 0, "说的用 interpreter，写的用 translator。"]
    ], items: [
      "Could you speak a bit more slowly, please?||您能说慢一点吗？|I'm still learning English. Could you speak a bit more slowly, please?|我还在学英语，您能说慢一点吗？|先说自己在学英语，对方会更有耐心。",
      "Could you write that down for me?||您能帮我写下来吗？|I didn't catch the address. Could you write that down for me?|地址我没听清，能帮我写下来吗？|",
      "Could I have a Mandarin interpreter, please?|ɪnˈtɜːprətə|能给我找一位普通话口译员吗？|This is important. Could I have a Mandarin interpreter, please?|这件事很重要，能给我找位普通话口译员吗？|粤语口译员是 Cantonese interpreter。",
      "Is there a cost for the interpreter?||口译要收费吗？|Is there a cost for the interpreter, or is it free?|口译要收费吗，还是免费的？|",
      "So, just to check, you need two forms?||我确认一下，您需要两份表格？|So, just to check, you need two forms by Friday?|我确认一下，您周五前需要两份表格？|用自己的话重复一遍，是最好的防错办法。",
      "What does that word mean?||那个词是什么意思？|Sorry, what does that word mean?|不好意思，那个词是什么意思？|别说 What means that word。",
      "Could you say that in simple English?||您能用简单的英语说吗？|That's a bit hard for me. Could you say that in simple English?|这对我有点难，您能用简单的英语说吗？|",
      "I understand some of it, but not everything.||我听懂了一部分，但不是全部|I understand some of it, but not everything. Can we go over it again?|我听懂了一部分，能再过一遍吗？|比 I don't understand 更具体。",
      "I'd like to read it before I sign.||我想先看完再签|Thanks, but I'd like to read it before I sign.|谢谢，但我想先看完再签。|看不懂的文件千万别急着签。",
      "Can I take this home and read it?||我可以带回家看吗？|Can I take this home and read it with my family?|我可以带回家和家人一起看吗？|"
    ]},
  { id: "q-weather", kind: "word", name: "暴雨、洪水、气旋词汇", icon: "🌀", sub: "cyclone、flash flooding、evacuate…", lv: "初级", story: "warn", tip: "昆州夏天多雷暴、暴雨和洪水，北部还有热带气旋（cyclone，和台风是同一类天气）。\n先认识这些词，新闻和手机警报就能听懂大半。\n生命危险打 000；房屋被风雨损坏、需要帮忙打 SES：132 500。", items: [
      "cyclone|ˈsaɪkləʊn|热带气旋|The cyclone will cross the coast tonight.|气旋今晚登陆。|和台风（typhoon）、飓风（hurricane）是同一类天气，各地叫法不同。",
      "flash flooding|ˌflæʃ ˈflʌdɪŋ|突发洪水|Heavy rain may cause flash flooding.|暴雨可能引发突发洪水。|flash 表示来得很快。",
      "floodwater|ˈflʌdwɔːtə|洪水、积水|Never drive through floodwater.|绝对不要开车涉水。|",
      "storm surge|ˌstɔːm ˈsɜːdʒ|风暴潮|People near the beach were told about the storm surge.|海边的居民收到了风暴潮提醒。|气旋把海水推上岸。",
      "evacuate|ɪˈvækjueɪt|撤离|We had to evacuate at midnight.|我们半夜不得不撤离。|名词 evacuation。",
      "shelter|ˈʃeltə|避难；避难所|Take shelter away from the windows.|找远离窗户的地方躲避。|take shelter 躲避。",
      "sandbag|ˈsændbæɡ|沙袋|The council is giving out sandbags today.|市政府今天发放沙袋。|放在门口挡水。",
      "power outage|ˈpaʊər ˌaʊtɪdʒ|停电|There's a power outage in our street.|我们这条街停电了。|口语也说 blackout。",
      "torch|tɔːtʃ|手电筒|Keep a torch and spare batteries in the kit.|应急包里放好手电筒和备用电池。|美式说 flashlight。",
      "gutter|ˈɡʌtə|屋檐排水槽|Clean the gutters before storm season.|雷暴季之前要清理排水槽。|堵住了雨水会倒灌进屋。",
      "hail|heɪl|冰雹|The hail damaged my car.|冰雹把我的车砸坏了。|a hailstorm 一场冰雹。",
      "road closure|ˈrəʊd ˌkləʊʒə|道路封闭|Check for road closures before you leave.|出门前先查有没有封路。|昆州路况电话 13 19 40。"
    ]},
  { id: "q-warn", kind: "chunk", name: "看懂警报、准备应急包", icon: "🚨", sub: "Advice → Watch and Act → Emergency Warning", lv: "初级", story: "warn", tip: "澳洲的灾害警报分三级，由轻到重：\n🟡 Advice：暂时没有危险，留意消息\n🟠 Watch and Act：情况在变化，现在就按计划行动\n🔴 Emergency Warning：你有危险，立刻行动\n应急包按每人至少三天准备：饮用水（每人至少 10 升）、不易坏的食物、常用药、手电筒、收音机、充电宝、现金、重要文件。\n（参考：昆州政府 Severe Weather Safety Guide，CC BY 4.0）", drill: [
      ["三级警报里最严重的是？", ["Emergency Warning", "Watch and Act", "Advice"], 0, "Emergency Warning：立刻行动。"],
      ["收到 Watch and Act，应该？", ["现在就按计划行动", "继续睡觉", "等升级了再说"], 0, "情况在变化，act = 行动。"],
      ["The road ahead is flooded. What should you do?", ["Turn around and find another way.", "Drive through slowly.", "Follow the car in front."], 0, "昆州的口号：If it's flooded, forget it. 掉头换路。"],
      ["树倒了压坏屋顶，没人受伤，打哪个电话？", ["SES 132 500", "000", "131 450"], 0, "风雨造成的房屋损坏找 SES；有生命危险才打 000。"],
      ["During a cyclone, the wind suddenly stops. What should you do?", ["Stay inside and wait for the official all-clear.", "Go outside and have a look.", "Get in the car and leave."], 0, "那可能是风眼（the eye），后面会有更强的风。"]
    ], items: [
      "If it's flooded, forget it.||水淹了就别过|The road's under water. If it's flooded, forget it.|路被水淹了。水淹了就别过。|昆州政府的防洪口号，人人会说。",
      "Do you have an emergency kit?||你有应急包吗？|Storm season's coming. Do you have an emergency kit?|雷暴季要来了，你有应急包吗？|kit 成套的用品。",
      "We need to leave now.||我们得马上走|It's an emergency warning. We need to leave now.|是紧急警报，我们得马上走。|",
      "Which evacuation centre should we go to?||我们该去哪个避难中心？|Excuse me, which evacuation centre should we go to?|请问我们该去哪个避难中心？|",
      "Move the car under cover.||把车停到有遮挡的地方|Hail's coming. Move the car under cover.|要下冰雹了，把车停到有遮挡的地方。|under cover 有遮蔽。",
      "Tie down anything loose outside.||把外面松动的东西绑好|Tie down anything loose outside, like chairs and bins.|把外面松动的东西绑好，比如椅子和垃圾桶。|强风里它们会飞起来伤人。",
      "Stay away from the windows.||远离窗户|Stay inside and stay away from the windows.|待在屋里，远离窗户。|",
      "The power's gone out.||停电了|The power's gone out. Where's the torch?|停电了，手电筒在哪？|",
      "Is it safe to go home yet?||现在可以安全回家了吗？|Do you know if it's safe to go home yet?|您知道现在可以安全回家了吗？|",
      "A tree has fallen on our roof.||一棵树倒在我们屋顶上了|Hi, a tree has fallen on our roof and water's coming in.|你好，一棵树倒在我们屋顶上，开始漏水了。|打 SES 132 500 时用。"
    ]},
  { id: "q-beach", kind: "chunk", name: "海滩、水母和鳄鱼", icon: "🏖️", sub: "Swim between the flags", lv: "初级", story: "flags", tip: "昆州海滩很美，但要懂规则：\n🔴🟡 红黄旗之间：有救生员，在这里游\n🔴 红旗：海滩关闭，不准下水\n🟡 黄旗：水里可能有危险，要小心\n被离岸流（rip）卷走：保持冷静，不要逆流硬游；举手求救，漂浮省力。\n北部 11 月到次年 5 月是水母高发季。被箱型水母蜇伤：打 000，用醋（vinegar）浇在伤处。\n北部的河、海都可能有鳄鱼，没有警示牌也不代表安全。\n（参考：qld.gov.au，CC BY 4.0）", drill: [
      ["Where should you swim at the beach?", ["Between the red and yellow flags", "Next to the red flag", "Where nobody else is"], 0, "红黄旗之间有救生员看护：Swim between the flags。"],
      ["What does a red flag on the beach mean?", ["The beach is closed. Don't go in the water.", "It's good for surfing.", "There's free parking."], 0, "Red flag = beach closed，海滩关闭，不能下水。"],
      ["You're caught in a rip. What should you do first?", ["Stay calm, float and raise your arm for help.", "Swim hard straight back to the beach.", "Dive under the water."], 0, "逆流硬游会很快没力气。先漂浮、举手求救。"],
      ["Someone is stung by a box jellyfish in North Queensland. What do you pour on it?", ["Vinegar", "Fresh water", "Cola"], 0, "Pour vinegar on it，同时打 000。"]
    ], items: [
      "Swim between the flags.||在旗子之间游泳|Always swim between the flags.|一定要在旗子之间游泳。|红黄旗，中间有救生员看着。",
      "Is it safe to swim here today?||今天这里可以游泳吗？|Hi, is it safe to swim here today?|你好，今天这里可以安全游泳吗？|可以直接问救生员 lifeguard。",
      "Are there any stingers at the moment?|ˈstɪŋəz|现在有水母吗？|Are there any stingers at the moment, or is it OK?|现在有水母吗，还是没问题？|stinger 是澳洲人对会蜇人的水母的统称。",
      "I got caught in a rip.||我被离岸流卷住了|I got caught in a rip, but a lifesaver helped me.|我被离岸流卷住了，还好救生员帮了我。|rip = rip current。",
      "Raise your arm and float.||举起手，漂在水上|If you get tired, raise your arm and float.|累了就举起手，漂在水上。|举手是求救信号。",
      "He's been stung by a jellyfish.|ˈdʒelifɪʃ|他被水母蜇了|Help! He's been stung by a jellyfish.|救命！他被水母蜇了。|sting – stung – stung。",
      "Is there any vinegar nearby?|ˈvɪnɪɡə|附近有醋吗？|He's been stung. Is there any vinegar nearby?|他被蜇了，附近有醋吗？|北部很多海滩有免费的醋站。",
      "Where can I hire a stinger suit?||哪里可以租防水母衣？|Where can I hire a stinger suit for tomorrow?|哪里可以租明天用的防水母衣？|hire 租用（短期）。",
      "Are there crocs in this river?|krɒks|这条河里有鳄鱼吗？|Before we go in, are there crocs in this river?|下水之前问一下，这条河里有鳄鱼吗？|croc = crocodile。",
      "Stay well back from the water's edge.||离水边远一点|This is croc country, so stay well back from the water's edge.|这里是鳄鱼区，离水边远一点。|"
    ]},
  { id: "q-heat", kind: "chunk", name: "热天干活和工作安全", icon: "🥵", sub: "I need to take a break in the shade", lv: "中级", story: "heat", tip: "昆州夏天又热又潮，工厂、工地、农场、厨房都容易中暑。\n身体不舒服要马上说，这不是偷懒。雇主有责任保证工作场所安全，包括提供凉的饮用水和休息的地方。\n看到危险（hazard）要报告（report）。\n昆州工作安全机构 WorkSafe Queensland：1300 362 128。", drill: [
      ["“hazard” 是？", ["可能造成伤害的危险因素", "休息时间", "工资单"], 0, "报告危险：report a hazard。"],
      ["You feel dizzy and sick at work on a hot day. What should you do first?", ["Tell your supervisor and rest in the shade.", "Keep going until the end of your shift.", "Have a coffee and keep working."], 0, "头晕恶心可能是中暑的早期表现，马上告诉主管。"],
      ["“I don't feel safe doing this” 的作用是？", ["礼貌说明这样做不安全", "说自己很懒", "请求涨工资"], 0, "描述自己的感受，不指责别人。"]
    ], items: [
      "I'm feeling dizzy.|ˈdɪzi|我头晕|I'm feeling dizzy. I need to sit down.|我头晕，得坐下。|不舒服要马上说出来。",
      "I need to take a break in the shade.||我需要到阴凉处休息一下|It's boiling. I need to take a break in the shade.|太热了，我需要到阴凉处休息一下。|shade 阴凉处。",
      "Where can I fill up my water bottle?||哪里可以装水？|Where can I fill up my water bottle on this site?|这个工地哪里可以装水？|",
      "Can we start earlier because of the heat?||天太热，我们能早点开工吗？|It'll be thirty-eight today. Can we start earlier because of the heat?|今天 38 度，能早点开工吗？|",
      "I'd like to report a hazard.|ˈhæzəd|我想报告一个安全隐患|I'd like to report a hazard. There's oil on the floor.|我想报告一个隐患，地上有油。|",
      "I don't feel safe doing this.||我觉得这样做不安全|I don't feel safe doing this without a harness.|没有安全带，我觉得这样做不安全。|harness 安全带、吊带。",
      "Has anyone shown you how to use this?||有人教过你怎么用这个吗？|Hang on. Has anyone shown you how to use this?|等一下，有人教过你怎么用这个吗？|",
      "I haven't been trained on this machine.||我没受过这台机器的培训|Sorry, I haven't been trained on this machine.|抱歉，我没受过这台机器的培训。|没培训就不要碰。",
      "You're looking a bit red. Are you OK?||你脸有点红，还好吗？|Hey mate, you're looking a bit red. Are you OK?|嘿，你脸有点红，还好吗？|互相照看，是澳洲工地的习惯。",
      "Slip, slop, slap.||穿上、涂上、戴上（防晒口号）|Don't forget: slip, slop, slap before you go out.|出门前别忘了穿上、涂上、戴上。|slip on a shirt, slop on sunscreen, slap on a hat。"
    ]},
  { id: "q-rent", kind: "chunk", name: "在昆州租房", icon: "🔑", sub: "bond、entry condition report、RTA…", lv: "中级", story: "rent", tip: "昆州管租房的机构叫 RTA（Residential Tenancies Authority），电话 1300 366 311，有免费口译。\n几条实用规则：\n① 入住要填 entry condition report（房屋状况报告），拍照留底，退租时靠它说话\n② 涨租至少间隔 12 个月，一般租约要提前两个月书面通知\n③ 漏气、爆水管、电路危险属于 emergency repairs（紧急维修）\n④ 正常磨损叫 fair wear and tear，不用你赔\n规则会变，以 rta.qld.gov.au 为准。", drill: [
      ["In Queensland, how often can the landlord put the rent up?", ["Once every 12 months at most", "Every 3 months", "Any time"], 0, "参考 RTA：两次涨租至少隔 12 个月。"],
      ["地毯用了几年自然变薄，属于？", ["fair wear and tear", "damage", "bond"], 0, "正常磨损，不用赔。"],
      ["刚入住发现墙上有洞，应该？", ["写进 entry condition report 并拍照", "自己补上", "什么都不说"], 0, "不写清楚，退租时可能算到你头上。"],
      ["半夜水管爆了，属于？", ["emergency repairs", "routine repairs", "renovation"], 0, "紧急维修，马上联系中介或指定的维修人员。"]
    ], items: [
      "How much is the bond?|bɒnd|押金是多少？|How much is the bond, and when do I pay it?|押金是多少，什么时候付？|澳洲租房押金叫 bond，不叫 deposit。",
      "I'd like to add this to the condition report.||我想把这个写进房屋状况报告|There's a crack here. I'd like to add this to the condition report.|这里有条裂缝，我想写进房屋状况报告。|入住第一周最重要的一句话。",
      "I took photos when I moved in.||我搬进来时拍了照|That mark was already there. I took photos when I moved in.|那个印子本来就有，我搬进来时拍了照。|",
      "It's just fair wear and tear.||这只是正常磨损|The carpet is ten years old. It's just fair wear and tear.|地毯十年了，这只是正常磨损。|退租争议里的关键词。",
      "There's a gas leak. It's urgent.||煤气漏了，很紧急|Hi, there's a gas leak in the kitchen. It's urgent.|你好，厨房煤气漏了，很紧急。|先离开，再打电话。",
      "When can someone come and fix it?||什么时候能派人来修？|The oven's broken. When can someone come and fix it?|烤箱坏了，什么时候能派人来修？|",
      "Could you put that in writing, please?||您能写成书面的吗？|Thanks for telling me. Could you put that in writing, please?|谢谢告知，您能写成书面的吗？|涨租、维修承诺都要书面。",
      "When was the last rent increase?||上次涨租是什么时候？|Before we talk about it, when was the last rent increase?|谈之前先问一下，上次涨租是什么时候？|",
      "I'd like to give notice.||我想通知退租|I'd like to give notice. We're moving out next month.|我想通知退租，我们下个月搬走。|辞职也用 give notice。",
      "How do I get my bond back?||我怎么拿回押金？|We've cleaned the whole place. How do I get my bond back?|我们全部打扫干净了，怎么拿回押金？|"
    ]},
  { id: "q-bus", kind: "chunk", name: "坐公交、火车和渡轮", icon: "🚌", sub: "50 cent fares、go card、platform…", lv: "零基础", story: "fares", tip: "昆州 Translink 的公交、火车、渡轮、轻轨多数是一口价 50 cents。东南昆州可以刷 go card 或银行卡。\n机场线 Airtrain 另外收费。\n上车刷一次、下车刷一次：tap on、tap off（也说 touch on / touch off）。", items: [
      "Does this bus go to the city?||这趟车去市中心吗？|Hi, does this bus go to the city?|你好，这趟车去市中心吗？|the city 指市中心。",
      "Which platform for the airport train?||去机场的火车在几号站台？|Excuse me, which platform for the airport train?|请问去机场的火车在几号站台？|",
      "Is it still fifty cents?||还是五毛钱吗？|Is it still fifty cents to anywhere?|去哪儿都还是五毛钱吗？|机场线除外。",
      "Don't forget to tap off.||下车别忘了刷卡|This is our stop. Don't forget to tap off.|我们到站了，下车别忘了刷卡。|",
      "Can I use my bank card?||我可以刷银行卡吗？|I don't have a go card. Can I use my bank card?|我没有 go card，可以刷银行卡吗？|",
      "How many stops until South Bank?||到 South Bank 还有几站？|Excuse me, how many stops until South Bank?|请问到 South Bank 还有几站？|",
      "Could you let me know when we get there?||到了能告诉我一声吗？|I'm new here. Could you let me know when we get there?|我刚来，到了能告诉我一声吗？|可以跟司机说。",
      "Does the ferry run on Sundays?||渡轮周日开吗？|Does the ferry run on Sundays, and how often?|渡轮周日开吗，多久一班？|run 指车船运行。",
      "Is this seat taken?||这个座位有人吗？|Excuse me, is this seat taken?|请问这个座位有人吗？|",
      "Cheers, driver!||谢谢师傅！|Cheers, driver! Have a good one.|谢谢师傅，祝你愉快！|澳洲人下车会跟司机道谢。"
    ]},
  { id: "q-drive", kind: "chunk", name: "昆州驾照和开车", icon: "🚗", sub: "learner、P plates、rego、give way…", lv: "中级", tip: "持永居等 resident visa 或澳洲公民，在昆州住满 3 个月后，就不能再用海外驾照开车，要换昆州驾照。\n转换要带：海外驾照原件、NAATI 认可的英文翻译（驾照不是英文时）、身份证明原件和昆州住址证明。\n除非你的情况可以免考，否则要考交规（road rules test）和路考（practical driving test）。\n规则会变，以 qld.gov.au 为准。", drill: [
      ["You're a permanent resident in Queensland. How long can you drive on your overseas licence?", ["Three months", "Three years", "As long as you like"], 0, "住满 3 个月后要换昆州驾照（参考 qld.gov.au）。"],
      ["Your licence is in Chinese. What else do you need?", ["An English translation from an accredited translator", "A translation you write yourself", "Nothing else"], 0, "要 NAATI 认可译员的英文翻译。"],
      ["路牌 GIVE WAY 是什么意思？", ["让行", "单行道", "禁止停车"], 0, "美式写 YIELD。"],
      ["rego 是什么？", ["车辆注册", "驾照", "汽油"], 0, "registration 的缩写。"]
    ], items: [
      "I'd like to transfer my overseas licence.||我想转换海外驾照|Hi, I'd like to transfer my overseas licence to a Queensland one.|你好，我想把海外驾照换成昆州驾照。|英式、澳式名词拼 licence。",
      "Do I need to sit a test?||我需要考试吗？|I've been driving for ten years. Do I need to sit a test?|我开了十年车，需要考试吗？|sit a test 参加考试。",
      "Here's my licence and the translation.||这是我的驾照和翻译件|Here's my licence and the translation from an approved translator.|这是我的驾照和认可译员的翻译件。|",
      "I'd like to book a practical driving test.||我想预约路考|I'd like to book a practical driving test for next week.|我想预约下周的路考。|",
      "Give way to the right.||让右边的车先行|At a roundabout, give way to the right.|在环岛，让右边的车先行。|澳洲靠左行驶。",
      "Is my rego still current?|ˈredʒəʊ|我的车辆注册还有效吗？|Can I check if my rego is still current?|我能查一下车辆注册还有没有效吗？|current 在有效期内。",
      "You can't park here.||这里不能停车|Sorry, you can't park here. It's a bus zone.|抱歉，这里不能停车，这是公交区。|",
      "I didn't see the sign.||我没看到标志|I'm sorry, officer. I didn't see the sign.|对不起，警官，我没看到标志。|",
      "Watch out for roos at dusk.||黄昏时小心袋鼠|If you're driving out west, watch out for roos at dusk.|往西开的话，黄昏时小心袋鼠。|roo = kangaroo。",
      "Can you do a hill start?||你会坡道起步吗？|The examiner asked me to do a hill start.|考官让我做坡道起步。|路考常见项目。"
    ]},
  { id: "q-health", kind: "chunk", name: "打 13 HEALTH 问护士", icon: "🩺", sub: "24 小时护士热线", lv: "中级", tip: "昆州 13 HEALTH（13 43 25 84）是 24 小时的健康热线，由注册护士接听，帮你判断要去急诊、看 GP 还是在家观察。费用是一次市话。\n护士不会下诊断。有生命危险时直接打 000。\n打之前准备好：病人年龄、什么症状、什么时候开始、在吃什么药。", items: [
      "I'm calling about my son.||我打电话是想问我儿子的情况|Hi, I'm calling about my son. He's three.|你好，我想问我儿子的情况，他三岁。|",
      "It started last night.||是昨晚开始的|He has a rash. It started last night.|他起疹子了，昨晚开始的。|说症状一定带时间。",
      "It's getting worse.||越来越严重了|The pain is getting worse.|疼得越来越厉害了。|好转：It's getting better。",
      "It comes and goes.||时有时无|The pain comes and goes.|一阵一阵地疼。|",
      "He can't keep anything down.||他吃什么吐什么|He can't keep anything down, not even water.|他吃什么吐什么，连水都不行。|护士特别关心这一点。",
      "Should I take her to emergency?||我该带她去急诊吗？|Should I take her to emergency, or can it wait?|该带她去急诊吗，还是可以等等？|这个电话最重要的一问。",
      "What should I look out for?||我要留意什么？|If we stay home tonight, what should I look out for?|今晚在家的话，我要留意什么？|",
      "She's allergic to penicillin.|ˌpenɪˈsɪlɪn|她对青霉素过敏|Please note she's allergic to penicillin.|请注意，她对青霉素过敏。|",
      "He's up to date with his vaccinations.|ˌvæksɪˈneɪʃənz|他的疫苗都打齐了|Yes, he's up to date with his vaccinations.|是的，他的疫苗都打齐了。|",
      "How soon should we see a doctor?||我们要多快去看医生？|How soon should we see a doctor, today or tomorrow?|要多快去看医生，今天还是明天？|"
    ]},
  { id: "q-gov", kind: "word", name: "办事和文件用词", icon: "🏛️", sub: "certified copy、statutory declaration…", lv: "中级", tip: "很多申请要交 certified copy（经认证的复印件）。在昆州可以找 JP（Justice of the Peace，太平绅士）免费办理，很多图书馆、购物中心和法院都有值班的 JP。\n去之前带好：原件、复印件、身份证件。需要当面签的文件不要提前签。\n昆州政府总机：13 QGOV（13 74 68）。", items: [
      "certified copy|ˌsɜːtɪfaɪd ˈkɒpi|经认证的复印件|They need a certified copy of my passport.|他们要我护照的认证复印件。|由 JP 等人核对原件后签字。",
      "witness|ˈwɪtnəs|见证；证人|Can you witness my signature?|您能见证我签名吗？|动词、名词都行。",
      "statutory declaration|ˌstætʃətri dekləˈreɪʃən|法定声明|I had to sign a statutory declaration.|我得签一份法定声明。|口语叫 stat dec。",
      "original|əˈrɪdʒənəl|原件；原来的|Please bring the original and one copy.|请带原件和一份复印件。|",
      "proof of address|ˌpruːf əv əˈdres|住址证明|A power bill is fine as proof of address.|电费单可以当住址证明。|",
      "eligible|ˈelɪdʒəbəl|符合条件的|Am I eligible for this program?|我符合这个项目的条件吗？|反义词 ineligible。",
      "application|ˌæplɪˈkeɪʃən|申请；申请表|Your application is being processed.|您的申请正在处理中。|",
      "reference number|ˈrefrəns ˌnʌmbə|编号；查询号|Please keep this reference number.|请保存好这个编号。|打电话查进度要用。",
      "concession|kənˈseʃən|优惠、减免|Do you have a concession card?|您有优惠卡吗？|老人、学生、低收入者常有。",
      "council|ˈkaʊnsəl|市政府、地方政府|Call the council about the broken footpath.|人行道坏了，打电话给市政府。|垃圾、停车、图书馆都归它管。",
      "resident|ˈrezɪdənt|居民|This service is free for residents.|这项服务对居民免费。|permanent resident 永久居民。",
      "lodge|lɒdʒ|提交（申请、投诉）|You can lodge the form online.|您可以在网上提交表格。|比 submit 更正式，政府网站常用。"
    ]},
  { id: "q-school", kind: "chunk", name: "昆州学校用语", icon: "🎒", sub: "Prep、tuckshop、pupil-free day…", lv: "中级", story: "newsletter", tip: "昆州的小学从 Prep（预备年级）开始。当年 6 月 30 日前满 5 岁，可以上当年的 Prep。\n有的公立学校按学区（catchment）招生，要带住址证明。\n英语不是母语的孩子可以得到 EAL/D 支持（英语作为附加语言或方言），报名时主动问。", drill: [
      ["tuckshop 是？", ["学校小卖部", "校服店", "图书馆"], 0, "南方各州多叫 canteen。"],
      ["catchment 是？", ["学区", "学费", "放学时间"], 0, "in catchment = 在学区内。"],
      ["pupil-free day 那天？", ["老师上班，学生不用上学", "全校郊游", "免学费"], 0, "也叫 student-free day。"]
    ], items: [
      "I'd like to enrol my daughter in Prep.||我想给女儿报名上 Prep|Hi, I'd like to enrol my daughter in Prep for next year.|你好，我想给女儿报名上明年的 Prep。|enrol 报名入学，澳洲拼一个 l。",
      "Are we in the catchment?|ˈkætʃmənt|我们在学区内吗？|We live on Smith Street. Are we in the catchment?|我们住 Smith 街，在学区内吗？|",
      "Is there any English support?||有英语方面的帮助吗？|She's still learning English. Is there any English support?|她还在学英语，学校有英语方面的帮助吗？|",
      "What does she need to bring?||她需要带什么？|What does she need to bring on the first day?|第一天她需要带什么？|",
      "Can I order from the tuckshop online?||我可以网上订小卖部的午餐吗？|Can I order from the tuckshop online, or do I pay cash?|可以网上订小卖部午餐吗，还是付现金？|",
      "He's away sick today.||他今天生病请假|Hi, it's Leo's dad. He's away sick today.|你好，我是 Leo 的爸爸，他今天生病请假。|打给学校前台的标准说法。",
      "I'm running late for pick-up.||我接孩子要晚到了|Sorry, I'm running late for pick-up. I'll be ten minutes.|抱歉，我接孩子要晚到了，十分钟左右。|送：drop-off。",
      "No hat, no play.||没戴帽子就不能在外面玩|Don't forget his hat. No hat, no play!|别忘了他的帽子，没戴帽子就不能在外面玩！|昆州小学的规矩，太阳太毒。",
      "Could I make a time to see the teacher?||我可以约个时间见老师吗？|Could I make a time to see the teacher this week?|这周我可以约个时间见老师吗？|",
      "Is there school on Monday?||周一上学吗？|Is there school on Monday, or is it a pupil-free day?|周一上学吗，还是学生不用来？|"
    ]},
  { id: "q-lingo", kind: "aussie", name: "昆州人才这么说", icon: "🍍", sub: "togs、Ekka、Brissie、Origin…", lv: "有趣", tip: "每个州都有自己的说法。昆州人管泳衣叫 togs，悉尼人叫 swimmers，墨尔本人叫 bathers。用对了，当地人会眼前一亮。", items: [
      "togs|tɒɡz|泳衣|Grab your togs, we're going to the pool.|带上泳衣，我们去泳池。|昆州说法。悉尼叫 swimmers，墨尔本叫 bathers。",
      "Brissie|ˈbrɪzi|布里斯班|We've lived in Brissie for five years.|我们在布里斯班住了五年。|注意读 /z/。也有人写 Brizzy。",
      "the Goldie|ðə ˈɡəʊldi|黄金海岸|We're heading down to the Goldie on the weekend.|我们周末去黄金海岸。|Gold Coast 的昵称。",
      "the Sunny Coast|ðə ˈsʌni ˌkəʊst|阳光海岸|My parents retired to the Sunny Coast.|我爸妈退休后搬去了阳光海岸。|Sunshine Coast 的昵称。",
      "the Ekka|ði ˈekə|布里斯班皇家农展会|We take the kids to the Ekka every August.|我们每年八月带孩子去农展会。|来自 exhibition。布里斯班有一天公众假期。",
      "Queenslander|ˈkwiːnzləndə|昆州人；高脚木屋|They bought an old Queenslander with a big veranda.|他们买了栋带大阳台的老式高脚木屋。|两个意思，看上下文。",
      "State of Origin|ˌsteɪt əv ˈɒrɪdʒɪn|州际橄榄球大赛|Who are you going for in State of Origin?|州际大赛你支持哪边？|昆州对新州，昆州穿 maroon 栗红色。",
      "Up the Maroons!|məˈrəʊnz|昆州队加油！|It's Origin night. Up the Maroons!|今晚是州际大赛，昆州队加油！|当地读 /məˈrəʊnz/，和“栗色”常见的 /məˈruːn/ 不同。",
      "schoolies|ˈskuːliz|高中毕业狂欢周|The Gold Coast is packed during schoolies.|毕业狂欢周黄金海岸挤满了人。|每年 11 月左右，建议避开。",
      "FNQ|ˌef en ˈkjuː|远北昆士兰|They moved up to FNQ for work.|他们为了工作搬去了远北昆士兰。|Far North Queensland，凯恩斯一带。",
      "Moreton Bay bug|ˌmɔːtən beɪ ˈbʌɡ|摩顿湾虾（扇虾）|You have to try the Moreton Bay bugs.|你一定要尝尝摩顿湾虾。|名字有 bug，其实是美味海鲜。",
      "muggy|ˈmʌɡi|闷热潮湿的|It's so muggy today, I can't sleep.|今天太闷热了，我睡不着。|昆州夏天天天用得上。"
    ]},
  { id: "q-senior", kind: "chunk", name: "长者和家人的日常", icon: "👵", sub: "Seniors Card、轻活动、看配药…", lv: "零基础", tip: "这一组适合年长的学习者，也适合帮父母准备。句子短、场景固定，每天说三句就够。\n很多图书馆和社区中心（neighbourhood centre）有免费或便宜的活动，不需要英语很好也能参加。", items: [
      "I'm a bit hard of hearing.||我有点耳背|Sorry, I'm a bit hard of hearing. Could you speak up?|不好意思，我有点耳背，能大声点吗？|",
      "Do you have a seniors discount?||有老人优惠吗？|Hi, do you have a seniors discount?|你好，有老人优惠吗？|",
      "I need larger print, please.||请给我大字版|I can't read this. I need larger print, please.|我看不清，请给我大字版。|",
      "My daughter helps me with English.||我女儿帮我学英语|My daughter helps me with English at home.|我女儿在家帮我学英语。|",
      "Is there a lift?||有电梯吗？|I can't use the stairs. Is there a lift?|我走不了楼梯，有电梯吗？|美式说 elevator。",
      "Could I sit down for a minute?||我能坐一会儿吗？|I'm a bit tired. Could I sit down for a minute?|我有点累，能坐一会儿吗？|",
      "I take these tablets twice a day.||这些药我一天吃两次|I take these tablets twice a day, after food.|这些药我一天吃两次，饭后吃。|",
      "I look after my grandkids.||我帮忙带孙子孙女|I look after my grandkids on Mondays.|我每周一帮忙带孙子孙女。|聊天最好用的话题。",
      "Is this group free to join?||这个小组可以免费参加吗？|Hello, is this group free to join?|你好，这个小组可以免费参加吗？|",
      "Can I bring a friend?||我可以带朋友来吗？|I'd like to come next week. Can I bring a friend?|我下周想来，可以带朋友吗？|"
    ]},
  { id: "q-plan", kind: "chunk", name: "说出你的学习计划", icon: "🎯", sub: "My goal is to… / I'm going to…", lv: "初级", story: "meiplan", tip: "TAFE 的英语课会先让每个人做学习计划。TAFE 讲义里就有：目标 → 现状 → 困难 → 办法。\n用英语说出计划，既练口语，也更容易坚持。\n三个句型：\n① 目标：My goal is to + 动词原形\n② 打算：I'm going to + 动词原形\n③ 遇到困难：If I…, I'll…", drill: [
      ["My goal is ___ a job in aged care.", ["to get", "getting to", "get"], 0, "My goal is to + 动词原形。"],
      ["I'm going to ___ ten minutes every day.", ["practise", "practising", "practised"], 0, "going to + 动词原形。"],
      ["If I miss a day, I ___ up on Sunday.", ["'ll catch", "catched", "am caught"], 0, "If + 一般现在时，主句用 will。"],
      ["澳洲拼写里，动词“练习”是？", ["practise", "practice", "practize"], 0, "动词 practise，名词 practice。"]
    ], items: [
      "My goal is to speak to my kids' teachers.||我的目标是能和孩子的老师交流|My goal is to speak to my kids' teachers without help.|我的目标是不靠别人帮忙，和孩子的老师交流。|目标越具体越好。",
      "I'm going to practise ten minutes a day.||我打算每天练十分钟|I'm going to practise ten minutes a day on the train.|我打算每天在火车上练十分钟。|",
      "Listening is the hardest part for me.||对我来说听力最难|Listening is the hardest part for me, especially on the phone.|对我来说听力最难，尤其是打电话。|",
      "I'm working on my pronunciation.|prəˌnʌnsiˈeɪʃən|我在练发音|I'm working on my pronunciation this month.|我这个月在练发音。|work on 下功夫。",
      "If I miss a day, I'll catch up on Sunday.||如果漏了一天，我周日补上|No stress. If I miss a day, I'll catch up on Sunday.|别紧张，漏了一天，我周日补上。|提前想好补救办法，更容易坚持。",
      "Could you correct me when I make a mistake?||我说错时你能纠正我吗？|I'm trying to improve. Could you correct me when I make a mistake?|我想进步，说错时你能纠正我吗？|",
      "I learned five new words this week.||我这周学了五个新词|I learned five new words this week and used three of them.|这周我学了五个新词，用上了三个。|",
      "I'm getting better at small talk.||我越来越会闲聊了|Slowly but surely, I'm getting better at small talk.|慢慢地，我越来越会闲聊了。|get better at 在……方面进步。",
      "I set aside time after dinner.||我晚饭后专门留出时间|I set aside time after dinner to study.|我晚饭后专门留时间学习。|",
      "What helps you learn best?||什么方法对你最有效？|I like talking to people. What helps you learn best?|我喜欢和人聊天，什么方法对你最有效？|"
    ]},
  { id: "q-citizen", kind: "word", name: "入籍和公民词汇", icon: "🇦🇺", sub: "citizenship、vote、rights…", lv: "高级", tip: "准备入籍的人，要读官方免费手册 Our Common Bond，并可以在 Home Affairs 网站免费做练习题。\n这一组是手册和新闻里的高频词，先把词弄懂，再读原文会轻松很多。\n考试内容以官网为准，这里只教英语。", items: [
      "citizenship|ˈsɪtɪzənʃɪp|公民身份；国籍|I'm applying for citizenship this year.|我今年申请入籍。|",
      "pledge|pledʒ|誓词；宣誓|We said the pledge together at the ceremony.|我们在仪式上一起宣誓。|",
      "democracy|dɪˈmɒkrəsi|民主|Australia is a democracy, so people vote.|澳洲是民主国家，所以人们投票。|形容词 democratic。",
      "parliament|ˈpɑːləmənt|议会|The laws are made in parliament.|法律在议会制定。|i 不发音，注意听。",
      "election|ɪˈlekʃən|选举|There's a state election coming up.|州选举快到了。|",
      "enrol to vote|ɪnˌrəʊl tə ˈvəʊt|登记投票|New citizens need to enrol to vote.|新公民需要登记投票。|在澳洲，公民投票是义务。",
      "equality|ɪˈkwɒləti|平等|Equality of men and women is an Australian value.|男女平等是澳洲的价值观。|形容词 equal。",
      "freedom of speech|ˌfriːdəm əv ˈspiːtʃ|言论自由|Freedom of speech is important in Australia.|言论自由在澳洲很重要。|",
      "responsibility|rɪˌspɒnsəˈbɪləti|责任|Voting is a right and a responsibility.|投票是权利，也是责任。|常和 rights 一起出现。",
      "the rule of law|ðə ˌruːl əv ˈlɔː|法治|Under the rule of law, everyone must follow the law.|在法治之下，人人都要守法。|",
      "jury|ˈdʒʊəri|陪审团|She was called for jury duty.|她被叫去当陪审员。|jury duty 陪审义务。",
      "multicultural|ˌmʌltiˈkʌltʃərəl|多元文化的|Logan is a very multicultural city.|洛根是个文化非常多元的城市。|"
    ]}
];

LIB.qldStories = {
  warn: { title: "广播：暴雨洪水警报", kind: "listen", from: "昆州", scene: "二月的一个下午，你在车里听到电台播报天气警报。听清楚：哪里危险、该做什么、该打什么电话。", roles: { A: "电台主播", B: "你" }, lines: [
      ["A", "Good afternoon. Here is a flood warning for people near Oxley Creek.", "下午好。这里为 Oxley 溪附近的居民播报洪水警报。"],
      ["A", "The warning level is now Watch and Act. That means conditions are changing and you need to act now.", "目前的警报级别是“留意并行动”，表示情况正在变化，您现在就要行动。"],
      ["A", "Heavy rain will continue until about ten tonight.", "暴雨会持续到今晚十点左右。"],
      ["A", "If you live close to the creek, move your car and your valuables to higher ground.", "如果您住在溪边，请把车和贵重物品转移到高处。"],
      ["A", "Pack your medicine, phone charger and important papers.", "带好药品、手机充电器和重要文件。"],
      ["A", "Several roads are already under water. Do not drive through floodwater, even if it looks shallow.", "多条道路已经被淹。不要开车涉水，即使看起来很浅。"],
      ["A", "The community hall on Station Road is open if you need somewhere safe to stay.", "如果需要安全的落脚点，车站路的社区礼堂已经开放。"],
      ["A", "If your house is damaged by the storm, call the SES. If someone's life is in danger, call Triple Zero.", "房屋被风暴损坏，请打 SES。有生命危险，请打 000。"],
      ["A", "We'll have another update at five o'clock. Stay safe, and check on your neighbours.", "五点我们会再次更新。注意安全，也关心一下邻居。"]
    ], questions: [
      ["What is the warning level?", ["Watch and Act", "Advice", "Emergency Warning"], 0, "The warning level is now Watch and Act."],
      ["When will the heavy rain stop?", ["About ten tonight", "At five o'clock", "Tomorrow morning"], 0, "until about ten tonight；五点是下次更新的时间。"],
      ["What should people near the creek move to higher ground?", ["Their car and valuables", "Only their pets", "Their rubbish bins"], 0, "move your car and your valuables"],
      ["You can drive through floodwater if it looks shallow.", ["True 对", "False 错"], 1, "even if it looks shallow：看起来浅也不行。"],
      ["Where can people stay?", ["The community hall on Station Road", "The train station", "The local school"], 0, "The community hall is open."],
      ["Your roof is damaged but nobody is hurt. Who should you call?", ["The SES", "Triple Zero", "The radio station"], 0, "房屋损坏打 SES。"]
    ], speak: ["Heavy rain will continue until about ten tonight.", ["Stay safe, and check on your neighbours.", "注意安全，也关心一下邻居。"]] },
  flags: { title: "海滩告示牌", kind: "read", from: "昆州", scene: "你和家人第一次去昆州的海滩，入口处立着一块告示牌。读完再决定在哪里游泳。", roles: { A: "告示牌", B: "你" }, lines: [
      ["A", "Welcome to the beach. Please read this sign before you go in the water.", "欢迎来到海滩。下水前请先阅读本告示。"],
      ["A", "Red and yellow flags: Lifesavers are watching this area. Swim here.", "红黄旗：救生员看护这片区域。请在这里游泳。"],
      ["A", "Red flag: The beach is closed. Do not enter the water.", "红旗：海滩关闭，请勿下水。"],
      ["A", "Yellow flag: Take care. There may be danger in the water.", "黄旗：小心，水中可能有危险。"],
      ["A", "No flags? No lifesavers. Find a patrolled beach instead.", "没有旗子？那就没有救生员。请另找有人巡逻的海滩。"],
      ["A", "If you are caught in a rip, stay calm, float and raise your arm for help.", "如果被离岸流卷住，保持冷静，漂浮并举手求救。"],
      ["A", "Children must be with an adult at all times.", "儿童必须始终有成人陪同。"],
      ["A", "Dogs are allowed only before seven in the morning.", "只有早上七点以前可以带狗。"]
    ], questions: [
      ["Where should you swim?", ["Between the red and yellow flags", "Near the red flag", "Where there are no flags"], 0, "Lifesavers are watching this area."],
      ["What does a red flag mean?", ["The beach is closed.", "The water is warm.", "Surfing lessons are on."], 0, "The beach is closed."],
      ["There are no flags today. What should you do?", ["Find a patrolled beach", "Swim quickly", "Swim close to the rocks"], 0, "Find a patrolled beach instead."],
      ["What does 'patrolled' mean here?", ["Lifesavers are on duty", "Private", "Very crowded"], 0, "patrolled = 有人巡逻看护。"],
      ["You are caught in a rip. What should you do?", ["Stay calm, float and raise your arm", "Swim hard against the water", "Take off your togs"], 0, "stay calm, float and raise your arm"],
      ["You can bring your dog at ten in the morning.", ["True 对", "False 错"], 1, "only before seven：十点不行。"]
    ], speak: [["Find a patrolled beach instead.", "请另找有人巡逻的海滩。"], "Children must be with an adult at all times."] },
  heat: { title: "班前会：高温天干活", kind: "listen", from: "昆州", scene: "一月，黄金海岸的一个仓库。早上六点，主管 Tracey 开班前会，提醒大家防暑。", roles: { A: "Tracey（主管）", B: "你" }, lines: [
      ["A", "Morning, everyone. Quick toolbox talk before we start.", "大家早，开工前先开个简短的班前会。"],
      ["A", "It's going to hit thirty-seven today, and it's very humid.", "今天会到 37 度，而且非常潮湿。"],
      ["A", "So we'll do the heavy lifting before ten and the lighter jobs after lunch.", "所以重活十点前干完，轻活放到午饭后。"],
      ["A", "There's cold water next to the office. Drink some every twenty minutes, even if you're not thirsty.", "办公室旁边有冷水。每 20 分钟喝一点，不渴也要喝。"],
      ["B", "Can we take extra breaks?", "我们可以多休息几次吗？"],
      ["A", "Yes. Take five minutes in the break room whenever you need it. It's air-conditioned.", "可以。需要就去休息室待五分钟，那里有空调。"],
      ["A", "If you get a headache, feel dizzy or feel sick, stop straight away and tell me.", "如果头疼、头晕或恶心，马上停下来告诉我。"],
      ["B", "What if someone looks unwell but says they're fine?", "如果有人看着不舒服，却说自己没事呢？"],
      ["A", "Good question. Don't leave them alone. Come and get me or the first aider.", "问得好。别让他一个人待着，来找我或急救员。"],
      ["A", "Any other questions? No? Right, let's look after each other.", "还有问题吗？没有？好，大家互相照应。"]
    ], questions: [
      ["When will they do the heavy lifting?", ["Before ten", "After lunch", "At night"], 0, "the heavy lifting before ten"],
      ["How often should they drink water?", ["Every twenty minutes", "Only when they are thirsty", "Once an hour"], 0, "every twenty minutes, even if you're not thirsty"],
      ["Where can workers cool down?", ["In the break room", "In their cars", "In the truck"], 0, "It's air-conditioned."],
      ["You feel dizzy. What should you do?", ["Stop and tell Tracey", "Finish the job first", "Go home without telling anyone"], 0, "stop straight away and tell me"],
      ["What is a 'toolbox talk'?", ["A short safety meeting", "A sale of tools", "A phone call"], 0, "工地、工厂开工前的简短安全会。"],
      ["A workmate looks unwell but says 'I'm fine'. You should leave them alone.", ["True 对", "False 错"], 1, "Don't leave them alone."]
    ], speak: ["Can we take extra breaks?", "What if someone looks unwell but says they're fine?"] },
  rent: { title: "中介来信：涨房租", kind: "read", from: "昆州", scene: "你租的公寓收到中介发来的信。读懂：涨多少、什么时候开始、不同意怎么办。", roles: { A: "信", B: "你" }, lines: [
      ["A", "Dear tenant, this letter is about the rent for Unit 4, 18 Banksia Street.", "尊敬的租客，此信是关于 Banksia 街 18 号 4 单元的房租。"],
      ["A", "The rent is now $520 a week. The last increase was fourteen months ago.", "目前房租为每周 520 元，上次上涨是 14 个月前。"],
      ["A", "From the 1st of May, the new rent will be $545 a week.", "从 5 月 1 日起，新房租为每周 545 元。"],
      ["A", "We are giving you more than two months' written notice, as required in Queensland.", "按昆州规定，我们提前两个多月书面通知您。"],
      ["A", "You do not need to pay any extra bond at this time.", "目前您不需要补交押金。"],
      ["A", "If you think the increase is too high, please contact us to talk about it.", "如果您觉得涨幅过高，请联系我们商量。"],
      ["A", "You can also call the RTA for free information about your rights.", "您也可以致电 RTA，免费了解自己的权利。"],
      ["A", "Kind regards, Helen Marsh, Property Manager.", "物业经理 Helen Marsh 敬上。"]
    ], questions: [
      ["How much will the rent go up each week?", ["$25", "$45", "$520"], 0, "545 − 520 = 25。"],
      ["When does the new rent start?", ["The 1st of May", "Today", "In fourteen months"], 0, "From the 1st of May"],
      ["When was the last increase?", ["Fourteen months ago", "Two months ago", "Last week"], 0, "fourteen months ago，超过 12 个月，符合规定。"],
      ["The tenant must pay more bond now.", ["True 对", "False 错"], 1, "You do not need to pay any extra bond."],
      ["Who can give free information about tenants' rights?", ["The RTA", "The neighbour", "The bank"], 0, "call the RTA for free information"],
      ["What does 'written notice' mean?", ["Telling someone in a letter or email", "A phone call", "A sign on the door"], 0, "书面通知。"]
    ], speak: [["The last increase was fourteen months ago.", "上次上涨是 14 个月前。"], "You do not need to pay any extra bond at this time."] },
  fares: { title: "车站通知：周末修铁路", kind: "read", from: "昆州", scene: "周五下午，你在布里斯班的火车站看到一张通知。你周六早上要坐火车去上课。", roles: { A: "通知", B: "你" }, lines: [
      ["A", "Track work this weekend: No trains between Park Road and Coopers Plains.", "本周末铁路施工：Park Road 到 Coopers Plains 之间没有火车。"],
      ["A", "Buses will replace trains from Saturday, 5 am, until Sunday, 11 pm.", "周六早 5 点到周日晚 11 点，由巴士代替火车。"],
      ["A", "Replacement buses leave from the stop on the northern side of the station.", "替代巴士从车站北侧的站点出发。"],
      ["A", "Please allow an extra thirty minutes for your trip.", "请为行程预留额外 30 分钟。"],
      ["A", "Your usual fare applies. Tap on before you board and tap off at the end of your trip.", "按平时票价收费。上车前刷卡，行程结束时再刷卡。"],
      ["A", "Bikes cannot be taken on replacement buses.", "替代巴士上不能带自行车。"],
      ["A", "Normal services start again on Monday morning. We are sorry for the inconvenience.", "周一早上恢复正常运营。给您带来不便，敬请谅解。"]
    ], questions: [
      ["How can you travel on Saturday morning?", ["By replacement bus", "By the usual train", "By ferry"], 0, "Buses will replace trains."],
      ["Your class starts at 9:00 and the trip usually takes 30 minutes. When should you leave?", ["About 8:00", "About 8:30", "About 8:50"], 0, "平时 30 分钟 + 额外 30 分钟。"],
      ["Where do the buses leave from?", ["The northern side of the station", "Platform two", "The city"], 0, "on the northern side of the station"],
      ["You can take your bike on the replacement bus.", ["True 对", "False 错"], 1, "Bikes cannot be taken."],
      ["When will trains run normally again?", ["Monday morning", "Sunday morning", "Saturday night"], 0, "start again on Monday morning"]
    ], speak: ["Please allow an extra thirty minutes for your trip.", ["Normal services start again on Monday morning.", "周一早上恢复正常运营。"]] },
  convo: { title: "图书馆海报：英语角", kind: "read", from: "昆州", scene: "图书馆门口贴着一张英语角的海报。看看适不适合你。（原创海报，时间地点是虚构的；真实活动请查当地图书馆。）", roles: { A: "海报", B: "你" }, lines: [
      ["A", "Come and chat! English conversation group, every Thursday, 11 am to 12 pm.", "来聊天吧！英语会话小组，每周四上午 11 点到 12 点。"],
      ["A", "It's free, and you don't need to book. Just turn up.", "免费，不用预约，直接来就行。"],
      ["A", "All levels are welcome, from beginners to confident speakers.", "欢迎各种水平，从初学者到说得很流利的人。"],
      ["A", "Each week we talk about an easy topic, such as food, family or the weather.", "每周聊一个轻松的话题，比如美食、家庭或天气。"],
      ["A", "There are no tests and no homework.", "没有考试，也没有作业。"],
      ["A", "Tea and coffee are provided. Please bring your own cup.", "提供茶和咖啡，请自带杯子。"],
      ["A", "The group takes a break during the school holidays.", "学校放假期间小组暂停。"],
      ["A", "Want to help? We are also looking for volunteers.", "想帮忙？我们也在招募志愿者。"]
    ], questions: [
      ["How much does the group cost?", ["Nothing", "Five dollars", "The price of a coffee"], 0, "It's free."],
      ["What do you need to bring?", ["A cup", "A textbook", "Your passport"], 0, "Please bring your own cup."],
      ["Beginners can join.", ["True 对", "False 错"], 0, "All levels are welcome."],
      ["'Just turn up' means…", ["Come without booking", "Speak louder", "Arrive very early"], 0, "turn up = 到场。"],
      ["When does the group stop?", ["During the school holidays", "When it rains", "Every second week"], 0, "takes a break during the school holidays"]
    ], speak: [["It's free, and you don't need to book.", "免费，不用预约。"], "There are no tests and no homework."] },
  newsletter: { title: "学校通讯：下周安排", kind: "read", from: "昆州", scene: "你的孩子在昆州一所小学读二年级。学校发来每周通讯。", roles: { A: "学校通讯", B: "你" }, lines: [
      ["A", "Monday is a pupil-free day. Teachers will be at school, but there are no classes.", "周一学生不用上学。老师会到校，但没有课。"],
      ["A", "Swimming starts on Wednesday for Years 1 to 3. Please pack togs, a towel and a hat.", "一到三年级周三开始游泳课，请带泳衣、毛巾和帽子。"],
      ["A", "Please write your child's name on everything.", "请在所有物品上写上孩子的名字。"],
      ["A", "The permission form for the zoo trip is due by Friday.", "动物园活动的同意书请在周五前交回。"],
      ["A", "Tuckshop is open on Thursday and Friday only next week. Order online before 8 am.", "下周小卖部只在周四和周五营业，请在早上 8 点前网上订餐。"],
      ["A", "Remember: no hat, no play. The sun is very strong at this time of year.", "记住：不戴帽子，不能在外面玩。每年这个时候太阳很毒。"],
      ["A", "We need parent helpers for sports day. Call the office if you can spare an hour.", "运动会需要家长帮忙。如果能抽出一小时，请致电办公室。"]
    ], questions: [
      ["What happens on Monday?", ["Children stay home.", "Swimming starts.", "It's sports day."], 0, "pupil-free day：学生不用上学。"],
      ["Your child is in Year 2. What do they need on Wednesday?", ["Togs, a towel and a hat", "Money for the zoo", "A lunch order"], 0, "Years 1 to 3 有游泳课。"],
      ["When must you return the zoo form?", ["By Friday", "On Monday", "Next month"], 0, "due by Friday"],
      ["You can order tuckshop on Tuesday next week.", ["True 对", "False 错"], 1, "只有周四和周五。"],
      ["What does 'spare an hour' mean?", ["Have an hour to give", "Lose an hour", "Pay for an hour"], 0, "spare = 抽出（时间）。"]
    ], speak: ["Please write your child's name on everything.", ["Call the office if you can spare an hour.", "如果能抽出一小时，请致电办公室。"]] },
  meiplan: { title: "Mei 的学习计划", kind: "read", from: "昆州", scene: "Mei 48 岁，住在布里斯班，白天在厨房工作。读读她怎么给自己定计划、遇到困难怎么调整。", roles: { A: "短文", B: "你" }, lines: [
      ["A", "Mei works in a kitchen in Brisbane. She has lived here for six years.", "Mei 在布里斯班的一家厨房工作，在这里住了六年。"],
      ["A", "She could read a menu, but she was too nervous to answer the phone.", "她看得懂菜单，但紧张得不敢接电话。"],
      ["A", "So she set one small goal: to take a phone booking in English by June.", "于是她定了一个小目标：六月前能用英语接一个订位电话。"],
      ["A", "Every morning she listened to a short podcast on the bus. On Thursdays she joined a conversation group at the library.", "每天早上她在公交上听一段短播客，周四参加图书馆的英语角。"],
      ["A", "In April she got busy and stopped for three weeks.", "四月她忙了起来，停了三个星期。"],
      ["A", "She didn't give up. She changed her plan from thirty minutes a day to ten.", "她没有放弃，而是把每天三十分钟改成十分钟。"],
      ["A", "She wrote five useful sentences on a card and put it next to the phone.", "她把五句有用的话写在卡片上，放在电话旁边。"],
      ["A", "On the 2nd of June, the phone rang and Mei picked it up. 'Good evening, how can I help you?'", "六月二日，电话响了，Mei 接了起来：“晚上好，请问有什么可以帮您？”"],
      ["A", "Now she has a new goal: to speak at her daughter's school.", "现在她有了新目标：去女儿的学校发言。"]
    ], questions: [
      ["What was Mei's first goal?", ["To take a phone booking in English", "To read a menu", "To find a new job"], 0, "to take a phone booking in English by June"],
      ["When did she listen to podcasts?", ["On the bus", "At work", "Before bed"], 0, "Every morning… on the bus。碎片时间。"],
      ["What did she do when she was too busy?", ["She made her daily study shorter.", "She stopped forever.", "She paid for a tutor."], 0, "from thirty minutes a day to ten"],
      ["Where did she put the card with five sentences?", ["Next to the phone", "In her bag", "On the fridge"], 0, "放在要用的地方，用的时候就看得见。"],
      ["Mei reached her goal.", ["True 对", "False 错"], 0, "六月二日她接了电话。"],
      ["What can we learn from Mei?", ["Small, clear goals work.", "You need lots of free time.", "You must never stop."], 0, "目标小而具体，计划可以调整。"]
    ], speak: [["She didn't give up.", "她没有放弃。"], ["Good evening, how can I help you?", "晚上好，请问有什么可以帮您？"]] }
};

// 学习方法：看公共课堂和公共服务怎么教成人英语，改成自己能做的事。go = 点按钮去哪里
LIB.qldMethods = [
  { icon: "🎯", t: "先定一个用得上的小目标", d: "TAFE 的英语课先让学员写学习计划：想做什么、现在能做什么、卡在哪、怎么解决。目标要具体，“学好英语”太大，“六月前能接一个订位电话”就很好。", todo: "学“说出你的学习计划”，大声说出自己的目标。", go: ["wordGroup", "q-plan"], from: "TAFE 课堂讲义 Plan language learning" },
  { icon: "☕", t: "每周找一次真人聊天", d: "昆州很多图书馆有免费的英语会话小组，气氛轻松，各种水平都能去。App 练熟了再去说，说完把没说出来的句子记下，回来接着练。", todo: "先练“图书馆英语角”情景，这周就去一次。", go: ["scene", "engroup"], from: "布里斯班、阳光海岸等地图书馆的会话小组" },
  { icon: "🪜", t: "按“容易 → 中等 → 难”往上走", d: "SBS Learn English 把节目标成 EASY、MEDIUM、ADVANCED。听懂七八成的材料最适合你：全懂，学不到新东西；一半都不懂，很快就想放弃。", todo: "情景模拟从“基础”开始，拿到 80 分以上再进“进阶”。", go: ["page", "scenarios"], from: "SBS Learn English 的分级做法" },
  { icon: "🔁", t: "同一段先看中文，再听英文", d: "先用中文弄清内容，再听英文，大脑不用猜意思，可以专心听声音。最后关掉中文再听一遍。", todo: "打开一篇听力，先开中文看，再关掉中文听。", go: ["story", "warn"], from: "SBS Learn English 的双语节目" },
  { icon: "🪧", t: "把街上的英文当课本", d: "警示牌、学校通讯、涨租信、车站通知，都是真实又免费的教材。看到不懂的拍下来，回家查，第二天再看一遍。", todo: "读一篇“车站通知”，练从通知里找时间和地点。", go: ["story", "fares"], from: "AMEP 用真实生活材料教学的思路" },
  { icon: "📇", t: "把句子放在要用的地方", d: "五句电话用语贴在电话旁边，买药的句子放在钱包里。在用的地方看到它，比在书桌前背十遍有效。", todo: "挑 5 句“听不懂怎么办”，抄在卡片上带出门。", go: ["wordGroup", "q-help"], from: "本 App 整理的建议" },
  { icon: "🎧", t: "边听边读，再跟着说", d: "TAFE 讲义的课外学习建议里就有这一条：听有声书，同时用眼睛跟着读。图书馆的有声书可以免费借。", todo: "情景里先听整段对话，再逐句跟读。", go: ["page", "dialogues"], from: "TAFE 课堂讲义 Outside class learning tips" },
  { icon: "✍️", t: "每周写五句，每句用一个新词", d: "同样来自TAFE 讲义：每周写几句话给老师看，每句用一个新词。自己造的句子和自己的生活有关，更容易记住。", todo: "从“我的词库”挑 5 个词，写 5 句关于自己的话。", go: ["tab", "review"], from: "TAFE 课堂讲义 Outside class learning tips" }
];

// 免费学习网站。type: 上课 / 自学 / 图书馆 / 帮助。photo = TAFE 讲义上出现过
LIB.qldSites = [
  { cat: "免费上课", items: [
    { n: "TAFE Queensland · AMEP", u: "https://tafeqld.edu.au/courses/course-types/tells/amep", d: "政府资助的成人移民英语课，符合条件免费，上课时学龄前孩子可安排免费托管。18 岁以上永居、部分临居和部分公民可以问。", tel: "1300 308 233", who: "新移民", photo: 1 },
    { n: "TAFE Queensland · TELLS（含 SEE）", u: "https://tafeqld.edu.au/courses/course-types/tells", d: "英语和读写算课程总入口。SEE 面向符合条件的求职者，免费提升语言和读写。", who: "求职者" },
    { n: "昆州政府 · Learning English", u: "https://www.qld.gov.au/family/family-and-parents/government/migrant/english-and-literacy-courses", d: "昆州政府的英语学习总目录：成人课程、孩子的英语支持、考试准备。", tel: "13 74 68", who: "所有人" },
    { n: "Reading Writing Hotline", u: "https://www.readingwritinghotline.edu.au/", d: "免费热线，帮成人找附近的读写课，网站上还有免费练习册和简易读物。", tel: "1300 655 506", who: "读写基础弱" }
  ]},
  { cat: "在家自学", items: [
    { n: "AMEPOnline", u: "https://ameponline.homeaffairs.gov.au/", d: "内政部的免费英语学习网站和手机 App，分五个级别，还有入籍主题课，关键词有多种语言翻译。", who: "所有水平", photo: 1 },
    { n: "ABC Education · Learn English", u: "https://www.abc.net.au/education/learn-english/", d: "澳洲广播公司 ABC 的免费学英语栏目：语法、词汇、学习方法和“澳洲英语”专题，有视频和音频，还教怎么读澳洲地名。初学和进阶都适合。", who: "练听力、澳洲说法" },
    { n: "Be Connected", u: "https://beconnected.esafety.gov.au/", d: "联邦政府网络安全专员办公室（eSafety）给中老年人的免费网站：学用手机和电脑、视频通话、设置 myGov、识别诈骗。不收费，图书馆和社区中心还有免费面对面辅导。课程是英文的，正好边学技能边练阅读。", who: "中老年人" },
    { n: "SBS Learn English", u: "https://www.sbs.com.au/learnenglish", d: "澳洲公共广播的免费播客和视频，标明难易程度，多数带文字稿，有中文节目。", who: "练听力" },
    { n: "British Council LearnEnglish", u: "https://learnenglish.britishcouncil.org/", d: "TAFE 讲义里“偶遇老朋友”“什么在激励我们”两篇听力就来自这里。按 A1 到 C1 分级，注意是英式口音。", who: "所有水平", photo: 1 },
    { n: "Games4esl", u: "https://games4esl.com/", d: "TAFE 讲义里的向日葵短文、过去式和物主代词练习来自这里，可免费用于个人和课堂学习。", who: "语法练习", photo: 1 },
    { n: "入籍考试官方练习题", u: "https://immi.homeaffairs.gov.au/citizenship/test-and-interview/prepare-for-test/practice-test-new", d: "内政部的免费练习题，配合免费手册 Our Common Bond 使用。", who: "准备入籍" }
  ]},
  { cat: "图书馆", items: [
    { n: "布里斯班图书馆 · 英语会话小组", u: "https://www.brisbane.qld.gov.au/events", d: "市政府图书馆的免费会话小组，一般每周一次，不用预约，欢迎各种水平。在页面搜 English conversation group 查最近的场次。", who: "练口语" },
    { n: "黄金海岸图书馆 · 在线学习", u: "https://www.goldcoast.qld.gov.au/libraries/eLibrary/Learning-tutorials", d: "会员可用 AMES 英语课程（初级到中级）和约 120 小时的 Road to IELTS。", who: "自学、雅思" },
    { n: "摩顿湾图书馆 · Languages", u: "https://www.moretonbay.qld.gov.au/libraries/Borrow-Discover/eLearning/Languages", d: "会员可用 AMES 英语课程和 Transparent Language，练听说读写。", who: "自学" },
    { n: "阳光海岸图书馆 · Languages", u: "https://library.sunshinecoast.qld.gov.au/Learn/languages", d: "会员可用 AMES 英语课程和雅思准备材料。", who: "自学、雅思" },
    { n: "阳光海岸 · Learning to speak English", u: "https://www.sunshinecoast.qld.gov.au/Living-and-Community/Community-Support/Multicultural-Welcome-Hub/Education-and-Schooling/learning-to-speak-english", d: "阳光海岸的免费社区英语班和 Conversation Circles 清单，含时间地点。", who: "练口语" },
    { n: "洛根图书馆 · 多元文化资源", u: "https://www.logan.qld.gov.au/community/libraries/multicultural-resources", d: "洛根市的多语言资源和活动入口。", who: "所有人" }
  ]},
  { cat: "生活办事（也是真实的阅读材料）", items: [
    { n: "TIS National 电话口译", u: "https://www.tisnational.gov.au/", d: "24 小时接听的口译服务。", tel: "131 450", who: "所有人" },
    { n: "昆州警察 QPS", u: "https://www.police.qld.gov.au/", d: "TAFE 讲义里“怎么描述人和车”的传单来自这里。非紧急报警用 Policelink。", tel: "131 444", who: "所有人", photo: 1 },
    { n: "13 HEALTH 护士热线", u: "https://www.qld.gov.au/health/contacts/emergencies/13-health-health-advice-over-the-phone", d: "注册护士 24 小时接听，告诉你该去哪里看病。", tel: "13 43 25 84", who: "所有人" },
    { n: "Get Ready Queensland", u: "https://www.getready.qld.gov.au/resources", d: "风暴、洪水、气旋准备手册，用词实用，适合练阅读。", who: "所有人" },
    { n: "RTA 租房", u: "https://www.rta.qld.gov.au/", d: "昆州租房规则、表格和免费口译。", tel: "1300 366 311", who: "租客" },
    { n: "Translink 票价", u: "https://translink.com.au/tickets-and-fares/50-cent-fares", d: "公交、火车、渡轮的 50 cents 票价说明。", who: "所有人" },
    { n: "找附近的 JP", u: "https://www.qld.gov.au/justice/justices-peace-jps/find-jp-or-cdec", d: "按邮编找免费认证文件的地点。", who: "所有人" }
  ]}
];

// 按人群推荐：g 词句组、s 情景、t 听力阅读
LIB.qldTracks = [
  { id: "new", icon: "✈️", n: "刚来昆州", d: "先会填表、坐车、求助", g: ["q-form", "q-help", "q-bus"], s: ["interp", "engroup"], t: ["fares", "convo"] },
  { id: "kids", icon: "👨‍👩‍👧", n: "带孩子", d: "报名入学、看病、学校通知", g: ["q-school", "q-health"], s: ["enrol", "nurse"], t: ["newsletter"] },
  { id: "work", icon: "🦺", n: "上班打工", d: "高温天干活、报告隐患、谈目标", g: ["q-heat", "q-drive", "q-plan"], s: ["heat"], t: ["heat", "meiplan"] },
  { id: "senior", icon: "👵", n: "年长的你", d: "句子短，场景固定，慢慢来", g: ["q-senior", "q-form", "q-help"], s: ["recycle", "engroup"], t: ["convo"] },
  { id: "home", icon: "🏠", n: "租房过日子", d: "租约、涨租、暴雨季", g: ["q-rent", "q-weather", "q-warn"], s: ["storm", "recycle"], t: ["rent", "warn"] },
  { id: "settle", icon: "🇦🇺", n: "长住和入籍", d: "办文件、公民词汇、昆州话", g: ["q-gov", "q-citizen", "q-lingo"], s: ["jp"], t: ["meiplan"] },
  { id: "travel", icon: "🏖️", n: "去海边玩", d: "旗子、水母、鳄鱼", g: ["q-beach", "q-lingo"], s: ["stinger"], t: ["flags"] }
];
LIB.qldCredit = "本模块的对话、短文和练习均为原创。安全、租房、驾照、入学等事实参考昆士兰州政府公开资料：© State of Queensland，按 CC BY 4.0 许可使用（creativecommons.org/licenses/by/4.0），内容经过改写。OzTalk 不是政府产品，与政府机构没有关联。规则和电话可能变化，办事请以官网为准（2026 年 12 月核对）。";
})(window);
