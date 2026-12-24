/* OzTalk 生活小知识卡：用户从短视频里看到的实用知识点，按澳洲英语重新整理成练习。
   只用知识点，不用原视频的图片、人物和商标；例句和说明都是原创。
   格式同 LIB.tafe：英文|音标|中文|例句|例句中文|用法说明；drill：[题目, 选项, 正确选项序号, 解析] */
(function (G) {
var LIB = G.LIB;
LIB.cards = [
  { id: "k-power", kind: "word", name: "家里的电器用品", icon: "🔌", sub: "power point、power board、adaptor…",
    tip: "网上很多图用的是美式说法：outlet、power strip、extension cord。\n澳洲的说法：墙上插座叫 power point，多孔排插叫 power board，延长线叫 extension lead（extension cord 也有人说）。\n澳洲的插座每个都带开关：插好插头还要按下开关才通电；拔插头前先关掉——switch it off at the wall。\n家里电路出问题要找持证电工（licensed electrician，口语叫 sparky），自己接线在澳洲是违法的。",
    drill: [
      ["澳洲人说墙上的插座，最常用哪个词？", ["power point", "outlet", "plug"], 0, "美式说 outlet；澳洲说 power point。plug 是插头。"],
      ["多孔的排插，澳洲叫什么？", ["power board", "power point", "switchboard"], 0, "美式叫 power strip。switchboard 是家里的电箱。"],
      ["“Switch it off at the wall.” 是什么意思？", ["把墙上插座的开关关掉", "把墙拆掉", "把房间的灯关掉"], 0, "澳洲每个插座都有独立开关。"],
      ["漏电保护开关跳闸了，怎么说？", ["The safety switch tripped.", "The safety switch fell down.", "The safety switch was broken up."], 0, "trip 在这里是“跳闸”。"],
      ["从中国带来的电器，在澳洲一般需要什么？", ["an adaptor", "a new power point", "a safety switch"], 0, "澳洲 230V，和中国 220V 相近，多数电器只要转换插头。"]
    ], items: [
      "power point|ˈpaʊə pɔɪnt|（墙上的）插座|Is there a power point near the bed?|床边有插座吗？|澳洲说法。美式说 outlet，英式说 socket。",
      "plug|plʌɡ|插头|This plug won't fit an Australian power point.|这个插头插不进澳洲的插座。|动词 plug in 插上，unplug 拔掉。澳洲插头是两只斜扁脚（八字形）。",
      "switch|swɪtʃ|开关|Turn the switch off at the wall before you unplug it.|拔插头前先把墙上的开关关掉。|switch on 打开，switch off 关掉。",
      "power board|ˈpaʊə bɔːd|排插，多孔插座|Don't plug a heater into a power board.|别把取暖器插在排插上。|美式叫 power strip。大功率电器最好直接插墙上插座。",
      "extension lead|ɪkˈstenʃən liːd|延长线|We need an extension lead for the outdoor lights.|户外的灯需要一根延长线。|美式叫 extension cord，澳洲两种都有人说。",
      "light bulb|ˈlaɪt bʌlb|灯泡|The light bulb in the kitchen has blown.|厨房的灯泡坏了。|灯泡烧坏了说 has blown。换成 LED 灯泡更省电。",
      "light fitting|ˈlaɪt ˌfɪtɪŋ|灯座，灯具|The light fitting in the hallway is loose.|走廊的灯座松了。|灯座也叫 lamp holder。在澳洲 socket 多指墙上插座，说灯座用 light fitting 更清楚。",
      "cable|ˈkeɪbəl|电线，数据线|That cable is damaged, so don't use it.|那根电线坏了，别再用了。|充电线也可以叫 charging cable。",
      "charger|ˈtʃɑːdʒə|充电器|Can I borrow your phone charger?|能借一下你的手机充电器吗？|动词 charge 充电：My phone needs charging.",
      "adaptor|əˈdæptə|转换插头|You'll need an adaptor for your appliances from China.|从中国带来的电器要用转换插头。|也拼作 adapter。旅行用的叫 travel adaptor。",
      "safety switch|ˈseɪfti swɪtʃ|漏电保护开关|The safety switch tripped and the power went off.|漏电保护跳闸了，家里停电了。|在电箱（switchboard）里。跳闸用 trip，复位用 reset。",
      "electrician|ˌɪlekˈtrɪʃən|电工|Only a licensed electrician can do electrical work.|只有持证电工才能做电工活。|口语叫 sparky。租房时电路坏了要找房东或中介安排。"
    ]},
  { id: "k-phrases", kind: "chunk", name: "天天用的口头禅", icon: "💬", sub: "Here you go、Sounds good…",
    tip: "这几句短、用得多，最适合整句记。\nHere you go：递东西给别人时说。\nGive me a second：请对方稍等。\nI'm on my way：我在路上了。\nSounds good：别人提建议时答应，意思是“好啊、可以”，不是“声音好听”。\n澳洲人还常说 Too easy（没问题）和 No worries（没事、不客气）。",
    drill: [
      ["朋友约你周六下午喝咖啡，你想答应，最自然的回答是？", ["Sounds good.", "Sound good.", "It sounds well."], 0, "Sounds good = 好啊。"],
      ["把会员卡递给收银员时说？", ["Here you go.", "Here are you.", "Give you."], 0, "Here you go 是递东西时最常用的一句。"],
      ["对方在等你找东西，你想说“稍等一下”？", ["Give me a second.", "Give me two seconds of time.", "Wait me."], 0, "也可以说 Just a sec 或 Hang on a sec。"],
      ["朋友发消息问你到哪了，你刚出门？", ["I'm on my way.", "I'm on the way of you.", "I'm in my way."], 0, "in my way 是“挡我的路”，别说错。"]
    ], items: [
      "Here you go.|ˌhɪə juː ˈɡəʊ|给你。|Here you go, one flat white.|给您，一杯馥芮白。|递东西时说。澳洲人也常说 There you go。",
      "Give me a second.|ˌɡɪv mi ə ˈsekənd|稍等一下。|Give me a second, I'll just find my card.|稍等一下，我找一下卡。|更随意的说法：Just a sec、Hang on a sec。",
      "I'm on my way.|aɪm ˌɒn maɪ ˈweɪ|我在路上了。|I'm on my way, I'll be there in ten minutes.|我在路上了，十分钟到。|发消息常写 On my way。别和 in my way（挡着我）弄混。",
      "Sounds good.|ˌsaʊndz ˈɡʊd|好啊，可以。|“How about Saturday arvo?” “Sounds good.”|“周六下午怎么样？”“好啊。”|答应别人的提议。也说 Sounds good to me。",
      "Too easy.|ˌtuː ˈiːzi|没问题，小事一桩。|“Can you drop this off on your way?” “Too easy.”|“你顺路帮我送一下这个？”“没问题。”|澳洲特色说法，答应别人的请求。",
      "Hang on a sec.|ˌhæŋ ɒn ə ˈsek|等一下。|Hang on a sec, I'm just on the phone.|等一下，我在打电话。|sec 是 second 的缩写，非常口语。"
    ]},
  { id: "k-numbers", kind: "chunk", name: "报号码：连续相同的数字", icon: "🔢", sub: "double eight、triple zero…",
    tip: "报电话、密码、门牌号时，澳洲人一个一个数字地读。\n两个相同：double，如 88 读 double eight。\n三个相同：triple，如澳洲的急救电话 000 读 triple zero。\n四个及以上：最常见的是两个两个地读，88888888 读成 double eight, double eight, double eight, double eight；也可以直接说“个数 + 数字的复数”：eight eights、six sixes。quadruple（四个）听得懂，但日常很少用。\n0 在号码里多读 oh，也可以读 zero。手机号按 4-3-3 分组读：0412 345 678。\n听不清就请对方复述：Could you read that back to me?",
    drill: [
      ["Wi-Fi 密码是 88888888，怎么说最清楚？", ["double eight, double eight, double eight, double eight", "eighty-eight million eight hundred…", "eight eight eight eight eight eight eight eight"], 0, "两个两个地读最不容易听错；也可以说 eight eights。"],
      ["澳洲的急救电话 000 怎么读？", ["triple zero", "zero zero zero", "three zeros"], 0, "报警、救护车、消防都打 000，读 triple zero。"],
      ["手机号 0412 开头，最常见的读法？", ["oh-four-one-two", "zero-four-twelve", "four hundred and twelve"], 0, "号码一位一位读，0 多读 oh。"],
      ["“six sixes” 是什么号码？", ["666666", "66", "6666"], 0, "个数 + 数字复数：six sixes = 6 个 6。"],
      ["别人报完号码，你想让对方确认一遍？", ["Could you read that back to me?", "Could you read me back?", "Again number?"], 0, "read back = 复述一遍。"]
    ], items: [
      "double eight|ˌdʌbəl ˈeɪt|88（两个 8）|My number ends in double eight.|我的号码最后是两个 8。|两个相同数字说 double。",
      "triple zero|ˌtrɪpəl ˈzɪərəʊ|000（澳洲急救电话）|In an emergency, call triple zero.|紧急情况打 000。|三个相同数字说 triple。",
      "The password is double eight, double eight, double eight, double eight.||密码是 8 个 8。|The Wi-Fi password is double eight, double eight, double eight, double eight.|Wi-Fi 密码是 8 个 8。|四个以上相同数字，两个两个地读。",
      "eight eights|ˌeɪt ˈeɪts|8 个 8|The password is just eight eights.|密码就是 8 个 8。|个数 + 数字复数，如 six sixes（6 个 6）。",
      "oh|əʊ|0（读号码时）|My postcode is four-oh-one-oh.|我的邮编是 4010。|号码里的 0 多读 oh，也可以读 zero。",
      "My mobile is oh-four-one-two, three-four-five, six-seven-eight.||我的手机号是 0412 345 678。|My mobile is oh-four-one-two, three-four-five, six-seven-eight.|我的手机号是 0412 345 678。|澳洲手机号 10 位，按 4-3-3 分组读。",
      "Could you read that back to me?||能给我复述一遍吗？|Could you read that back to me, please?|能麻烦您复述一遍吗？|记完号码后用来确认。",
      "Is that double six or triple six?||是两个 6 还是三个 6？|Sorry, is that double six or triple six?|不好意思，是两个 6 还是三个 6？|没听清时用来确认。"
    ]}
  ,{ id: "k-confuse", kind: "chunk", name: "易混词：talk to / talk with，wear / put on", icon: "⚖️", sub: "侧重不同，用法对比",
    tip: "talk to 和 talk with 都能表示“和某人谈话”，只是侧重不同：\ntalk to 侧重“对某人说”，可以是一方在说，也可以是普通聊天。I'm talking to you!（我在跟你说话！）I talked to my neighbour yesterday.（昨天我和邻居聊了聊。）\ntalk with 侧重“你来我往地交流、商量”，美式用得更多。I need to talk with my wife before I decide.\n在澳洲，日常聊天、打电话说 talk to 或 speak to 最常见。\n\nwear 和 put on：\nwear 是状态，“穿着、戴着”：It's cold. I'm wearing a coat.\nput on 是动作，“穿上、戴上”：It's cold. Put on your coat.\n反义动作是 take off（脱下）。戴眼镜、戴帽子、戴手表、涂防晒都用这两个词：wear a hat / put on sunscreen。",
    drill: [
      ["孩子不理你，你生气地说：“我在跟你说话！”", ["I'm talking to you!", "I'm talking with you!", "I'm talking you!"], 0, "一方对另一方说，用 talk to。"],
      ["做决定前要和家人商量一下，哪句最贴切？", ["I need to talk with my family first.", "I need to talk my family first.", "I need to wear my family first."], 0, "talk with 侧重双方商量；说 talk to my family 也可以。"],
      ["外面很冷，你提醒孩子：“把外套穿上。”", ["Put on your coat.", "Wear on your coat.", "Put your coat on you."], 0, "穿上的动作用 put on，也可以说 Put your coat on。"],
      ["“她今天穿着一条红裙子。”", ["She's wearing a red dress today.", "She's putting on a red dress today.", "She's dressing a red dress today."], 0, "已经穿在身上的状态用 wear。"],
      ["进门前要“脱鞋”？", ["Please take off your shoes.", "Please put off your shoes.", "Please wear off your shoes."], 0, "take off 是 put on 的反义词。"],
      ["出门前涂防晒霜，怎么说？", ["Put on some sunscreen.", "Wear on some sunscreen.", "Talk to some sunscreen."], 0, "涂、抹的动作也用 put on；Slip, slop, slap 是澳洲防晒口号。"]
    ], items: [
      "talk to|ˈtɔːk tə|对…说，和…谈|Have you talked to the landlord about the leak?|漏水的事你跟房东说了吗？|侧重“对某人说”。澳洲日常最常用。",
      "talk with|ˈtɔːk wɪð|和…交流、商量|I'd like to talk with you about the roster.|我想和你商量一下排班的事。|侧重双方你来我往，常用于商量、讨论。",
      "I'm talking to you!|aɪm ˌtɔːkɪŋ tə ˈjuː|我在跟你说话！|Hey, look at me, I'm talking to you!|嘿，看着我，我在跟你说话！|对方没在听时说，语气比较重。",
      "wear|weə|穿着，戴着（状态）|It's cold. I'm wearing a coat.|天冷，我穿着大衣。|衣服、帽子、眼镜、手表都可以 wear。",
      "put on|ˌpʊt ˈɒn|穿上，戴上（动作）|It's cold. Put on your coat before you go out.|天冷，出门前把外套穿上。|代词要放中间：Put it on，不说 put on it。",
      "take off|ˌteɪk ˈɒf|脱下，摘下|You can take off your jacket if you're hot.|热的话可以把夹克脱了。|put on 的反义词。",
      "She's wearing glasses.|ʃiːz ˌweərɪŋ ˈɡlɑːsɪz|她戴着眼镜。|She's wearing glasses in the photo.|照片里她戴着眼镜。|描述别人的样子时用 wear 的进行时。",
      "Put your hat on.|ˌpʊt jə ˈhæt ɒn|把帽子戴上。|It's sunny, put your hat on.|太阳大，把帽子戴上。|澳洲紫外线强，这句话家长天天说。"
    ]}
];
})(window);
