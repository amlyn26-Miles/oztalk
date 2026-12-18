/* OzTalk 情景进阶 3：第四阶段（u25–u32）的进阶 / 高阶版本 */
(function (G) {
var LIB = G.LIB;
LIB.levels = (LIB.levels || []).concat([
  // ---------------- u25 职场自我介绍
  { u: "u25", tier: 2, title: "新公司第一天的团队介绍", scene: "你第一天到新公司上班，经理请你在早会上向团队介绍自己：背景、职责、想和大家怎么合作。", roles: { A: "经理", B: "你" }, lines: [
    ["A", "Everyone, this is Jun, who's joining us as our new accounts officer. Jun, do you want to say a few words?", "各位，这是俊，新来的会计专员。俊，你想说几句吗？"],
    ["B", "Thanks, Sarah. Hi everyone. I've just moved over from a smaller firm in Logan, where I looked after payroll for about forty staff.", "谢谢 Sarah。大家好。我刚从 Logan 一家小公司过来，在那里负责大约四十名员工的工资发放。"],
    ["B", "Before that, I worked in accounting in Shanghai for eight years, so I'm used to fairly busy end-of-month periods.", "在那之前，我在上海做了八年会计，所以月底忙的时候我比较习惯。"],
    ["B", "Here, I'll be handling accounts payable and helping with the monthly reports.", "在这里，我会负责应付账款，并协助做月报。"],
    ["A", "Great. Anything you'd like the team to know about working with you?", "很好。关于和你共事，有什么想让大家知道的吗？"],
    ["B", "I'm quite detail-focused, so I might ask a lot of questions in the first few weeks. Please bear with me.", "我很注重细节，所以前几周可能会问很多问题，请大家多包涵。"],
    ["B", "And if you need an invoice paid urgently, just flag it with me and I'll prioritise it.", "如果有发票急需付款，跟我说一声，我会优先处理。"],
    ["A", "Thanks, Jun. Welcome aboard.", "谢谢你，俊。欢迎加入。"],
    ["B", "Thanks. I'm looking forward to working with you all.", "谢谢。期待和大家一起工作。"]
  ], quiz: [
    ["介绍上一份工作。", "Do you want to say a few words?", ["I've just moved over from a smaller firm, where I looked after payroll for about forty staff.", "I worked before.", "I am accountant, yes."], 0, "look after 负责；给出具体规模。"],
    ["说明你在新岗位的职责。", "What will you be doing here?", ["I'll be handling accounts payable and helping with the monthly reports.", "Accounting work.", "Many things."], 0, "将来进行时 I'll be handling… 很自然。"],
    ["提前说明自己的工作方式。", "Anything you'd like the team to know?", ["I might ask a lot of questions in the first few weeks. Please bear with me.", "I don't know anything.", "No."], 0, "bear with me 请多包涵。"],
    ["告诉大家怎么找你。", "Anything else?", ["If you need an invoice paid urgently, just flag it with me.", "Don't disturb me.", "Email me maybe."], 0, "flag it with me 跟我说一声。"]
  ], keys: [
    ["I've just moved over from…", "我刚从……过来", ""],
    ["I looked after payroll.", "我负责工资发放", ""],
    ["I'll be handling…", "我会负责……", ""],
    ["Please bear with me.", "请多包涵", ""],
    ["Just flag it with me.", "跟我说一声", "flag 提出、标记。"]
  ]},
  { u: "u25", tier: 3, title: "两分钟介绍自己的职业经历（求职交流会）", scene: "在一个移民求职交流活动上，主持人请你用两分钟向几位雇主介绍自己：经历、能力、在澳洲的发展方向。", roles: { A: "主持人", B: "你" }, lines: [
    ["A", "Next up, we have Ying. You've got two minutes. Off you go.", "下一位是莹。你有两分钟，开始吧。"],
    ["B", "Thank you. Good evening, everyone. I'm Ying, and I'm an experienced logistics coordinator.", "谢谢。大家晚上好。我叫莹，是一名有经验的物流协调员。"],
    ["B", "In China, I spent ten years managing shipments between factories and overseas customers, mainly in electronics.", "在中国，我花了十年管理工厂和海外客户之间的货运，主要是电子产品。"],
    ["B", "One thing I'm proud of is reducing late deliveries by thirty per cent by changing how we scheduled our trucks.", "我比较自豪的一件事，是通过调整卡车排班，把延误交货减少了 30%。"],
    ["B", "Since arriving in Australia, I've completed a Certificate Four in Supply Chain Operations at TAFE.", "来澳洲后，我在 TAFE 完成了供应链运营四级证书。"],
    ["B", "I'm currently working in a warehouse, which has helped me understand local systems and safety rules.", "我现在在仓库工作，这帮助我了解了本地的系统和安全规定。"],
    ["B", "I'm now looking for a role in planning or coordination, where I can use both my experience and my local knowledge.", "现在我在找计划或协调类的职位，能同时用上我的经验和本地知识。"],
    ["B", "I'm reliable, I work well under pressure, and I speak Mandarin, which can help with Chinese suppliers.", "我可靠、抗压能力强，会说普通话，能帮助和中国供应商沟通。"],
    ["A", "Great. Any employers have a question for Ying?", "很好。有雇主想问莹问题吗？"],
    ["A", "How comfortable are you with Australian software, like SAP?", "你对澳洲常用的软件比如 SAP 熟悉吗？"],
    ["B", "I used SAP for five years in China, and I'm happy to do extra training if your system is different.", "我在中国用了五年 SAP，如果你们的系统不同，我也愿意参加额外培训。"]
  ], quiz: [
    ["开头一句话定位自己。", "You've got two minutes.", ["I'm Ying, and I'm an experienced logistics coordinator.", "Hello, I am Ying, I am from China, I like…", "I need a job."], 0, "先说你是做什么的，雇主最关心。"],
    ["讲一个成绩，要有数字。", "Tell us about your experience.", ["I reduced late deliveries by thirty per cent by changing how we scheduled our trucks.", "I was very good worker.", "I did many things."], 0, "数字 + 做法，最有说服力。"],
    ["说明在澳洲的准备。", "What have you done in Australia?", ["I've completed a Certificate Four at TAFE and I'm working in a warehouse.", "I study English.", "Nothing yet."], 0, "本地资质 + 本地经验。"],
    ["雇主问你不熟的东西。", "How comfortable are you with SAP?", ["I used it for five years, and I'm happy to do extra training if needed.", "I can learn everything.", "No problem, no problem."], 0, "说事实 + 表明愿意学。"]
  ], keys: [
    ["I'm an experienced…", "我是一名有经验的……", ""],
    ["One thing I'm proud of is…", "我比较自豪的一件事是……", ""],
    ["I reduced … by thirty per cent.", "我把……减少了 30%", ""],
    ["I work well under pressure.", "我抗压能力强", ""],
    ["I'm happy to do extra training.", "我愿意参加额外培训", ""]
  ]},
  // ---------------- u26 礼貌地争论
  { u: "u26", tier: 2, title: "家长群里意见不同", scene: "学校家长会讨论要不要取消孩子的露营活动（因为太贵）。你不同意，要礼貌地表达看法并提出办法。", roles: { A: "家长 Mark", B: "你" }, lines: [
    ["A", "Honestly, I think we should just cancel the camp. Four hundred dollars is too much for a lot of families.", "说实话，我觉得干脆取消露营。四百块对很多家庭来说太贵了。"],
    ["B", "I can see where you're coming from. Cost is a real issue. But I'm not sure cancelling is the best answer.", "我理解你的出发点，费用确实是个问题。但我不确定取消是最好的办法。"],
    ["A", "Why not? Some kids can't go anyway.", "为什么？反正有些孩子去不了。"],
    ["B", "For a lot of kids, camp is the highlight of the year. My son still talks about last year's.", "对很多孩子来说，露营是一年里最开心的事。我儿子现在还在说去年的露营。"],
    ["B", "What if we tried to bring the cost down instead? For example, a cheaper campsite, or a fundraiser like a sausage sizzle.", "要不我们想办法降低费用？比如找便宜点的营地，或者办个烤香肠义卖筹款。"],
    ["A", "A fundraiser won't raise four hundred per kid.", "义卖凑不出每个孩子四百块。"],
    ["B", "That's a fair point. It wouldn't cover everything, but combined with the school's hardship fund, it could make a big difference.", "有道理。义卖不能覆盖全部，但加上学校的困难补助基金，能起很大作用。"],
    ["A", "I didn't know there was a hardship fund.", "我不知道有困难补助基金。"],
    ["B", "Most families don't. Maybe the first step is to let everyone know about it.", "大部分家庭都不知道。也许第一步是让大家都知道。"]
  ], quiz: [
    ["不同意，但先承认对方的道理。", "We should just cancel the camp.", ["I can see where you're coming from, but I'm not sure cancelling is the best answer.", "You're wrong.", "No way!"], 0, "I can see where you're coming from 我理解你的出发点。"],
    ["提出替代方案。", "Some kids can't go anyway.", ["What if we tried to bring the cost down instead?", "Then they stay home.", "Too bad."], 0, "What if we… 提建议很委婉。"],
    ["对方反驳有道理。", "A fundraiser won't raise $400 per kid.", ["That's a fair point. But combined with the hardship fund, it could help.", "Yes it will!", "Whatever."], 0, "That's a fair point 承认对方，再补充。"],
    ["总结下一步。", "I didn't know there was a hardship fund.", ["Maybe the first step is to let everyone know about it.", "You should know.", "OK."], 0, "提出具体的下一步。"]
  ], keys: [
    ["I can see where you're coming from.", "我理解你的出发点", ""],
    ["I'm not sure that's the best answer.", "我不确定那是最好的办法", ""],
    ["What if we tried…?", "要不我们试试……？", ""],
    ["That's a fair point.", "有道理", ""],
    ["Maybe the first step is…", "也许第一步是……", ""]
  ]},
  { u: "u26", tier: 3, title: "和伴侣商量：要不要送孩子上私立学校", scene: "你和伴侣对孩子上公立还是私立学校意见不同。你们要冷静地讨论费用、教育质量和孩子的意愿。", roles: { A: "伴侣", B: "你" }, lines: [
    ["A", "I really think we should send Amy to the private school. The results are much better.", "我真觉得应该送 Amy 去私立学校，成绩好多了。"],
    ["B", "I know you want the best for her, and so do I. But let's look at the whole picture.", "我知道你想给她最好的，我也一样。但我们看看全局。"],
    ["B", "The fees are twenty-two thousand a year. Over six years, that's more than a hundred and thirty thousand.", "学费一年两万二，六年就是十三万多。"],
    ["A", "It's an investment in her future.", "这是对她未来的投资。"],
    ["B", "It is, but so is having savings for uni, or not being stressed about money. The local school has a strong maths program too.", "是的，但为大学存钱、不为钱焦虑也是投资。而且附近公立学校的数学项目也很强。"],
    ["A", "The results are still lower on average, though.", "不过平均成绩还是低一些。"],
    ["B", "On average, yes. But a lot of that comes from the students' backgrounds, not just the teaching. Amy's a motivated kid.", "平均来说是的。但很大程度是学生背景造成的，不只是教学。Amy 是个有上进心的孩子。"],
    ["A", "So what do you suggest?", "那你有什么建议？"],
    ["B", "Why don't we visit both schools, talk to some parents, and ask Amy what she thinks? Then decide together by the end of term.", "我们去两所学校看看，问问其他家长，也问问 Amy 的想法，学期末前一起决定，好吗？"],
    ["A", "OK. That sounds fair. I just don't want her to miss out.", "好吧，这样公平。我只是不想让她错过机会。"],
    ["B", "Neither do I. Whatever we choose, we'll support her.", "我也不想。不管选哪个，我们都会支持她。"]
  ], quiz: [
    ["先肯定共同目标。", "We should send her to the private school.", ["I know you want the best for her, and so do I. But let's look at the whole picture.", "No, too expensive.", "You always want money spending."], 0, "先找共同点，讨论才不会变成吵架。"],
    ["用数字说话。", "The results are much better.", ["The fees are $22,000 a year. Over six years, that's more than $130,000.", "Very expensive.", "We are poor."], 0, "具体数字比“太贵”更有力。"],
    ["回应“平均成绩更低”。", "The results are still lower on average.", ["On average, yes. But a lot of that comes from students' backgrounds.", "Statistics lie.", "I don't care."], 0, "先承认，再解释背后的原因。"],
    ["提出一起决定的方法。", "So what do you suggest?", ["Why don't we visit both schools and ask Amy what she thinks?", "My way.", "You decide."], 0, "Why don't we… 一起做决定。"]
  ], keys: [
    ["I want the best for her, and so do I.", "我也想给她最好的", "so do I 我也是。"],
    ["Let's look at the whole picture.", "我们看看全局", ""],
    ["It's an investment in her future.", "这是对她未来的投资", ""],
    ["On average, yes. But…", "平均来说是的，但是……", ""],
    ["Let's decide together.", "我们一起决定", ""]
  ]},
  // ---------------- u27 会议发言和提建议
  { u: "u27", tier: 2, title: "会上插话和请别人说清楚", scene: "周例会上，同事讲得很快，你没听懂一个新流程，还想补充一个意见。你要找时机插话。", roles: { A: "同事 Ben", B: "你" }, lines: [
    ["A", "…so from next week, all returns will go through the new portal, and we'll stop using the spreadsheet.", "……所以从下周起，所有退货都走新系统，不再用表格了。"],
    ["B", "Sorry, Ben, can I just jump in there? When you say all returns, does that include the damaged stock?", "抱歉 Ben，我插一句可以吗？你说所有退货，包括损坏的货吗？"],
    ["A", "Good question. Yes, damaged stock too, but you'll need to attach a photo.", "好问题。是的，损坏的也包括，但要附照片。"],
    ["B", "Thanks. Just to make sure I've got it: we log everything in the portal and add a photo for anything damaged?", "谢谢。我确认一下：所有都录入系统，损坏的加照片，对吗？"],
    ["A", "Exactly.", "完全正确。"],
    ["B", "Can I add something? On Fridays we get a lot of returns at once. Could we have a short training session before then?", "我能补充一点吗？周五会一下子来很多退货。能不能在那之前做个短培训？"],
    ["A", "That's a good idea. Are you free to help run it?", "好主意。你有空帮忙组织吗？"],
    ["B", "Sure, happy to. I'll set up a fifteen-minute session on Thursday afternoon.", "当然，乐意。我周四下午安排一个十五分钟的培训。"],
    ["A", "Great. Let's add that to the action items.", "很好，把这个加进行动事项。"]
  ], quiz: [
    ["想打断别人提问。", "…all returns will go through the new portal…", ["Sorry, can I just jump in there?", "Stop! Question!", "Wait wait."], 0, "jump in 插话，礼貌说法。"],
    ["复述确认。", "Yes, but attach a photo.", ["Just to make sure I've got it: we log everything and add a photo for damaged items?", "OK.", "Photo why?"], 0, "Just to make sure I've got it 我确认一下。"],
    ["提出补充建议。", "Any other thoughts?", ["Can I add something? Could we have a short training session before Friday?", "It will be a mess.", "Too hard."], 0, "Can I add something? 补充意见。"],
    ["主动承担任务。", "Are you free to help run it?", ["Sure, happy to. I'll set up a session on Thursday.", "Maybe.", "Not my job."], 0, "具体时间显得靠谱。"]
  ], keys: [
    ["Can I just jump in there?", "我插一句可以吗？", ""],
    ["When you say …, does that include…?", "你说……，包括……吗？", ""],
    ["Just to make sure I've got it…", "我确认一下……", ""],
    ["Can I add something?", "我能补充一点吗？", ""],
    ["Let's add that to the action items.", "把这个加进行动事项", ""]
  ]},
  { u: "u27", tier: 3, title: "在会上提出改进方案并回应质疑", scene: "你在部门会议上提议把仓库排班改成四天工作制试点。经理和同事会质疑，你要讲清理由、数据和风险。", roles: { A: "经理", B: "你" }, lines: [
    ["B", "I'd like to propose a three-month trial of a four-day roster for the warehouse team, with ten-hour shifts.", "我想提议仓库团队试行三个月的四天排班，每班十小时。"],
    ["A", "OK, what's the reasoning behind it?", "好，背后的理由是什么？"],
    ["B", "Two things. First, sick leave has gone up twenty per cent this year. Second, we've lost three good staff because of the long commute.", "两点。第一，今年病假增加了 20%。第二，我们因为通勤太远流失了三名好员工。"],
    ["B", "Fewer days means one less commute a week, and the feedback I've had from the team is very positive.", "少一天就少一趟通勤，我从团队收到的反馈非常积极。"],
    ["A", "My concern is coverage. Who's going to receive deliveries on the fifth day?", "我担心的是人手覆盖。第五天谁来收货？"],
    ["B", "That's a valid concern. We'd stagger the rosters, so half the team works Monday to Thursday and half Tuesday to Friday.", "这个担心很合理。我们会错开排班，一半人周一到周四，一半人周二到周五。"],
    ["A", "Ten-hour shifts are tiring. What about safety?", "十小时的班很累，安全怎么办？"],
    ["B", "We'd add an extra paid break, and track incidents weekly. If there's any increase, we stop the trial.", "我们会加一次带薪休息，每周统计事故。如果有增加，就停止试点。"],
    ["A", "And how would we measure success?", "怎么衡量成功？"],
    ["B", "Sick leave, staff turnover, and orders shipped on time. I'll report back at the end of each month.", "病假、员工流失率和准时发货率。我每月底汇报一次。"],
    ["A", "All right. Put it in writing and I'll take it to the operations manager.", "好吧。写成书面方案，我交给运营经理。"]
  ], quiz: [
    ["正式提出建议。", "(会议上)", ["I'd like to propose a three-month trial of a four-day roster.", "We should work four days.", "I want four days."], 0, "I'd like to propose… + 试点期限，降低对方顾虑。"],
    ["说明理由，要有依据。", "What's the reasoning behind it?", ["Two things. First, sick leave has gone up twenty per cent. Second…", "Everybody wants it.", "It's good."], 0, "First / Second 分点说更清楚。"],
    ["回应质疑。", "Who's going to receive deliveries?", ["That's a valid concern. We'd stagger the rosters.", "Not a problem.", "Someone will."], 0, "valid concern 合理的担忧；先认可再给方案。"],
    ["说明怎么衡量效果。", "How would we measure success?", ["Sick leave, staff turnover, and orders shipped on time.", "People will be happy.", "We'll see."], 0, "可量化的指标最有说服力。"]
  ], keys: [
    ["I'd like to propose…", "我想提议……", ""],
    ["What's the reasoning behind it?", "背后的理由是什么？", ""],
    ["That's a valid concern.", "这个担心很合理", ""],
    ["If there's any increase, we stop the trial.", "如果有增加，就停止试点", ""],
    ["I'll report back at the end of each month.", "我每月底汇报一次", ""]
  ]},
  // ---------------- u28 谈判加薪和工作条件
  { u: "u28", tier: 2, title: "申请调整工作时间", scene: "孩子换了学校，你需要每天早 30 分钟下班去接。你和主管商量弹性工作时间。", roles: { A: "主管", B: "你" }, lines: [
    ["B", "Do you have a few minutes? I wanted to talk about my hours.", "你有几分钟吗？想聊聊我的工作时间。"],
    ["A", "Sure. What's going on?", "可以。怎么了？"],
    ["B", "My daughter's starting at a new school next term, and pick-up is at three. At the moment I finish at three thirty.", "我女儿下学期转学，三点放学。我现在三点半下班。"],
    ["B", "Would it be possible for me to start at eight instead of eight thirty, and finish at two forty-five?", "我能不能改成八点上班而不是八点半，两点四十五下班？"],
    ["A", "Hmm. The afternoon is when we're busiest on the phones.", "嗯，下午是电话最忙的时候。"],
    ["B", "I understand. I could take my lunch break later, at one thirty, to cover the busy period after lunch.", "我理解。我可以把午休推迟到一点半，盖住午饭后的高峰。"],
    ["B", "And I'm happy to answer emails from home in the late afternoon if anything urgent comes up.", "如果下午晚些时候有急事，我也愿意在家回邮件。"],
    ["A", "That could work. Let's try it for a month and see how it goes.", "可以试试。先试一个月，看效果。"],
    ["B", "That sounds great. Thanks for being flexible.", "太好了，谢谢你这么通融。"]
  ], quiz: [
    ["开口约谈。", "(找主管)", ["Do you have a few minutes? I wanted to talk about my hours.", "I need change time.", "Boss, problem."], 0, "I wanted to… 用过去时更委婉。"],
    ["提出具体请求。", "What's going on?", ["Would it be possible for me to start at eight and finish at 2:45?", "I go early.", "I can't work afternoon."], 0, "具体时间，主管更容易决定。"],
    ["主管有顾虑，你给方案。", "The afternoon is our busiest time.", ["I could take my lunch break later to cover the busy period.", "Sorry, I must go.", "Not my problem."], 0, "主动解决对方的顾虑。"],
    ["主管同意试一个月。", "Let's try it for a month.", ["That sounds great. Thanks for being flexible.", "Only a month?", "OK."], 0, ""]
  ], keys: [
    ["I wanted to talk about my hours.", "想聊聊我的工作时间", ""],
    ["Would it be possible for me to…?", "我能不能……？", ""],
    ["to cover the busy period", "盖住高峰时段", ""],
    ["Let's try it and see how it goes.", "先试试看效果", ""],
    ["Thanks for being flexible.", "谢谢你这么通融", ""]
  ]},
  { u: "u28", tier: 3, title: "拿到另一份工作邀约，和老板谈", scene: "另一家公司给了你更高的工资。你其实想留下，要和经理坦诚沟通，争取加薪或其他条件。", roles: { A: "经理", B: "你" }, lines: [
    ["B", "Thanks for meeting with me. I wanted to be upfront with you. I've received a job offer from another company.", "谢谢你见我。我想坦诚跟你说，我收到了另一家公司的工作邀约。"],
    ["A", "Oh. I appreciate you telling me. Are you planning to accept it?", "哦，谢谢你告诉我。你打算接受吗？"],
    ["B", "Honestly, I'd prefer to stay. I like the team and the work. But the offer is about twelve per cent higher than my current salary.", "说实话我更想留下，我喜欢这个团队和工作。但对方的工资比我现在高大约 12%。"],
    ["A", "I see. Our budget is pretty tight this year.", "明白了。我们今年预算很紧。"],
    ["B", "I understand. Over the past year I've taken on the supplier contracts and trained two new staff, so my role has grown quite a bit.", "我理解。过去一年我接手了供应商合同，还培训了两名新员工，我的职责增加了不少。"],
    ["A", "That's true. What would it take for you to stay?", "确实。怎样你才愿意留下？"],
    ["B", "Ideally, a salary closer to the offer. If that's not possible right now, I'd consider a smaller increase plus one work-from-home day a week and some paid training.", "理想情况是工资接近那个邀约。如果现在做不到，我也会考虑小一点的加薪，再加每周一天居家办公和一些带薪培训。"],
    ["A", "I can't promise twelve per cent, but let me talk to HR. When do you need to give them an answer?", "我不能保证 12%，但我去和人事谈谈。你什么时候要答复对方？"],
    ["B", "By next Friday. I'd really appreciate hearing back before then.", "下周五前。希望在那之前能收到你的回复。"],
    ["A", "I'll come back to you by Wednesday.", "我周三前答复你。"]
  ], quiz: [
    ["坦诚说明情况。", "Thanks for coming in.", ["I wanted to be upfront with you. I've received a job offer from another company.", "Give me more money or I leave.", "I'm leaving."], 0, "upfront 坦诚；不要用威胁的语气。"],
    ["表明你想留下。", "Are you planning to accept it?", ["Honestly, I'd prefer to stay. But the offer is about twelve per cent higher.", "Yes.", "Maybe, maybe not."], 0, "表明意愿 + 说明差距。"],
    ["经理说预算紧，你讲贡献。", "Our budget is pretty tight.", ["Over the past year I've taken on the supplier contracts and trained two new staff.", "Not my problem.", "Everyone says that."], 0, "用具体贡献说明你值这个价。"],
    ["给出可以谈的方案。", "What would it take for you to stay?", ["Ideally a higher salary. If not, a smaller increase plus one work-from-home day.", "Just money.", "I don't know."], 0, "提供多个选项，谈判更灵活。"]
  ], keys: [
    ["I wanted to be upfront with you.", "我想坦诚跟你说", ""],
    ["I've received a job offer.", "我收到了工作邀约", ""],
    ["My role has grown quite a bit.", "我的职责增加了不少", ""],
    ["What would it take for you to stay?", "怎样你才愿意留下？", ""],
    ["I'd really appreciate hearing back.", "希望能收到你的回复", ""]
  ]},
  // ---------------- u29 据理力争
  { u: "u29", tier: 2, title: "工资少发了，找工资部门", scene: "你发现这两周的工资少算了公共假日加班费。你给工资部门打电话，说明情况并要求补发。", roles: { A: "工资部门", B: "你" }, lines: [
    ["B", "Hi, I think there's a mistake on my latest payslip. I worked on Good Friday, but I was paid the normal rate.", "你好，我觉得最新的工资单有错。我耶稣受难日上班了，但按普通工资算的。"],
    ["A", "Let me check. Can I have your employee number?", "我查一下。员工号是多少？"],
    ["B", "It's four oh eight two. Under our award, public holidays are paid at double time and a half.", "4082。根据我们的行业薪资标准，公共假日是 2.5 倍工资。"],
    ["A", "I see eight hours on Friday the eighteenth, paid at the ordinary rate. You're right, it should have been the public holiday rate.", "我看到 18 号周五 8 小时按普通工资付的。您说得对，应该按公共假日费率。"],
    ["B", "Thanks. How much will the back pay be, and when will I get it?", "谢谢。补发多少？什么时候到账？"],
    ["A", "It's about three hundred and sixty dollars before tax. I'll add it to your next pay run.", "税前大约 360 元，我会加到下一次发薪里。"],
    ["B", "Could you send me an email confirming that?", "能发邮件确认一下吗？"],
    ["A", "Sure. I'll also check whether anyone else on your shift had the same problem.", "可以。我也会查一下同班的其他人有没有同样的问题。"],
    ["B", "That would be great. Thanks for sorting it out so quickly.", "太好了。谢谢你这么快处理。"]
  ], quiz: [
    ["说明工资有错。", "Payroll, how can I help?", ["I think there's a mistake on my payslip. I worked on Good Friday, but I was paid the normal rate.", "You pay me wrong!", "Money missing."], 0, "具体说出哪天、哪里不对。"],
    ["说出依据。", "Let me check.", ["Under our award, public holidays are paid at double time and a half.", "Holiday should be more.", "I think more."], 0, "award 澳洲行业薪资标准，是依据。"],
    ["问补发细节。", "You're right.", ["How much will the back pay be, and when will I get it?", "OK, thanks.", "Give now."], 0, "back pay 补发工资。"],
    ["要书面确认。", "I'll add it to your next pay run.", ["Could you send me an email confirming that?", "OK.", "Promise?"], 0, ""]
  ], keys: [
    ["There's a mistake on my payslip.", "我的工资单有错", ""],
    ["I was paid the normal rate.", "我被按普通工资付了", ""],
    ["under our award", "根据我们的行业薪资标准", "award 澳洲的行业工资标准。"],
    ["double time and a half", "2.5 倍工资", ""],
    ["back pay", "补发工资", ""]
  ]},
  { u: "u29", tier: 3, title: "被无理取消班次，向 Fair Work 咨询", scene: "你做了两年的正式兼职，老板突然把你的班次从 30 小时砍到 8 小时，说“生意不好”，但又招了新人。你打电话给 Fair Work 咨询。", roles: { A: "Fair Work", B: "你" }, lines: [
    ["A", "Fair Work Infoline, this is Rachel. How can I help?", "Fair Work 咨询热线，我是 Rachel。有什么可以帮您？"],
    ["B", "Hi Rachel. I've been working part-time at a restaurant for two years, usually thirty hours a week. Last week my boss cut me to eight hours.", "你好 Rachel。我在一家餐厅做了两年兼职，一般每周 30 小时。上周老板把我减到 8 小时。"],
    ["A", "Did they give a reason?", "他们给原因了吗？"],
    ["B", "He said business was slow, but he's just hired two new casual staff. I think it's because I asked about my unpaid super.", "他说生意不好，但他刚招了两个临时工。我觉得是因为我问了没交的养老金。"],
    ["A", "That's concerning. As a part-time employee, do you have a written agreement about your regular hours?", "这令人担忧。作为兼职员工，您有关于固定工时的书面协议吗？"],
    ["B", "Yes, my contract says a minimum of twenty-five hours a week.", "有，我的合同写的是每周最少 25 小时。"],
    ["A", "Then your employer generally can't reduce your hours without your agreement. And taking action against you for asking about your entitlements may be adverse action, which is against the law.", "那雇主一般不能未经您同意减少工时。而且因为您询问应得权益而对您采取行动，可能构成“不利行动”，是违法的。"],
    ["B", "What should I do first?", "我第一步该做什么？"],
    ["A", "Write down dates and what was said, keep your rosters and payslips, and raise it with your employer in writing.", "记下日期和对方说的话，保存排班表和工资单，并书面向雇主提出。"],
    ["B", "And if that doesn't work?", "如果没用呢？"],
    ["A", "You can lodge a dispute with us, or a general protections claim, but that must be within twenty-one days if you're dismissed.", "您可以向我们提交争议，或提出一般保护申诉；如果被解雇，必须在 21 天内提出。"],
    ["B", "Thank you. Could you email me the information about adverse action and the forms?", "谢谢。能把关于不利行动的资料和表格发邮件给我吗？"]
  ], quiz: [
    ["清楚陈述背景。", "How can I help?", ["I've been working part-time for two years, usually thirty hours. Last week my boss cut me to eight.", "My boss is bad.", "Hours cut, help."], 0, "时间、工时、变化，事实清楚。"],
    ["说出你怀疑的真实原因。", "Did they give a reason?", ["He said business was slow, but he's just hired two new staff. I think it's because I asked about my super.", "No reason.", "He hates me."], 0, "用事实（招了新人）质疑对方的理由。"],
    ["Fair Work 建议第一步做什么？", "What should I do first?", ["记录日期和对话、保存排班表和工资单、书面向雇主提出", "马上辞职", "在网上骂老板"], 0, "证据最重要。"],
    ["要资料。", "You can lodge a dispute.", ["Could you email me the information and the forms?", "OK bye.", "Dispute what?"], 0, ""]
  ], keys: [
    ["My boss cut my hours.", "老板减了我的工时", ""],
    ["I asked about my unpaid super.", "我问了没交的养老金", "super = superannuation 养老金。"],
    ["My contract says a minimum of 25 hours.", "我的合同写的是最少 25 小时", ""],
    ["Keep your rosters and payslips.", "保存排班表和工资单", ""],
    ["lodge a dispute", "提交争议", ""]
  ]},
  // ---------------- u30 演讲
  { u: "u30", tier: 2, title: "在孩子学校的家长会上发言感谢", scene: "孩子小学毕业典礼上，家委会请你代表家长讲一段话，感谢老师。", roles: { A: "校长", B: "你" }, lines: [
    ["A", "And now, on behalf of the parents, here's Mrs Liu.", "现在请刘太太代表家长讲话。"],
    ["B", "Thank you. Good afternoon, teachers, parents, and of course, our graduating Year Sixes.", "谢谢。老师们、家长们，当然还有六年级毕业的同学们，下午好。"],
    ["B", "I'm honoured to say a few words on behalf of the parents today.", "今天能代表家长讲几句话，我很荣幸。"],
    ["B", "When my son started here in Prep, he didn't speak a word of English. He cried every morning at the gate.", "我儿子在学前班入学时，一句英语都不会说，每天早上在校门口哭。"],
    ["B", "His teacher, Miss Taylor, sat with him every morning for two weeks until he felt safe. We've never forgotten that.", "他的老师 Taylor 小姐每天早上陪他坐着，坚持了两周，直到他有安全感。我们一直没有忘记。"],
    ["B", "Stories like this are what make this school special. It's not just about learning, it's about belonging.", "正是这样的故事让这所学校与众不同。它不只是学习的地方，更是让人有归属感的地方。"],
    ["B", "So, to all the teachers and staff: thank you for your patience, your kindness, and for believing in our children.", "所以，对所有老师和员工：谢谢你们的耐心、善良和对我们孩子的信任。"],
    ["B", "And to the graduates: be proud of how far you've come. We can't wait to see what you do next.", "对毕业生们：为你们走过的路骄傲吧。我们迫不及待想看到你们的未来。"],
    ["A", "Thank you, Mrs Liu. That was beautiful.", "谢谢刘太太，讲得真好。"]
  ], quiz: [
    ["演讲开头问候听众。", "Here's Mrs Liu.", ["Good afternoon, teachers, parents, and of course, our graduates.", "Hello. I am Liu.", "Hi everyone, OK."], 0, "按对象依次问候。"],
    ["说明你代表谁发言。", "(开场后)", ["I'm honoured to say a few words on behalf of the parents.", "I talk for parents.", "Parents ask me."], 0, "on behalf of 代表。"],
    ["用一个小故事打动人。", "(演讲中间)", ["When my son started here, he didn't speak a word of English…", "The school is very good.", "Teachers are nice."], 0, "具体故事比空泛的赞美更动人。"],
    ["结尾对毕业生说话。", "(结尾)", ["Be proud of how far you've come. We can't wait to see what you do next.", "Bye bye.", "That's all."], 0, "积极、向前看的结尾。"]
  ], keys: [
    ["on behalf of the parents", "代表家长", ""],
    ["I'm honoured to say a few words.", "能讲几句话我很荣幸", ""],
    ["We've never forgotten that.", "我们一直没有忘记", ""],
    ["thank you for believing in our children", "谢谢你们对孩子的信任", ""],
    ["Be proud of how far you've come.", "为你们走过的路骄傲", ""]
  ]},
  { u: "u30", tier: 3, title: "入籍仪式后的答谢致辞", scene: "你在市政厅的入籍仪式上被选为新公民代表发言。你要讲移民经历、对澳洲的感受和对未来的承诺。", roles: { A: "市长", B: "你" }, lines: [
    ["A", "I'd now like to invite one of our new citizens, Mr Zhao, to say a few words.", "现在请一位新公民赵先生讲几句话。"],
    ["B", "Thank you, Mayor. Distinguished guests, fellow new citizens, and families.", "谢谢市长。各位嘉宾、各位新公民、各位家人。"],
    ["B", "Nine years ago, I arrived at Brisbane airport with two suitcases, very little English, and a lot of hope.", "九年前，我带着两个箱子、很少的英语和满满的希望，到了布里斯班机场。"],
    ["B", "The first few years were hard. I worked night shifts in a factory and studied English during the day.", "头几年很难。我在工厂上夜班，白天学英语。"],
    ["B", "But at every step, someone helped me. A neighbour who showed me how the buses worked. A TAFE teacher who never gave up on me.", "但每一步都有人帮我。一位教我坐公交的邻居，一位从没放弃我的 TAFE 老师。"],
    ["B", "Today, I'm a qualified electrician, and my children are growing up here, as Australians.", "今天，我是一名持证电工，我的孩子们作为澳洲人在这里长大。"],
    ["B", "Becoming a citizen doesn't mean forgetting where we came from. It means adding something new to who we are.", "成为公民不意味着忘记我们从哪里来，而是让我们的身份多了新的一部分。"],
    ["B", "Today we made a pledge to respect this country's laws and its people. I'd like to add one more promise: to help the next person who arrives, the way others helped me.", "今天我们宣誓尊重这个国家的法律和人民。我想再加一个承诺：像别人帮助我一样，去帮助下一个到来的人。"],
    ["B", "Thank you, and congratulations to everyone here today.", "谢谢大家，祝贺今天在场的每一个人。"],
    ["A", "Thank you, Mr Zhao. Please welcome our newest Australians.", "谢谢赵先生。让我们欢迎最新的澳洲公民。"]
  ], quiz: [
    ["正式场合的开头。", "I'd like to invite Mr Zhao.", ["Thank you, Mayor. Distinguished guests, fellow new citizens, and families.", "Hi guys!", "Hello, thanks."], 0, "Distinguished guests 尊敬的嘉宾，正式用语。"],
    ["用画面感描述过去。", "(讲移民经历)", ["I arrived with two suitcases, very little English, and a lot of hope.", "I came nine years ago.", "Life was hard."], 0, "三个并列的具体事物，很有画面感。"],
    ["表达对身份的看法。", "(演讲中段)", ["Becoming a citizen doesn't mean forgetting where we came from.", "Now I am Australian, not Chinese.", "Citizen is good."], 0, "平衡、包容的表达。"],
    ["结尾加一个承诺。", "(结尾)", ["I'd like to add one more promise: to help the next person who arrives.", "That's all, thanks.", "I'm happy."], 0, "呼应前面“有人帮我”的故事。"]
  ], keys: [
    ["Distinguished guests", "尊敬的各位嘉宾", ""],
    ["with very little English and a lot of hope", "带着很少的英语和满满的希望", ""],
    ["someone who never gave up on me", "一个从没放弃我的人", "give up on someone 放弃某人。"],
    ["It doesn't mean forgetting where we came from.", "这不意味着忘记我们从哪里来", ""],
    ["Congratulations to everyone here today.", "祝贺今天在场的每一个人", ""]
  ]},
  // ---------------- u31 社区会议发言
  { u: "u31", tier: 2, title: "向议员反映路口安全问题", scene: "你家附近学校门口的路口很危险，你预约了和地方议员见面，要说明问题、提供证据并提出要求。", roles: { A: "议员", B: "你" }, lines: [
    ["A", "Thanks for coming in. What would you like to discuss?", "谢谢你过来。想谈什么？"],
    ["B", "Thanks for seeing me. I'm here about the intersection of Mains Road and Beenleigh Road, right outside the primary school.", "谢谢你见我。我想谈 Mains 路和 Beenleigh 路的路口，就在小学门口。"],
    ["B", "Cars often speed through during school pick-up, and there's no crossing supervisor.", "放学接孩子的时候车经常超速冲过，也没有交通协管员。"],
    ["A", "Have there been any accidents?", "发生过事故吗？"],
    ["B", "Two near misses that I've seen this term. And parents have collected a petition with three hundred and twenty signatures.", "这学期我亲眼见过两次险些撞到人。家长们还收集了 320 个签名的请愿书。"],
    ["A", "That's significant. What are you asking for?", "这很有分量。你们的诉求是什么？"],
    ["B", "Ideally, a forty kilometre school zone with flashing lights, and a supervised crossing in the afternoons.", "理想情况是设 40 公里限速的学校区和闪灯，再加下午有人看守的人行横道。"],
    ["A", "Speed zones are a state matter, but I can raise it with Transport and Main Roads, and the council can look at the crossing.", "限速区归州政府管，但我可以向交通和道路部门反映，市政府可以研究人行横道。"],
    ["B", "Thank you. Could you let us know what they say, and roughly when?", "谢谢。能告诉我们他们的回复，大概什么时候？"],
    ["A", "I'll write to them this week and update you within a month.", "我这周就写信，一个月内给你答复。"]
  ], quiz: [
    ["开门见山说明来意。", "What would you like to discuss?", ["I'm here about the intersection right outside the primary school.", "Road is dangerous.", "Cars bad."], 0, "I'm here about… 说明来意。"],
    ["议员问有没有事故，你给证据。", "Have there been any accidents?", ["Two near misses this term, and a petition with 320 signatures.", "Not yet, but maybe.", "Many cars."], 0, "near miss 险些发生的事故；请愿书是有力支持。"],
    ["提出具体诉求。", "What are you asking for?", ["A forty kilometre school zone with flashing lights, and a supervised crossing.", "Make it safe.", "Do something."], 0, "具体诉求更容易推动。"],
    ["确认跟进。", "I can raise it with Transport and Main Roads.", ["Could you let us know what they say, and roughly when?", "OK thanks.", "Hurry."], 0, "问清跟进的时间。"]
  ], keys: [
    ["Thanks for seeing me.", "谢谢你见我", ""],
    ["I'm here about…", "我来是想谈……", ""],
    ["two near misses", "两次险些撞到人", "near miss 险些发生的事故。"],
    ["a petition with 320 signatures", "320 个签名的请愿书", ""],
    ["What are you asking for?", "你们的诉求是什么？", ""]
  ]},
  { u: "u31", tier: 3, title: "反对开发项目的社区听证会发言", scene: "市政府召开公开听证会，讨论在你家附近公园旁建一座 8 层公寓楼。你作为居民代表发言 3 分钟，表达有理有据的反对意见。", roles: { A: "主持人", B: "你" }, lines: [
    ["A", "Our next speaker is Ms Huang, representing the Greenfield Residents' Group. You have three minutes.", "下一位发言人是代表 Greenfield 居民团体的黄女士，您有三分钟。"],
    ["B", "Thank you, Chair. I want to start by saying we're not against development. Our area needs more housing.", "谢谢主席。我想先说明，我们并不反对开发，我们的社区需要更多住房。"],
    ["B", "However, we believe this particular proposal is the wrong size for the wrong location.", "但是，我们认为这个具体方案在这个位置规模不对。"],
    ["B", "First, the local plan sets a maximum height of four storeys. This proposal is eight, double the limit.", "第一，本地规划的最高限制是四层。这个方案是八层，超了一倍。"],
    ["B", "Second, it adds a hundred and twenty units but only ninety parking spaces, on a street that's already full every weekend.", "第二，它增加 120 套公寓，但只有 90 个车位，而这条街每个周末已经停满了。"],
    ["B", "Third, the building would shade the children's playground for most of the afternoon in winter, according to the developer's own shadow diagrams.", "第三，根据开发商自己的日照图，这栋楼冬天大部分下午都会遮住儿童游乐场。"],
    ["A", "One minute remaining.", "还剩一分钟。"],
    ["B", "So we're asking council to refuse the application in its current form, and to invite the developer to submit a revised plan within the four-storey limit.", "所以我们请求市政府驳回目前的申请，并请开发商在四层限高内提交修改方案。"],
    ["B", "We'd welcome the chance to work with them on a design that suits the neighbourhood. Thank you.", "我们欢迎有机会和他们一起设计一个适合社区的方案。谢谢。"],
    ["A", "Thank you, Ms Huang. Councillors, any questions?", "谢谢黄女士。各位议员有问题吗？"],
    ["A", "Do you accept that a four-storey building may not be financially viable?", "你承认四层楼在经济上可能不可行吗？"],
    ["B", "That's for the developer to show. But the rules were set after community consultation, and they should apply to everyone.", "那需要开发商来证明。但这些规定是经过社区咨询制定的，应该对所有人适用。"]
  ], quiz: [
    ["开头先表明你不是一味反对。", "You have three minutes.", ["I want to start by saying we're not against development. Our area needs more housing.", "We hate this building!", "No building here."], 0, "先表明合理立场，听众更愿意听下去。"],
    ["用规划依据论证。", "(第一点)", ["The local plan sets a maximum of four storeys. This proposal is eight.", "Eight is too tall.", "It's ugly."], 0, "引用规定 + 对比数字。"],
    ["用对方的资料支持你的观点。", "(第三点)", ["According to the developer's own shadow diagrams, it would shade the playground.", "I think it will be dark.", "Kids will be sad."], 0, "引用对方资料最有说服力。"],
    ["议员追问，你冷静回应。", "Do you accept a four-storey building may not be viable?", ["That's for the developer to show. But the rules should apply to everyone.", "I don't care about money.", "Yes, but no."], 0, "把举证责任交还给对方，再回到原则。"]
  ], keys: [
    ["We're not against development.", "我们并不反对开发", ""],
    ["the wrong size for the wrong location", "在这个位置规模不对", ""],
    ["double the limit", "超了一倍", ""],
    ["according to the developer's own…", "根据开发商自己的……", ""],
    ["refuse the application in its current form", "驳回目前形式的申请", ""]
  ]},
  // ---------------- u32 深度话题讨论
  { u: "u32", tier: 2, title: "聊孩子玩手机的时间", scene: "朋友聚会时，几个家长聊到孩子玩手机太多。你分享自己的看法和家里的做法。", roles: { A: "朋友 Jess", B: "你" }, lines: [
    ["A", "I'm at my wits' end. My daughter's on her phone the minute she gets home.", "我真是没办法了。我女儿一回家就玩手机。"],
    ["B", "I know the feeling. We had the same problem last year.", "我懂这种感觉，我们去年也是这样。"],
    ["A", "What did you do? Did you just take it off them?", "你怎么做的？直接没收了吗？"],
    ["B", "We tried that, but it caused a lot of fights. In the end, we sat down together and agreed on some rules.", "我们试过，但引起很多争吵。最后我们一起坐下来商量了一些规则。"],
    ["B", "No phones at dinner, and all phones charge in the kitchen overnight, including ours.", "吃饭时不用手机，晚上所有手机都在厨房充电，包括我们大人的。"],
    ["A", "Including yours? That's brave.", "包括你们的？很有勇气。"],
    ["B", "It was hard at first. But I think kids copy what we do, not what we say.", "一开始很难。但我觉得孩子学的是我们做什么，而不是我们说什么。"],
    ["A", "That's true. Does it actually work?", "确实。真的有用吗？"],
    ["B", "Mostly. They still use their phones a lot, but they sleep better, and we talk more at dinner.", "大部分有用。他们还是用很多手机，但睡得更好了，吃饭时我们也聊得更多了。"]
  ], quiz: [
    ["表示理解朋友的烦恼。", "I'm at my wits' end.", ["I know the feeling. We had the same problem last year.", "Your problem.", "Take the phone."], 0, "I know the feeling 我懂这种感觉。"],
    ["at my wits' end 的意思是？", "I'm at my wits' end.", ["实在没办法了", "我很聪明", "我快下班了"], 0, "wits' end 智穷计尽。"],
    ["分享你的做法。", "What did you do?", ["We sat down together and agreed on some rules.", "We are strict.", "Nothing."], 0, "agree on 商定。"],
    ["说出你的观点。", "Including yours? That's brave.", ["I think kids copy what we do, not what we say.", "Yes, I'm brave.", "Because I want."], 0, "简短有力的观点句。"]
  ], keys: [
    ["I'm at my wits' end.", "我实在没办法了", ""],
    ["I know the feeling.", "我懂这种感觉", ""],
    ["We agreed on some rules.", "我们商量了一些规则", ""],
    ["Kids copy what we do, not what we say.", "孩子学的是我们做什么，而不是说什么", ""],
    ["Mostly.", "大部分有用／大体上", ""]
  ]},
  { u: "u32", tier: 3, title: "讨论人工智能会不会抢工作", scene: "朋友聚会上大家聊 AI 会不会取代工作，有人很悲观。你要表达平衡的看法、举例，并回应不同意见。", roles: { A: "朋友 Tom", B: "你" }, lines: [
    ["A", "Honestly, in ten years AI will have taken half our jobs. Nobody's safe.", "说真的，十年后 AI 会抢走我们一半的工作，谁都不安全。"],
    ["B", "I think some jobs will definitely change, but I'm not sure it's that dramatic.", "我觉得有些工作肯定会变，但不确定会那么夸张。"],
    ["A", "Come on, it can already write emails and answer phones.", "得了吧，它已经能写邮件、接电话了。"],
    ["B", "True. But look at what happened with self-checkouts. Supermarkets still need staff, they just do different things now.", "没错。但看看自助结账机，超市还是需要员工，只是做不同的事了。"],
    ["A", "So you're saying nothing to worry about?", "所以你是说没什么好担心的？"],
    ["B", "Not exactly. I think people in routine office jobs should be thinking about new skills now. The risk is real for them.", "不完全是。我觉得做重复性办公室工作的人现在就该考虑学新技能，他们的风险是真的。"],
    ["B", "On the other hand, jobs that involve care, hands-on skills or trust, like nurses or electricians, are much harder to replace.", "另一方面，需要照护、动手技能或信任的工作，比如护士、电工，就难取代得多。"],
    ["A", "Maybe. But what about our kids? What should they study?", "也许吧。那我们的孩子呢？他们该学什么？"],
    ["B", "Honestly, I don't think anyone knows. I'd say things like communication and problem-solving will matter whatever happens.", "说实话我觉得没人知道。我会说沟通和解决问题的能力，无论怎样都重要。"],
    ["A", "Fair enough. You're more optimistic than me.", "有道理。你比我乐观。"],
    ["B", "Cautiously optimistic. Ask me again in ten years!", "谨慎乐观吧。十年后再问我！"]
  ], quiz: [
    ["对方说法很极端，你温和地不同意。", "AI will have taken half our jobs.", ["I think some jobs will change, but I'm not sure it's that dramatic.", "You're totally wrong.", "Yes, we are finished."], 0, "部分同意 + 表达怀疑。"],
    ["举一个熟悉的例子。", "It can already answer phones.", ["Look at self-checkouts. Supermarkets still need staff, they just do different things.", "Phones are old.", "AI is stupid."], 0, "用大家熟悉的例子说明观点。"],
    ["对方误解了你。", "So you're saying nothing to worry about?", ["Not exactly. I think the risk is real for routine office jobs.", "Yes.", "I didn't say that!"], 0, "Not exactly 不完全是，礼貌纠正误解。"],
    ["不确定时也能表达观点。", "What should our kids study?", ["Honestly, I don't think anyone knows. But communication will matter whatever happens.", "Computer.", "I don't know."], 0, "承认不确定 + 给出你的判断。"]
  ], keys: [
    ["I'm not sure it's that dramatic.", "不确定会那么夸张", ""],
    ["Look at what happened with…", "看看……的情况", "举例常用。"],
    ["Not exactly.", "不完全是", ""],
    ["On the other hand, …", "另一方面……", ""],
    ["cautiously optimistic", "谨慎乐观", ""]
  ]}
]);
})(window);
