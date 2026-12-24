/* OzTalk 第四阶段：高阶表达（第 25–32 单元，B1+ → B2）
   仍以情景模拟为主，表达更复杂、更得体：自我介绍、争论、会议、谈判、维权、演讲、社区发言、观点讨论 */
UNITS.push(
{
  id: "u25", n: 25, stage: 4, level: "B2", icon: "spotlight", color: "#0E7490",
  title: "职场自我介绍", titleEn: "Introducing yourself professionally",
  goal: "在社交活动、入职第一天用 60 秒讲清楚你是谁、做过什么、想做什么",
  dialogue: {
    title: "行业交流会", scene: "你在一个行业交流活动上认识了一位项目经理。",
    roles: { A: "项目经理 Rachel", B: "你" },
    lines: [
      { r: "A", en: "Hi, I don't think we've met. I'm Rachel, I manage projects at a construction firm.", zh: "你好，我们好像没见过。我是 Rachel，在一家建筑公司做项目经理。" },
      { r: "B", en: "Nice to meet you, Rachel. I'm Lei. I'm a civil engineer, originally from Shanghai.", zh: "很高兴认识你，Rachel。我是 Lei，土木工程师，来自上海。" },
      { r: "A", en: "Oh, great. How long have you been in Australia?", zh: "哦，很好。你来澳洲多久了？" },
      { r: "B", en: "About eighteen months. Back home, I spent eight years working on large infrastructure projects, mostly bridges and rail.", zh: "大约一年半。在国内我做了八年大型基建项目，主要是桥梁和铁路。" },
      { r: "B", en: "Since moving here, I've had my qualifications recognised and I've been working on a contract basis.", zh: "来这里以后，我的学历已经获得认可，目前在做合同工。" },
      { r: "A", en: "That's impressive. So what are you looking for at the moment?", zh: "很厉害。那你现在在找什么样的机会？" },
      { r: "B", en: "Ideally, a permanent role where I can bring my project experience and keep learning local standards.", zh: "理想的是一个长期职位，能用上我的项目经验，同时继续学习本地的标准。" },
      { r: "A", en: "We might actually have something coming up. Have you got a card?", zh: "我们可能正好有职位空缺。你有名片吗？" },
      { r: "B", en: "I do, here you go. I'd really appreciate it if you could keep me in mind.", zh: "有，给你。如果你能想着我，我会非常感激。" }
    ]
  },
  chunks: [
    { en: "I don't think we've met.", zh: "我们好像没见过。", note: "主动搭话的得体开场，比 Who are you? 礼貌得多。" },
    { en: "I'm originally from Shanghai.", zh: "我原籍上海。", note: "originally from 说明出生地，暗示现在住在别处。" },
    { en: "Back home, I spent eight years working on...", zh: "在国内，我花了八年做……", note: "back home 指“在老家/原来的国家”，自我介绍高频。" },
    { en: "I've had my qualifications recognised.", zh: "我的学历已经获得认可。", note: "have something done 表示“让某事被完成”，移民求职必备。" },
    { en: "Ideally, I'm looking for a permanent role.", zh: "理想的是，我在找一个长期职位。", note: "Ideally 开头，表达期望但不强硬。" },
    { en: "I'd really appreciate it if you could keep me in mind.", zh: "如果你能想着我，我会非常感激。", note: "比 Please give me a job 得体十倍。" }
  ],
  patterns: [
    { p: "I've spent the last ___ years ___.", zh: "过去___年我一直在___。", slots: [["five / working in aged care", "五 / 做养老护理"], ["three / running my own business", "三 / 经营自己的生意"], ["ten / teaching high school maths", "十 / 教高中数学"]] },
    { p: "What I enjoy most about my work is ___.", zh: "我工作中最喜欢的是___。", slots: [["solving tricky problems", "解决棘手的问题"], ["working with people", "和人打交道"], ["seeing a project come together", "看到项目成形"]] },
    { p: "At the moment, I'm keen to ___.", zh: "目前我很想___。", slots: [["get more local experience", "积累更多本地经验"], ["move into a leadership role", "转做管理岗位"], ["build my professional network", "拓展职业人脉"]] }
  ],
  words: [
    { en: "background", ipa: "ˈbækɡraʊnd", zh: "背景；经历", ex: "My background is in finance.", exZh: "我是金融背景。", tip: "back(后面)+ground(地面) → 站在身后的底子 → 背景。" },
    { en: "infrastructure", ipa: "ˈɪnfrəˌstrʌktʃə", zh: "基础设施", ex: "The government is investing in infrastructure.", exZh: "政府在投资基础设施。", tip: "infra(下面)+structure(结构) → 底层结构。" },
    { en: "transferable", ipa: "trænsˈfɜːrəbəl", zh: "可迁移的", ex: "Communication is a transferable skill.", exZh: "沟通是可迁移的技能。", tip: "transfer(转移)+able。转行时强调 transferable skills。" },
    { en: "network", ipa: "ˈnetwɜːk", zh: "人脉；建立人脉", ex: "It's important to network in Australia.", exZh: "在澳洲建立人脉很重要。", tip: "net(网)+work → 人织成的网。很多工作靠人脉而不是网投。" },
    { en: "passionate", ipa: "ˈpæʃənət", zh: "热爱的；充满热情的", ex: "I'm passionate about sustainable design.", exZh: "我热爱可持续设计。", tip: "passion 激情。自我介绍常用 passionate about。" },
    { en: "elevator pitch", ipa: "ˈelɪveɪtə pɪtʃ", zh: "电梯演讲（30–60 秒自我介绍）", ex: "Practise your elevator pitch.", exZh: "练好你的电梯演讲。", tip: "在电梯里的时间说完自己 → 极简自我介绍。" },
    { en: "accomplish", ipa: "əˈkʌmplɪʃ", zh: "完成；实现", ex: "What did you accomplish in that role?", exZh: "你在那个职位上取得了什么成果？", tip: "ac + compl(完整) → 使完整 → 完成。" },
    { en: "expertise", ipa: "ˌekspɜːˈtiːz", zh: "专长", ex: "Her expertise is in data analysis.", exZh: "她的专长是数据分析。", tip: "expert 专家 → expertise 专业知识。重音在最后。" }
  ],
  aussie: [
    { en: "What do you do?", zh: "你是做什么的？", note: "澳洲人初次见面最常问的问题，指工作。回答要简短有料。", ex: "So, what do you do, Lei?" },
    { en: "Tall poppy", zh: "出头鸟", note: "澳洲人不喜欢过度自夸。介绍成就时用事实说话，语气谦虚。", ex: "Don't be a tall poppy, just let your work speak." }
  ],
  tip: { title: "60 秒自我介绍公式", body: "现在（我是谁、做什么）→ 过去（最相关的经验，一两个具体成果）→ 未来（我在找什么、为什么）。用具体数字代替空话：“managed a team of 12” 比 “I'm a good leader” 有力。澳洲文化讲究谦虚，少说 the best，多说 I was lucky to work on...。最后留一个钩子：Have you got a card? / Could I follow up with you?" },
  quiz: [
    { ctx: "交流会上，你想主动认识一个人。", say: "", opts: ["Hi, I don't think we've met. I'm Lei.", "Hello, who are you?", "Give me your name please."], a: 0, why: "I don't think we've met 是自然、礼貌的开场。" },
    { ctx: "对方问你做什么工作，你想突出相关经验。", say: "So what do you do?", opts: ["I'm a civil engineer. I've spent eight years on rail and bridge projects.", "I am engineer, very good, the best.", "Many things, I do many jobs."], a: 0, why: "职位 + 具体经验，简洁有料，不自夸。" },
    { ctx: "你想委婉地表达希望对方留意工作机会。", say: "", opts: ["I'd really appreciate it if you could keep me in mind.", "You must give me a job.", "Remember me for job, okay?"], a: 0, why: "I'd appreciate it if you could... 非常得体。" },
    { ctx: "你转行了，想说之前的技能能用到新工作上。", say: "", opts: ["A lot of my skills are transferable.", "My skills can move.", "My skills are transport."], a: 0, why: "transferable skills = 可迁移技能。" },
    { ctx: "面试时介绍自己，哪种说法更符合澳洲人的习惯？", say: "", opts: ["I led a team of five and we cut costs by 20 percent.", "I'm the best engineer you'll ever meet.", "My name is Li. That's all, really."], a: 0, why: "用具体成果说话，语气谦虚；避免自夸（tall poppy）。" }
  ]
},
{
  id: "u26", n: 26, stage: 4, level: "B2", icon: "debate", color: "#B91C1C",
  title: "礼貌地争论", titleEn: "Disagreeing politely",
  goal: "表达不同意见、反驳、让步、找共识，不伤和气",
  dialogue: {
    title: "居家办公之争", scene: "午饭时，同事 Dave 认为居家办公让人变懒，你不同意。",
    roles: { A: "同事 Dave", B: "你" },
    lines: [
      { r: "A", en: "Honestly, I reckon working from home just makes people lazy.", zh: "说实话，我觉得居家办公只会让人变懒。" },
      { r: "B", en: "I see where you're coming from, but I'm not sure I agree.", zh: "我明白你的出发点，但我不太同意。" },
      { r: "A", en: "Come on, half the team is never online when you need them.", zh: "得了吧，你要找人的时候一半同事都不在线。" },
      { r: "B", en: "That's a fair point, but that's more about communication than location.", zh: "这点有道理，但这更多是沟通问题，而不是在哪儿办公的问题。" },
      { r: "B", en: "In my experience, I actually get more done at home because there are fewer interruptions.", zh: "就我的经验，在家我其实做得更多，因为打扰更少。" },
      { r: "A", en: "Maybe for you, but not everyone's that disciplined.", zh: "对你可能是，但不是每个人都那么自律。" },
      { r: "B", en: "True. So perhaps the answer is clearer expectations, rather than banning it altogether.", zh: "没错。所以也许解决办法是更明确的要求，而不是完全禁止。" },
      { r: "A", en: "Yeah, I suppose that's fair enough.", zh: "嗯，我想这么说也有道理。" },
      { r: "B", en: "Let's agree to disagree on the lazy part, though!", zh: "不过“变懒”这点，我们就求同存异吧！" }
    ]
  },
  chunks: [
    { en: "I see where you're coming from, but...", zh: "我明白你的出发点，但……", note: "先认可再反驳，是英语里最得体的不同意方式。" },
    { en: "I'm not sure I agree.", zh: "我不太同意。", note: "比 You're wrong 柔和得多，澳洲人更接受。" },
    { en: "That's a fair point, but...", zh: "这点有道理，但……", note: "让步 + 转折，显得你在认真听。" },
    { en: "In my experience, ...", zh: "就我的经验……", note: "用个人经验支撑观点，不容易引起对立。" },
    { en: "Perhaps the answer is..., rather than...", zh: "也许解决办法是……，而不是……", note: "提出折中方案，把争论引向解决问题。" },
    { en: "Let's agree to disagree.", zh: "我们求同存异吧。", note: "友好地结束一场无法达成一致的争论。" }
  ],
  patterns: [
    { p: "I take your point, but ___.", zh: "我理解你的意思，但___。", slots: [["the cost is too high", "成本太高"], ["it isn't that simple", "没那么简单"], ["we need more data", "我们需要更多数据"]] },
    { p: "Wouldn't it make more sense to ___?", zh: "___不是更合理吗？", slots: [["try it for a month first", "先试一个月"], ["ask the team", "问问团队"], ["look at the numbers", "看看数据"]] },
    { p: "I'd argue that ___.", zh: "我认为___。", slots: [["it actually saves time", "这其实省时间"], ["the problem is elsewhere", "问题出在别处"], ["both sides have a point", "双方都有道理"]] }
  ],
  words: [
    { en: "perspective", ipa: "pəˈspektɪv", zh: "观点；视角", ex: "From my perspective, it works well.", exZh: "在我看来，这样效果很好。", tip: "per(穿过)+spect(看) → 看过去的角度。" },
    { en: "compromise", ipa: "ˈkɒmprəmaɪz", zh: "妥协；折中", ex: "Let's find a compromise.", exZh: "我们找个折中方案吧。", tip: "com(共同)+promise(承诺) → 双方各让一步的承诺。" },
    { en: "assumption", ipa: "əˈsʌmpʃən", zh: "假设；臆断", ex: "That's a big assumption.", exZh: "这个假设太武断了。", tip: "assume 假定。反驳时指出对方的 assumption 很有力。" },
    { en: "evidence", ipa: "ˈevɪdəns", zh: "证据", ex: "Is there any evidence for that?", exZh: "这有证据吗？", tip: "e(出)+vid(看) → 看得出来的 → 证据。" },
    { en: "valid", ipa: "ˈvælɪd", zh: "有道理的；有效的", ex: "That's a valid concern.", exZh: "这个担心很合理。", tip: "认可对方：That's valid. 比 You're right 更显客观。" },
    { en: "counterargument", ipa: "ˈkaʊntərˌɑːɡjumənt", zh: "反驳论点", ex: "What's the strongest counterargument?", exZh: "最有力的反方观点是什么？", tip: "counter(反)+argument(论点)。" },
    { en: "concede", ipa: "kənˈsiːd", zh: "承认；让步", ex: "I'll concede that it's not perfect.", exZh: "我承认它不完美。", tip: "con+cede(走开) → 退一步。" },
    { en: "disciplined", ipa: "ˈdɪsəplɪnd", zh: "自律的", ex: "You have to be disciplined to work from home.", exZh: "居家办公需要自律。", tip: "discipline 纪律 → disciplined 有纪律的。" }
  ],
  aussie: [
    { en: "Fair call", zh: "说得对；有道理", note: "认可对方观点的澳洲口语，比 You're right 随意。", ex: "— We should've left earlier. — Fair call." },
    { en: "Yeah, nah", zh: "嗯……不（委婉否定）", note: "澳洲人的经典委婉拒绝：先接话，再否定。", ex: "Yeah, nah, I don't think that'll work." }
  ],
  tip: { title: "争论三步法：认可 → 观点 → 方案", body: "1）先认可：I see where you're coming from / That's a fair point。2）再表达：but I'd argue that... / In my experience...，用事实和经验支撑。3）给出方案：Perhaps we could... / What if we...? 避免 You're wrong、That's stupid 这类攻击性说法；批评事情，不批评人。说不通时用 Let's agree to disagree 体面收场。" },
  quiz: [
    { ctx: "同事说了一个你不同意的观点，你想先表示理解再反驳。", say: "Working from home makes people lazy.", opts: ["I see where you're coming from, but I'm not sure I agree.", "You're wrong.", "That's a stupid idea."], a: 0, why: "先认可再反驳，最得体。" },
    { ctx: "对方说的有一部分道理，你想让步再转折。", say: "", opts: ["That's a fair point, but it's more about communication.", "Yes, you win.", "No, no, no, no."], a: 0, why: "That's a fair point, but... 让步 + 转折。" },
    { ctx: "你想提出折中方案。", say: "", opts: ["Perhaps the answer is clearer rules, rather than banning it.", "We must ban it now.", "Do whatever you want."], a: 0, why: "Perhaps... rather than... 引向解决问题。" },
    { ctx: "争论没有结果，你想友好收场。", say: "", opts: ["Let's agree to disagree.", "Let's stop talking forever.", "You will never understand."], a: 0, why: "agree to disagree = 求同存异。" },
    { ctx: "澳洲同事说 Yeah, nah 的意思通常是？", say: "Yeah, nah.", opts: ["委婉地表示“不”", "表示“是的”", "表示“没听懂”"], a: 0, why: "Yeah, nah 是澳式委婉否定。" }
  ]
},
{
  id: "u27", n: 27, stage: 4, level: "B2", icon: "meeting", color: "#4F46E5",
  title: "会议发言和提建议", titleEn: "Speaking up in meetings",
  goal: "在会上插话、提建议、表示支持或保留、总结行动项",
  dialogue: {
    title: "周例会", scene: "团队在讨论客户投诉增加的问题，你想提出一个建议。",
    roles: { A: "经理 Sarah", B: "你" },
    lines: [
      { r: "A", en: "So complaints are up twenty per cent this quarter. Any thoughts?", zh: "这个季度投诉增加了 20%。大家有什么想法？" },
      { r: "B", en: "Sorry, could I just jump in here?", zh: "抱歉，我能插一句吗？" },
      { r: "A", en: "Sure, go ahead.", zh: "当然，请说。" },
      { r: "B", en: "Looking at the data, most complaints are about delivery times, not the product itself.", zh: "从数据来看，大部分投诉是关于送货时间，而不是产品本身。" },
      { r: "B", en: "So I'd like to suggest that we send customers a tracking update at every stage.", zh: "所以我建议在每个阶段都给客户发送物流更新。" },
      { r: "A", en: "Interesting. What would that involve on our end?", zh: "有意思。我们这边需要做什么？" },
      { r: "B", en: "Mainly setting up automatic texts. I could put together a proposal by Friday, if that helps.", zh: "主要是设置自动短信。如果有帮助，我可以周五前写一份方案。" },
      { r: "A", en: "That would be great. Let's make that an action item.", zh: "那太好了。把这个列为行动项。" },
      { r: "B", en: "No worries. Just to recap, I'll send the proposal by Friday and we'll review it next week.", zh: "好的。总结一下：我周五前发方案，我们下周一起审。" }
    ]
  },
  chunks: [
    { en: "Could I just jump in here?", zh: "我能插一句吗？", note: "会议中礼貌插话。也可说 Sorry to interrupt, but...。" },
    { en: "Looking at the data, ...", zh: "从数据来看……", note: "用数据开头，建议更有说服力。" },
    { en: "I'd like to suggest that we...", zh: "我建议我们……", note: "正式提建议的句型。" },
    { en: "What would that involve?", zh: "那需要做些什么？", note: "询问方案的具体内容和成本。" },
    { en: "I could put together a proposal by Friday.", zh: "我可以周五前写一份方案。", note: "put together = 整理、准备。主动承担任务。" },
    { en: "Just to recap, ...", zh: "总结一下……", note: "会议结尾确认行动项，避免误解。" }
  ],
  patterns: [
    { p: "I'd like to suggest that we ___.", zh: "我建议我们___。", slots: [["run a trial first", "先试运行"], ["survey our customers", "调查客户"], ["review the process", "检查一下流程"]] },
    { p: "I'm all for it, as long as ___.", zh: "我完全支持，只要___。", slots: [["it doesn't blow the budget", "不超预算"], ["we have enough staff", "人手够"], ["we track the results", "我们跟踪结果"]] },
    { p: "Can I just clarify ___?", zh: "我能确认一下___吗？", slots: [["who's responsible for this", "这件事谁负责"], ["the deadline", "截止日期"], ["what success looks like", "怎样算成功"]] }
  ],
  words: [
    { en: "agenda", ipa: "əˈdʒendə", zh: "议程", ex: "What's next on the agenda?", exZh: "下一项议程是什么？", tip: "拉丁语“要做的事”。" },
    { en: "proposal", ipa: "prəˈpəʊzəl", zh: "提案；方案", ex: "I'll send the proposal tomorrow.", exZh: "我明天发方案。", tip: "pro(向前)+pose(放) → 摆出来的东西。" },
    { en: "action item", ipa: "ˈækʃən ˌaɪtəm", zh: "行动项（待办）", ex: "Let's list the action items.", exZh: "我们列一下行动项。", tip: "会议纪要里每条“谁、做什么、何时完成”。" },
    { en: "quarter", ipa: "ˈkwɔːtə", zh: "季度", ex: "Sales were down last quarter.", exZh: "上季度销售下降了。", tip: "四分之一年。Q1 第一季度。" },
    { en: "stakeholder", ipa: "ˈsteɪkhəʊldə", zh: "利益相关方", ex: "We need to update the stakeholders.", exZh: "我们需要向相关方汇报。", tip: "stake(利益)+holder(持有者)。" },
    { en: "feasible", ipa: "ˈfiːzəbəl", zh: "可行的", ex: "Is that feasible within the budget?", exZh: "预算内可行吗？", tip: "feas = do → 能做的。" },
    { en: "implement", ipa: "ˈɪmplɪment", zh: "实施", ex: "We'll implement the changes in March.", exZh: "我们三月实施这些改动。", tip: "im + ple(填满) → 把计划填满 → 落实。" },
    { en: "follow up", ipa: "ˌfɒləʊ ˈʌp", zh: "跟进", ex: "I'll follow up with an email.", exZh: "我会发邮件跟进。", tip: "follow(跟着)+up。名词 follow-up。" }
  ],
  aussie: [
    { en: "Touch base", zh: "联系一下；碰个头", note: "职场常用：Let's touch base next week.", ex: "I'll touch base with the client tomorrow." },
    { en: "Across it", zh: "了解情况；在跟进", note: "I'm across it = 我清楚并在处理。澳洲职场高频。", ex: "Don't worry about the budget, I'm across it." }
  ],
  tip: { title: "会议发言的节奏", body: "澳洲会议气氛平等，经理也希望听到你的意见。不发言常被理解为没想法。插话用 Could I just jump in? 提建议按“数据 → 问题 → 建议 → 我能做什么”的顺序。支持别人：I'm all for that。有保留：I like the idea, but I'm a bit concerned about... 会议结束前用 Just to recap 确认谁做什么、什么时候完成。" },
  quiz: [
    { ctx: "会议上别人在讲，你有重要补充想插话。", say: "", opts: ["Sorry, could I just jump in here?", "Stop, listen to me.", "Wait wait wait!"], a: 0, why: "礼貌插话。" },
    { ctx: "你想正式提出一个建议。", say: "Any thoughts?", opts: ["I'd like to suggest that we run a trial first.", "We do trial.", "My idea is trial, okay?"], a: 0, why: "I'd like to suggest that we..." },
    { ctx: "你支持一个方案，但有前提条件。", say: "", opts: ["I'm all for it, as long as it doesn't blow the budget.", "Yes but no money.", "I like it if money."], a: 0, why: "I'm all for it, as long as..." },
    { ctx: "会议快结束，你想确认分工。", say: "", opts: ["Just to recap, I'll send the proposal by Friday.", "Okay bye everyone.", "Finished, yes?"], a: 0, why: "Just to recap 确认行动项。" },
    { ctx: "同事说 I'm across it，意思是？", say: "I'm across it.", opts: ["我清楚这件事，正在处理", "我要过马路", "我反对这件事"], a: 0, why: "across it = 了解并在跟进。" }
  ]
},
{
  id: "u28", n: 28, stage: 4, level: "B2", icon: "handshake", color: "#047857",
  title: "谈判加薪和工作条件", titleEn: "Negotiating pay and conditions",
  goal: "用事实争取加薪、灵活工时，学会有理有据地谈条件",
  dialogue: {
    title: "绩效面谈", scene: "年度绩效面谈时，你想争取加薪。",
    roles: { A: "经理 Mark", B: "你" },
    lines: [
      { r: "A", en: "Overall, it's been a strong year for you. Is there anything you'd like to raise?", zh: "总的来说，你今年表现很好。你有什么想提的吗？" },
      { r: "B", en: "Thanks, Mark. Actually, I'd like to discuss my salary.", zh: "谢谢 Mark。其实我想谈谈我的薪水。" },
      { r: "B", en: "Over the past year, I've taken on the supplier contracts and cut our costs by about fifteen per cent.", zh: "过去一年，我接手了供应商合同，把成本降低了大约 15%。" },
      { r: "B", en: "Based on that, and on what similar roles are paying, I think an increase to ninety-five thousand would be fair.", zh: "基于这一点，以及同类职位的薪资水平，我认为涨到九万五是合理的。" },
      { r: "A", en: "I appreciate that. The budget's pretty tight this year, though.", zh: "我理解。不过今年预算挺紧的。" },
      { r: "B", en: "I understand. If a full increase isn't possible right now, would you be open to a review in six months?", zh: "我理解。如果现在没法全部加，你愿意六个月后再评估一次吗？" },
      { r: "A", en: "That's reasonable. I could also look at an extra day of working from home.", zh: "合理。我也可以考虑多给你一天居家办公。" },
      { r: "B", en: "That would make a real difference. Could we put that in writing?", zh: "那对我帮助很大。可以书面确认吗？" },
      { r: "A", en: "Of course. I'll send you an email by the end of the week.", zh: "当然。我周末前给你发邮件。" }
    ]
  },
  chunks: [
    { en: "I'd like to discuss my salary.", zh: "我想谈谈我的薪水。", note: "直接但礼貌地开启话题。" },
    { en: "Over the past year, I've taken on...", zh: "过去一年，我承担了……", note: "用成果铺垫，take on = 承担。" },
    { en: "Based on that, I think... would be fair.", zh: "基于这一点，我认为……是合理的。", note: "用 fair 而不是 I want，显得有理有据。" },
    { en: "Would you be open to a review in six months?", zh: "你愿意六个月后再评估吗？", note: "退一步的备选方案，让对方好答应。" },
    { en: "That would make a real difference.", zh: "那对我帮助很大。", note: "接受对方让步时表达感谢。" },
    { en: "Could we put that in writing?", zh: "可以书面确认吗？", note: "谈下来的条件一定要书面确认。" }
  ],
  patterns: [
    { p: "Since I started, I've ___.", zh: "自从我入职以来，我___。", slots: [["trained four new staff", "培训了四名新员工"], ["brought in three new clients", "带来了三个新客户"], ["reduced errors by half", "把错误减少了一半"]] },
    { p: "Would you be open to ___?", zh: "你愿意考虑___吗？", slots: [["flexible start times", "弹性上班时间"], ["a nine-day fortnight", "两周工作九天"], ["covering my training costs", "承担我的培训费用"]] },
    { p: "If ___ isn't possible, could we ___?", zh: "如果___不行，我们能不能___？", slots: [["a raise / review it in March", "加薪 / 三月再评估"], ["full-time / increase my hours", "全职 / 增加工时"], ["a bonus / add extra leave", "奖金 / 多给假期"]] }
  ],
  words: [
    { en: "negotiate", ipa: "nɪˈɡəʊʃieɪt", zh: "谈判", ex: "It's normal to negotiate your salary.", exZh: "谈薪水是很正常的。", tip: "neg(不)+oti(闲) → 不闲着 → 做买卖 → 谈判。" },
    { en: "performance review", ipa: "pəˈfɔːməns rɪˌvjuː", zh: "绩效评估", ex: "My performance review is next week.", exZh: "下周是我的绩效评估。", tip: "performance 表现 + review 回顾。" },
    { en: "market rate", ipa: "ˈmɑːkɪt reɪt", zh: "市场行情价", ex: "That's below the market rate.", exZh: "那低于市场行情。", tip: "可在 Seek 或行业薪资报告上查。" },
    { en: "package", ipa: "ˈpækɪdʒ", zh: "薪酬福利总包", ex: "The package includes a car.", exZh: "薪酬包里有一辆车。", tip: "salary package = 工资 + 养老金 + 福利。" },
    { en: "leverage", ipa: "ˈliːvərɪdʒ", zh: "筹码；利用", ex: "A job offer gives you leverage.", exZh: "有别的 offer 就有筹码。", tip: "lever(杠杆) → 杠杆作用 → 筹码。" },
    { en: "justify", ipa: "ˈdʒʌstɪfaɪ", zh: "证明……合理", ex: "Can you justify the increase?", exZh: "你能说明加薪的理由吗？", tip: "just(公正)+ify → 使显得公正。" },
    { en: "counteroffer", ipa: "ˈkaʊntərˌɒfə", zh: "还价；反要约", ex: "They made a counteroffer.", exZh: "他们还了价。", tip: "counter(反)+offer。" },
    { en: "entitlement", ipa: "ɪnˈtaɪtəlmənt", zh: "应享权利", ex: "Check your leave entitlements.", exZh: "查一下你的假期权利。", tip: "entitled 有权的 → entitlement。" }
  ],
  aussie: [
    { en: "Nine-day fortnight", zh: "两周工作九天", note: "澳洲常见的弹性安排，每两周多休一天（常配 RDO）。", ex: "I'm on a nine-day fortnight." },
    { en: "Above award", zh: "高于行业最低标准", note: "谈工资时确认是不是 above award。", ex: "The pay is well above award." }
  ],
  tip: { title: "谈判的四个原则", body: "1）用事实说话：列出成果和数字。2）参考市场：Seek、行业薪资报告、同类职位。3）给对方台阶：如果现在不行，提出六个月后再评估、培训费、弹性工时等替代方案。4）书面确认：谈好的条件请对方发邮件。澳洲谈判风格直接但友好，不要威胁（I'll quit if...），用 I think... would be fair 代替 I want。" },
  quiz: [
    { ctx: "绩效面谈，你想谈薪水。", say: "Is there anything you'd like to raise?", opts: ["Actually, I'd like to discuss my salary.", "Give me more money.", "I want more, or I leave."], a: 0, why: "直接但礼貌，不威胁。" },
    { ctx: "你要说明加薪理由。", say: "", opts: ["Over the past year, I've cut our costs by fifteen per cent.", "I work very hard every day.", "Everyone else gets more."], a: 0, why: "用具体成果和数字说话。" },
    { ctx: "经理说预算紧张，你想给出备选方案。", say: "The budget's tight this year.", opts: ["Would you be open to a review in six months?", "That's not my problem.", "Then I'm leaving."], a: 0, why: "给对方台阶，提出替代方案。" },
    { ctx: "谈下了条件，你想书面确认。", say: "", opts: ["Could we put that in writing?", "Promise me, okay?", "Don't forget."], a: 0, why: "重要条件要书面确认。" },
    { ctx: "表达要求时哪种说法最合适？", say: "", opts: ["I think ninety-five thousand would be fair.", "I want ninety-five thousand.", "You must pay ninety-five thousand."], a: 0, why: "would be fair 有理有据、不强硬。" }
  ]
},
{
  id: "u29", n: 29, stage: 4, level: "B2", icon: "shield", color: "#7C2D12",
  title: "据理力争：维护权益", titleEn: "Standing up for your rights",
  goal: "冷静而坚定地维权：押金纠纷、不合理收费、引用规定、升级投诉",
  dialogue: {
    title: "押金被扣", scene: "退租后，中介要从押金里扣 800 块清洁费，你不认可。",
    roles: { A: "中介 Josh", B: "你" },
    lines: [
      { r: "A", en: "We'll be deducting eight hundred dollars from your bond for cleaning and carpet damage.", zh: "我们会从你的押金里扣 800 块，用于清洁和地毯损坏。" },
      { r: "B", en: "I'm sorry, but I don't accept that. I had the place professionally cleaned and I've got the receipt.", zh: "抱歉，我不接受。我请了专业清洁，有收据。" },
      { r: "A", en: "The carpet in the second bedroom is stained, though.", zh: "但是二号卧室的地毯有污渍。" },
      { r: "B", en: "That stain was already there when I moved in. It's noted on page three of the condition report.", zh: "那个污渍我入住时就有，入住检查报告第三页有记录。" },
      { r: "B", en: "Under the tenancy rules, I'm not responsible for damage that existed before my lease.", zh: "根据租赁规定，租约开始前就存在的损坏我不负责。" },
      { r: "A", en: "I'll have to check with the landlord.", zh: "我得问一下房东。" },
      { r: "B", en: "That's fine, but I'd like a response in writing within seven days.", zh: "可以，但我希望在七天内收到书面答复。" },
      { r: "B", en: "Otherwise, I'll lodge an application with the tribunal to have the full bond returned.", zh: "否则我会向仲裁庭提交申请，要求全额退还押金。" },
      { r: "A", en: "Understood. I'll get back to you by Friday.", zh: "明白了。我周五前回复你。" }
    ]
  },
  chunks: [
    { en: "I'm sorry, but I don't accept that.", zh: "抱歉，我不接受。", note: "礼貌而坚定，比 No way! 更有力量。" },
    { en: "It's noted in the condition report.", zh: "入住检查报告里有记录。", note: "拿出证据是维权的关键。" },
    { en: "Under the tenancy rules, ...", zh: "根据租赁规定……", note: "引用规定：under the law / under the contract。" },
    { en: "I'm not responsible for...", zh: "我对……不负责。", note: "清楚划定责任。" },
    { en: "I'd like a response in writing within seven days.", zh: "我希望七天内收到书面答复。", note: "给出明确期限，推动对方行动。" },
    { en: "Otherwise, I'll escalate this.", zh: "否则我会把这件事升级处理。", note: "escalate = 向上级、监管机构投诉。说明后果但不威胁。" }
  ],
  patterns: [
    { p: "According to ___, I'm entitled to ___.", zh: "根据___，我有权___。", slots: [["the contract / a full refund", "合同 / 全额退款"], ["consumer law / a replacement", "消费者法 / 换货"], ["the award / overtime pay", "行业标准 / 加班费"]] },
    { p: "I have evidence that ___.", zh: "我有证据证明___。", slots: [["the damage was already there", "损坏早就存在"], ["I paid on time", "我按时付款了"], ["I reported it in March", "我三月就报告了"]] },
    { p: "If this isn't resolved by ___, I'll ___.", zh: "如果___前没有解决，我会___。", slots: [["Friday / contact Fair Trading", "周五 / 联系公平交易局"], ["the end of the month / go to the ombudsman", "月底 / 找申诉专员"], ["next week / lodge a formal complaint", "下周 / 正式投诉"]] }
  ],
  words: [
    { en: "deduct", ipa: "dɪˈdʌkt", zh: "扣除", ex: "They deducted it from my pay.", exZh: "他们从我工资里扣了。", tip: "de(去掉)+duct(引) → 拿走。" },
    { en: "tribunal", ipa: "traɪˈbjuːnəl", zh: "仲裁庭（如 NCAT、VCAT）", ex: "You can apply to the tribunal.", exZh: "你可以向仲裁庭申请。", tip: "处理租房、消费纠纷，费用低，不需要律师。" },
    { en: "escalate", ipa: "ˈeskəleɪt", zh: "升级（投诉）", ex: "I'd like to escalate my complaint.", exZh: "我想把投诉升级。", tip: "escalator 自动扶梯 → 往上走。" },
    { en: "ombudsman", ipa: "ˈɒmbʊdzmən", zh: "申诉专员", ex: "Complain to the Telecommunications Ombudsman.", exZh: "向电信申诉专员投诉。", tip: "独立免费处理消费者与企业纠纷（电信、能源、银行等）。" },
    { en: "unreasonable", ipa: "ʌnˈriːzənəbəl", zh: "不合理的", ex: "That charge is unreasonable.", exZh: "那笔费用不合理。", tip: "un(不)+reason(道理)+able。" },
    { en: "documentation", ipa: "ˌdɒkjumenˈteɪʃən", zh: "书面证据；文件", ex: "Keep all the documentation.", exZh: "保留所有文件。", tip: "维权第一原则：保留书面记录、照片、收据。" },
    { en: "resolve", ipa: "rɪˈzɒlv", zh: "解决", ex: "I'd like to resolve this quickly.", exZh: "我想尽快解决这件事。", tip: "re + solve(解开)。" },
    { en: "formal complaint", ipa: "ˈfɔːməl kəmˈpleɪnt", zh: "正式投诉", ex: "I'd like to make a formal complaint.", exZh: "我要正式投诉。", tip: "比口头抱怨更有效，公司必须按流程处理。" }
  ],
  aussie: [
    { en: "Fair Trading", zh: "公平交易局", note: "各州消费者和租赁权益机构（如 NSW Fair Trading、Consumer Affairs Victoria）。", ex: "I'll call Fair Trading about it." },
    { en: "Fair go", zh: "公平对待", note: "要求公平时可以说 I just want a fair go。", ex: "All I'm asking for is a fair go." }
  ],
  tip: { title: "维权要点：冷静、证据、规定、期限", body: "1）保持冷静，语气礼貌但坚定：I'm sorry, but I don't accept that。2）拿出证据：入住报告、照片、收据、邮件。3）引用规定：Under the tenancy rules / consumer law。4）给明确期限并说明下一步：in writing within seven days, otherwise I'll lodge with the tribunal。澳洲各州有免费的仲裁庭和申诉专员，大部分纠纷不需要律师。" },
  quiz: [
    { ctx: "中介无理扣押金，你要明确拒绝但保持礼貌。", say: "We'll deduct $800 from your bond.", opts: ["I'm sorry, but I don't accept that.", "You are a thief!", "Okay, no problem."], a: 0, why: "礼貌而坚定。" },
    { ctx: "你想说明污渍入住时就有。", say: "", opts: ["It's noted in the condition report from when I moved in.", "It was not me, I promise.", "Maybe the cat did it."], a: 0, why: "用书面证据说话。" },
    { ctx: "你想给对方期限。", say: "", opts: ["I'd like a response in writing within seven days.", "Answer me now!", "Whenever you like."], a: 0, why: "明确的书面期限。" },
    { ctx: "电信公司多收费、多次投诉无果，你可以找？", say: "", opts: ["电信申诉专员（Ombudsman）", "警察局", "移民局"], a: 0, why: "Ombudsman 免费处理消费纠纷。" },
    { ctx: "你想说如果不解决就升级处理。", say: "", opts: ["Otherwise, I'll have to escalate this.", "Otherwise, I'll hurt you.", "Otherwise, I'll cry."], a: 0, why: "escalate 说明后果，不是威胁。" }
  ]
},
{
  id: "u30", n: 30, stage: 4, level: "B2", icon: "speech", color: "#A21CAF",
  title: "演讲：欢送会致辞", titleEn: "Giving a speech",
  goal: "准备并发表一段 1–2 分钟的致辞：开场、故事、感谢、祝酒",
  dialogue: {
    title: "同事欢送会致辞", scene: "同事 Tom 要退休了，你在欢送会上代表团队讲话。",
    roles: { A: "主持人", B: "你（演讲）" },
    lines: [
      { r: "A", en: "And now, Lei would like to say a few words.", zh: "下面请 Lei 讲几句。" },
      { r: "B", en: "Thanks, everyone. I'll keep this short, because I know the food's getting cold.", zh: "谢谢大家。我长话短说，因为我知道菜快凉了。" },
      { r: "B", en: "When I joined this team three years ago, my English wasn't great and I barely knew anyone.", zh: "三年前我加入这个团队时，英语不太好，也几乎不认识谁。" },
      { r: "B", en: "On my very first day, Tom sat me down, made me a terrible coffee, and explained every system twice.", zh: "上班第一天，Tom 让我坐下，给我泡了一杯很难喝的咖啡，把每个系统都给我讲了两遍。" },
      { r: "B", en: "That patience is something I'll never forget, and I know I'm not the only one he's helped.", zh: "那份耐心我永远不会忘记，而且我知道他帮过的人不止我一个。" },
      { r: "B", en: "Tom, you've been a mentor, a problem solver, and a genuinely good bloke.", zh: "Tom，你是我们的导师、解决问题的高手，也是一个真正的好人。" },
      { r: "B", en: "We're going to miss you, but we're also really happy for you. You've earned this.", zh: "我们会想念你，但也真心为你高兴。这是你应得的。" },
      { r: "B", en: "So, could everyone please raise a glass. To Tom, and a long and happy retirement!", zh: "请大家举杯。敬 Tom，祝你退休生活长久幸福！" },
      { r: "A", en: "To Tom!", zh: "敬 Tom！" }
    ]
  },
  chunks: [
    { en: "I'll keep this short.", zh: "我长话短说。", note: "演讲开场的万能句，配一个小幽默效果更好。" },
    { en: "When I joined this team three years ago, ...", zh: "三年前我加入这个团队时……", note: "用一个具体的故事开头，比空洞的赞美更打动人。" },
    { en: "That's something I'll never forget.", zh: "那是我永远不会忘记的。", note: "把故事和感受连接起来。" },
    { en: "I know I'm not the only one he's helped.", zh: "我知道他帮过的人不止我一个。", note: "从个人扩展到集体，引起共鸣。" },
    { en: "You've earned this.", zh: "这是你应得的。", note: "祝贺别人退休、升职、获奖时说。" },
    { en: "Could everyone please raise a glass?", zh: "请大家举杯。", note: "祝酒结尾：To Tom! 大家会跟着说一遍。" }
  ],
  patterns: [
    { p: "I'd like to take a moment to thank ___.", zh: "我想花一点时间感谢___。", slots: [["everyone who made this possible", "所有让这件事成真的人"], ["my family for their support", "家人的支持"], ["the organising committee", "筹备组"]] },
    { p: "What I admire most about ___ is ___.", zh: "我最欣赏___的地方是___。", slots: [["Tom / his patience", "Tom / 他的耐心"], ["this team / how we look out for each other", "这个团队 / 大家互相照应"], ["my mum / her courage", "我妈妈 / 她的勇气"]] },
    { p: "Please join me in ___.", zh: "请和我一起___。", slots: [["wishing Tom all the best", "祝 Tom 一切顺利"], ["welcoming our guests", "欢迎各位来宾"], ["congratulating the happy couple", "祝贺新人"]] }
  ],
  words: [
    { en: "mentor", ipa: "ˈmentɔː", zh: "导师；指导者", ex: "She's been a great mentor to me.", exZh: "她一直是我的好导师。", tip: "源自希腊神话人物 Mentor，奥德修斯儿子的老师。" },
    { en: "retirement", ipa: "rɪˈtaɪəmənt", zh: "退休", ex: "Enjoy your retirement!", exZh: "好好享受退休生活！", tip: "retire 退休 → retirement。" },
    { en: "genuinely", ipa: "ˈdʒenjuɪnli", zh: "真心地；真正地", ex: "I'm genuinely grateful.", exZh: "我真心感激。", tip: "genuine 真的。比 very 更真诚。" },
    { en: "toast", ipa: "təʊst", zh: "祝酒；祝酒词", ex: "Let's make a toast.", exZh: "我们来祝酒吧。", tip: "古时在酒里放烤面包片（toast）提味，后来指祝酒。" },
    { en: "anecdote", ipa: "ˈænɪkdəʊt", zh: "小故事；轶事", ex: "Start your speech with an anecdote.", exZh: "用一个小故事开始你的演讲。", tip: "演讲最好的开头不是自我介绍，而是 anecdote。" },
    { en: "audience", ipa: "ˈɔːdiəns", zh: "听众", ex: "Make eye contact with the audience.", exZh: "和听众有眼神交流。", tip: "audi(听)+ence → 听的人。" },
    { en: "heartfelt", ipa: "ˈhɑːtfelt", zh: "衷心的", ex: "Our heartfelt thanks to you all.", exZh: "衷心感谢大家。", tip: "heart(心)+felt(感受到的)。" },
    { en: "milestone", ipa: "ˈmaɪlstəʊn", zh: "里程碑", ex: "Turning fifty is a big milestone.", exZh: "五十岁是个重要的里程碑。", tip: "路边记里程的石头 → 人生重要节点。" }
  ],
  aussie: [
    { en: "A good bloke", zh: "好人；好哥们", note: "澳洲人对男性最高的评价之一，真诚而接地气。", ex: "He's a genuinely good bloke." },
    { en: "Speech! Speech!", zh: "讲两句！讲两句！", note: "聚会上大家起哄让主角发言时喊。", ex: "Come on, Tom, speech!" }
  ],
  tip: { title: "致辞结构：开场 → 故事 → 意义 → 祝福", body: "1）开场：感谢 + 一个轻松的小幽默（I'll keep this short...）。2）故事：讲一个具体的小故事（第一天、一次帮助），比列举优点更打动人。3）意义：这件事说明了他是什么样的人，团队为什么感激。4）祝福 + 祝酒：Could everyone raise a glass? To...! 控制在 1–2 分钟，语速放慢，在句号处停顿，看着听众。澳洲致辞喜欢真诚 + 一点自嘲幽默。" },
  quiz: [
    { ctx: "主持人请你讲几句，你想轻松开场。", say: "Lei would like to say a few words.", opts: ["Thanks, everyone. I'll keep this short, because I know the food's getting cold.", "Hello. My name is Lei. I am thirty-five years old.", "I don't want to speak."], a: 0, why: "感谢 + 轻松幽默的开场。" },
    { ctx: "在退休欢送会上致辞，哪个开头最打动人？", say: "", opts: ["I still remember my first day, when Mary showed me around.", "Mary is kind, smart, hard-working and amazing.", "Our company was founded in 1985."], a: 0, why: "一个具体的小故事（anecdote）最有画面感，比一串形容词更打动人。" },
    { ctx: "你想请大家一起举杯。", say: "", opts: ["Could everyone please raise a glass? To Tom!", "Everyone drink now.", "Cheers, finish your beer."], a: 0, why: "标准的祝酒结尾。" },
    { ctx: "你想祝贺同事退休，说这是他应得的。", say: "", opts: ["You've earned this.", "You are old now.", "Finally you go."], a: 0, why: "You've earned this 真诚得体。" },
    { ctx: "演讲前朋友给你建议，哪条是好建议？", say: "", opts: ["Slow down, pause at the full stops and look at the audience.", "Read your notes as fast as you can.", "Talk for at least ten minutes."], a: 0, why: "放慢语速、句号处停顿、看着听众，比用难词更重要。" }
  ]
},
{
  id: "u31", n: 31, stage: 4, level: "B2", icon: "townhall", color: "#1E3A8A",
  title: "社区会议发言", titleEn: "Speaking at a community meeting",
  goal: "在市政/社区/家长会上表达关切、陈述理由、提出诉求",
  dialogue: {
    title: "市政咨询会", scene: "市政厅计划取消你家附近的公交线路，你在居民咨询会上发言。",
    roles: { A: "市议员", B: "你" },
    lines: [
      { r: "A", en: "We'll now take comments from the floor. Please keep it to two minutes.", zh: "现在请台下发言，每人两分钟。" },
      { r: "B", en: "Thank you. My name's Lei, and I've lived on Wattle Street for five years.", zh: "谢谢。我叫 Lei，在 Wattle 街住了五年。" },
      { r: "B", en: "I'd like to raise some concerns about the proposal to cut the 610 bus route.", zh: "我想就取消 610 路公交的提案提出一些担忧。" },
      { r: "B", en: "Many residents in our area are elderly or don't drive, and this is their only link to the shops and the medical centre.", zh: "我们这一带很多居民是老人或不开车，这是他们去商店和医疗中心的唯一交通。" },
      { r: "B", en: "I understand the council needs to save money, but the impact on these people would be significant.", zh: "我理解市政厅需要省钱，但这对这些人的影响会很大。" },
      { r: "B", en: "I'd urge the council to consider reducing the frequency instead of removing the route entirely.", zh: "我恳请市政厅考虑减少班次，而不是完全取消这条线路。" },
      { r: "A", en: "Thank you. Do you have any data on how many people use it?", zh: "谢谢。你有使用人数的数据吗？" },
      { r: "B", en: "Not yet, but we've started a petition and we've already got over three hundred signatures.", zh: "还没有，但我们发起了请愿，已经有三百多人签名了。" },
      { r: "A", en: "That's helpful. Please submit it and we'll take it into account.", zh: "很有帮助。请提交上来，我们会纳入考虑。" }
    ]
  },
  chunks: [
    { en: "I'd like to raise some concerns about...", zh: "我想就……提出一些担忧。", note: "正式场合表达不满的标准开头。" },
    { en: "The impact would be significant.", zh: "影响会很大。", note: "significant 比 big 更正式。" },
    { en: "I understand the council needs to..., but...", zh: "我理解市政厅需要……，但……", note: "先表示理解对方立场，再提出诉求。" },
    { en: "I'd urge the council to consider...", zh: "我恳请市政厅考虑……", note: "urge 语气强烈但礼貌。" },
    { en: "We've started a petition.", zh: "我们发起了请愿。", note: "社区行动的常用方式。" },
    { en: "Please take it into account.", zh: "请纳入考虑。", note: "take into account = 考虑到。" }
  ],
  patterns: [
    { p: "As a ___, I'm concerned about ___.", zh: "作为___，我担心___。", slots: [["parent / road safety near the school", "家长 / 学校附近的交通安全"], ["resident / the new development", "居民 / 新开发项目"], ["small business owner / parking", "小企业主 / 停车"]] },
    { p: "This would affect ___.", zh: "这会影响到___。", slots: [["hundreds of families", "数百个家庭"], ["local businesses", "本地商家"], ["people with disabilities", "残障人士"]] },
    { p: "Instead of ___, why not ___?", zh: "与其___，为什么不___？", slots: [["closing the library / cut its hours", "关闭图书馆 / 缩短开放时间"], ["removing the trees / redesign the path", "砍树 / 重新设计小路"], ["raising fees / seek a state grant", "涨费 / 申请州政府拨款"]] }
  ],
  words: [
    { en: "resident", ipa: "ˈrezɪdənt", zh: "居民", ex: "Residents were invited to comment.", exZh: "邀请居民发表意见。", tip: "reside 居住 → resident。" },
    { en: "objection", ipa: "əbˈdʒekʃən", zh: "反对意见", ex: "Residents lodged over fifty objections.", exZh: "居民提交了五十多份反对意见。", tip: "ob(反对)+ject(扔) → 扔回去 → 反对。" },
    { en: "petition", ipa: "pəˈtɪʃən", zh: "请愿书", ex: "Will you sign our petition?", exZh: "你愿意在我们的请愿书上签名吗？", tip: "pet(寻求) → 请求。" },
    { en: "consultation", ipa: "ˌkɒnsəlˈteɪʃən", zh: "咨询（征求意见）", ex: "There's a public consultation next week.", exZh: "下周有公众咨询会。", tip: "consult 咨询。政府改变政策前常征求意见。" },
    { en: "impact", ipa: "ˈɪmpækt", zh: "影响", ex: "What's the impact on traffic?", exZh: "对交通有什么影响？", tip: "im + pact(撞击) → 冲击 → 影响。" },
    { en: "elderly", ipa: "ˈeldəli", zh: "年长的；老年人", ex: "Many elderly residents rely on the bus.", exZh: "很多老年居民依赖公交。", tip: "比 old 更礼貌。" },
    { en: "submission", ipa: "səbˈmɪʃən", zh: "意见书（提交给政府）", ex: "Submissions close on Friday.", exZh: "意见书周五截止提交。", tip: "submit 提交 → submission。" },
    { en: "councillor", ipa: "ˈkaʊnsələ", zh: "市议员", ex: "Email your local councillor.", exZh: "给你的市议员发邮件。", tip: "council 市政厅 + -lor（人）。" }
  ],
  aussie: [
    { en: "Have your say", zh: "发表你的意见", note: "澳洲政府咨询网页常见标题：Have your say on...", ex: "Have your say on the new park design." },
    { en: "Local member", zh: "本选区议员", note: "联邦或州议会代表你选区的议员，可以写信反映问题。", ex: "I wrote to my local member about it." }
  ],
  tip: { title: "公开发言的结构", body: "1）身份：我是谁、和这件事什么关系（I've lived here for five years）。2）关切：I'd like to raise some concerns about...。3）理由：具体的人、事实、数据。4）理解对方：I understand that..., but...。5）诉求：I'd urge the council to consider...。两分钟内讲完，提前写好要点。澳洲各级政府重视社区意见，常有 Have your say 网上征集，可以书面提交 submission。" },
  quiz: [
    { ctx: "在社区会议上，你想提出担忧。", say: "We'll now take comments from the floor.", opts: ["I'd like to raise some concerns about the proposal.", "I hate this plan.", "This is rubbish."], a: 0, why: "正式、礼貌地提出担忧。" },
    { ctx: "你想先表示理解市政厅的立场。", say: "", opts: ["I understand the council needs to save money, but...", "You only care about money.", "Money, money, money."], a: 0, why: "先理解再转折。" },
    { ctx: "你想正式恳请对方考虑替代方案。", say: "", opts: ["I'd urge the council to consider reducing the frequency instead.", "Please don't, please don't.", "You must listen to me."], a: 0, why: "I'd urge... to consider..." },
    { ctx: "petition 是什么？", say: "", opts: ["很多人签名的请愿书", "宠物登记", "一种比赛"], a: 0, why: "petition 请愿书。" },
    { ctx: "政府网站写着 Have your say，意思是？", say: "", opts: ["欢迎发表意见", "请保持安静", "请付费"], a: 0, why: "Have your say = 发表意见。" }
  ]
},
{
  id: "u32", n: 32, stage: 4, level: "B2", icon: "thought", color: "#0F766E",
  title: "深度话题讨论", titleEn: "Discussing big issues",
  goal: "就房价、移民、工作与生活平衡等话题表达观点、举例、权衡利弊",
  dialogue: {
    title: "聚会上聊房价", scene: "朋友聚会上，大家聊到悉尼房价。",
    roles: { A: "朋友 Chloe", B: "你" },
    lines: [
      { r: "A", en: "Do you think young people will ever be able to buy a house in Sydney?", zh: "你觉得年轻人还能在悉尼买得起房吗？" },
      { r: "B", en: "It's a tough one. On the one hand, wages haven't kept up with prices at all.", zh: "这个问题不好说。一方面，工资完全跟不上房价。" },
      { r: "B", en: "On the other hand, more people are moving further out or buying units instead of houses.", zh: "另一方面，越来越多人搬到更远的地方，或者买公寓而不是独栋房。" },
      { r: "A", en: "But isn't that just pushing the problem somewhere else?", zh: "但这不就是把问题推到别处吗？" },
      { r: "B", en: "To some extent, yes. Longer commutes have their own costs, especially for families.", zh: "某种程度上是的。通勤更远也有代价，尤其对家庭来说。" },
      { r: "B", en: "What it really comes down to, I think, is supply. We simply haven't built enough homes.", zh: "我觉得归根结底是供应问题。我们就是没盖够房子。" },
      { r: "A", en: "So what would you do if you were in charge?", zh: "那如果你说了算，你会怎么做？" },
      { r: "B", en: "I'd probably focus on better transport, so living further out doesn't feel like such a sacrifice.", zh: "我大概会重点改善交通，这样住得远一点也不会觉得牺牲太大。" },
      { r: "A", en: "That's a really interesting way to look at it.", zh: "这个角度很有意思。" }
    ]
  },
  chunks: [
    { en: "It's a tough one.", zh: "这个问题不好说。", note: "面对复杂问题时自然的开场，给自己思考时间。" },
    { en: "On the one hand, ... On the other hand, ...", zh: "一方面……另一方面……", note: "权衡利弊的经典结构。" },
    { en: "To some extent, yes.", zh: "某种程度上是的。", note: "部分同意，避免绝对化。" },
    { en: "What it really comes down to is...", zh: "归根结底是……", note: "点出核心原因，观点更有深度。" },
    { en: "If I were in charge, I'd...", zh: "如果我说了算，我会……", note: "虚拟语气提出自己的方案。" },
    { en: "That's an interesting way to look at it.", zh: "这个角度很有意思。", note: "回应别人观点的得体说法。" }
  ],
  patterns: [
    { p: "The main reason ___ is ___.", zh: "___的主要原因是___。", slots: [["prices are so high / a lack of supply", "房价这么高 / 供应不足"], ["people burn out / long hours", "人们会倦怠 / 工作时间太长"], ["people move here / the lifestyle", "人们移民来这里 / 生活方式"]] },
    { p: "It depends on ___.", zh: "这取决于___。", slots: [["where you live", "你住在哪里"], ["your stage of life", "你的人生阶段"], ["what you value most", "你最看重什么"]] },
    { p: "The downside is that ___.", zh: "缺点是___。", slots: [["it takes longer", "耗时更长"], ["it costs more upfront", "前期成本更高"], ["not everyone benefits", "不是每个人都受益"]] }
  ],
  words: [
    { en: "affordability", ipa: "əˌfɔːdəˈbɪləti", zh: "可负担性", ex: "Housing affordability is a big issue.", exZh: "住房可负担性是个大问题。", tip: "afford(负担得起)+ability。" },
    { en: "sacrifice", ipa: "ˈsækrɪfaɪs", zh: "牺牲", ex: "Moving here meant a lot of sacrifices.", exZh: "移民到这里意味着很多牺牲。", tip: "sacr(神圣)+fice(做) → 献祭 → 牺牲。" },
    { en: "work-life balance", ipa: "ˌwɜːk laɪf ˈbæləns", zh: "工作与生活平衡", ex: "Australians value work-life balance.", exZh: "澳洲人重视工作与生活平衡。", tip: "求职时常问：What's the work-life balance like?" },
    { en: "inevitable", ipa: "ɪnˈevɪtəbəl", zh: "不可避免的", ex: "Some change is inevitable.", exZh: "有些改变是不可避免的。", tip: "in(不)+evit(避免)+able。" },
    { en: "consequence", ipa: "ˈkɒnsɪkwəns", zh: "后果", ex: "What are the long-term consequences?", exZh: "长期后果是什么？", tip: "con + sequ(跟随) → 跟着来的事。" },
    { en: "sustainable", ipa: "səˈsteɪnəbəl", zh: "可持续的", ex: "Is this growth sustainable?", exZh: "这种增长可持续吗？", tip: "sustain(维持)+able。" },
    { en: "generation", ipa: "ˌdʒenəˈreɪʃən", zh: "一代人", ex: "My generation can't afford a house.", exZh: "我们这代人买不起房。", tip: "gener(生) → 同时出生的一批人。" },
    { en: "controversial", ipa: "ˌkɒntrəˈvɜːʃəl", zh: "有争议的", ex: "Immigration is a controversial topic.", exZh: "移民是个有争议的话题。", tip: "contro(相反)+vers(转) → 意见相反的。" }
  ],
  aussie: [
    { en: "The great Australian dream", zh: "澳洲梦（拥有自己的房子）", note: "传统上指在郊区拥有带后院的独栋房。", ex: "Owning a home used to be the great Australian dream." },
    { en: "Tree change / Sea change", zh: "搬去乡下 / 搬去海边生活", note: "离开大城市、追求更慢生活节奏的说法。", ex: "We're thinking about a sea change." }
  ],
  tip: { title: "讨论深度话题：观点 + 理由 + 例子 + 让步", body: "1）先缓冲：It's a tough one / It depends。2）平衡呈现：On the one hand... on the other hand...。3）给出核心观点：What it really comes down to is...。4）举例或数据支撑。5）承认复杂性：To some extent / That's true, but...。澳洲人聊敏感话题（政治、宗教、移民）时比较克制，用 I think / I feel 表达个人观点，不要试图说服对方，倾听和提问同样重要。" },
  quiz: [
    { ctx: "朋友问了一个复杂的问题，你想先缓冲一下。", say: "Will young people ever afford a house?", opts: ["It's a tough one.", "Yes.", "I don't know, next question."], a: 0, why: "It's a tough one 自然地给自己思考时间。" },
    { ctx: "你想平衡地呈现两方面。", say: "", opts: ["On the one hand, wages are low. On the other hand, people are moving further out.", "Wages low, houses high, bad.", "Everything is terrible."], a: 0, why: "On the one hand... On the other hand..." },
    { ctx: "你想部分同意对方。", say: "Isn't that just pushing the problem elsewhere?", opts: ["To some extent, yes.", "Absolutely never.", "You are totally wrong."], a: 0, why: "To some extent = 某种程度上。" },
    { ctx: "你想点出问题的核心。", say: "", opts: ["What it really comes down to is supply.", "The thing is the thing.", "Many reasons, very complicated."], a: 0, why: "comes down to = 归根结底。" },
    { ctx: "澳洲人聊敏感话题时通常？", say: "", opts: ["用 I think 表达个人观点，注意倾听", "大声争论到对方认输", "完全不说话"], a: 0, why: "克制、尊重不同观点。" }
  ]
}
);
