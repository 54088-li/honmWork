/* ==========================================================
   诗人数据（3D 星图与详情弹窗共用）
   ========================================================== */
var POETS = [
    {
        id: "quyuan",
        name: "屈原",
        pinyin: "QU YUAN",
        dynasty: "战国 · 楚",
        years: "约前340—前278",
        tag: "楚辞之祖",
        portrait: "../images/quyuan.jpg",
        intro: "名平，字原，楚国贵族。中国历史上第一位伟大的爱国诗人，开创了“楚辞”这一诗体，以香草美人寄托高洁之志，其作品想象瑰丽、情感激烈，被誉为浪漫主义诗歌的源头。",
        works: [
            { title: "《离骚》", line: "路漫漫其修远兮，吾将上下而求索。" },
            { title: "《九歌 · 湘夫人》", line: "袅袅兮秋风，洞庭波兮木叶下。" }
        ]
    },
    {
        id: "caozhi",
        name: "曹植",
        pinyin: "CAO ZHI",
        dynasty: "三国 · 魏",
        years: "192—232",
        tag: "建安之杰",
        portrait: "../images/caozhi.jpg",
        intro: "字子建，曹操第三子，建安文学的代表人物。其诗骨气奇高、词采华茂，钟嵘《诗品》称其“譬人伦之有周孔”，《洛神赋》更是辞赋史上的名篇。",
        works: [
            { title: "《白马篇》", line: "捐躯赴国难，视死忽如归。" },
            { title: "《七步诗》", line: "本是同根生，相煎何太急？" }
        ]
    },
    {
        id: "taoyuanming",
        name: "陶渊明",
        pinyin: "TAO YUANMING",
        dynasty: "东晋",
        years: "365—427",
        tag: "田园诗派开创者",
        portrait: "../images/taoyuanming.jpg",
        intro: "名潜，字元亮，号五柳先生。不为五斗米折腰，归隐田园，以平淡自然的笔调写躬耕之乐，开创田园诗一派，被后世尊为“古今隐逸诗人之宗”。",
        works: [
            { title: "《饮酒 · 其五》", line: "采菊东篱下，悠然见南山。" },
            { title: "《归园田居 · 其一》", line: "羁鸟恋旧林，池鱼思故渊。" }
        ]
    },
    {
        id: "wangwei",
        name: "王维",
        pinyin: "WANG WEI",
        dynasty: "唐",
        years: "701—761",
        tag: "诗佛",
        portrait: "../images/wangwei.jpg",
        intro: "字摩诘，号摩诘居士。精通诗、书、画、乐，苏轼评其“诗中有画，画中有诗”。山水田园诗意境空灵澄澈，晚年隐居辋川，世称“诗佛”。",
        works: [
            { title: "《山居秋暝》", line: "空山新雨后，天气晚来秋。" },
            { title: "《使至塞上》", line: "大漠孤烟直，长河落日圆。" }
        ]
    },
    {
        id: "libai",
        name: "李白",
        pinyin: "LI BAI",
        dynasty: "唐",
        years: "701—762",
        tag: "诗仙",
        portrait: "../images/libai.jpg",
        intro: "字太白，号青莲居士。其诗想象雄奇、气势奔放，善用夸张与神话，杜甫赞其“笔落惊风雨，诗成泣鬼神”，与杜甫并称“李杜”，后世尊为“诗仙”。",
        works: [
            { title: "《将进酒》", line: "天生我材必有用，千金散尽还复来。" },
            { title: "《望庐山瀑布》", line: "飞流直下三千尺，疑是银河落九天。" }
        ]
    },
    {
        id: "dufu",
        name: "杜甫",
        pinyin: "DU FU",
        dynasty: "唐",
        years: "712—770",
        tag: "诗圣",
        portrait: "../images/dufu.jpg",
        intro: "字子美，自号少陵野老。其诗沉郁顿挫，真实记录了安史之乱前后的社会图景，被称为“诗史”。忧国忧民的情怀与精湛的格律技艺，使他被尊为“诗圣”。",
        works: [
            { title: "《春望》", line: "国破山河在，城春草木深。" },
            { title: "《茅屋为秋风所破歌》", line: "安得广厦千万间，大庇天下寒士俱欢颜。" }
        ]
    },
    {
        id: "liyu",
        name: "李煜",
        pinyin: "LI YU",
        dynasty: "五代 · 南唐",
        years: "937—978",
        tag: "词帝",
        portrait: "../images/liyi.jpg",
        intro: "字重光，南唐后主，世称“李后主”。亡国之后，其词由绮丽转向沉痛，以白描直抒胸臆，把个人的身世之悲写成了人类共通的哀愁，被誉为“词中之帝”。",
        works: [
            { title: "《虞美人 · 春花秋月何时了》", line: "问君能有几多愁？恰似一江春水向东流。" },
            { title: "《浪淘沙令 · 帘外雨潺潺》", line: "流水落花春去也，天上人间。" }
        ]
    },
    {
        id: "wanganshi",
        name: "王安石",
        pinyin: "WANG ANSHI",
        dynasty: "宋",
        years: "1021—1086",
        tag: "唐宋八大家",
        portrait: "../images/wanganshi.jpg",
        intro: "字介甫，号半山，北宋政治家、文学家，主持熙宁变法。散文雄健峭拔，为“唐宋八大家”之一；诗风晚年趋于深婉含蓄，讲究炼字。",
        works: [
            { title: "《泊船瓜洲》", line: "春风又绿江南岸，明月何时照我还？" },
            { title: "《登飞来峰》", line: "不畏浮云遮望眼，自缘身在最高层。" }
        ]
    },
    {
        id: "sushi",
        name: "苏轼",
        pinyin: "SU SHI",
        dynasty: "宋",
        years: "1037—1101",
        tag: "豪放派代表",
        portrait: "../images/sushi.jpg",
        intro: "字子瞻，号东坡居士，北宋文学家、书画家。诗词文书画无一不精，开创豪放词风，一生屡遭贬谪而襟怀旷达，其人其文皆为后世仰慕。",
        works: [
            { title: "《水调歌头 · 明月几时有》", line: "但愿人长久，千里共婵娟。" },
            { title: "《定风波 · 莫听穿林打叶声》", line: "竹杖芒鞋轻胜马，谁怕？一蓑烟雨任平生。" }
        ]
    },
    {
        id: "liqingzhao",
        name: "李清照",
        pinyin: "LI QINGZHAO",
        dynasty: "宋",
        years: "1084—约1155",
        tag: "婉约词宗",
        portrait: "../images/liqingzhao.jpg",
        intro: "号易安居士，宋代女词人，婉约词派代表，有“千古第一才女”之称。前期词清丽明快，南渡后转为凄婉沉郁，善以寻常语度入音律，自成一格。",
        works: [
            { title: "《声声慢 · 寻寻觅觅》", line: "寻寻觅觅，冷冷清清，凄凄惨惨戚戚。" },
            { title: "《醉花阴 · 薄雾浓云愁永昼》", line: "莫道不销魂，帘卷西风，人比黄花瘦。" }
        ]
    }
];
