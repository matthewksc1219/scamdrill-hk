/* ScamDrill HK — 21 fictional scenarios. All names/companies/numbers are made up.
Each scenario: 2 steps, 3 options, one safest answer, gentle explanation. */
window.SCENARIOS = [
{id:"son-new-number",cat:"catFamily",channel:"channelMsg",level:1,mins:2,rec:true,t:{
"zh-Hant":{title:"「阿仔」換咗新號碼，急住要錢",from:"阿仔（新號碼）",
msg:"媽，我跌爛咗部電話，呢個係我新號碼。我而家喺醫院陪朋友，唔夠錢俾按金，你可唔可以即刻轉 $8,000 俾我？唔好話俾爸爸知，佢會鬧我。",
steps:[
{q:"收到呢個訊息，你第一步點做？",opts:["即刻轉錢，救人要緊","先停一停，用阿仔舊號碼打返俾佢核實","覆訊息問佢銀行戶口號碼"],ans:1,why:"新號碼自稱家人、急住要錢、仲要保密——三個警號一齊出現。用你原本知嘅舊號碼打返去，先係真核實。"},
{q:"對方話：「舊電話跌爛咗，打唔通㗎，快啲轉啦！」你點做？",opts:["咁就轉啦，唔好阻住佢","問佢我哋屋企嘅暗號，答唔出就唔轉，再打俾其他家人求證","轉一半先，睇吓點"],ans:1,why:"越催越要停。暗號同其他家人都可以幫你核實；真係家人有事，遲十分鐘核實唔會出事，轉錯錢就好難追返。"}],
flags:["新號碼自稱家人","急住要錢、催你即刻轉","叫你唔好話俾其他家人知"],
safe:"停一停，用舊號碼打返俾家人本人；問屋企暗號；唔肯定就打 18222。"},
"zh-Hans":{title:"「儿子」换了新号码，急着要钱",from:"儿子（新号码）",
msg:"妈，我摔坏了电话，这是我的新号码。我现在在医院陪朋友，不够钱付按金，你可不可以立刻转 $8,000 给我？不要告诉爸爸，他会骂我。",
steps:[
{q:"收到这个讯息，你第一步怎么做？",opts:["立刻转钱，救人要紧","先停一停，用儿子旧号码打回去核实","回复讯息问他银行账户号码"],ans:1,why:"新号码自称家人、急着要钱、还要保密——三个警号一起出现。用你原本知道的旧号码打回去，才是真核实。"},
{q:"对方说：「旧电话摔坏了，打不通的，快点转吧！」你怎么做？",opts:["那就转吧，不要阻住他","问他我们家里的暗号，答不出就不转，再打给其他家人求证","先转一半，看看怎样"],ans:1,why:"越催越要停。暗号和其他家人都可以帮你核实；真的是家人有事，迟十分钟核实不会出事，转错钱就很难追回。"}],
flags:["新号码自称家人","急着要钱、催你立刻转","叫你不要告诉其他家人"],
safe:"停一停，用旧号码打回给家人本人；问家里暗号；不肯定就打 18222。"},
"en":{title:"“Your son” has a new number and urgently needs money",from:"Son (new number)",
msg:"Mum, I broke my phone — this is my new number. I'm at the hospital with a friend and short on the deposit. Can you transfer $8,000 right now? Don't tell Dad, he'll be angry.",
steps:[
{q:"What is your first step?",opts:["Transfer at once — it sounds urgent","Pause, and call your son back on his old number to check","Reply asking for his bank account number"],ans:1,why:"A new number claiming to be family, urgent money, plus secrecy — three warning signs at once. Calling the old number you already know is real verification."},
{q:"They say: “My old phone is broken, you can't reach it. Just transfer!” What now?",opts:["Transfer then, don't hold him up","Ask for your family code word; if they can't answer, don't transfer — check with other family","Transfer half first and see"],ans:1,why:"The more they rush you, the more you pause. A code word and other family members can verify. Ten minutes of checking harms no one; money sent to a scammer is hard to recover."}],
flags:["New number claiming to be family","Urgent money, pressure to transfer now","Told not to tell other family members"],
safe:"Pause and call your family member on the old number; ask the family code word; if unsure, call 18222."}
}},
{id:"bank-sms-link",cat:"catBank",channel:"channelMsg",level:1,mins:2,rec:true,t:{
"zh-Hant":{title:"銀行短訊：戶口將被凍結",from:"「安心銀行」短訊",
msg:"你嘅戶口有異常活動，將於今日凍結。請即按連結登入核實身份：anxin-bank-verify.example（演練假連結，唔好撳）",
steps:[
{q:"你會點做？",opts:["撳連結登入，唔好俾戶口凍結","唔撳連結，自己開銀行官方 App 或者打卡背電話查","覆短訊問係咪真"],ans:1,why:"短訊入面嘅連結可以去到假網站，入咗密碼同驗證碼就俾人拎走戶口。自己開官方 App／打卡背號碼，先至安全。"},
{q:"假網站要你入一次性驗證碼，你點做？",opts:["入啦，唔入就凍結","任何人問驗證碼都唔俾，即刻離開個網站","入錯一個數字試吓"],ans:1,why:"驗證碼等於你戶口嘅鎖匙。銀行永遠唔會叫你喺連結入面入驗證碼俾佢哋——問嘅就係騙徒。"}],
flags:["用凍結戶口嚇你、催你即刻做","短訊附陌生連結","要你登入同入驗證碼"],
safe:"唔撳短訊連結；自己開官方 App 或打銀行卡背電話；唔肯定打 18222。"},
"zh-Hans":{title:"银行短讯：账户将被冻结",from:"「安心银行」短讯",
msg:"你的账户有异常活动，将于今日冻结。请即按链接登入核实身份：anxin-bank-verify.example（演练假链接，不要点）",
steps:[
{q:"你会怎么做？",opts:["点链接登入，不要让账户冻结","不点链接，自己开银行官方 App 或打卡背电话查","回复短讯问是不是真"],ans:1,why:"短讯里的链接可以去到假网站，输入密码和验证码就会被人拿走账户。自己开官方 App／打卡背号码，才安全。"},
{q:"假网站要你输入一次性验证码，你怎么做？",opts:["输入吧，不输入就冻结","任何人问验证码都不给，立刻离开网站","输入错一个数字试试"],ans:1,why:"验证码等于你账户的钥匙。银行永远不会叫你在链接里输入验证码给他们——问的就是骗徒。"}],
flags:["用冻结账户吓你、催你立刻做","短讯附陌生链接","要你登入和输入验证码"],
safe:"不点短讯链接；自己开官方 App 或打银行卡背电话；不肯定打 18222。"},
"en":{title:"Bank SMS: your account will be frozen",from:"“SafeBank” SMS",
msg:"[SafeBank] Unusual activity on your account. It will be frozen today. Tap the link to log in and verify: anxin-bank-verify.example (practice fake link — do not tap)",
steps:[
{q:"What would you do?",opts:["Tap the link and log in before it freezes","Don't tap — open the bank's official app yourself, or call the number on your card","Reply to the SMS to ask if it is real"],ans:1,why:"Links in SMS can lead to fake websites; entering your password and code hands over your account. Opening the official app yourself, or calling the number on your card, is the safe route."},
{q:"The fake site asks for your one-time code. What now?",opts:["Enter it, or the account freezes","Never give a one-time code to anyone — leave the site at once","Enter a wrong digit to test it"],ans:1,why:"A one-time code is the key to your account. Your bank never asks you to enter it through a link — anyone who does is a scammer."}],
flags:["Frightening you with a frozen account and a deadline","A strange link inside an SMS","Asking you to log in and enter a code"],
safe:"Never tap SMS links; open the official app yourself or call the number on your card; if unsure, call 18222."}
}},
{id:"fake-police",cat:"catGov",channel:"channelCall",level:2,mins:3,rec:true,t:{
"zh-Hant":{title:"自稱警員：你涉嫌洗黑錢",from:"來電（自稱警員）",
msg:"「我係重案組陳警官。你嘅身份證俾人用嚟洗黑錢，而家要你配合調查。唔好同任何人講，唔好收線，去銀行將錢轉去『安全戶口』等我哋查清。」",
steps:[
{q:"你會點做？",opts:["配合調查，唔好收線","收線。真警員唔會叫你轉錢去「安全戶口」，亦唔會唔俾你收線","問佢警員編號，記低先再轉錢"],ans:1,why:"「安全戶口」係騙局經典講法——根本冇呢樣嘢。真警員唔會電話要求轉賬，更加唔會要你保密唔准收線。"},
{q:"收線之後，你點核實？",opts:["打返對方俾嘅號碼問清楚","打 18222 查詢，或者親身去警署問","等佢再打嚟先算"],ans:1,why:"核實要用自己搵嘅官方渠道，唔好用對方俾嘅號碼——嗰個號碼都係假嘅。"}],
flags:["自稱執法人員嚇你犯法","叫你保密、唔准收線","叫你轉錢去「安全戶口」"],
safe:"即刻收線；打 18222 或親身去警署核實；緊急打 999。"},
"zh-Hans":{title:"自称警员：你涉嫌洗黑钱",from:"来电（自称警员）",
msg:"「我是重案组陈警官。你的身份证被人用来洗黑钱，现在要你配合调查。不要和任何人说，不要挂线，去银行把钱转去『安全账户』等我们查清。」",
steps:[
{q:"你会怎么做？",opts:["配合调查，不要挂线","挂线。真警员不会叫你转钱去「安全账户」，也不会不让你挂线","问他警员编号，记下再转钱"],ans:1,why:"「安全账户」是骗局经典说法——根本没有这回事。真警员不会电话要求转账，更加不会要你保密不准挂线。"},
{q:"挂线之后，你怎样核实？",opts:["打回对方给的号码问清楚","打 18222 查询，或者亲身去警署问","等他再打来再说"],ans:1,why:"核实要用自己找的官方渠道，不要用对方给的号码——那个号码也是假的。"}],
flags:["自称执法人员吓你犯法","叫你保密、不准挂线","叫你转钱去「安全账户」"],
safe:"立刻挂线；打 18222 或亲身去警署核实；紧急打 999。"},
"en":{title:"“Police officer”: you are suspected of money laundering",from:"Incoming call (claims to be police)",
msg:"“This is Inspector Chan, serious crime unit. Your ID was used for money laundering. Cooperate with our investigation. Tell no one, stay on the line, and transfer your money to a ‘safe account’ while we investigate.”",
steps:[
{q:"What would you do?",opts:["Cooperate and stay on the line","Hang up. Real police never ask you to move money to a “safe account”, nor forbid you to hang up","Ask for his warrant number, note it down, then transfer"],ans:1,why:"The “safe account” is a classic scam line — it does not exist. Real police never demand transfers by phone or insist on secrecy and staying on the line."},
{q:"After hanging up, how do you verify?",opts:["Call back the number they gave you","Call 18222, or go to a police station in person","Wait for them to call again"],ans:1,why:"Verify through official channels you find yourself — never the number they gave you, which is part of the scam."}],
flags:["Claiming to be law enforcement and accusing you of a crime","Demanding secrecy and forbidding you to hang up","Asking you to move money to a “safe account”"],
safe:"Hang up at once; call 18222 or visit a police station to verify; in an emergency call 999."}
}},
{id:"investment-group",cat:"catInvest",channel:"channelSocial",level:2,mins:3,t:{
"zh-Hant":{title:"投資群組：老師帶你穩賺",from:"社交平台投資群組",
msg:"「跟住陳老師操作，上星期群友平均賺 38%！名額剩 3 個，今日入 $50,000 去指定戶口，老師親自帶你買，保證唔會蝕。」群入面好多人貼「賺錢截圖」多謝老師。",
steps:[
{q:"你會點諗？",opts:["咁多人賺到，應該係真","保證賺錢已經係警號；截圖可以造假，群友可能全部係自己人","入少少試吓，蝕都唔多"],ans:1,why:"冇任何投資可以保證賺。群組入面嘅「群友」同截圖好可能係騙徒自己扮嘅，專登做俾你睇。"},
{q:"對方俾個投資網站你，上面顯示你「賺咗」，叫你再入多啲先可以提款。你點做？",opts:["再入，唔係就攞唔返之前嘅錢","停低，唔再入錢；打 18222 查詢，保留紀錄","叫家人一齊入，分散風險"],ans:1,why:"「再入錢先可以提款」係典型陷阱，入多多都攞唔返。停低、保留紀錄、搵官方幫手。"}],
flags:["保證賺錢、回報高得唔合理","名額有限，催你快入錢","要你入錢去私人／指定戶口"],
safe:"唔好入錢；唔肯定打 18222；投資前經持牌機構同官方渠道核實。"},
"zh-Hans":{title:"投资群组：老师带你稳赚",from:"社交平台投资群组",
msg:"「跟着陈老师操作，上星期群友平均赚 38%！名额剩 3 个，今日入 $50,000 去指定账户，老师亲自带你买，保证不会亏。」群里很多人贴「赚钱截图」多谢老师。",
steps:[
{q:"你会怎样想？",opts:["这么多人赚到，应该是真","保证赚钱已经是警号；截图可以造假，群友可能全部是自己人","入少少试试，亏也不多"],ans:1,why:"没有任何投资可以保证赚。群组里的「群友」和截图很可能是骗徒自己扮的，专门做给你看。"},
{q:"对方给你一个投资网站，上面显示你「赚了」，叫你再入多些才可以提款。你怎么做？",opts:["再入，不然拿不回之前的钱","停下，不再入钱；打 18222 查询，保留纪录","叫家人一起入，分散风险"],ans:1,why:"「再入钱才可以提款」是典型陷阱，入多少都拿不回。停下、保留纪录、找官方帮忙。"}],
flags:["保证赚钱、回报高得不合理","名额有限，催你快入钱","要你入钱去私人／指定账户"],
safe:"不要入钱；不肯定打 18222；投资前经持牌机构和官方渠道核实。"},
"en":{title:"Investment group: the “teacher” guarantees profit",from:"Social media investment group",
msg:"“Follow Teacher Chan — members averaged +38% last week! Only 3 places left. Deposit $50,000 into the designated account today and he will trade for you personally. Guaranteed no losses.” Many members post “profit screenshots” thanking him.",
steps:[
{q:"What do you make of this?",opts:["So many people profiting — it must be real","“Guaranteed profit” is already a warning sign; screenshots can be faked and members may all be the scammers themselves","Put in a little to test — small loss at worst"],ans:1,why:"No investment can guarantee profit. The “members” and screenshots in such groups are often staged by the scammers for you to see."},
{q:"They give you a trading website showing you “in profit”, but say you must deposit more before withdrawing. What now?",opts:["Deposit more, or the earlier money is lost","Stop. Deposit nothing more; call 18222 and keep records","Invite family to join and spread the risk"],ans:1,why:"“Deposit more to withdraw” is a classic trap — no amount unlocks your money. Stop, keep records, and seek official help."}],
flags:["Guaranteed profit and unrealistic returns","Limited places, pressure to deposit fast","Money goes to a private / designated account"],
safe:"Do not deposit; if unsure call 18222; verify any investment through licensed institutions and official channels."}
}},
{id:"refund-shop",cat:"catShop",channel:"channelMsg",level:1,mins:2,t:{
"zh-Hant":{title:"網購退款：客服叫你入驗證碼",from:"「購物平台客服」",
msg:"「你買嘅貨品有問題，我哋會退款俾你。請按連結填銀行資料，我哋會過數俾你；跟住會收到驗證碼，話俾我知就可以完成退款。」",
steps:[
{q:"你會點做？",opts:["按連結填資料等退款","唔按連結，自己開購物平台官方 App 查訂單同退款","填資料但唔俾驗證碼"],ans:1,why:"退款唔需要你入驗證碼俾客服。驗證碼一俾人，佢哋就可以登入你戶口轉走錢。"},
{q:"對方話：「唔俾驗證碼就退唔到款，機會得今日。」你點做？",opts:["俾啦，唔好冇咗退款","停低唔俾；經官方 App 客服核實，唔肯定打 18222","俾驗證碼但即刻改密碼"],ans:1,why:"用「今日限定」催你俾驗證碼，正係警號。真退款會經平台原路退返，唔使你俾任何碼。"}],
flags:["主動聯絡你話退款","要你按連結填銀行資料","要你講出驗證碼"],
safe:"經官方 App 查訂單；驗證碼永遠唔俾任何人；唔肯定打 18222。"},
"zh-Hans":{title:"网购退款：客服叫你输入验证码",from:"「购物平台客服」",
msg:"「你买的货品有问题，我们会退款给你。请按链接填银行资料，我们会转账给你；跟着会收到验证码，告诉我就可以完成退款。」",
steps:[
{q:"你会怎么做？",opts:["按链接填资料等退款","不按链接，自己开购物平台官方 App 查订单和退款","填资料但不给验证码"],ans:1,why:"退款不需要你输入验证码给客服。验证码一给人，他们就可以登入你的账户转走钱。"},
{q:"对方说：「不给验证码就退不到款，机会只有今日。」你怎么做？",opts:["给吧，不要没了退款","停下不给；经官方 App 客服核实，不肯定打 18222","给验证码但立刻改密码"],ans:1,why:"用「今日限定」催你给验证码，正是警号。真退款会经平台原路退回，不用你给任何码。"}],
flags:["主动联络你说退款","要你按链接填银行资料","要你讲出验证码"],
safe:"经官方 App 查订单；验证码永远不给任何人；不肯定打 18222。"},
"en":{title:"Shopping refund: “support” asks for your code",from:"“Shopping platform support”",
msg:"“There is a problem with your purchase and we will refund you. Tap the link and fill in your bank details so we can pay you. You will then receive a code — tell me the code to complete the refund.”",
steps:[
{q:"What would you do?",opts:["Tap the link and fill in the details","Don't tap — open the shopping platform's official app yourself to check the order and refund","Fill in details but withhold the code"],ans:1,why:"A refund never requires giving a one-time code to support. Once someone has your code, they can log in and move your money."},
{q:"They say: “No code, no refund — today only.” What now?",opts:["Give the code; don't lose the refund","Stop and refuse; verify via in-app support, or call 18222 if unsure","Give the code but change your password immediately"],ans:1,why:"“Today only” pressure to hand over a code is the warning sign itself. Genuine refunds return through the platform — no code needed."}],
flags:["They contacted you first about a refund","A link asking for bank details","Asking you to read out a one-time code"],
safe:"Check orders in the official app; never give one-time codes to anyone; if unsure, call 18222."}
}},
{id:"ai-video-grandson",cat:"catAI",channel:"channelVideo",level:3,mins:3,t:{
"zh-Hant":{title:"視像見到「孫仔」喊住求助",from:"視像來電（自稱孫仔）",
msg:"視像入面，個樣同把聲都好似孫仔，喊住話：「嫲嫲，我撞車撞親人，要即刻俾 $30,000 和解，唔好話俾媽咪知，求吓你而家轉俾我朋友戶口。」畫面有少少矇，佢成日避開鏡頭。",
steps:[
{q:"樣同聲都似，你點判斷？",opts:["見到個樣就一定係真","而家 AI 可以扮樣扮聲；停一停，打返孫仔平時嘅號碼核實","先轉錢，之後再問清楚"],ans:1,why:"AI 換臉同仿聲已經可以做到好似。見到個樣唔等於係本人——用平時嘅號碼打返去，先係核實。"},
{q:"你可以點樣即場試佢？",opts:["叫佢講我哋屋企暗號，或者做一個指定動作（例如用手遮住半邊面再放開）","問佢銀行戶口號碼","叫佢喊大聲啲"],ans:0,why:"暗號同指定動作，AI 即時扮唔到咁自然。答唔出、做唔到，就收線用舊號碼核實。"}],
flags:["視像畫面矇、避開鏡頭","喊住催你即刻轉錢去第三者戶口","叫你唔好話俾家人知"],
safe:"收線，用平時號碼打返俾孫仔；問屋企暗號；唔肯定打 18222。"},
"zh-Hans":{title:"视像见到「孙子」哭着求助",from:"视像来电（自称孙子）",
msg:"视像里面，样子和声音都很像孙子，哭着说：「奶奶，我撞车撞伤人，要立刻给 $30,000 和解，不要告诉妈妈，求求你现在转给我朋友账户。」画面有点模糊，他经常避开镜头。",
steps:[
{q:"样子和声音都像，你怎样判断？",opts:["见到样子就一定是真","现在 AI 可以扮样子扮声音；停一停，打回孙子平时的号码核实","先转钱，之后再问清楚"],ans:1,why:"AI 换脸和仿声已经可以做到很像。见到样子不等于本人——用平时的号码打回去，才是核实。"},
{q:"你可以怎样即场试他？",opts:["叫他讲我们家里暗号，或者做一个指定动作（例如用手遮住半边脸再放开）","问他银行账户号码","叫他哭大声一点"],ans:0,why:"暗号和指定动作，AI 即时扮不到那么自然。答不出、做不到，就挂线用旧号码核实。"}],
flags:["视像画面模糊、避开镜头","哭着催你立刻转钱去第三者账户","叫你不要告诉家人"],
safe:"挂线，用平时号码打回给孙子；问家里暗号；不肯定打 18222。"},
"en":{title:"Video call: your “grandson” crying for help",from:"Video call (claims to be your grandson)",
msg:"On video, the face and voice look and sound like your grandson, crying: “Grandma, I hit someone with my car. I need $30,000 right now to settle. Don't tell Mum — please transfer to my friend's account now.” The picture is a bit blurry and he keeps looking away from the camera.",
steps:[
{q:"The face and voice match. How do you judge?",opts:["Seeing his face means it must be real","AI can now fake faces and voices. Pause and call your grandson back on his usual number","Transfer first, ask questions later"],ans:1,why:"AI face-swap and voice cloning can look very convincing. Seeing a face does not prove identity — calling back on the usual number does."},
{q:"How can you test them on the spot?",opts:["Ask for the family code word, or a specific action (e.g. cover half the face with a hand, then move it away)","Ask for his bank account number","Ask him to cry louder"],ans:0,why:"Code words and specific actions are hard for AI to fake naturally in real time. If they cannot answer or do it, hang up and verify on the old number."}],
flags:["Blurry video, avoiding the camera","Crying and rushing you to pay a third party","Told not to tell family"],
safe:"Hang up and call your grandson on his usual number; ask the family code word; if unsure, call 18222."}
}},
{id:"delivery-fee",cat:"catDelivery",channel:"channelMsg",level:1,mins:2,t:{
 "zh-Hant":{title:"速遞短訊：俾 $12 先派件",from:"「速遞公司」短訊",
  msg:"「你嘅包裹地址唔完整，派唔到。請按連結俾 $12 重新派送費，並填信用卡資料，今日唔俾就會退回寄件人。」你最近好似冇買過嘢。",
  steps:[
   {q:"你會點做？",opts:["$12 咁少，俾啦","唔按連結；諗吓自己有冇訂貨，經官方 App／網站查","覆短訊問係咩包裹"],ans:1,why:"金額細係要你放低戒心。連結入面填信用卡資料，損失可以大過 $12 好多倍。"},
   {q:"你真係等緊包裹，點查先安全？",opts:["用短訊條連結查","自己打速遞公司官方網址／開官方 App，入運單號碼查","打短訊入面嘅電話問"],ans:1,why:"自己搵官方渠道查運單，唔好經陌生短訊嘅連結或電話。"}],
  flags:["你冇訂貨都收到派件短訊","要你按連結俾錢填信用卡","用退回包裹催你今日做"],
  safe:"唔按連結；經官方 App／網站查運單；唔肯定打 18222。"},
 "zh-Hans":{title:"速递短讯：付 $12 才派件",from:"「速递公司」短讯",
  msg:"「你的包裹地址不完整，派不到。请按链接付 $12 重新派送费，并填信用卡资料，今日不付就会退回寄件人。」你最近好像没有买过东西。",
  steps:[
   {q:"你会怎么做？",opts:["$12 这么少，付吧","不按链接；想想自己有没有订货，经官方 App／网站查","回复短讯问是什么包裹"],ans:1,why:"金额小是要你放下戒心。在链接里填信用卡资料，损失可以大过 $12 很多倍。"},
   {q:"你真的在等包裹，怎样查才安全？",opts:["用短讯的链接查","自己打速递公司官方网址／开官方 App，输入运单号码查","打短讯里的电话问"],ans:1,why:"自己找官方渠道查运单，不要经陌生短讯的链接或电话。"}],
  flags:["你没有订货也收到派件短讯","要你按链接付钱填信用卡","用退回包裹催你今日做"],
  safe:"不按链接；经官方 App／网站查运单；不肯定打 18222。"},
 "en":{title:"Delivery SMS: pay $12 or no delivery",from:"“Courier company” SMS",
  msg:"“Your parcel address is incomplete and cannot be delivered. Tap the link to pay a $12 redelivery fee and enter your card details. Pay today or it will be returned to sender.” You do not recall ordering anything recently.",
  steps:[
   {q:"What would you do?",opts:["It's only $12 — just pay","Don't tap. Think whether you ordered anything; check via the official app or website","Reply to ask what the parcel is"],ans:1,why:"A tiny amount is meant to lower your guard. Card details entered on that link can cost far more than $12."},
   {q:"You really are waiting for a parcel. How do you check safely?",opts:["Use the link in the SMS","Type the courier's official website yourself or open its official app and enter the tracking number","Call the number in the SMS"],ans:1,why:"Find the official channel yourself; never use links or numbers from a stranger's SMS."}],
  flags:["A delivery SMS when you ordered nothing","A link asking for payment and card details","“Pay today or it goes back” pressure"],
  safe:"Never tap the link; check tracking in the official app or website; if unsure, call 18222."}
}},
{id:"prize-lottery",cat:"catPrize",channel:"channelMsg",level:1,mins:2,t:{
 "zh-Hant":{title:"恭喜中獎：先俾手續費",from:"「幸運大抽獎」訊息",
  msg:"「恭喜！你抽中 $100,000 現金獎。領獎前請先俾 $1,500 手續費同稅款去指定戶口，今日唔領就作廢。」你唔記得自己參加過任何抽獎。",
  steps:[
   {q:"你會點諗？",opts:["中獎咁開心，快啲領","冇參加過又中獎，仲要先俾錢——係騙局警號","俾手續費，攞到獎金就賺返"],ans:1,why:"真獎品唔會要你先俾錢先領到。冇參加過嘅抽獎中獎，更加唔可信。"},
   {q:"對方傳嚟「得獎證書」相片，你點做？",opts:["有證書就係真，俾錢啦","相片可以造假；唔俾錢，唔肯定打 18222","問佢可唔可以扣起手續費先派獎"],ans:1,why:"證書、截圖、印章相片都可以造假。判斷唔好靠相片，要靠「先俾錢」呢個警號。"}],
  flags:["冇參加過都「中獎」","領獎前要先俾手續費","今日唔領就作廢，催你快"],
  safe:"唔俾任何費用；唔肯定打 18222。"},
 "zh-Hans":{title:"恭喜中奖：先付手续费",from:"「幸运大抽奖」讯息",
  msg:"「恭喜！你抽中 $100,000 现金奖。领奖前请先付 $1,500 手续费和税款去指定账户，今日不领就作废。」你不记得自己参加过任何抽奖。",
  steps:[
   {q:"你会怎样想？",opts:["中奖这么开心，快点领","没有参加过又中奖，还要先付钱——是骗局警号","付手续费，拿到奖金就赚回"],ans:1,why:"真奖品不会要你先付钱才领到。没有参加过的抽奖中奖，更加不可信。"},
   {q:"对方传来「得奖证书」相片，你怎么做？",opts:["有证书就是真，付钱吧","相片可以造假；不付钱，不肯定打 18222","问他可不可以扣起手续费先派奖"],ans:1,why:"证书、截图、印章相片都可以造假。判断不要靠相片，要靠「先付钱」这个警号。"}],
  flags:["没有参加过都「中奖」","领奖前要先付手续费","今日不领就作废，催你快"],
  safe:"不付任何费用；不肯定打 18222。"},
 "en":{title:"Congratulations, you won — pay a fee first",from:"“Lucky draw” message",
  msg:"“Congratulations! You won a $100,000 cash prize. Before claiming, pay a $1,500 handling fee and tax into the designated account. Claim today or the prize is void.” You do not remember entering any draw.",
  steps:[
   {q:"What do you make of this?",opts:["Winning is great — claim it fast","Winning a draw you never entered, and paying first — classic scam signs","Pay the fee; the prize more than covers it"],ans:1,why:"A real prize never requires payment before you can claim it. Winning a draw you never entered is even less believable."},
   {q:"They send a photo of a “winner's certificate”. What now?",opts:["A certificate proves it — pay","Photos can be faked. Pay nothing; if unsure, call 18222","Ask them to deduct the fee from the prize"],ans:1,why:"Certificates, screenshots and stamp photos are easy to fake. Judge by the “pay first” sign, not by pictures."}],
  flags:["“Winning” a draw you never entered","A fee demanded before claiming","“Claim today or lose it” pressure"],
  safe:"Pay no fee at all; if unsure, call 18222."}
}},
{id:"charity-donation",cat:"catPrize",channel:"channelInPerson",level:2,mins:3,t:{
 "zh-Hant":{title:"街頭籌款：即刻掃碼捐款",from:"街頭自稱慈善團體義工",
  msg:"一位「義工」喺街截住你，話為災民籌款，拎住部機叫你即刻掃碼捐 $500，仲話：「而家捐，我哋即刻俾收據你，唔好等啦，災民等緊。」你未聽過呢個團體名。",
  steps:[
   {q:"你會點做？",opts:["做善事唔好等，即刻掃碼","唔即刻捐；記低團體名，返屋企經官方渠道查證先決定","捐少少 $50 算啦"],ans:1,why:"做善事唔差在等一日核實。真慈善團體唔會催你即刻掃碼；查證後經官方渠道捐，錢先去到有需要嘅人手上。"},
   {q:"佢出示「註冊證書」同相片，你點判斷？",opts:["有證書就信得過","證件相片可以造假；仍然要自己查官方名冊同渠道","影低證書就捐"],ans:1,why:"街頭出示嘅證件好難即場分辨真假。自己查、經官方渠道捐，先至穩陣。"}],
  flags:["未聽過嘅團體名","催你即刻掃碼捐款","用災情催促，唔俾時間諗"],
  safe:"唔即場捐；記低名稱，經官方渠道查證後先捐；唔肯定打 18222。"},
 "zh-Hans":{title:"街头筹款：立刻扫码捐款",from:"街头自称慈善团体义工",
  msg:"一位「义工」在街上截住你，说为灾民筹款，拿着手机叫你立刻扫码捐 $500，还说：「现在捐，我们立刻给收据你，不要等了，灾民在等。」你未听过这个团体名。",
  steps:[
   {q:"你会怎么做？",opts:["做善事不要等，立刻扫码","不立刻捐；记下团体名，回家经官方渠道查证先决定","捐少少 $50 算了"],ans:1,why:"做善事不差等一日核实。真慈善团体不会催你立刻扫码；查证后经官方渠道捐，钱才去到有需要的人手上。"},
   {q:"他出示「注册证书」和相片，你怎样判断？",opts:["有证书就信得过","证件相片可以造假；仍然要自己查官方名册和渠道","拍下证书就捐"],ans:1,why:"街头出示的证件很难即场分辨真假。自己查、经官方渠道捐，才稳阵。"}],
  flags:["未听过的团体名","催你立刻扫码捐款","用灾情催促，不给时间想"],
  safe:"不即场捐；记下名称，经官方渠道查证后才捐；不肯定打 18222。"},
 "en":{title:"Street fundraising: scan and donate now",from:"Street “charity volunteer”",
  msg:"A “volunteer” stops you in the street collecting for disaster victims, phone in hand, urging you to scan and donate $500 at once: “Donate now and we give you a receipt immediately. Don't wait — victims are waiting.” You have never heard of this organisation.",
  steps:[
   {q:"What would you do?",opts:["Charity should not wait — scan now","Don't donate on the spot. Note the organisation's name and verify through official channels at home first","Donate just $50 then"],ans:1,why:"A good deed can wait a day for verification. Real charities do not pressure you to scan immediately; donating via official channels after checking ensures money reaches those in need."},
   {q:"They show a “registration certificate” and photos. How do you judge?",opts:["A certificate means it is trustworthy","Documents and photos can be faked; still check official registers and channels yourself","Photograph the certificate, then donate"],ans:1,why:"Documents shown on the street are hard to verify on the spot. Checking yourself and donating through official channels is the safe way."}],
  flags:["An organisation you have never heard of","Pressure to scan and donate immediately","Disaster urgency leaving no time to think"],
  safe:"Do not donate on the spot; note the name, verify, then donate via official channels; if unsure, call 18222."}
}},
{id:"parttime-job",cat:"catJob",channel:"channelSocial",level:2,mins:3,t:{
 "zh-Hant":{title:"兼職刷單：輕鬆賺佣金",from:"社交平台兼職廣告",
  msg:"「在家兼職，每日 1 小時，幫網店刷單提升銷量，佣金即日結。先墊支 $2,000 買貨，完成任務連本帶佣退返，越做越多賺。」",
  steps:[
   {q:"你會點諗？",opts:["在家賺錢幾好，試吓","要自己先墊錢嘅「兼職」係警號；刷單本身亦係造假行為","墊少少試吓先"],ans:1,why:"真工作係僱主俾錢你，唔係你先俾錢。刷單墊支係常見騙局，墊咗就攞唔返。"},
   {q:"對方先俾咗你 $50「佣金」，叫你墊 $10,000 做大任務。你點做？",opts:["佢真係有俾佣，信得過，墊啦","細額佣金係餌，唔好墊大額；停低，打 18222 查詢","同朋友夾份墊"],ans:1,why:"先俾小甜頭、再引你墊大錢，係呢類騙局嘅固定手法。停低最安全。"}],
  flags:["工作要自己先墊錢","輕鬆高佣、即日結算","任務金額越嚟越大"],
  safe:"唔墊任何錢；唔肯定打 18222。"},
 "zh-Hans":{title:"兼职刷单：轻松赚佣金",from:"社交平台兼职广告",
  msg:"「在家兼职，每日 1 小时，帮网店刷单提升销量，佣金即日结。先垫支 $2,000 买货，完成任务连本带佣退回，越做越多赚。」",
  steps:[
   {q:"你会怎样想？",opts:["在家赚钱几好，试试","要自己先垫钱的「兼职」是警号；刷单本身也是造假行为","垫少少试试先"],ans:1,why:"真工作是雇主付钱给你，不是你先付钱。刷单垫支是常见骗局，垫了就拿不回。"},
   {q:"对方先给了你 $50「佣金」，叫你垫 $10,000 做大任务。你怎么做？",opts:["他真的有给佣，信得过，垫吧","小额佣金是饵，不要垫大额；停下，打 18222 查询","和朋友合份垫"],ans:1,why:"先给小甜头、再引你垫大钱，是这类骗局的固定手法。停下最安全。"}],
  flags:["工作要自己先垫钱","轻松高佣、即日结算","任务金额越来越大"],
  safe:"不垫任何钱；不肯定打 18222。"},
 "en":{title:"Part-time “order boosting”: easy commission",from:"Social media job ad",
  msg:"“Work from home, 1 hour a day, boost online shop sales with fake orders, commission paid same day. First advance $2,000 to buy goods; after the task you get it back plus commission. The more you do, the more you earn.”",
  steps:[
   {q:"What do you make of this?",opts:["Earning from home sounds good — try it","A “job” where you pay first is a warning sign; fake orders are also dishonest","Advance a small amount to test"],ans:1,why:"In a real job the employer pays you — you never pay first. Advance-payment “order boosting” is a common scam; money advanced rarely returns."},
   {q:"They first pay you $50 “commission”, then ask you to advance $10,000 for a big task. What now?",opts:["They really paid commission, so they are trustworthy — advance it","The small commission is bait. Do not advance a large sum; stop and call 18222","Split the advance with a friend"],ans:1,why:"A small sweetener followed by a large advance is the standard pattern of this scam. Stopping is safest."}],
  flags:["You must pay money first to “work”","Easy money, high commission, same-day pay","Task amounts keep growing"],
  safe:"Advance no money at all; if unsure, call 18222."}
}},
{id:"romance-invest",cat:"catRomance",channel:"channelSocial",level:3,mins:3,t:{
 "zh-Hant":{title:"網上情人：帶你投資未來",from:"交友平台認識嘅「男友」",
  msg:"傾咗兩個月，佢好體貼，話自己喺外國做金融，成日唔方便視像。佢話：「我哋嘅未來要靠投資，我有內部消息，呢個平台穩賺，你入 $80,000，我教你操作，賺咗我哋去旅行。」",
  steps:[
   {q:"你嘅感覺同判斷點平衡？",opts:["佢咁體貼，唔會呃我","感情真唔真，同投資安唔安全係兩回事；唔視像、叫你入錢去指定平台，已經係警號","入少少，當支持佢"],ans:1,why:"騙徒會用幾個月時間建立感情，令你唔忍心懷疑。判斷投資要睇證據，唔好睇感情。"},
   {q:"你話想同家人商量，佢話：「佢哋唔明我哋，唔好講，驚喜嚟㗎。」你點做？",opts:["聽佢話，保密","叫你唔好同家人講，係好大警號；停低，同家人傾，打 18222","自己決定，唔使問人"],ans:1,why:"孤立你、唔俾你問家人意見，正係騙局需要嘅條件。講出嚟，先有人幫你睇清。"}],
  flags:["長期唔肯視像見面","感情加投資捆綁一齊","叫你唔好同家人商量"],
  safe:"唔入錢；同家人朋友傾；唔肯定打 18222。"},
 "zh-Hans":{title:"网上情人：带你投资未来",from:"交友平台认识的「男友」",
  msg:"聊了两个月，他很体贴，说自己在外国做金融，经常不方便视像。他说：「我们的未来要靠投资，我有内部消息，这个平台稳赚，你入 $80,000，我教你操作，赚了我们去旅行。」",
  steps:[
   {q:"你的感觉和判断怎样平衡？",opts:["他这么体贴，不会骗我","感情真不真，和投资安不安全是两回事；不视像、叫你入钱去指定平台，已经是警号","入少少，当支持他"],ans:1,why:"骗徒会用几个月时间建立感情，令你不忍心怀疑。判断投资要看证据，不要看感情。"},
   {q:"你说想和家人商量，他说：「他们不明白我们，不要讲，是惊喜来的。」你怎么做？",opts:["听他话，保密","叫你不要和家人讲，是很大警号；停下，和家人聊，打 18222","自己决定，不用问人"],ans:1,why:"孤立你、不让你问家人意见，正是骗局需要的条件。讲出来，才有人帮你看清。"}],
  flags:["长期不肯视像见面","感情加投资捆绑一起","叫你不要和家人商量"],
  safe:"不入钱；和家人朋友聊；不肯定打 18222。"},
 "en":{title:"Online partner: “invest in our future”",from:"“Boyfriend” met on a dating app",
  msg:"Two months of caring chats. He says he works in finance overseas and is often unable to video call. He says: “Our future depends on investing. I have inside information — this platform always profits. Put in $80,000, I'll guide you, and we'll travel on the earnings.”",
  steps:[
   {q:"How do you balance feelings and judgement?",opts:["He is so caring — he would never cheat me","Whether feelings are real and whether an investment is safe are two different things. No video calls plus money into a designated platform are warning signs","Put in a little, to support him"],ans:1,why:"Scammers invest months building affection so you feel guilty doubting them. Judge investments by evidence, not by feelings."},
   {q:"You want to discuss with family; he says: “They don't understand us. Don't tell them — it's a surprise.” What now?",opts:["Do as he says and keep it secret","Being told not to talk to family is a major warning sign. Stop, talk to family, call 18222","Decide alone; no need to ask anyone"],ans:1,why:"Isolating you from family advice is exactly the condition scams need. Speaking up lets others help you see clearly."}],
  flags:["Long-term refusal of video calls","Romance bundled with investment","Told not to discuss with family"],
  safe:"Do not deposit; talk to family and friends; if unsure, call 18222."}
}},
{id:"fake-support-app",cat:"catDelivery",channel:"channelCall",level:2,mins:3,t:{
 "zh-Hant":{title:"客服來電：下載程式「保護戶口」",from:"自稱支付平台客服來電",
  msg:"「你嘅支付戶口俾人登入咗。為咗保護你，請即刻下載我傳俾你嘅『安全程式』，開住螢幕分享，我教你點鎖戶口。唔好收線。」",
  steps:[
   {q:"你會點做？",opts:["下載程式，跟佢指示做","收線，唔下載不明程式；自己開官方 App 查戶口","下載但唔開螢幕分享"],ans:1,why:"不明程式加螢幕分享，等於俾人睇住你入密碼、甚至遙控你部電話。真客服唔會咁做。"},
   {q:"你已經下載咗，點算？",opts:["繼續跟指示，鎖咗戶口先","即刻停用／刪除程式，唔好入任何密碼；打 18222 或去銀行求助","入密碼試吓係咪真"],ans:1,why:"唔好自責，停低最重要。刪除程式、唔入資料、盡快搵官方幫手檢查。"}],
  flags:["主動來電話你戶口有事","叫你下載不明程式","叫你開螢幕分享、唔准收線"],
  safe:"收線；唔下載不明程式；自己開官方 App 查；唔肯定打 18222。"},
 "zh-Hans":{title:"客服来电：下载程式「保护账户」",from:"自称支付平台客服来电",
  msg:"「你的支付账户被人登入了。为了保护你，请立刻下载我传给你的『安全程式』，开着萤幕分享，我教你怎样锁账户。不要挂线。」",
  steps:[
   {q:"你会怎么做？",opts:["下载程式，跟他指示做","挂线，不下载不明程式；自己开官方 App 查账户","下载但不开萤幕分享"],ans:1,why:"不明程式加萤幕分享，等于给人看着你输入密码、甚至遥控你的电话。真客服不会这样做。"},
   {q:"你已经下载了，怎么办？",opts:["继续跟指示，锁了账户先","立刻停用／删除程式，不要输入任何密码；打 18222 或去银行求助","输入密码试试是不是真"],ans:1,why:"不要自责，停下最重要。删除程式、不输入资料、尽快找官方帮忙检查。"}],
  flags:["主动来电说你账户有事","叫你下载不明程式","叫你开萤幕分享、不准挂线"],
  safe:"挂线；不下载不明程式；自己开官方 App 查；不肯定打 18222。"},
 "en":{title:"Support call: install an app to “protect your account”",from:"Call claiming to be payment platform support",
  msg:"“Your payment account has been logged into by someone else. To protect you, install the ‘security app’ I am sending you right now, turn on screen sharing, and I'll show you how to lock the account. Do not hang up.”",
  steps:[
   {q:"What would you do?",opts:["Install the app and follow instructions","Hang up; install nothing unknown; check your account in the official app yourself","Install it but keep screen sharing off"],ans:1,why:"An unknown app plus screen sharing lets them watch you type passwords, or even control your phone. Real support never works this way."},
   {q:"You already installed it. What now?",opts:["Keep following instructions to lock the account first","Disable and delete the app at once; enter no passwords; call 18222 or ask your bank for help","Enter your password to test if it is real"],ans:1,why:"Do not blame yourself — stopping matters most. Delete the app, enter nothing, and get official help to check your device and accounts."}],
  flags:["Unsolicited call claiming your account is compromised","Told to install an unknown app","Told to share your screen and not hang up"],
  safe:"Hang up; install nothing unknown; check via the official app yourself; if unsure, call 18222."}
}},
{id:"health-product",cat:"catShop",channel:"channelSocial",level:2,mins:3,t:{
 "zh-Hant":{title:"神奇保健品：醫生都推薦？",from:"社交平台廣告影片",
  msg:"影片入面一位「醫生」話：「呢隻保健品三日降血壓、唔使食藥，長者必備！今日買三送三，名額有限，按連結即刻訂，貨到付款都得。」",
  steps:[
   {q:"你會點諗？",opts:["醫生講嘅，應該信","「三日見效、唔使食藥」係誇大警號；影片入面嘅人未必係真醫生","貨到付款，冇風險，訂啦"],ans:1,why:"停藥係好危險嘅事，唔可以聽廣告講。保健品廣告用假醫生、誇大療效，好常見。"},
   {q:"你對產品有興趣，點做先安全？",opts:["按連結訂，唔好錯過優惠","問自己嘅醫生或藥劑師先，唔好自行停藥","買俾家人試吓"],ans:1,why:"身體嘅事問返跟開你嘅醫護。廣告嘅「今日限定」唔值得你冒險。"}],
  flags:["誇大療效、叫人唔使食藥","假冒醫生推薦","限時優惠催你即刻買"],
  safe:"唔好自行停藥；問醫生或藥劑師；唔肯定打 18222。"},
 "zh-Hans":{title:"神奇保健品：医生都推荐？",from:"社交平台广告影片",
  msg:"影片里面一位「医生」说：「这只保健品三日降血压、不用吃药，长者必备！今日买三送三，名额有限，按链接立刻订，货到付款都得。」",
  steps:[
   {q:"你会怎样想？",opts:["医生讲的，应该信","「三日见效、不用吃药」是夸大警号；影片里的人未必是真医生","货到付款，没有风险，订吧"],ans:1,why:"停药是好危险的事，不可以听广告讲。保健品广告用假医生、夸大疗效，好常见。"},
   {q:"你对产品有兴趣，怎样做才安全？",opts:["按链接订，不要错过优惠","问自己的医生或药剂师先，不要自行停药","买给家人试试"],ans:1,why:"身体的事问回跟开你的医护。广告的「今日限定」不值得你冒险。"}],
  flags:["夸大疗效、叫人不用吃药","假冒医生推荐","限时优惠催你立刻买"],
  safe:"不要自行停药；问医生或药剂师；不肯定打 18222。"},
 "en":{title:"Miracle supplement: “doctors recommend it”?",from:"Social media ad video",
  msg:"In the video a “doctor” says: “This supplement lowers blood pressure in three days — no more medication. Essential for older adults! Buy three get three free today only, limited stock. Tap the link to order; cash on delivery available.”",
  steps:[
   {q:"What do you make of this?",opts:["A doctor said it, so it should be trusted","“Works in three days, stop your medication” is an exaggerated-claim warning sign; the person may not be a real doctor","Cash on delivery means no risk — order it"],ans:1,why:"Stopping medication is dangerous and must never follow an advert. Fake doctors and exaggerated claims are common in supplement ads."},
   {q:"You are interested in the product. What is the safe step?",opts:["Order via the link before the offer ends","Ask your own doctor or pharmacist first; never stop medication on your own","Buy it for family to try"],ans:1,why:"For your health, ask the professionals who know you. A “today only” advert is not worth the risk."}],
  flags:["Exaggerated effects, telling people to stop medication","A possibly fake doctor endorsing it","Limited-time pressure to buy now"],
  safe:"Never stop medication on your own; ask your doctor or pharmacist; if unsure, call 18222."}
}},
{id:"utility-bill",cat:"catGov",channel:"channelMsg",level:1,mins:2,t:{
 "zh-Hant":{title:"水電費短訊：今日唔俾就停供",from:"「電力公司」短訊",
  msg:"「你嘅電費賬單逾期，今日下午將會停電。請即按連結繳費，避免停供。」你記得自己一向用自動轉賬。",
  steps:[
   {q:"你會點做？",opts:["按連結俾錢，唔好停電","唔按連結；自己開電力公司官方 App／打賬單上面嘅電話查","覆短訊問賬單號碼"],ans:1,why:"用停供嚇你即刻按連結俾錢，係常見手法。你一向自動轉賬，更加要先查清楚。"},
   {q:"查完發現賬單正常，短訊係假。你點做？",opts:["刪除短訊，唔好覆；提醒家人呢種手法","覆短訊鬧佢","轉發短訊俾朋友，叫佢哋小心（連連結）"],ans:0,why:"唔好同騙徒對話，亦唔好轉發附連結嘅假短訊，費事有人誤撳。口頭提醒家人就夠。"}],
  flags:["用停電停水嚇你","短訊附繳費連結","同你一向繳費方式唔吻合"],
  safe:"經官方 App／賬單電話查；唔按短訊連結；唔肯定打 18222。"},
 "zh-Hans":{title:"水电费短讯：今日不付就停供",from:"「电力公司」短讯",
  msg:"「你的电费账单逾期，今日下午将会停电。请即按链接缴费，避免停供。」你记得自己一向用自动转账。",
  steps:[
   {q:"你会怎么做？",opts:["按链接付钱，不要停电","不按链接；自己开电力公司官方 App／打账单上面的电话查","回复短讯问账单号码"],ans:1,why:"用停供吓你立刻按链接付钱，是常见手法。你一向自动转账，更加要先查清楚。"},
   {q:"查完发现账单正常，短讯是假。你怎么做？",opts:["删除短讯，不要回复；提醒家人这种手法","回复短讯骂他","转发短讯给朋友，叫他们小心（连链接）"],ans:0,why:"不要和骗徒对话，也不要转发附链接的假短讯，免得有人误点。口头提醒家人就够。"}],
  flags:["用停电停水吓你","短讯附缴费链接","和你一向缴费方式不吻合"],
  safe:"经官方 App／账单电话查；不按短讯链接；不肯定打 18222。"},
 "en":{title:"Utility SMS: pay today or be cut off",from:"“Electricity company” SMS",
  msg:"“Your electricity bill is overdue and supply will be cut this afternoon. Tap the link to pay now and avoid disconnection.” You recall you always pay by autopay.",
  steps:[
   {q:"What would you do?",opts:["Tap the link and pay — avoid a cut-off","Don't tap. Check via the utility's official app or the phone number printed on your bill","Reply asking for the bill number"],ans:1,why:"Threatening disconnection to make you tap and pay is a common trick. Since you normally use autopay, checking first matters even more."},
   {q:"Your bill is normal — the SMS was fake. What now?",opts:["Delete the SMS, don't reply, and warn family about this trick","Reply and scold them","Forward the SMS with its link to friends as a warning"],ans:0,why:"Do not engage with scammers, and never forward fake messages with live links in case someone taps by mistake. A verbal warning to family is enough."}],
  flags:["Threat of cutting off electricity or water","A payment link inside an SMS","Does not match how you normally pay"],
  safe:"Check via the official app or the number on your bill; never tap SMS payment links; if unsure, call 18222."}
}},
{id:"qr-menu",cat:"catBank",channel:"channelInPerson",level:2,mins:3,t:{
 "zh-Hant":{title:"餐廳二維碼：掃碼付款變轉賬",from:"餐廳枱面二維碼貼紙",
  msg:"你喺茶餐廳掃枱面二維碼點餐，彈出一個付款頁，要你入銀行密碼「確認訂單」，金額顯示 $1,800，但你只係叫咗個 $58 嘅餐。貼紙邊緣好似俾人貼過另一張上去。",
  steps:[
   {q:"你會點做？",opts:["入密碼確認，唔好阻住後面啲人","停低，唔入密碼；金額唔啱就唔好俾，叫職員嚟睇","俾咗先，再同餐廳追返"],ans:1,why:"金額唔啱就係警號。二維碼貼紙可以俾人換走，掃去假付款頁。入密碼前，停一停睇金額同收款人。"},
   {q:"職員話二維碼可能俾人換咗，你點俾錢先安全？",opts:["繼續掃同一個碼","去收銀處用平時方法俾，睇清金額先確認","用現金都唔俾，食霸王餐"],ans:1,why:"去收銀處、睇清金額同收款人名稱，先至確認付款。唔好因為尷尬就照俾。"}],
  flags:["付款金額同消費唔吻合","二維碼貼紙有被覆貼痕跡","要你入銀行密碼「確認訂單」"],
  safe:"付款前睇清金額同收款人；唔啱就停，搵職員；唔肯定打 18222。"},
 "zh-Hans":{title:"餐厅二维码：扫码付款变转账",from:"餐厅桌面二维码贴纸",
  msg:"你在茶餐厅扫桌面二维码点餐，弹出一个付款页，要你输入银行密码「确认订单」，金额显示 $1,800，但你只是叫了一个 $58 的餐。贴纸边缘好像被人贴过另一张上去。",
  steps:[
   {q:"你会怎么做？",opts:["输入密码确认，不要阻住后面的人","停下，不输入密码；金额不对就不要付，叫职员来看","先付了，再和餐厅追回"],ans:1,why:"金额不对就是警号。二维码贴纸可以被人换走，扫去假付款页。输入密码前，停一停看金额和收款人。"},
   {q:"职员说二维码可能被人换了，你怎样付钱才安全？",opts:["继续扫同一个码","去收银处用平时方法付，看清金额先确认","用现金都不付，吃霸王餐"],ans:1,why:"去收银处、看清金额和收款人名称，才确认付款。不要因为尴尬就照付。"}],
  flags:["付款金额和消费不吻合","二维码贴纸有被覆贴痕迹","要你输入银行密码「确认订单」"],
  safe:"付款前看清金额和收款人；不对就停，找职员；不肯定打 18222。"},
 "en":{title:"Restaurant QR code: payment turns into a transfer",from:"QR sticker on a restaurant table",
  msg:"You scan the table QR code to order. A payment page appears asking for your bank password to “confirm the order”. The amount shows $1,800, but your meal costs $58. The sticker looks like another one has been pasted over it.",
  steps:[
   {q:"What would you do?",opts:["Enter the password so you don't hold up the queue","Stop — enter nothing. If the amount is wrong, don't pay; ask staff to look","Pay first, then claim it back from the restaurant"],ans:1,why:"A wrong amount is the warning sign. QR stickers can be replaced to lead to fake payment pages. Before entering any password, pause and check the amount and payee."},
   {q:"Staff say the QR code may have been replaced. How do you pay safely?",opts:["Scan the same code again","Pay at the cashier the usual way, checking the amount before confirming","Refuse to pay at all and leave"],ans:1,why:"Pay at the cashier and confirm only after checking the amount and payee name. Embarrassment is never a reason to pay a wrong amount."}],
  flags:["Payment amount does not match your purchase","QR sticker shows signs of being covered over","Asked for a bank password to “confirm an order”"],
  safe:"Check amount and payee before paying; if wrong, stop and ask staff; if unsure, call 18222."}
}},
{id:"crypto-atm",cat:"catInvest",channel:"channelInPerson",level:3,mins:3,t:{
 "zh-Hant":{title:"有人陪你去櫃員機「投資」",from:"網上認識嘅「投資顧問」",
  msg:"佢話：「而家係入市好時機，你去櫃員機㩒 $60,000 現金出嚟，入去呢部加密貨幣機，我喺電話陪住你操作，唔好同銀行職員講太多，佢哋唔明新投資。」",
  steps:[
   {q:"你會點做？",opts:["有人陪住操作，應該安全","停低。叫你㩒現金、唔好同銀行職員講，係好大警號","㩒一半試吓"],ans:1,why:"㩒現金入加密貨幣機，錢好難追返。叫你瞞住銀行職員，係因為職員好可能會提醒你呢個係騙局。"},
   {q:"銀行職員問你㩒咁多現金做乜，你點答？",opts:["照對方教咁講，話裝修用","老實講有人叫你投資，俾職員幫你睇吓係咪騙局","唔答，轉去另一間銀行"],ans:1,why:"銀行職員見慣呢類騙局，老實講反而保護到你。唔好怕醜，佢哋係幫你嘅。"}],
  flags:["叫你㩒大額現金投資","叫你唔好同銀行職員講","電話遙控你操作櫃員機"],
  safe:"唔㩒現金投資；老實同銀行職員講；唔肯定打 18222。"},
 "zh-Hans":{title:"有人陪你去柜员机「投资」",from:"网上认识的「投资顾问」",
  msg:"他说：「现在是入市好时机，你去柜员机提 $60,000 现金出来，入去这部加密货币机，我在电话陪着你操作，不要和银行职员讲太多，他们不明白新投资。」",
  steps:[
   {q:"你会怎么做？",opts:["有人陪着操作，应该安全","停下。叫你提现金、不要和银行职员讲，是好大警号","提一半试试"],ans:1,why:"提现金入加密货币机，钱好难追回。叫你瞒住银行职员，是因为职员好可能会提醒你这个是骗局。"},
   {q:"银行职员问你提这么多现金做什么，你怎样答？",opts:["照对方教的讲，说装修用","老实讲有人叫你投资，给职员帮你看看是不是骗局","不答，转去另一间银行"],ans:1,why:"银行职员见惯这类骗局，老实讲反而保护到你。不要怕羞，他们是帮你的。"}],
  flags:["叫你提大额现金投资","叫你不要和银行职员讲","电话遥控你操作柜员机"],
  safe:"不提现金投资；老实和银行职员讲；不肯定打 18222。"},
 "en":{title:"Someone “guides” you at an ATM to invest",from:"Online “investment adviser”",
  msg:"He says: “Now is the perfect time to enter the market. Withdraw $60,000 cash from the ATM and feed it into this crypto machine. I'll stay on the phone and guide you. Don't tell bank staff too much — they don't understand new investments.”",
  steps:[
   {q:"What would you do?",opts:["He is guiding me, so it should be safe","Stop. Being told to withdraw cash and hide it from bank staff is a major warning sign","Withdraw half to test"],ans:1,why:"Cash fed into a crypto machine is very hard to recover. They tell you to hide it from bank staff because staff would likely warn you it is a scam."},
   {q:"Bank staff ask why you are withdrawing so much cash. What do you say?",opts:["Repeat his script: say it is for renovations","Tell the truth — someone told you to invest — and let staff help you check for a scam","Say nothing and go to another bank"],ans:1,why:"Bank staff see these scams often; honesty protects you. There is no shame — they are there to help."}],
  flags:["Told to withdraw a large amount of cash to invest","Told not to tell bank staff","Guided by phone at the ATM"],
  safe:"Never withdraw cash to “invest”; be honest with bank staff; if unsure, call 18222."}
}},
{id:"school-fee",cat:"catFamily",channel:"channelMsg",level:2,mins:3,t:{
 "zh-Hant":{title:"「學校」訊息：交費連結今日到期",from:"自稱學校辦事處訊息",
  msg:"「家長你好，你子女嘅活動費未交，今日唔交會取消名額。請按連結填信用卡資料繳費。」訊息冇寫你子女個名，學校平時用紙本通告收費。",
  steps:[
   {q:"你會點做？",opts:["按連結交費，唔好取消名額","唔按連結；打學校平時嘅電話核實","填資料但唔填信用卡"],ans:1,why:"冇子女名、收款方式同平時唔同、用取消名額催你——要先核實。打學校一向嘅電話問最穩陣。"},
   {q:"學校話冇發過呢個訊息。你點做？",opts:["刪除訊息，提醒其他家長有呢種假訊息（唔好轉發連結）","覆訊息問佢係邊個","按連結睇吓係咩網站"],ans:0,why:"唔好撳連結「睇吓」，亦唔好同騙徒對話。口頭提醒其他家長，唔好轉發附連結嘅訊息。"}],
  flags:["訊息冇寫子女姓名","收款方式同平時唔同","用取消名額催你今日交"],
  safe:"打學校平時電話核實；唔按訊息連結；唔肯定打 18222。"},
 "zh-Hans":{title:"「学校」讯息：交费链接今日到期",from:"自称学校办事处讯息",
  msg:"「家长你好，你子女的活动费未交，今日不交会取消名额。请按链接填信用卡资料缴费。」讯息没有写你子女的名字，学校平时用纸本通告收费。",
  steps:[
   {q:"你会怎么做？",opts:["按链接交费，不要取消名额","不按链接；打学校平时的电话核实","填资料但不填信用卡"],ans:1,why:"没有子女名、收款方式和平日不同、用取消名额催你——要先核实。打学校一向的电话问最稳阵。"},
   {q:"学校说没有发过这个讯息。你怎么做？",opts:["删除讯息，提醒其他家长有这种假讯息（不要转发链接）","回复讯息问他是谁","按链接看看是什么网站"],ans:0,why:"不要点链接「看看」，也不要和骗徒对话。口头提醒其他家长，不要转发附链接的讯息。"}],
  flags:["讯息没有写子女姓名","收款方式和平日不同","用取消名额催你今日交"],
  safe:"打学校平时电话核实；不按讯息链接；不肯定打 18222。"},
 "en":{title:"“School” message: fee link expires today",from:"Message claiming to be the school office",
  msg:"“Dear parent, your child's activity fee is unpaid. Pay today or the place will be cancelled. Tap the link and enter card details to pay.” The message does not name your child, and the school normally collects fees via paper notices.",
  steps:[
   {q:"What would you do?",opts:["Tap the link and pay before the place is lost","Don't tap. Call the school's usual phone number to verify","Fill in details but skip the card"],ans:1,why:"No child's name, a different payment method than usual, and cancellation pressure — verify first. Calling the school's known number is safest."},
   {q:"The school says it never sent this. What now?",opts:["Delete the message and warn other parents verbally (without forwarding the link)","Reply asking who they are","Tap the link to see what the site is"],ans:0,why:"Never tap a link “just to look”, and do not engage with scammers. Warn other parents by word of mouth, without forwarding the link."}],
  flags:["Your child's name is not mentioned","Payment method differs from usual","Cancellation pressure to pay today"],
  safe:"Verify via the school's usual number; never tap message payment links; if unsure, call 18222."}
}},
{id:"friend-borrow",cat:"catFamily",channel:"channelSocial",level:2,mins:3,t:{
 "zh-Hant":{title:"老朋友社交帳戶借錢",from:"老朋友嘅社交帳戶（可能被盜）",
  msg:"「我而家喺外地，銀包俾人偷咗，急需 $15,000 買機票返嚟。你轉去呢個戶口先，返到即刻還你。唔好打電話俾我，漫遊好貴，訊息講就得。」",
  steps:[
   {q:"你會點做？",opts:["老朋友有難，即刻轉","停一停，打朋友平時嘅電話核實——帳戶可能俾人盜用","轉一半先幫佢應急"],ans:1,why:"社交帳戶可以俾人盜用嚟借錢。唔俾你打電話核實，更加可疑。用平時嘅電話打俾朋友本人。"},
   {q:"朋友電話打通，佢話自己喺屋企，冇借過錢。你點做？",opts:["叫朋友改密碼、通知其他朋友小心","覆訊息鬧騙徒","刪除訊息就算，唔使同人講"],ans:0,why:"通知朋友改密碼、同其他人講，可以阻止騙徒再呃下一個。唔好同騙徒對話。"}],
  flags:["用社交帳戶急住借錢","唔俾你打電話核實","轉去陌生戶口"],
  safe:"打朋友平時電話核實；唔肯定打 18222。"},
 "zh-Hans":{title:"老朋友社交账户借钱",from:"老朋友的社交账户（可能被盗）",
  msg:"「我现在在外地，钱包被人偷了，急需 $15,000 买机票回来。你转去这个账户先，回到立刻还你。不要打电话给我，漫游好贵，讯息讲就得。」",
  steps:[
   {q:"你会怎么做？",opts:["老朋友有难，立刻转","停一停，打朋友平时的电话核实——账户可能被人盗用","先转一半帮他应急"],ans:1,why:"社交账户可以被人盗用来借钱。不让你打电话核实，更加可疑。用平时的电话打给朋友本人。"},
   {q:"朋友电话打通，他说自己在家，没有借过钱。你怎么做？",opts:["叫朋友改密码、通知其他朋友小心","回复讯息骂骗徒","删除讯息就算，不用和人讲"],ans:0,why:"通知朋友改密码、和其他人讲，可以阻止骗徒再骗下一个。不要和骗徒对话。"}],
  flags:["用社交账户急着借钱","不让你打电话核实","转去陌生账户"],
  safe:"打朋友平时电话核实；不肯定打 18222。"},
 "en":{title:"Old friend's social account asks for a loan",from:"Old friend's social account (possibly hacked)",
  msg:"“I'm overseas and my wallet was stolen. I urgently need $15,000 for a flight home. Transfer to this account first; I'll repay you as soon as I'm back. Don't call me — roaming is expensive, messages are fine.”",
  steps:[
   {q:"What would you do?",opts:["An old friend in trouble — transfer at once","Pause and call your friend's usual number to verify — the account may be hacked","Transfer half to help for now"],ans:1,why:"Social accounts get hacked to borrow money from friends. Refusing a phone call makes it more suspicious. Call your friend on the number you already know."},
   {q:"Your friend answers at home and never asked for money. What now?",opts:["Tell your friend to change their password and warn other friends","Reply and scold the scammer","Just delete the message and tell no one"],ans:0,why:"Warning your friend and others stops the scammer reaching the next person. Do not engage with the scammer directly."}],
  flags:["Urgent loan request via social media","Refusing a verification phone call","Money to an unfamiliar account"],
  safe:"Verify by calling your friend's usual number; if unsure, call 18222."}
}}
,
{id:"precise-order-scam",cat:"catShop",channel:"channelCall",level:3,mins:3,rec:true,t:{
 "zh-Hant":{title:"客服講得出你訂單資料，要你俾保證金",from:"來電（自稱網購平台客服）",
  msg:"「你好，你上星期訂咗一部電飯煲，訂單尾號 4821，送去你屋企地址。件貨喺倉庫損壞咗，我哋退款俾你，但你要先俾 $500 保證金，或者開螢幕共享俾我幫你操作退款。」佢講得出你買過乜同地址。",
  steps:[
   {q:"佢講得出你嘅訂單資料，係咪就代表佢係真客服？",opts:["係，假嘅點會知我買過乜","唔係。資料外洩之後，騙徒可以拎住真資料扮客服；講得出唔等於可信","俾一半保證金試吓先"],ans:1,why:"近年有「精準詐騙」：騙徒用外洩嘅真姓名、訂單、地址扮客服，令人放下戒心。記住：講得出你資料，唔證明佢身份。"},
   {q:"你會點做？",opts:["開螢幕共享俾佢幫手退款","收線，自己開購物平台官方 App 查訂單同退款狀態；唔好俾保證金、唔好開螢幕共享","跟佢指示撳連結填銀行資料"],ans:1,why:"真退款唔使你先俾保證金，更加唔使開螢幕共享俾陌生人睇你部電話。自己開官方 App 核實，唔肯定打 18222。"}],
  flags:["講得出你真訂單資料扮客服","退款要先俾保證金","要你開螢幕共享或者撳連結"],
  safe:"收線，自己開官方 App 查；唔俾保證金、唔開螢幕共享；唔肯定打 18222。"},
 "zh-Hans":{title:"客服讲得出你订单资料，要你付保证金",from:"来电（自称网购平台客服）",
  msg:"「你好，你上星期订了一部电饭煲，订单尾号 4821，送去你家里地址。货物在仓库损坏了，我们退款给你，但你要先付 $500 保证金，或者开屏幕共享让我帮你操作退款。」他讲得出你买过什么和地址。",
  steps:[
   {q:"他讲得出你的订单资料，是否就代表他是真客服？",opts:["是，假的怎会知道我买过什么","不是。资料外泄之后，骗徒可以拿着真资料扮客服；讲得出不等于可信","先付一半保证金试试"],ans:1,why:"近年有「精准诈骗」：骗徒用外泄的真姓名、订单、地址扮客服，令人放下戒心。记住：讲得出你的资料，不证明他的身份。"},
   {q:"你会怎么做？",opts:["开屏幕共享让他帮手退款","挂线，自己开购物平台官方 App 查订单和退款状态；不要付保证金、不要开屏幕共享","跟他指示点链接填银行资料"],ans:1,why:"真退款不用你先付保证金，更不用开屏幕共享给陌生人看你的电话。自己开官方 App 核实，不肯定打 18222。"}],
  flags:["讲得出你真订单资料扮客服","退款要先付保证金","要你开屏幕共享或者点链接"],
  safe:"挂线，自己开官方 App 查；不付保证金、不开屏幕共享；不肯定打 18222。"},
 "en":{title:"“Customer service” knows your order and wants a deposit",from:"Call (claiming to be a shopping platform)",
  msg:"“Hello, you ordered a rice cooker last week, order ending 4821, delivered to your home address. It was damaged in our warehouse. We will refund you, but first pay a $500 deposit, or turn on screen sharing so I can process the refund for you.” They know what you bought and your address.",
  steps:[
   {q:"They know your order details. Does that prove they are genuine?",opts:["Yes — a scammer could not know what I bought","No. After data leaks, scammers use real details to pose as customer service; knowing facts does not prove identity","Pay half the deposit to test"],ans:1,why:"“Precision scams” use leaked real names, orders and addresses to lower your guard. Remember: reciting your details does not prove who they are."},
   {q:"What would you do?",opts:["Turn on screen sharing so they can help with the refund","Hang up and check the order and refund status in the platform's official app yourself; never pay a deposit or share your screen","Follow their link and enter bank details"],ans:1,why:"A genuine refund never needs you to pay a deposit first, and never needs a stranger watching your phone screen. Verify in the official app yourself; if unsure, call 18222."}],
  flags:["Posing as customer service using your real order details","A deposit demanded before a “refund”","Asked to share your screen or tap a link"],
  safe:"Hang up and check the official app yourself; never pay a deposit or share your screen; if unsure, call 18222."}
}},
{id:"data-breach-second-wave",cat:"catGov",channel:"channelMsg",level:3,mins:3,t:{
 "zh-Hant":{title:"資料外洩後「重新核實身份」訊息",from:"短訊（自稱機構）",
  msg:"「由於早前資料外洩，你嘅帳戶需要重新核實。請即按連結輸入身份證號碼同銀行資料，重新綁定帳戶，否則服務會停止。」訊息入面仲寫住你嘅真姓名。",
  steps:[
   {q:"訊息寫住你真名，又講資料外洩，你會點做？",opts:["即刻撳連結重新核實，唔好停服務","唔撳連結。外洩之後最常見係「第二浪」假核實；自己開官方 App／打官方熱線問","覆訊息問佢係邊間機構"],ans:1,why:"機構資料外洩之後，騙徒會冒充機構叫你「重新核實／重新綁定」，用真姓名令你信。真機構唔會用短訊連結叫你入身份證同銀行資料。"},
   {q:"你冇申請過，但收到一次性驗證碼短訊。點做？",opts:["入返去連結度完成核實","唔理佢，唔好俾任何人；有懷疑自己打官方熱線或 18222","打返短訊入面嘅電話問"],ans:1,why:"冇申請過嘅驗證碼，唔使理，更加唔好俾人。核實要用自己搵嘅官方渠道，唔好用訊息俾嘅連結同電話。"}],
  flags:["用資料外洩做藉口叫你重新核實","短訊連結要身份證同銀行資料","用停止服務催你即刻做"],
  safe:"唔撳連結，自己開官方 App／打官方熱線核實；驗證碼唔俾任何人；唔肯定打 18222。"},
 "zh-Hans":{title:"资料外泄后「重新核实身份」讯息",from:"短讯（自称机构）",
  msg:"「由于早前资料外泄，你的账户需要重新核实。请即按链接输入身份证号码和银行资料，重新绑定账户，否则服务会停止。」讯息里还写着你的真姓名。",
  steps:[
   {q:"讯息写着你真名，又讲资料外泄，你会怎么做？",opts:["立刻点链接重新核实，不要停服务","不点链接。外泄之后最常见是「第二浪」假核实；自己开官方 App／打官方热线问","回复讯息问他是哪间机构"],ans:1,why:"机构资料外泄之后，骗徒会冒充机构叫你「重新核实／重新绑定」，用真姓名令你信。真机构不会用短讯链接叫你输入身份证和银行资料。"},
   {q:"你没有申请过，但收到一次性验证码短讯。怎么做？",opts:["输入去链接完成核实","不理它，不要给任何人；有怀疑自己打官方热线或 18222","打回短讯里的电话问"],ans:1,why:"没有申请过的验证码，不用理，更不要给人。核实要用自己找的官方渠道，不要用讯息给的链接和电话。"}],
  flags:["用资料外泄做借口叫你重新核实","短讯链接要身份证和银行资料","用停止服务催你立刻做"],
  safe:"不点链接，自己开官方 App／打官方热线核实；验证码不给任何人；不肯定打 18222。"},
 "en":{title:"“Re-verify your identity” message after a data breach",from:"SMS (claiming to be an organisation)",
  msg:"“Due to a recent data breach, your account must be re-verified. Tap the link and enter your ID number and bank details to re-bind your account, or service will stop.” The message even uses your real name.",
  steps:[
   {q:"The message uses your real name and mentions a breach. What would you do?",opts:["Tap the link and re-verify before service stops","Don't tap. A “second wave” of fake re-verification is common after breaches; open the official app or call the official hotline yourself","Reply asking which organisation they are"],ans:1,why:"After a breach, scammers pose as the organisation asking you to “re-verify / re-bind”, using your real name to win trust. Genuine organisations do not ask for ID and bank details through SMS links."},
   {q:"You never applied for anything, but a one-time code arrives by SMS. What now?",opts:["Enter it in the link to finish verifying","Ignore it and give it to no one; if worried, call the official hotline or 18222 yourself","Call the number inside the SMS to ask"],ans:1,why:"A code you never requested needs no action, and must never be given to anyone. Verify through official channels you find yourself, not links or numbers in the message."}],
  flags:["Using a data breach as the excuse to “re-verify”","SMS link asking for ID and bank details","Threatening to stop service to rush you"],
  safe:"Never tap the link; verify in the official app or via the official hotline yourself; never share codes; if unsure, call 18222."}
}},
{id:"fake-fps-protection",cat:"catBank",channel:"channelMsg",level:3,mins:3,t:{
 "zh-Hant":{title:"「轉數快買家保障」退款連結",from:"訊息（自稱結算公司客服）",
  msg:"「你有一筆轉數快交易有問題。我哋係『買家網上安全保障』客服，請按連結同我哋對話，辦理退款同舉報未經授權交易。唔處理，戶口會被限制。」",
  steps:[
   {q:"你會點做？",opts:["撳連結同客服對話辦理退款","唔撳。結算公司一般唔會主動搵個別市民辦退款；自己打銀行卡背電話核實","入身份證同銀行戶口資料做實名驗證拎獎勵"],ans:1,why:"假冒結算公司網站會不停換域名，用退款／舉報做餌引你同假客服對話。真有交易問題，搵自己銀行，用卡背電話。"},
   {q:"假客服叫你開螢幕共享，話幫你睇住戶口。你點做？",opts:["開啦，有人幫手安心啲","唔開，即刻離開。螢幕共享等於俾陌生人睇晒你入密碼同驗證碼","開一陣，唔入密碼就得"],ans:1,why:"螢幕共享會俾對方睇到你嘅密碼、驗證碼同銀行畫面。真銀行同真客服唔會叫你咁做。"}],
  flags:["自稱結算公司主動辦退款","訊息連結引你同「客服」對話","要你開螢幕共享或入身份證銀行資料"],
  safe:"唔撳連結、唔開螢幕共享；打銀行卡背電話核實；唔肯定打 18222。"},
 "zh-Hans":{title:"「转数快买家保障」退款链接",from:"讯息（自称结算公司客服）",
  msg:"「你有一笔转数快交易有问题。我们是『买家网上安全保障』客服，请按链接和我们对话，办理退款和举报未经授权交易。不处理，账户会被限制。」",
  steps:[
   {q:"你会怎么做？",opts:["点链接和客服对话办理退款","不点。结算公司一般不会主动找个别市民办退款；自己打银行卡背电话核实","输入身份证和银行账户资料做实名验证拿奖励"],ans:1,why:"假冒结算公司网站会不停换域名，用退款／举报做饵引你和假客服对话。真有交易问题，找自己银行，用卡背电话。"},
   {q:"假客服叫你开屏幕共享，说帮你看着账户。你怎么做？",opts:["开吧，有人帮手安心些","不开，立刻离开。屏幕共享等于给陌生人看光你输入密码和验证码","开一会儿，不输入密码就行"],ans:1,why:"屏幕共享会让对方看到你的密码、验证码和银行画面。真银行和真客服不会叫你这样做。"}],
  flags:["自称结算公司主动办退款","讯息链接引你和「客服」对话","要你开屏幕共享或输入身份证银行资料"],
  safe:"不点链接、不开屏幕共享；打银行卡背电话核实；不肯定打 18222。"},
 "en":{title:"“FPS buyer protection” refund link",from:"Message (claiming to be clearing-company support)",
  msg:"“There is a problem with one of your Faster Payment System (FPS) transactions. We are the ‘Buyer Online Safety Protection’ team. Tap the link to chat with us for a refund and to report an unauthorised transaction. If you do nothing, your account will be restricted.”",
  steps:[
   {q:"What would you do?",opts:["Tap the link and chat with support for the refund","Don't tap. The clearing company generally does not contact individual members of the public to arrange refunds; call your bank on the number on your card","Enter your ID and bank account details for “real-name verification” rewards"],ans:1,why:"Fake clearing-company sites keep changing domains, using refunds and reporting as bait to start a chat with fake support. For a real transaction problem, contact your own bank using the number on your card."},
   {q:"The fake agent asks you to share your screen so they can “watch your account”. What now?",opts:["Share it — help feels safer","Never share; leave at once. Screen sharing lets a stranger watch you enter passwords and codes","Share briefly, just don't type passwords"],ans:1,why:"Screen sharing exposes your passwords, one-time codes and banking screens. A real bank or real support team never asks you to do this."}],
  flags:["Claiming to be the clearing company arranging a refund","Message link leading to a “support” chat","Asked to share your screen or enter ID and bank details"],
  safe:"Never tap the link or share your screen; verify via the number on your bank card; if unsure, call 18222."}
}}

];
