// OzTalk 内容库 3：词汇升级（Don't say / Say）、词根词族、地道习语
(function (G) {
  var LIB = G.LIB;

  // ---------------------------------------------------------------- 词汇升级
  // 格式：别说|要说|音标|中文|例句|例句中文|用法说明
  LIB.upgrades = [
    { id: "emo", name: "情绪感受", icon: "😊", sub: "别再 very happy / very angry 了", items: [
      "very happy|thrilled|θrɪld|非常高兴，激动|I'm thrilled you could make it.|你能来我太高兴了。|比 happy 强很多，常用于好消息、惊喜。",
      "very sad|devastated|ˈdevəsteɪtɪd|极度难过，崩溃|She was devastated when her dog died.|她的狗死了，她伤心欲绝。|用于很严重的打击，小事别用。",
      "very angry|furious|ˈfjʊəriəs|暴怒的|My boss was furious about the delay.|老板因为拖延大发雷霆。|be furious with sb / about sth。",
      "very surprised|shocked|ʃɒkt|震惊的|I was shocked by the price.|价格把我吓了一跳。|偏负面的惊讶；正面可以说 amazed。",
      "very scared|terrified|ˈterɪfaɪd|吓坏了|I'm terrified of spiders.|我超怕蜘蛛。|be terrified of + 名词。",
      "very tired|exhausted|ɪɡˈzɔːstɪd|精疲力尽|I'm exhausted after that double shift.|上完两个班我累瘫了。|exhausted 前不能再加 very，可以说 absolutely exhausted。",
      "very worried|anxious|ˈæŋkʃəs|焦虑的|I'm anxious about the job interview.|我对面试很焦虑。|anxious about + 事情。",
      "very confused|puzzled|ˈpʌzəld|困惑的，摸不着头脑|She looked puzzled by the question.|她被这个问题问得一脸困惑。|更强一级：baffled /ˈbæfəld/ 完全搞不懂。",
      "very embarrassed|mortified|ˈmɔːtɪfaɪd|尴尬死了|I was mortified when I called her by the wrong name.|叫错她名字，我尴尬得要命。|夸张的尴尬，口语很常用。",
      "very excited|over the moon|ˌəʊvə ðə ˈmuːn|高兴得不得了|We're over the moon about the baby.|有了宝宝我们开心极了。|习语形式的 very happy，澳洲人常说。",
      "very nervous|on edge|ɒn ˈedʒ|紧张不安|I've been on edge all day waiting for the results.|等结果等得我一整天心神不宁。|be on edge 表示持续的紧张状态。",
      "very proud|chuffed|tʃʌft|特别得意，美滋滋|I'm pretty chuffed with how it turned out.|结果这么好我挺得意的。|英澳口语，美国人少用。",
      "very annoyed|fed up|ˌfed ˈʌp|受够了，烦透了|I'm fed up with the noise next door.|隔壁的噪音我受够了。|be fed up with + 事情。",
      "very grateful|deeply grateful|ˈdiːpli ˈɡreɪtfəl|由衷感激|I'm deeply grateful for your support.|非常感谢你的支持。|正式场合、邮件、致辞常用。"
    ]},
    { id: "desc", name: "描述事物", icon: "🌟", sub: "形容东西更有画面感", items: [
      "very beautiful|stunning|ˈstʌnɪŋ|美得惊人|The view from the cliff is stunning.|悬崖上的风景美极了。|人、风景、衣服都能用。",
      "very interesting|fascinating|ˈfæsɪneɪtɪŋ|引人入胜的|That documentary was fascinating.|那部纪录片太吸引人了。|表示让人着迷、想继续了解。",
      "very good|excellent|ˈeksələnt|极好的|The service here is excellent.|这里的服务一流。|评价、反馈、写邮件都适用。",
      "very bad|awful|ˈɔːfəl|糟透了|The traffic was awful this morning.|今早堵车堵得要命。|口语里也说 terrible、shocking（澳洲常用）。",
      "very big|enormous|ɪˈnɔːməs|巨大的|They live in an enormous house.|他们住一栋超大的房子。|同义：huge、massive。",
      "very small|tiny|ˈtaɪni|极小的|The flat is tiny but it's close to the city.|公寓很小但离市中心近。|比 small 更口语、更形象。",
      "very ugly|hideous|ˈhɪdiəs|丑陋不堪|That jumper is hideous!|那件毛衣丑死了！|语气很重，开玩笑时常用。",
      "very old|ancient|ˈeɪnʃənt|古老的，老掉牙|My laptop is ancient; it takes ages to start.|我的笔记本老掉牙了，开机要半天。|夸张用法，形容东西很旧。",
      "very boring|tedious|ˈtiːdiəs|冗长乏味的|Filling in these forms is so tedious.|填这些表格太磨人了。|多指过程重复、拖沓。",
      "very important|crucial|ˈkruːʃəl|至关重要的|It's crucial that we finish on time.|按时完成至关重要。|工作场合高频：crucial / vital / essential。",
      "very clean|spotless|ˈspɒtləs|一尘不染|The kitchen was spotless after the inspection.|检查后厨房一尘不染。|租房 inspection 时经常听到。",
      "very dirty|filthy|ˈfɪlθi|脏透了|The car is filthy after the camping trip.|露营回来车脏得不行。|也可表示“下流的”，看语境。",
      "very delicious|scrumptious|ˈskrʌmpʃəs|美味极了|These scones are scrumptious.|这些司康饼太好吃了。|轻松口语；更常见的是 delicious / yum。"
    ]},
    { id: "state", name: "状态程度", icon: "🌡️", sub: "天气、身体、环境的升级说法", items: [
      "very busy|hectic|ˈhektɪk|忙乱的|It's been a hectic week at work.|这周工作忙疯了。|形容日程、时间段，不形容人。",
      "very hot|scorching|ˈskɔːtʃɪŋ|酷热的|It's going to be scorching tomorrow, 42 degrees.|明天热得要命，42 度。|澳洲夏天必备词。",
      "very cold|freezing|ˈfriːzɪŋ|冷得要命|It's freezing in Canberra in July.|七月的堪培拉冷死了。|也可以说 I'm freezing（我冻僵了）。",
      "very hungry|starving|ˈstɑːvɪŋ|饿坏了|I'm starving, let's grab some lunch.|我饿死了，去吃午饭吧。|口语夸张用法，非常常用。",
      "very full|stuffed|stʌft|吃撑了|No dessert for me, I'm stuffed.|我不要甜点了，吃撑了。|澳洲口语里 stuffed 还可以表示“累坏了”或“完蛋了”。",
      "very fast|rapid|ˈræpɪd|迅速的|There's been rapid growth in house prices.|房价增长很快。|偏书面；口语可以说 lightning fast。",
      "very easy|effortless|ˈefətləs|毫不费力的|She makes it look effortless.|她做起来好像毫不费力。|夸人技术熟练时常用。",
      "very hard|gruelling|ˈɡruːəlɪŋ|累垮人的，艰苦的|It was a gruelling 12-hour shift.|那是累垮人的 12 小时班。|形容体力或精神消耗大的事。",
      "very wet|soaked|səʊkt|湿透了|I got soaked walking home in the rain.|走路回家淋得湿透。|也说 drenched /drentʃt/。",
      "very crowded|packed|pækt|挤满了人|The train was packed this morning.|今早火车挤爆了。|澳洲口语也说 chockers。",
      "very loud|deafening|ˈdefənɪŋ|震耳欲聋|The music at the party was deafening.|派对的音乐震耳欲聋。|deaf（聋）+ ening。",
      "very quiet|silent|ˈsaɪlənt|鸦雀无声|The room went silent when he walked in.|他一进来，屋里鸦雀无声。|go silent 突然安静下来。",
      "very cheap|dirt cheap|ˌdɜːt ˈtʃiːp|便宜得要命|I got this bike dirt cheap on Marketplace.|这辆车我在二手市场捡了个大便宜。|口语；正式说法 a bargain。",
      "very expensive|pricey|ˈpraɪsi|很贵的|Sydney rent is pretty pricey.|悉尼的房租挺贵的。|澳洲也说 That's a bit dear（有点贵）。"
    ]},
    { id: "people", name: "评价人", icon: "🧑", sub: "夸人、吐槽人都更到位", items: [
      "very smart|brilliant|ˈbrɪljənt|才华横溢的|She's a brilliant engineer.|她是个非常出色的工程师。|英澳口语里 Brilliant! 也表示“太棒了”。",
      "very funny|hilarious|hɪˈleəriəs|笑死人的|His stories are hilarious.|他讲的故事笑死人。|别说 very hilarious，它本身就是最高级。",
      "very kind|thoughtful|ˈθɔːtfəl|体贴周到的|That was really thoughtful of you.|你真是太贴心了。|收到礼物或帮助时的地道回应。",
      "very rude|obnoxious|əbˈnɒkʃəs|讨人厌的，无礼的|He got obnoxious after a few drinks.|他喝了几杯就变得很讨厌。|语气很重，慎用。",
      "very lazy|bone idle|ˌbəʊn ˈaɪdəl|懒到骨子里|My flatmate is bone idle, he never cleans.|我室友懒到家了，从不打扫。|英澳口语。",
      "very shy|timid|ˈtɪmɪd|胆小羞怯的|He's a bit timid around new people.|他在生人面前有点怯。|比 shy 多了“胆小”的意思。",
      "very careful|cautious|ˈkɔːʃəs|谨慎的|Be cautious when swimming at unpatrolled beaches.|在没有救生员的海滩游泳要谨慎。|澳洲海滩安全提示常见。",
      "very poor|broke|brəʊk|身无分文|I can't come out, I'm broke until payday.|我出不去了，发工资前穷得叮当响。|口语，指暂时没钱。",
      "very rich|loaded|ˈləʊdɪd|有钱得很|His parents are loaded.|他父母超有钱。|口语，略随意。",
      "very honest|upfront|ˌʌpˈfrʌnt|坦率直接的|I'll be upfront with you, the job is tough.|我就直说了，这工作很辛苦。|be upfront with sb 对某人直说。",
      "very strong|tough|tʌf|坚强的，皮实的|She's tough, she'll get through this.|她很坚强，会挺过去的。|也指“难对付的”。",
      "very weak|feeble|ˈfiːbəl|虚弱无力的|That's a pretty feeble excuse.|这借口也太站不住脚了。|常形容借口、尝试很无力。",
      "very good at it|a natural|ə ˈnætʃərəl|天生就会的人|You're a natural at this!|你天生就是干这个的料！|夸新手上手快。"
    ]},
    { id: "work", name: "职场表达", icon: "💼", sub: "邮件和会议里更专业", items: [
      "very sure|certain|ˈsɜːtən|确定的|I'm certain we can meet the deadline.|我确定我们能赶上截止日期。|会议、邮件里比 very sure 更稳重。",
      "very clear|crystal clear|ˌkrɪstəl ˈklɪə|非常清楚|Let me make this crystal clear.|我把话说得清清楚楚。|强调时用，语气较强。",
      "very quick|prompt|prɒmpt|及时的，迅速的|Thanks for your prompt reply.|感谢您及时回复。|邮件高频句。",
      "very necessary|essential|ɪˈsenʃəl|必不可少的|A police check is essential for this role.|这个职位必须有无犯罪记录证明。|招聘信息常见。",
      "very simple|straightforward|ˌstreɪtˈfɔːwəd|简单直接的|The process is pretty straightforward.|流程挺简单的。|澳洲职场超高频词。",
      "very useful|invaluable|ɪnˈvæljuəbəl|极其宝贵的|Your feedback has been invaluable.|你的反馈太有价值了。|注意：invaluable 不是“没价值”。",
      "very short|brief|briːf|简短的|I'll keep this brief.|我长话短说。|开会发言开场常用。",
      "very long|lengthy|ˈleŋθi|冗长的|It was a lengthy process.|那个过程很漫长。|多含“太长了”的抱怨。",
      "very late|overdue|ˌəʊvəˈdjuː|逾期的，早该的|This invoice is two weeks overdue.|这张账单已经逾期两周了。|账单、图书、工作都能用。",
      "very different|completely different|kəmˈpliːtli ˈdɪfrənt|截然不同|The two offers are completely different.|这两个 offer 完全不一样。|也可说 worlds apart。",
      "very exact|precise|prɪˈsaɪs|精确的|Can you be more precise about the timeline?|时间安排能再说具体点吗？|追问细节时常用。",
      "very serious|severe|sɪˈvɪə|严重的|There are severe weather warnings for the coast.|沿海地区发布了恶劣天气预警。|澳洲天气预警常用 severe。"
    ]},
    { id: "verb", name: "动词升级", icon: "🚀", sub: "简单动词换成更精准的词", items: [
      "get|obtain|əbˈteɪn|获得（正式）|You need to obtain a permit first.|你得先申请许可证。|表格、政府网站常见。",
      "need|require|rɪˈkwaɪə|需要（正式）|This role requires a driver's licence.|这个职位需要驾照。|招聘、规定里高频。",
      "help|assist|əˈsɪst|协助|How can I assist you today?|今天有什么可以帮您？|客服常用开场白。",
      "start|launch|lɔːntʃ|启动，推出|We're launching the new app next month.|我们下个月推出新 App。|项目、产品、活动。",
      "think about|consider|kənˈsɪdə|考虑|We'll consider your application carefully.|我们会认真考虑你的申请。|consider + doing。",
      "find out|discover|dɪˈskʌvə|发现|We discovered a leak under the sink.|我们发现水槽下面漏水。|正式书面更常用。",
      "show|demonstrate|ˈdemənstreɪt|展示，证明|Can you demonstrate how it works?|能演示一下怎么用吗？|面试：demonstrate your skills。",
      "keep|maintain|meɪnˈteɪn|保持，维护|Tenants must maintain the garden.|租客必须打理好花园。|租房合同常见。",
      "talk about|discuss|dɪˈskʌs|讨论|Let's discuss this at the meeting.|我们会上讨论这个。|discuss 后面直接加宾语，不加 about。",
      "fix|resolve|rɪˈzɒlv|解决|We'll resolve the issue within 24 hours.|我们会在 24 小时内解决问题。|投诉、客服场景高频。",
      "check|review|rɪˈvjuː|审核，复查|I'll review the contract tonight.|我今晚看一下合同。|工作里比 check 显得更认真。",
      "say sorry|apologise|əˈpɒlədʒaɪz|道歉|I apologise for the inconvenience.|给您带来不便，深表歉意。|澳洲拼写 -ise，美式是 -ize。",
      "buy|purchase|ˈpɜːtʃəs|购买（正式）|Keep your receipt as proof of purchase.|请保留收据作为购买凭证。|退换货规定常见。",
      "ask for|request|rɪˈkwest|请求，申请|I'd like to request a day off.|我想申请休一天假。|请假、申请时更得体。"
    ]},
    { id: "aus", name: "澳洲人这样说", icon: "🦘", sub: "同样的意思，换成澳洲口语", items: [
      "very happy|stoked|stəʊkt|高兴坏了|I'm stoked with my new job!|拿到新工作我太开心了！|澳洲年轻人超高频。",
      "very angry|spewing|ˈspjuːɪŋ|气死了，懊恼死了|I was spewing when I missed the last train.|没赶上末班车我气炸了。|澳洲口语，原意“呕吐”，表示极度懊恼。",
      "very tired|knackered|ˈnækəd|累趴了|I'm absolutely knackered after the move.|搬完家我累瘫了。|英澳通用口语。",
      "very busy|flat out|ˌflæt ˈaʊt|忙得不可开交|Sorry, I've been flat out all week.|抱歉，我这周忙疯了。|完整版：flat out like a lizard drinking。",
      "very good|sweet as|ˈswiːt æz|好得很，没问题|“I'll pick you up at six.” “Sweet as!”|“我六点接你。”“好嘞！”|澳洲/新西兰口语，as 后面不接东西。",
      "very surprised|gobsmacked|ˈɡɒbsmækt|惊呆了|I was gobsmacked when she said yes.|她答应时我整个人都惊呆了。|gob = 嘴，像被打了嘴巴一样愣住。",
      "very sick|crook|krʊk|病了，不舒服|I'm feeling a bit crook today.|我今天有点不舒服。|澳洲特色，打电话请病假常用。",
      "very hot day|a scorcher|ə ˈskɔːtʃə|大热天|It's going to be a scorcher on Saturday.|周六会是个大热天。|天气预报和闲聊都常用。",
      "no problem|no worries|nəʊ ˈwʌriz|没事，不客气|“Thanks for that.” “No worries!”|“谢谢啊。”“不客气！”|澳洲第一高频口头禅。",
      "thank you very much|cheers|tʃɪəz|谢啦|Cheers for the lift, mate.|谢谢你送我，哥们。|也用于干杯和道别。",
      "very sure|dead set|ˌded ˈset|千真万确|Dead set, that's the best pie I've ever had.|说真的，这是我吃过最好吃的派。|也可作疑问：Dead set? 真的假的？",
      "very easy|easy as|ˈiːzi æz|小菜一碟|Setting it up is easy as.|装起来简单得很。|澳洲口语，和 sweet as 同一种句式。",
      "very crowded|chockers|ˈtʃɒkəz|挤满了|The beach was chockers on Australia Day.|国庆日海滩人山人海。|来自 chock-a-block。"
    ]},
    { id: "talk", name: "日常表达换个说法", icon: "🗣️", sub: "左边没错，右边更贴切", soft: true, items: [
      "I forgot about it.|It slipped my mind.|ɪt ˌslɪpt maɪ ˈmaɪnd|我一时忘了|Sorry, your birthday completely slipped my mind.|对不起，我把你的生日忘得一干二净。|I forgot 也完全正确。slipped my mind 听起来是“不小心忘了”，道歉时更委婉。",
      "I don't remember.|It's completely slipped my mind.|ɪts kəmˌpliːtli ˌslɪpt maɪ ˈmaɪnd|我完全想不起来了|Her name has completely slipped my mind.|她叫什么我完全想不起来了。|I don't remember 是“不记得”（可能从来没记住）；slipped my mind 是“本来知道，一时忘了”。",
      "I don't know.|I have no idea.|aɪ ˌhæv nəʊ aɪˈdɪə|我完全不知道|“When's the next bus?” “I have no idea, sorry.”|“下一班车几点？”“我真不知道，抱歉。”|语气比 I don't know 更强，意思是“一点头绪都没有”。对客户、上司说 I'm not sure 更礼貌。",
      "Don't worry.|No need to worry.|ˌnəʊ niːd tə ˈwʌri|不用担心|No need to worry, the tickets are refundable.|不用担心，票可以退。|两句都常用。No need to worry 听起来更客气、更安抚人；澳洲人最常说的是 No worries。",
      "Be careful.|Watch your step.|ˌwɒtʃ jə ˈstep|小心脚下|Watch your step, the floor's wet.|小心脚下，地是湿的。|Watch your step 主要指走路小心（台阶、湿地）。泛泛提醒“小心点”还是用 Be careful 或 Take care。",
      "That's not my problem.|That's not my responsibility.|ˌðæts nɒt maɪ rɪˌspɒnsəˈbɪləti|这不归我负责|Repairs aren't my responsibility. The landlord handles them.|维修不归我管，是房东负责。|That's not my problem 听起来冷淡甚至不耐烦；not my responsibility 是讲清分工，工作和租房场合更得体。",
      "That's not important.|That's beside the point.|ˌðæts bɪˌsaɪd ðə ˈpɔɪnt|这跟正题无关|Whether it was Tuesday or Wednesday is beside the point.|是周二还是周三不是重点。|意思不完全一样：beside the point 是“跑题了、和要讨论的事无关”，not important 只是“不重要”。",
      "That's very difficult.|It's quite a challenge.|ɪts ˌkwaɪt ə ˈtʃælɪndʒ|这挺有挑战的|Learning English at sixty is quite a challenge, but I'm enjoying it.|六十岁学英语挺有挑战的，不过我学得很开心。|very difficult 没错。quite a challenge 更积极，带着“难但愿意做”的意思。",
      "Tell me.|Let me know.|ˌlet mi ˈnəʊ|告诉我一声|Let me know if you need a lift.|需要搭车的话跟我说一声。|Tell me 听起来像命令，Let me know 是“有消息告诉我”，更客气，发消息、写邮件常用。",
      "Look at this.|Take a look at this.|ˌteɪk ə ˈlʊk ət ðɪs|你看一下这个|Can you take a look at this letter for me?|你能帮我看一下这封信吗？|两句都对。Take a look 语气更轻松，也常用来请人帮忙看看、检查一下。澳洲人也说 Have a look。",
      "Listen to me.|Hear me out.|ˌhɪə mi ˈaʊt|听我把话说完|I know you're busy, but hear me out.|我知道你忙，但请听我说完。|Listen to me 有点强硬；Hear me out 是请对方别打断、先听完，讨论或有分歧时用。",
      "Let's start.|Let's get the ball rolling.|ˌlets ˌɡet ðə ˈbɔːl ˌrəʊlɪŋ|我们开始吧|Everyone's here, so let's get the ball rolling.|人都到了，我们开始吧。|Let's start 完全没错。get the ball rolling 是“让球滚起来”，开会、开工时说，听起来更轻松有劲。",
      "Thanks.|I really appreciate it.|aɪ ˌrɪəli əˈpriːʃieɪt ɪt|真的很感谢|Thanks for driving me to the hospital. I really appreciate it.|谢谢你开车送我去医院，真的很感激。|小事说 Thanks 或 Cheers 就够了。别人帮了大忙时说 I really appreciate it，显得更真心。",
      "You're wrong.|I think you might be mistaken.|aɪ ˌθɪŋk ju ˌmaɪt bi mɪˈsteɪkən|你可能弄错了|I think you might be mistaken. The shop closes at five, not six.|你可能记错了，店五点关门，不是六点。|You're wrong 很直接，容易让人不舒服。加上 I think 和 might，指出错误也不伤和气，在澳洲尤其重要。",
      "Let's go.|Let's get going.|ˌlets ˌɡet ˈɡəʊɪŋ|我们该走了|It's getting late. Let's get going.|不早了，我们出发吧。|两句都常用。Let's get going 多了一点“别再拖了，该动身了”的意思。澳洲人也常说 Let's head off。",
      "Sorry.|I apologise for the inconvenience.|aɪ əˈpɒlədʒaɪz fə ði ˌɪnkənˈviːniəns|给您带来不便，非常抱歉|We apologise for the inconvenience. The lift will be fixed tomorrow.|给您带来不便，非常抱歉，电梯明天修好。|这是正式说法，用在工作、客服、通知里。日常小事说 Sorry 或 Sorry about that 就行，太正式反而生分。澳洲拼写是 apologise。",
      "Come here.|Come on over.|ˌkʌm ɒn ˈəʊvə|过来吧（来我家坐坐）|We're having a barbie on Saturday. Come on over!|我们周六烧烤，过来玩吧！|Come here 像叫人过来，有点命令口气。Come on over 是热情地请人过来或来家里坐。",
      "See you soon.|Catch you later.|ˌkætʃ ju ˈleɪtə|回头见|“I'm off now.” “No worries, catch you later.”|“我先走了。”“好，回头见。”|意思不完全一样：See you soon 是“很快会再见”；Catch you later 是随口的“回头见”，不一定很快见。澳洲人常说 See ya、Catch ya。",
      "Let's stop.|Let's call it a day.|ˌlets ˌkɔːl ɪt ə ˈdeɪ|今天就到这里吧|We've done enough painting. Let's call it a day.|刷得差不多了，今天就到这吧。|Let's stop 只是“停下”；call it a day 专指“今天的活干完了，收工”。晚上收工也可以说 call it a night。"
    ]}
  ];

  // ---------------------------------------------------------------- 词根词族
  // 格式：拆解|单词|音标|中文|例句|例句中文
  LIB.prefixes = [
    ["in- / im-", "进入；或表示否定"], ["ex- / e-", "向外"], ["re-", "回、再"], ["de-", "向下、去除"], ["pro-", "向前"],
    ["con- / com-", "共同、一起"], ["sub- / sup-", "在下面"], ["trans-", "穿过、转移"], ["inter-", "在…之间"], ["dis- / di-", "分开、否定"],
    ["ad- / a- / at- / as-", "朝向、加强"], ["per-", "贯穿、始终"], ["pre-", "在前、预先"], ["ob- / op-", "相对、阻挡"], ["e- / ab-", "离开"]
  ];
  LIB.roots = [
    { root: "sist", mean: "站立", from: "拉丁语 sistere（站）", items: [
      "in 在里面 + sist 站 → 站稳立场不动摇|insist|ɪnˈsɪst|坚持|I insist on paying this time.|这次我坚持要请客。",
      "ex 出来 + sist 站 → 站出来、存在|exist|ɪɡˈzɪst|存在|That rule doesn't exist anymore.|那条规定已经不存在了。",
      "re 反着 + sist 站 → 站着顶回去|resist|rɪˈzɪst|抵抗，忍住|I couldn't resist another slice of pavlova.|我忍不住又吃了一块帕夫洛娃蛋糕。",
      "as 旁边 + sist 站 → 站在旁边帮忙|assist|əˈsɪst|协助|Our staff will assist you with the forms.|我们的员工会协助你填表。",
      "per 始终 + sist 站 → 一直站着不倒|persist|pəˈsɪst|坚持不懈，持续|If the pain persists, see a GP.|如果疼痛持续，去看家庭医生。",
      "con 一起 + sist 站 → 站在一起组成|consist|kənˈsɪst|由…组成|The course consists of ten units.|这门课由十个单元组成。",
      "sub 下面 + sist 站 → 在底层勉强站住|subsist|səbˈsɪst|勉强维持生活|They subsisted on rice and beans.|他们靠米饭和豆子度日。",
      "de 离开 + sist 站 → 站开、停手|desist|dɪˈzɪst|停止（正式）|You must cease and desist immediately.|你必须立即停止该行为。"
    ]},
    { root: "spect", mean: "看", from: "拉丁语 specere（看）", items: [
      "in 往里 + spect 看 → 仔细往里看|inspect|ɪnˈspekt|检查|The agent will inspect the house next week.|中介下周来检查房子。",
      "re 回 + spect 看 → 回头看、敬重|respect|rɪˈspekt|尊重|Aussies respect people who have a go.|澳洲人尊重敢于尝试的人。",
      "ex 向外 + spect 看 → 向外望、期待|expect|ɪkˈspekt|预期，期待|We expect the parcel on Friday.|我们预计包裹周五到。",
      "pro 向前 + spect 看 → 往前看到的前景|prospect|ˈprɒspekt|前景，可能性|The job prospects in nursing are good.|护理行业就业前景很好。",
      "su(s) 下面 + spect 看 → 从下面偷偷看|suspect|səˈspekt|怀疑|I suspect he's not telling the truth.|我怀疑他没说实话。",
      "a 朝向 + spect 看 → 看的角度|aspect|ˈæspekt|方面|Cost is an important aspect of the plan.|成本是计划的重要方面。",
      "spect 看 + ator 人 → 看的人|spectator|spekˈteɪtə|观众|Thousands of spectators watched the footy final.|数千名观众观看了橄榄球决赛。"
    ]},
    { root: "port", mean: "拿、运（另有一个同形的 port 是“港口”）", from: "拉丁语 portare（携带）；airport、seaport、passport 里的 port 来自另一个词 portus（港口）", items: [
      "trans 转移 + port 运 → 从一处运到另一处|transport|ˈtrænspɔːt|交通，运输|Public transport in Melbourne is pretty good.|墨尔本的公共交通挺好的。",
      "im 进 + port 运 → 运进来|import|ɪmˈpɔːt|进口|Australia imports most of its cars.|澳洲的汽车大多是进口的。",
      "ex 出 + port 运 → 运出去|export|ɪkˈspɔːt|出口|Wine is a major export for South Australia.|葡萄酒是南澳的主要出口产品。",
      "sup 下面 + port 运 → 在下面托着|support|səˈpɔːt|支持|Thanks for all your support.|谢谢你一直以来的支持。",
      "re 回 + port 运 → 把消息带回来|report|rɪˈpɔːt|报告，举报|Please report any damage to reception.|任何损坏请向前台报告。",
      "port 拿 + able 能 → 能拿着走的|portable|ˈpɔːtəbəl|便携的|Bring a portable charger on the trip.|旅行带个充电宝。",
      "pass 通过 + port 港口 → 过关的凭证|passport|ˈpɑːspɔːt|护照|Don't forget your passport!|别忘了带护照！",
      "de 离开 + port 运 → 把人运走、送出境|deport|dɪˈpɔːt|驱逐出境|Visitors who overstay their visa may be deported.|签证逾期滞留的人可能被驱逐出境。",
      "port 港口（拉丁语 portus，和“运”不同源）|port|pɔːt|港口|The ship stayed in port for two days.|船在港口停了两天。",
      "sea 海 + port 港口 → 海边的港口|seaport|ˈsiːpɔːt|海港|Fremantle is a busy seaport near Perth.|弗里曼特尔是珀斯附近一个繁忙的海港。",
      "air 空中 + port 港口 → 飞机的港口|airport|ˈeəpɔːt|机场|How long does it take to get to the airport?|去机场要多久？"
    ]},
    { root: "dict", mean: "说", from: "拉丁语 dicere（说）", items: [
      "pre 预先 + dict 说 → 提前说出|predict|prɪˈdɪkt|预测|They predict a hot summer this year.|他们预测今年夏天会很热。",
      "contra 相反 + dict 说 → 说反话|contradict|ˌkɒntrəˈdɪkt|反驳，与…矛盾|The two reports contradict each other.|两份报告相互矛盾。",
      "dict 说 + ate 动词 → 说出来让人照做|dictate|dɪkˈteɪt|口述，规定|Don't let others dictate your choices.|别让别人左右你的选择。",
      "dict 说 + ionary 集合 → 收录说法的书|dictionary|ˈdɪkʃənri|词典|Look it up in the dictionary.|查一下词典。",
      "ver 真实 + dict 说 → 说出真相|verdict|ˈvɜːdɪkt|裁决，结论|What's the verdict on the new café?|新开的咖啡馆你觉得怎么样？",
      "ad 朝向 + dict 说 → 一直对它说“要”|addicted|əˈdɪktɪd|上瘾的|I'm addicted to flat whites.|我对澳白咖啡上瘾了。"
    ]},
    { root: "duct / duc", mean: "引导", from: "拉丁语 ducere（引导）", items: [
      "pro 向前 + duc 引导 → 引出来的东西|produce|prəˈdjuːs|生产；（澳洲超市）蔬果|The farm produces avocados.|这个农场出产牛油果。",
      "re 向后 + duce 引导 → 往回拉、减少|reduce|rɪˈdjuːs|减少|Reduce your speed near schools.|学校附近要减速。",
      "intro 向内 + duce 引导 → 引进来认识|introduce|ˌɪntrəˈdjuːs|介绍|Let me introduce my colleague, Sam.|我来介绍一下我的同事 Sam。",
      "e 出 + duc 引导 → 把能力引导出来|educate|ˈedʒukeɪt|教育|We need to educate kids about sun safety.|我们要教孩子防晒知识。",
      "con 一起 + duct 引导 → 带领大家|conduct|kənˈdʌkt|实施，进行|We'll conduct a survey next month.|我们下个月做一次调查。",
      "de 去掉 + duct 引导 → 引走、扣掉|deduct|dɪˈdʌkt|扣除|Tax is deducted from your pay.|税会从工资里扣。"
    ]},
    { root: "ject", mean: "扔", from: "拉丁语 jacere（扔）", items: [
      "re 回 + ject 扔 → 扔回去|reject|rɪˈdʒekt|拒绝|My application was rejected.|我的申请被拒了。",
      "pro 向前 + ject 扔 → 向前抛出的计划|project|ˈprɒdʒekt|项目|I'm working on a big project.|我在做一个大项目。",
      "in 进 + ject 扔 → 扔进去、注射|inject|ɪnˈdʒekt|注射，注入|The nurse will inject the vaccine.|护士会给你打疫苗。",
      "ob 对着 + ject 扔 → 对着扔、反对|object|əbˈdʒekt|反对|Does anyone object to this plan?|有人反对这个计划吗？",
      "sub 下面 + ject 扔 → 扔在下面的东西|subject|ˈsʌbdʒɪkt|科目，话题|Maths was my favourite subject.|数学是我最喜欢的科目。",
      "e 出 + ject 扔 → 扔出去|eject|ɪˈdʒekt|弹出，逐出|Eject the USB before you unplug it.|拔 U 盘之前先弹出。"
    ]},
    { root: "mit / miss", mean: "送、放", from: "拉丁语 mittere（送）", items: [
      "sub 下面 + mit 送 → 送上去交给上级|submit|səbˈmɪt|提交|Submit your tax return by 31 October.|10 月 31 日前提交报税表。",
      "ad 朝向 + mit 送 → 放进来、承认|admit|ədˈmɪt|承认，准许进入|I admit I was wrong.|我承认我错了。",
      "per 通过 + mit 送 → 放行|permit|pəˈmɪt|允许；许可证|Smoking is not permitted inside.|室内禁止吸烟。",
      "e 出 + mit 送 → 送出去|emit|ɪˈmɪt|排放，发出|Cars emit a lot of carbon.|汽车排放大量碳。",
      "trans 转移 + mit 送 → 传送过去|transmit|trænzˈmɪt|传播，传送|Mozzies can transmit diseases.|蚊子能传播疾病。",
      "com 一起 + mit 送 → 把自己交出去|commit|kəˈmɪt|承诺，投入|I can't commit to the full year.|我没法承诺干满一整年。",
      "miss 送 + ion 名词 → 被派去的任务|mission|ˈmɪʃən|使命，任务|Our mission is to help new migrants.|我们的使命是帮助新移民。"
    ]},
    { root: "tract", mean: "拉", from: "拉丁语 trahere（拉）", items: [
      "at 朝向 + tract 拉 → 拉过来|attract|əˈtrækt|吸引|The Reef attracts millions of tourists.|大堡礁吸引了数百万游客。",
      "con 一起 + tract 拉 → 双方拉在一起签|contract|ˈkɒntrækt|合同|Read the contract before you sign.|签字前先看合同。",
      "dis 分开 + tract 拉 → 把注意力拉走|distract|dɪˈstrækt|使分心|Don't let your phone distract you while driving.|开车时别让手机分心。",
      "ex 出 + tract 拉 → 拉出来|extract|ɪkˈstrækt|提取，拔出|The dentist had to extract my tooth.|牙医不得不把我的牙拔了。",
      "sub 下面 + tract 拉 → 往下拉走|subtract|səbˈtrækt|减去|Subtract the deposit from the total.|总价减掉押金。",
      "tract 拉 + or 东西 → 拉东西的机器|tractor|ˈtræktə|拖拉机|He drove the tractor across the paddock.|他开着拖拉机穿过牧场。"
    ]},
    { root: "scrib / script", mean: "写", from: "拉丁语 scribere（写）", items: [
      "de 向下 + scribe 写 → 写下来|describe|dɪˈskraɪb|描述|Can you describe the man you saw?|你能描述一下你看到的那个人吗？",
      "pre 预先 + scribe 写 → 医生先写好|prescribe|prɪˈskraɪb|开（药方）|The GP prescribed some antibiotics.|医生开了一些抗生素。",
      "sub 下面 + scribe 写 → 在下面签名订阅|subscribe|səbˈskraɪb|订阅|I subscribe to a few podcasts.|我订阅了几个播客。",
      "pre 预先 + script 写 → 医生写的单子|prescription|prɪˈskrɪpʃən|处方|Take this prescription to the chemist.|拿着处方去药房。",
      "tran(s) 转换 + script 写 → 转写下来|transcript|ˈtrænskrɪpt|成绩单，文字记录|Send us your academic transcript.|请把你的成绩单发给我们。",
      "script 写 → 写好的台词|script|skrɪpt|剧本，讲稿|I wrote a script for my speech.|我给演讲写了讲稿。"
    ]},
    { root: "vis / vid", mean: "看", from: "拉丁语 videre（看）", items: [
      "vis 看 + it → 去看望|visit|ˈvɪzɪt|拜访|We visit my parents every Christmas.|我们每年圣诞去看父母。",
      "vis 看 + ible 能 → 能看见的|visible|ˈvɪzəbəl|可见的|Wear something visible when cycling at night.|晚上骑车要穿显眼的衣服。",
      "re 再 + vise 看 → 再看一遍改|revise|rɪˈvaɪz|修改，复习|I need to revise my resume.|我得改一下简历。",
      "super 上面 + vise 看 → 从上面看着|supervise|ˈsuːpəvaɪz|监督，管理|She supervises a team of ten.|她管理十个人的团队。",
      "e 出 + vid 看 → 明显看得出来的|evidence|ˈevɪdəns|证据|Keep evidence of your payments.|保留付款凭证。",
      "pro 向前 + vide 看 → 预先看到并准备|provide|prəˈvaɪd|提供|We provide free parking for guests.|我们为客人提供免费停车。",
      "vis 看 + a → 允许你入境看看|visa|ˈviːzə|签证|My visa expires in June.|我的签证六月到期。"
    ]},
    { root: "aud", mean: "听", from: "拉丁语 audire（听）", items: [
      "aud 听 + io → 听的东西|audio|ˈɔːdiəʊ|音频|The audio quality is poor.|音质不太好。",
      "aud 听 + ience 人群 → 听的人|audience|ˈɔːdiəns|观众，听众|The audience loved the show.|观众很喜欢这场演出。",
      "aud 听 + ible 能 → 能听见的|audible|ˈɔːdəbəl|听得见的|His voice was barely audible.|他的声音几乎听不见。",
      "aud 听 + ition → 听你表演|audition|ɔːˈdɪʃən|试镜，试演|She has an audition for the choir.|她要去合唱团试唱。",
      "aud 听 + it → 听汇报、查账|audit|ˈɔːdɪt|审计|The company was audited by the ATO.|公司被税务局审计了。",
      "aud 听 + itorium 地方 → 听讲的地方|auditorium|ˌɔːdɪˈtɔːriəm|礼堂|The meeting is in the main auditorium.|会议在大礼堂举行。"
    ]},
    { root: "rupt", mean: "断、破", from: "拉丁语 rumpere（打破）", items: [
      "inter 之间 + rupt 断 → 从中间打断|interrupt|ˌɪntəˈrʌpt|打断|Sorry to interrupt, but can I ask something?|抱歉打断一下，我能问个问题吗？",
      "e 出 + rupt 破 → 冲破出来|erupt|ɪˈrʌpt|爆发|The crowd erupted when they scored.|进球时观众沸腾了。",
      "cor 完全 + rupt 破 → 完全破坏的|corrupt|kəˈrʌpt|腐败的；损坏的|The file is corrupt and won't open.|文件损坏打不开了。",
      "dis 分开 + rupt 断 → 打乱|disrupt|dɪsˈrʌpt|扰乱，中断|Trackwork will disrupt trains this weekend.|这周末铁路施工会影响火车运行。",
      "bank 银行 + rupt 破 → 钱庄破了|bankrupt|ˈbæŋkrʌpt|破产的|The company went bankrupt last year.|那家公司去年破产了。",
      "ab 离开 + rupt 断 → 突然断开|abrupt|əˈbrʌpt|突然的，唐突的|The meeting came to an abrupt end.|会议突然结束了。"
    ]},
    { root: "struct", mean: "建造", from: "拉丁语 struere（堆建）", items: [
      "con 一起 + struct 建 → 一起建起来|construction|kənˈstrʌkʃən|建筑，施工|He works in construction.|他在建筑行业工作。",
      "in 进 + struct 建 → 把知识建进脑子|instruction|ɪnˈstrʌkʃən|指示，说明|Follow the instructions on the box.|按盒子上的说明操作。",
      "de 去掉 + struct 建 → 把建好的毁掉|destruction|dɪˈstrʌkʃən|破坏|The fire caused massive destruction.|大火造成了巨大破坏。",
      "struct 建 + ure 名词 → 建出来的框架|structure|ˈstrʌktʃə|结构|The essay needs a clearer structure.|这篇文章结构需要更清晰。",
      "ob 挡 + struct 建 → 建东西挡路|obstruct|əbˈstrʌkt|阻挡|Don't obstruct the driveway.|别堵住车道。",
      "re 再 + struct 建 + ure → 重新搭框架|restructure|ˌriːˈstrʌktʃə|重组|The company is restructuring its teams.|公司正在重组团队。"
    ]},
    { root: "form", mean: "形状", from: "拉丁语 forma（形状）", items: [
      "in 进 + form 形 → 在脑子里形成概念|inform|ɪnˈfɔːm|通知|Please inform us of any changes.|如有变动请通知我们。",
      "trans 转换 + form 形 → 换个形状|transform|trænsˈfɔːm|彻底改变|The renovation transformed the house.|装修让房子焕然一新。",
      "re 再 + form 形 → 重新塑形|reform|rɪˈfɔːm|改革|The government announced tax reform.|政府宣布了税制改革。",
      "uni 一个 + form 形 → 统一样式|uniform|ˈjuːnɪfɔːm|制服|Kids wear a uniform at school here.|这里的孩子上学穿校服。",
      "per 完全 + form 形 → 完整做出来|perform|pəˈfɔːm|表演，表现|She performed well in the interview.|她面试表现很好。",
      "con 一起 + form 形 → 和大家一个样|conform|kənˈfɔːm|遵守，符合|All buildings must conform to safety codes.|所有建筑必须符合安全规范。"
    ]},
    { root: "press", mean: "压", from: "拉丁语 premere（压）", items: [
      "ex 出 + press 压 → 压出来、表达|express|ɪkˈspres|表达|It's hard to express how I feel.|很难表达我的感受。",
      "im 进 + press 压 → 压进心里|impress|ɪmˈpres|给…留下深刻印象|Her English really impressed me.|她的英语让我印象深刻。",
      "de 向下 + press 压 → 往下压|depressed|dɪˈprest|沮丧的，抑郁的|He's been depressed since he lost his job.|他失业后一直很消沉。",
      "sup 下面 + press 压 → 压下去|suppress|səˈpres|压制，忍住|She tried to suppress a laugh.|她忍着不笑出来。",
      "op 对着 + press 压 → 压迫|oppress|əˈpres|压迫|They fled an oppressive regime.|他们逃离了专制政权。",
      "com 一起 + press 压 → 压在一起|compress|kəmˈpres|压缩|Compress the files before you email them.|发邮件前先把文件压缩。"
    ]},
    { root: "fer", mean: "带、拿", from: "拉丁语 ferre（携带）", items: [
      "trans 转移 + fer 带 → 带到另一边|transfer|trænsˈfɜː|转账，转移|I'll transfer the money tonight.|我今晚转钱给你。",
      "re 回 + fer 带 → 把人带回某处|refer|rɪˈfɜː|转介，提到|The GP referred me to a specialist.|全科医生把我转给了专科医生。",
      "pre 在前 + fer 带 → 放在前面选|prefer|prɪˈfɜː|更喜欢|I prefer tea to coffee.|比起咖啡我更喜欢茶。",
      "of 对着 + fer 拿 → 拿给对方|offer|ˈɒfə|提供；录用通知|They offered me the job!|他们给我发 offer 了！",
      "con 一起 + fer 带 → 大家带着意见聚一起|conference|ˈkɒnfərəns|会议|She's speaking at a conference in Perth.|她要在珀斯的会议上发言。",
      "suf 下面 + fer 带 → 在下面扛着|suffer|ˈsʌfə|遭受，受苦|Many farmers suffered during the drought.|干旱期间许多农民受了苦。",
      "dif 分开 + fer 带 → 各带各的|differ|ˈdɪfə|不同|Prices differ from store to store.|每家店价格不一样。"
    ]},
    { root: "cap / cept", mean: "拿、抓", from: "拉丁语 capere（拿）", items: [
      "ac 朝向 + cept 拿 → 接过来|accept|əkˈsept|接受|We accept all major cards.|我们接受各大银行卡。",
      "ex 出 + cept 拿 → 拿出去不算|except|ɪkˈsept|除了|We're open every day except Christmas.|除了圣诞节我们每天营业。",
      "re 回 + cept 拿 → 收回来的单据|receipt|rɪˈsiːt|收据|Can I get a receipt, please?|能给我张收据吗？",
      "con 一起 + cept 抓 → 抓住的想法|concept|ˈkɒnsept|概念|The concept is simple.|这个概念很简单。",
      "inter 之间 + cept 抓 → 中途截住|intercept|ˌɪntəˈsept|拦截|Police intercepted the stolen car.|警方截下了那辆被盗车辆。",
      "cap 拿 + able 能 → 能拿得住的|capable|ˈkeɪpəbəl|有能力的|She's more than capable of running the team.|她完全有能力带这个团队。",
      "cap 抓 + ture → 抓住|capture|ˈkæptʃə|捕捉，拍下|The photo captures the moment perfectly.|这张照片完美捕捉了那一刻。"
    ]},
    { root: "pend", mean: "挂、悬", from: "拉丁语 pendere（悬挂）", items: [
      "de 向下 + pend 挂 → 挂在别人身上|depend|dɪˈpend|依靠，取决于|It depends on the weather.|看天气而定。",
      "sus 下面 + pend 挂 → 挂起来暂停|suspend|səˈspend|暂停，停职|His licence was suspended for speeding.|他因超速被吊销驾照。",
      "ex 出 + pend 挂（称重） → 把钱称出去|expend|ɪkˈspend|花费，消耗|We expended a lot of energy on this.|我们在这上面花了很多精力。",
      "in 不 + de + pend → 不靠别人|independent|ˌɪndɪˈpendənt|独立的|She's very independent for her age.|她这个年纪已经很独立了。",
      "ap 加上 + pend 挂 → 挂在后面|appendix|əˈpendɪks|附录；阑尾|See the appendix for details.|详见附录。",
      "pend 挂 + ing → 悬而未决|pending|ˈpendɪŋ|待定的，处理中|Your application is still pending.|你的申请还在处理中。"
    ]},
    { root: "vert / vers", mean: "转", from: "拉丁语 vertere（转）", items: [
      "con 完全 + vert 转 → 转变过去|convert|kənˈvɜːt|转换，兑换|Convert the file to PDF.|把文件转成 PDF。",
      "re 回 + vert 转 → 转回去|revert|rɪˈvɜːt|恢复，回复|I'll revert to the old plan.|我会改回原来的计划。",
      "di 分开 + vert 转 → 转向别处|divert|daɪˈvɜːt|绕道，转移|Traffic is being diverted due to the crash.|因车祸交通正在绕行。",
      "ad 朝向 + vert 转 → 把你的目光转过来|advertise|ˈædvətaɪz|做广告|We advertised the room on Flatmates.|我们在合租网站上发了招租广告。",
      "re 反 + verse 转 → 反过来|reverse|rɪˈvɜːs|倒车，相反|Reverse into the parking spot.|倒车入库。",
      "uni 一 + verse 转 → 转成一体的万物|universe|ˈjuːnɪvɜːs|宇宙|Is there life elsewhere in the universe?|宇宙别处有生命吗？",
      "di 分开 + verse 转 → 朝不同方向的|diverse|daɪˈvɜːs|多元的|Melbourne is a very diverse city.|墨尔本是个非常多元的城市。"
    ]},
    { root: "ven / vent", mean: "来", from: "拉丁语 venire（来）", items: [
      "pre 在前 + vent 来 → 先来挡住|prevent|prɪˈvent|预防，阻止|Sunscreen helps prevent skin cancer.|防晒霜有助于预防皮肤癌。",
      "e 出 + vent 来 → 冒出来的事|event|ɪˈvent|活动，事件|The event starts at 7pm.|活动晚上七点开始。",
      "ad 朝向 + vent 来 → 向你而来的冒险|adventure|ədˈventʃə|冒险|The road trip was a real adventure.|这趟自驾游真是一场冒险。",
      "in 进 + vent 来 → 想法进到脑子里|invent|ɪnˈvent|发明|Australians invented the black box flight recorder.|飞行黑匣子是澳洲人发明的。",
      "con 一起 + ven 来 → 大家都能来的|convenient|kənˈviːniənt|方便的|Is Tuesday convenient for you?|周二你方便吗？",
      "re 回 + ven 来 → 回来的钱|revenue|ˈrevənjuː|收入，营收|Tourism brings in a lot of revenue.|旅游业带来大量收入。",
      "ven 来 + ue 地方 → 大家来的地方|venue|ˈvenjuː|场地|The wedding venue is near the beach.|婚礼场地在海边附近。"
    ]},
    { root: "cred", mean: "相信", from: "拉丁语 credere（相信）", items: [
      "cred 信 + it → 信用|credit|ˈkredɪt|信用，学分|I paid by credit card.|我用信用卡付的。",
      "in 不 + cred 信 + ible 能 → 难以置信的|incredible|ɪnˈkredəbəl|难以置信的，极好的|The sunset was incredible.|日落美得难以置信。",
      "cred 信 + ible 能 → 可信的|credible|ˈkredəbəl|可信的|Is that a credible source?|那个消息来源可靠吗？",
      "ac 加强 + cred 信 → 官方认可|accredited|əˈkredɪtɪd|经认证的|Make sure the course is accredited.|确保课程是经过认证的。",
      "cred 信 + entials 名词 → 让人相信的资质|credentials|krəˈdenʃəlz|资历，凭证|She has strong credentials for the role.|她的资历很适合这个职位。",
      "cred 信 + itor 人 → 借钱给你的人|creditor|ˈkredɪtə|债权人|The company couldn't pay its creditors.|公司还不起债主的钱。"
    ]},
    { root: "mov / mot", mean: "动", from: "拉丁语 movere（移动）", items: [
      "re 去掉 + move 动 → 移走|remove|rɪˈmuːv|移除，脱掉|Please remove your shoes at the door.|请在门口脱鞋。",
      "pro 向前 + mot 动 → 往上推|promote|prəˈməʊt|提拔，推广|She was promoted to manager.|她被提拔为经理。",
      "e 出 + mot 动 + ion → 从心里涌出来|emotion|ɪˈməʊʃən|情绪|It's OK to show emotion.|流露情绪没关系的。",
      "mot 动 + ivate → 让人动起来|motivate|ˈməʊtɪveɪt|激励|What motivates you at work?|工作中什么最能激励你？",
      "re 离开 + mote 动 → 被移得很远的|remote|rɪˈməʊt|偏远的；远程的|He works in a remote mining town.|他在一个偏远的矿业小镇工作。",
      "mo 动 + bile 能 → 能动的|mobile|ˈməʊbaɪl|手机；可移动的|What's your mobile number?|你手机号多少？"
    ]},
    { root: "pos / pon", mean: "放", from: "拉丁语 ponere（放置）", items: [
      "de 向下 + pos 放 → 先放下的钱|deposit|dɪˈpɒzɪt|押金，存款|We paid a deposit of four weeks' rent.|我们付了四周房租作押金。（租房押金澳洲叫 bond）",
      "pro 向前 + pose 放 → 摆到前面提出|propose|prəˈpəʊz|提议；求婚|I propose we meet every Monday.|我提议每周一开会。",
      "op 对着 + pose 放 → 对着放、对抗|oppose|əˈpəʊz|反对|Many locals oppose the new tower.|很多居民反对建新高楼。",
      "ex 出 + pose 放 → 放出来暴露|expose|ɪkˈspəʊz|暴露|Don't expose your skin to the midday sun.|别把皮肤暴露在正午的太阳下。",
      "post 之后 + pone 放 → 往后放|postpone|pəˈspəʊn|推迟|The match was postponed due to rain.|比赛因雨推迟。",
      "com 一起 + pon 放 + ent → 放在一起的零件|component|kəmˈpəʊnənt|组成部分|Each component is tested.|每个部件都经过测试。",
      "pur 向前 + pose 放 → 放在前面的目标|purpose|ˈpɜːpəs|目的|What's the purpose of your visit?|您此行的目的是什么？"
    ]},
    { root: "cur / curs", mean: "跑", from: "拉丁语 currere（跑）", items: [
      "oc 对着 + cur 跑 → 跑到面前发生|occur|əˈkɜː|发生|The accident occurred at 3am.|事故发生在凌晨三点。",
      "re 再 + cur 跑 → 又跑回来|recur|rɪˈkɜː|复发，再次发生|Tell your doctor if the symptoms recur.|症状复发请告诉医生。",
      "cur 跑 + rent → 正在流动的|current|ˈkʌrənt|当前的；水流|Watch out for strong currents at this beach.|这片海滩要小心强水流。",
      "cur 跑 + rency → 流通的东西|currency|ˈkʌrənsi|货币|What currency do they use in Fiji?|斐济用什么货币？",
      "ex 出 + curs 跑 + ion → 跑出去玩|excursion|ɪkˈskɜːʃən|短途旅行，远足|The kids are going on a school excursion.|孩子们要去学校组织的郊游。",
      "con 一起 + cur 跑 → 想法跑到一块|concur|kənˈkɜː|同意（正式）|I concur with the previous speaker.|我同意上一位发言人的观点。"
    ]}
  ];

  // ---------------------------------------------------------------- 地道习语
  // 格式：习语|音标|中文|例句|例句中文|用法说明
  LIB.idioms = [
    { id: "life", name: "日常高频", icon: "💬", sub: "每天都会听到的习语", items: [
      "kiss and make up|kɪs ən meɪk ʌp|和好如初|They had a fight but they've kissed and made up.|他们吵了一架，不过已经和好了。|吵架、闹矛盾之后和好，朋友、情侣都能用。",
      "a piece of cake|ə piːs əv keɪk|小菜一碟|The driving test was a piece of cake.|驾照考试简单得很。|形容事情很容易。",
      "under the weather|ˌʌndə ðə ˈweðə|身体不舒服|I'm feeling a bit under the weather today.|我今天有点不舒服。|小病小痛，比 sick 委婉。",
      "hit the sack|hɪt ðə sæk|上床睡觉|I'm knackered, I'm going to hit the sack.|我累坏了，去睡了。|sack 原指草袋床垫。",
      "call it a day|kɔːl ɪt ə deɪ|今天到此为止|Let's call it a day and finish tomorrow.|今天就到这吧，明天再做完。|收工、结束工作时常说。",
      "cost an arm and a leg|kɒst ən ɑːm ən ə leɡ|贵得要命|Rent in Sydney costs an arm and a leg.|悉尼的房租贵死了。|夸张：要用胳膊和腿来付。",
      "once in a blue moon|wʌns ɪn ə bluː muːn|千载难逢，极少|I only eat fast food once in a blue moon.|我很少很少吃快餐。|频率极低。",
      "spill the beans|spɪl ðə biːnz|说漏嘴，泄密|Come on, spill the beans! Who's the new boyfriend?|快说说！新男友是谁？|主动打听八卦时也常说。",
      "break the ice|breɪk ði aɪs|打破僵局|He told a joke to break the ice.|他讲了个笑话来活跃气氛。|初次见面、开会开场。",
      "hang in there|hæŋ ɪn ðeə|坚持住|Hang in there, it'll get easier.|坚持住，会好起来的。|鼓励正在经历困难的人。",
      "sleep on it|sliːp ɒn ɪt|考虑一晚再决定|Let me sleep on it and get back to you.|让我考虑一晚再回复你。|不想马上答应时的礼貌说法。",
      "get the hang of it|ɡet ðə hæŋ əv ɪt|掌握窍门|Driving on the left is weird at first, but you'll get the hang of it.|靠左开车一开始很别扭，但你会上手的。|学新技能时常用。",
      "it's not rocket science|ɪts nɒt ˈrɒkɪt ˈsaɪəns|没那么难|Just follow the steps, it's not rocket science.|照步骤做就行，又不是造火箭。|带点调侃。",
      "keep an eye on|kiːp ən aɪ ɒn|帮忙看着|Can you keep an eye on my bag?|能帮我看一下包吗？|照看东西、孩子、情况。",
      "give someone a hand|ɡɪv ˈsʌmwʌn ə hænd|帮某人一把|Can you give me a hand with these boxes?|能帮我搬一下这些箱子吗？|日常请人帮忙最自然的说法。",
      "better late than never|ˈbetə leɪt ðən ˈnevə|迟做总比不做好|You finally got your licence! Better late than never.|你终于拿到驾照了！晚总比没有好。|调侃别人迟到或晚做某事。",
      "pull someone's leg|pʊl ˈsʌmwʌnz leɡ|开某人玩笑|Relax, I'm just pulling your leg.|放松，我逗你玩呢。|澳洲人很爱这样开玩笑。",
      "the last straw|ðə lɑːst strɔː|最后一根稻草|Him being late again was the last straw.|他又迟到，这是压垮我的最后一根稻草。|忍无可忍的那一下。",
      "when pigs fly|wen pɪɡz flaɪ|绝不可能|“He'll clean his room?” “Yeah, when pigs fly.”|“他会打扫房间？”“除非猪会飞。”|讽刺不可能发生的事。",
      "let the cat out of the bag|let ðə kæt aʊt əv ðə bæɡ|说漏了嘴|Who let the cat out of the bag about the party?|谁把派对的事说漏了？|多指惊喜被提前泄露。"
    ]},
    { id: "work", name: "职场习语", icon: "💼", sub: "开会、做项目常听到", items: [
      "on the same page|ɒn ðə seɪm peɪdʒ|想法一致|Let's make sure we're all on the same page.|我们确认一下大家想法一致。|会议高频句。",
      "the ball is in your court|ðə bɔːl ɪz ɪn jɔː kɔːt|该你做决定了|I've made my offer, the ball's in your court.|我已经出价了，现在看你的。|来自网球。",
      "touch base|tʌtʃ beɪs|联系一下，碰个头|Let's touch base next week.|我们下周再碰一下。|职场邮件常用。",
      "go the extra mile|ɡəʊ ði ˈekstrə maɪl|格外努力，多做一步|She always goes the extra mile for her customers.|她总是为客户多做一步。|夸人敬业。",
      "learn the ropes|lɜːn ðə rəʊps|熟悉门道|It took me a month to learn the ropes.|我花了一个月才摸清门道。|新工作入门。",
      "cut corners|kʌt ˈkɔːnəz|偷工减料|Don't cut corners on safety.|安全方面不能偷工减料。|负面说法。",
      "back to square one|bæk tə skweə wʌn|回到原点|The client said no, so we're back to square one.|客户拒绝了，我们又回到起点。|计划失败重来。",
      "a long shot|ə lɒŋ ʃɒt|希望渺茫的尝试|It's a long shot, but I'll apply anyway.|希望不大，但我还是要申请。|鼓励自己试试。",
      "think outside the box|θɪŋk aʊtˈsaɪd ðə bɒks|跳出框框思考|We need to think outside the box here.|这件事我们得跳出常规来想。|头脑风暴时常说。",
      "get the ball rolling|ɡet ðə bɔːl ˈrəʊlɪŋ|开个头，启动|Let's get the ball rolling on the new project.|我们开始推进新项目吧。|会议开场。",
      "up in the air|ʌp ɪn ði eə|悬而未决|Our holiday plans are still up in the air.|我们的度假计划还没定。|事情未定。",
      "cross that bridge when we come to it|krɒs ðæt brɪdʒ wen wi kʌm tʊ ɪt|到时候再说|Let's cross that bridge when we come to it.|到时候再说吧。|不提前担心还没发生的问题。",
      "in hot water|ɪn hɒt ˈwɔːtə|惹上麻烦|He's in hot water with the boss.|他被老板盯上了。|做错事要挨批。",
      "on thin ice|ɒn θɪn aɪs|处境危险|You're on thin ice after being late three times.|你迟到三次了，处境很危险。|再犯就完了。",
      "hit the nail on the head|hɪt ðə neɪl ɒn ðə hed|一针见血|You've hit the nail on the head.|你说到点子上了。|赞同别人的分析。"
    ]},
    { id: "rel", name: "人际关系", icon: "🤝", sub: "朋友、同事、家人之间", items: [
      "see eye to eye|siː aɪ tʊ aɪ|看法一致|My dad and I don't always see eye to eye.|我和我爸并不总是意见一致。|多用于否定句。",
      "through thick and thin|θruː θɪk ən θɪn|同甘共苦|She's stuck by me through thick and thin.|无论好坏她都陪着我。|形容忠诚的友谊。",
      "get on like a house on fire|ɡet ɒn laɪk ə haʊs ɒn faɪə|一见如故|The kids got on like a house on fire.|孩子们一下子就玩到一块去了。|关系迅速变好。",
      "give someone the cold shoulder|ɡɪv ˈsʌmwʌn ðə kəʊld ˈʃəʊldə|冷落某人|She's been giving me the cold shoulder all week.|她这一周都对我爱答不理。|故意不理人。",
      "beat around the bush|biːt əˈraʊnd ðə bʊʃ|拐弯抹角|Stop beating around the bush and tell me.|别绕弯子了，直接告诉我。|澳洲人也常说 beat about the bush。",
      "bite your tongue|baɪt jɔː tʌŋ|忍住不说|I had to bite my tongue during the meeting.|开会时我只好忍着没说。|想说但忍住。",
      "a blessing in disguise|ə ˈblesɪŋ ɪn dɪsˈɡaɪz|因祸得福|Losing that job was a blessing in disguise.|丢了那份工作反而是好事。|坏事变好事。",
      "bury the hatchet|ˈberi ðə ˈhætʃɪt|握手言和|It's time to bury the hatchet.|是时候和好了。|比 kiss and make up 更正式，多指长期矛盾。",
      "clear the air|klɪə ði eə|把话说开|We had a chat to clear the air.|我们聊了一下把话说开了。|消除误会。",
      "have a lot on your plate|hæv ə lɒt ɒn jɔː pleɪt|手头事情很多|I've got a lot on my plate at the moment.|我现在手头事情很多。|委婉拒绝新任务。"
    ]},
    { id: "oz", name: "澳洲特色习语", icon: "🦘", sub: "只有在澳洲才天天听到", items: [
      "she'll be right|ʃiːl bi raɪt|没事的，会好的|Don't stress, she'll be right.|别担心，会好的。|澳洲国民态度，she 指“情况”。",
      "fair dinkum|feə ˈdɪŋkəm|真的，地道的|Is that fair dinkum or are you joking?|真的假的，你在开玩笑吧？|表示“真正的、靠谱的”。",
      "fair go|feə ɡəʊ|公平的机会|Everyone deserves a fair go.|每个人都应该有公平的机会。|澳洲核心价值观。",
      "have a go|hæv ə ɡəʊ|试一试|Just have a go, you'll be fine.|试试看嘛，你没问题的。|鼓励尝试；have a go at sb 则是“批评某人”。",
      "flat out like a lizard drinking|flæt aʊt laɪk ə ˈlɪzəd ˈdrɪŋkɪŋ|忙得不可开交|I've been flat out like a lizard drinking.|我忙得要死。|蜥蜴趴着喝水的样子，形容极忙。",
      "chuck a sickie|tʃʌk ə ˈsɪki|装病请假|He chucked a sickie to go to the cricket.|他装病请假去看板球。|澳洲职场著名说法，慎用。",
      "chuck a U-ey|tʃʌk ə ˈjuːi|掉头|Chuck a U-ey at the next lights.|下个红绿灯掉头。|开车时常听到。",
      "spit the dummy|spɪt ðə ˈdʌmi|发脾气|He spat the dummy when he lost the game.|他输了比赛就大发脾气。|dummy 是婴儿奶嘴，像婴儿吐奶嘴哭闹。",
      "carry on like a pork chop|ˈkæri ɒn laɪk ə pɔːk tʃɒp|大惊小怪，胡闹|Stop carrying on like a pork chop!|别瞎闹了！|形容人反应过度、行为夸张。",
      "not the sharpest tool in the shed|nɒt ðə ˈʃɑːpɪst tuːl ɪn ðə ʃed|脑子不太灵光|He's nice, but not the sharpest tool in the shed.|他人不错，就是不太聪明。|委婉说人笨。",
      "a few sandwiches short of a picnic|ə fjuː ˈsænwɪdʒɪz ʃɔːt əv ə ˈpɪknɪk|脑子缺根弦|That bloke is a few sandwiches short of a picnic.|那家伙脑子有点问题。|幽默的说法。",
      "mad as a cut snake|mæd æz ə kʌt sneɪk|疯疯癫癫；气疯了|He's mad as a cut snake, but he's a good bloke.|他疯疯癫癫的，不过人不错。|可以指很疯，也可以指很生气。",
      "happy as Larry|ˈhæpi æz ˈlæri|开心极了|Give him a beer and a footy game and he's happy as Larry.|给他一瓶啤酒一场球赛，他就乐翻了。|澳新常用。",
      "up a gum tree|ʌp ə ɡʌm triː|陷入困境|Without a car, we'd be up a gum tree.|没车我们就麻烦了。|gum tree 是桉树。",
      "pull your head in|pʊl jɔː hed ɪn|少管闲事，收敛点|Pull your head in, mate, it's none of your business.|收敛点哥们，关你什么事。|语气较冲。",
      "pull a swifty|pʊl ə ˈswɪfti|耍花招，骗人|Don't try to pull a swifty on me.|别想跟我耍花样。|swift 快 → 快速骗一下。",
      "away with the pixies|əˈweɪ wɪð ðə ˈpɪksiz|走神，心不在焉|Sorry, I was away with the pixies.|抱歉，我刚才走神了。|形容发呆。",
      "rough as guts|rʌf æz ɡʌts|粗糙，很差|The road out there is rough as guts.|那边的路烂得很。|也可以说人粗鲁。",
      "too right|tuː raɪt|没错，那当然|“Great day for the beach.” “Too right!”|“今天去海滩正好。”“那可不！”|强烈同意。",
      "bob's your uncle|bɒbz jɔːr ˈʌŋkəl|就这么简单，搞定|Press this button, and bob's your uncle.|按这个键，就搞定了。|英澳通用。",
      "stone the crows|stəʊn ðə krəʊz|天哪！|Stone the crows, look at the size of that spider!|我的天，那蜘蛛也太大了！|老派的惊叹语。",
      "go walkabout|ɡəʊ ˈwɔːkəbaʊt|不见了，乱跑|My keys have gone walkabout again.|我的钥匙又不知道跑哪去了。|东西或人不见了。",
      "come a gutser|kʌm ə ˈɡʌtsə|摔一大跤，栽跟头|He came a gutser on his skateboard.|他玩滑板摔了个狗吃屎。|也指失败。",
      "fair crack of the whip|feə kræk əv ðə wɪp|给个机会吧，讲点道理|Fair crack of the whip, I've only just started!|给点机会吧，我才刚开始！|请求对方公平点。",
      "the full bottle|ðə fʊl ˈbɒtəl|行家，什么都懂|Ask Sue, she's the full bottle on tax.|问 Sue，她对税务门儿清。|be the full bottle on sth。"
    ]}
  ];
})(window);
