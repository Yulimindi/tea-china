const mockSections = [
  [
    {
      "question": "男的为什么提前出门？",
      "options": [
        "怕堵车",
        "想去买早饭",
        "要接朋友"
      ],
      "passage": "女：你今天怎么来得这么早？男：我怕路上堵车，所以提前半小时出门了。",
      "tip": "怕路上堵车가 일찍 나온 이유예요."
    },
    {
      "question": "房卡在哪儿？",
      "options": [
        "外套口袋里",
        "桌子下面",
        "行李箱里"
      ],
      "passage": "男：你找到房卡了吗？女：找到了，原来在外套的口袋里。",
      "tip": "在外套的口袋里가 객실 카드의 위치예요."
    },
    {
      "question": "男的最后要什么？",
      "options": [
        "一杯热茶和一杯牛奶",
        "两杯热茶",
        "两杯牛奶"
      ],
      "passage": "女：你要两杯热茶吗？男：一杯热茶就行，另一杯换成牛奶吧。",
      "tip": "另一杯换成牛奶로 두 번째 음료를 바꿨어요."
    },
    {
      "question": "王老师什么时候能来？",
      "options": [
        "下午",
        "上午",
        "明天"
      ],
      "passage": "男：王老师今天来吗？女：她上午在别的学校上课，下午才能过来。",
      "tip": "下午才能过来가 가능한 시간이에요."
    },
    {
      "question": "男的为什么没进去？",
      "options": [
        "票是明天的",
        "找不到电影院",
        "今天的票卖完了"
      ],
      "passage": "女：你怎么没进电影院？男：我买的是明天的票，刚才看错日期了。",
      "tip": "明天的票라서 오늘 입장할 수 없었어요."
    },
    {
      "question": "这件衣服应该怎么洗？",
      "options": [
        "用手洗",
        "用洗衣机洗",
        "不用洗"
      ],
      "passage": "男：这件衣服可以用洗衣机洗吗？女：不可以，得用手洗。",
      "tip": "得用手洗는 손으로 세탁해야 한다는 말이에요."
    },
    {
      "question": "男的今天做了什么运动？",
      "options": [
        "跳舞",
        "跑步",
        "游泳"
      ],
      "passage": "女：你跑完步了吗？男：今天下雨，我在家跳了半个小时的舞。",
      "tip": "在家跳了半个小时的舞라고 했어요."
    },
    {
      "question": "还需要走多久？",
      "options": [
        "十分钟",
        "半个小时",
        "二十分钟"
      ],
      "passage": "男：还有多远？女：我们已经走了一半，再走十分钟就到了。",
      "tip": "再走十分钟이 남은 시간이에요."
    },
    {
      "question": "男的还没做什么？",
      "options": [
        "复习生词",
        "看课本",
        "报名考试"
      ],
      "passage": "女：这次考试你准备得怎么样？男：课本看完了，但是生词还没复习。",
      "tip": "还没复习가 아직 끝나지 않은 일의 단서예요."
    },
    {
      "question": "女的请男的把包放在哪儿？",
      "options": [
        "电梯门口",
        "楼梯旁边",
        "房间里面"
      ],
      "passage": "男：这个包太重了，我帮你拿吧。女：谢谢，放在电梯门口就可以。",
      "tip": "放在电梯门口가 물건을 둘 곳이에요."
    },
    {
      "question": "男的什么时候可以换班？",
      "options": [
        "下午",
        "早上",
        "晚上"
      ],
      "passage": "女：你明天能替我上早班吗？男：上午我有课，下午可以换。",
      "tip": "오전엔 수업에 가야 하고 오후에 바꿀 수 있다고 했어요."
    },
    {
      "question": "女的买了什么颜色的？",
      "options": [
        "白色",
        "蓝色",
        "黑色"
      ],
      "passage": "男：你不是打算买蓝色的吗？女：蓝色的卖完了，只好买白色的。",
      "tip": "只好买白色的가 실제 선택이에요."
    },
    {
      "question": "想自习的同学应该去哪儿？",
      "options": [
        "一号阅览室",
        "二号阅览室",
        "办公室"
      ],
      "passage": "公告：今天二号阅览室不开。请需要自习的同学到一号阅览室。那里晚上九点关门。",
      "tip": "到一号阅览室가 대체 장소예요."
    },
    {
      "question": "那个阅览室几点关门？",
      "options": [
        "晚上九点",
        "晚上八点",
        "下午五点"
      ],
      "passage": "公告：今天二号阅览室不开。请需要自习的同学到一号阅览室。那里晚上九点关门。",
      "tip": "那里는 1번 열람실이고 晚上九点关门이에요."
    },
    {
      "question": "女的先把作业发给了谁？",
      "options": [
        "组长",
        "老师",
        "同学们"
      ],
      "passage": "男：你把作业发给谁了？女：我先发给了组长，她检查完以后会转发给老师。",
      "tip": "先发给了组长가 첫 단계예요."
    },
    {
      "question": "谁会把作业发给老师？",
      "options": [
        "组长",
        "女的",
        "男的"
      ],
      "passage": "男：你把作业发给谁了？女：我先发给了组长，她检查完以后会转发给老师。",
      "tip": "뒤 문장의 她는 조장을 가리켜요."
    },
    {
      "question": "上午先做什么？",
      "options": [
        "参观博物馆",
        "在室内开会",
        "到东门吃饭"
      ],
      "passage": "欢迎参加今天的活动。上午先参观博物馆，十一点在东门集合。下午的活动因为下雨改在室内举行。",
      "tip": "先参观博物馆가 첫 일정이에요."
    },
    {
      "question": "下午的活动为什么改地方？",
      "options": [
        "因为下雨",
        "因为博物馆关门",
        "因为人太多"
      ],
      "passage": "欢迎参加今天的活动。上午先参观博物馆，十一点在东门集合。下午的活动因为下雨改在室内举行。",
      "tip": "안내에서 因为下雨라고 이유를 밝혀요."
    },
    {
      "question": "末班地铁怎么样了？",
      "options": [
        "刚走",
        "还没来",
        "还有三分钟"
      ],
      "passage": "女：去火车站的地铁还有吗？男：末班车刚走，你可以到西门坐夜班公交车。车票三块钱。",
      "tip": "末班车刚走는 막차가 방금 떠났다는 뜻이에요."
    },
    {
      "question": "夜班公交车在哪儿坐？",
      "options": [
        "西门",
        "东门",
        "地铁站里面"
      ],
      "passage": "女：去火车站的地铁还有吗？男：末班车刚走，你可以到西门坐夜班公交车。车票三块钱。",
      "tip": "到西门坐가 버스를 탈 곳이에요."
    },
    {
      "question": "女的昨天去了哪儿？",
      "options": [
        "医院",
        "公司",
        "学校"
      ],
      "passage": "男：你昨天怎么没来开会？女：我孩子生病了，我带他去了医院。你能把会议记录发给我吗？",
      "tip": "带他去了医院에서 실제 장소를 찾아요."
    },
    {
      "question": "女的想收到什么？",
      "options": [
        "会议记录",
        "医院地址",
        "请假表"
      ],
      "passage": "男：你昨天怎么没来开会？女：我孩子生病了，我带他去了医院。你能把会议记录发给我吗？",
      "tip": "마지막 요청에서 会议记录을 확인해요."
    },
    {
      "question": "两个人几点在车站见？",
      "options": [
        "六点半",
        "七点",
        "七点半"
      ],
      "passage": "女：明天的火车早上七点开，咱们六点半在车站见？男：好。我先在家吃早饭，就不在站里买了。",
      "tip": "女가 六点半을 제안하고 남자가 수락해요."
    },
    {
      "question": "男的打算在哪儿吃早饭？",
      "options": [
        "家里",
        "车站",
        "火车上"
      ],
      "passage": "女：明天的火车早上七点开，咱们六点半在车站见？男：好。我先在家吃早饭，就不在站里买了。",
      "tip": "先在家吃早饭라고 해요."
    },
    {
      "question": "电脑现在能用吗？",
      "options": [
        "能用",
        "不能用",
        "还在修"
      ],
      "passage": "男：这台旧电脑还能用吗？女：可以，昨天已经修好了。不过电池不行，你得插着电用。",
      "tip": "可以와 已经修好了가 단서예요."
    },
    {
      "question": "用的时候要注意什么？",
      "options": [
        "插着电",
        "不能上网",
        "得换屏幕"
      ],
      "passage": "男：这台旧电脑还能用吗？女：可以，昨天已经修好了。不过电池不行，你得插着电用。",
      "tip": "不过 뒤의 插着电用이 사용 조건이에요."
    },
    {
      "question": "最晚几点可以入场？",
      "options": [
        "下午四点",
        "下午四点半",
        "下午五点"
      ],
      "passage": "展览下午四点半结束，请最晚四点入场。儿童票免费，成人票二十元。",
      "tip": "입장 마감은 四点이고 종료는 四点半이에요."
    },
    {
      "question": "成人票多少钱？",
      "options": [
        "二十元",
        "十元",
        "免费"
      ],
      "passage": "展览下午四点半结束，请最晚四点入场。儿童票免费，成人票二十元。",
      "tip": "成人票 뒤에 二十元이 나와요."
    },
    {
      "question": "礼物现在寄出去了吗？",
      "options": [
        "还没有",
        "已经寄了",
        "已经到了"
      ],
      "passage": "女：你已经寄了生日礼物吗？男：还没。快递员说明天下午来取。我得把地址再确认一下。",
      "tip": "남자는 还没라고 답해요."
    },
    {
      "question": "寄之前男的还要做什么？",
      "options": [
        "再确认地址",
        "买新礼物",
        "改收件日期"
      ],
      "passage": "女：你已经寄了生日礼物吗？男：还没。快递员说明天下午来取。我得把地址再确认一下。",
      "tip": "得把地址再确认一下가 남자의 다음 행동이에요."
    }
  ],
  [
    {
      "question": "哪一句接得最合适？",
      "options": [
        "在三楼电梯旁边。",
        "她明天有课。",
        "我上周买了两本书。"
      ],
      "passage": "请问，周老师的办公室在哪儿？",
      "tip": "在哪儿에는 장소로 답해요."
    },
    {
      "question": "哪一句接得最合适？",
      "options": [
        "不好意思，买学生票需要出示学生证。",
        "这个学生很好。",
        "我马上坐火车回家。"
      ],
      "passage": "我没带学生证，可以买学生票吗？",
      "tip": "질문은 학생표 구매 조건을 물어요."
    },
    {
      "question": "哪一句接得最合适？",
      "options": [
        "收到了，谢谢你。",
        "下周二我要出差。",
        "这本词典太重了。"
      ],
      "passage": "我已经把照片发到你的邮箱了。",
      "tip": "메일을 받은 뒤 할 답이에요."
    },
    {
      "question": "哪一句接得最合适？",
      "options": [
        "挺干净的，就是离车站有点远。",
        "我坐了两次公交车。",
        "好，我们晚上见。"
      ],
      "passage": "你觉得这个房间怎么样？",
      "tip": "객실에 대한 평가를 답해요."
    },
    {
      "question": "哪一句接得最合适？",
      "options": [
        "对不起，我临时有事。",
        "你听得清吗？",
        "我在门口等你。"
      ],
      "passage": "你昨天为什么没来打球？",
      "tip": "为什么에는 이유가 이어져요."
    },
    {
      "question": "哪一句接得最合适？",
      "options": [
        "好，我现在就关。",
        "我明天再买窗帘。",
        "她把钥匙给我了。"
      ],
      "passage": "你能把窗户关一下吗？外面有点儿冷。",
      "tip": "창문을 닫아 달라는 요청을 수락해요."
    },
    {
      "question": "哪一句接得最合适？",
      "options": [
        "去年九月。",
        "在图书馆旁边。",
        "我坐高铁来的。"
      ],
      "passage": "你是什么时候开始学中文的？",
      "tip": "什么时候에는 시점으로 답해요."
    },
    {
      "question": "哪一句接得最合适？",
      "options": [
        "那我从东门绕过去。",
        "我也觉得这件衣服好看。",
        "下午三点我才下班。"
      ],
      "passage": "前面在修路，你最好不要走那条路。",
      "tip": "도로 공사 안내를 듣고 우회 경로를 택해요."
    },
    {
      "question": "哪一句接得最合适？",
      "options": [
        "我给您换一张大一点儿的。",
        "请再说一遍这个词。",
        "坐三号线就能到。"
      ],
      "passage": "我们一共六个人，这张桌子坐不下。",
      "tip": "坐不下는 자리가 모자란다는 말이에요."
    },
    {
      "question": "哪一句接得最合适？",
      "options": [
        "那我们就在家看电影吧。",
        "雨昨天就停了。",
        "这里的门票不贵。"
      ],
      "passage": "要是明天下雨，怎么办？",
      "tip": "비가 오는 조건에서 대안을 제안해요."
    },
    {
      "question": "选择合适的词。",
      "options": [
        "借",
        "寄",
        "种"
      ],
      "passage": "这本书图书馆没有，我准备向同学【　】一本。",
      "tip": "向同学借는 동급생에게 빌리다는 뜻이에요."
    },
    {
      "question": "选择合适的词。",
      "options": [
        "就",
        "才不",
        "再也"
      ],
      "passage": "我八点【　】到，公司会议还没开始。",
      "tip": "아직 회의가 시작하기 전의 이른 도착을 就로 말해요."
    },
    {
      "question": "选择合适的词。",
      "options": [
        "帮",
        "离",
        "像"
      ],
      "passage": "手里东西太多，请你【　】我开一下门。",
      "tip": "帮我开门은 문을 여는 일을 돕는다는 뜻이에요."
    },
    {
      "question": "选择合适的词。",
      "options": [
        "遍",
        "本",
        "双"
      ],
      "passage": "我把老师的解释听了两【　】，终于听懂了。",
      "tip": "처음부터 끝까지 듣는 횟수는 遍으로 셀 수 있어요."
    },
    {
      "question": "选择合适的词。",
      "options": [
        "而且",
        "虽然",
        "由于"
      ],
      "passage": "哥哥不但会做饭，【　】还会做蛋糕。",
      "tip": "不但…而且…가 정보를 덧붙여요."
    },
    {
      "question": "选择合适的词。",
      "options": [
        "换",
        "认",
        "疼"
      ],
      "passage": "原来的座位太小，我们可以【　】一张桌子吗？",
      "tip": "换는 다른 것으로 바꾸다예요."
    },
    {
      "question": "选择合适的词。",
      "options": [
        "清",
        "完",
        "饱"
      ],
      "passage": "这个字我看不【　】，因为纸上的字太小了。",
      "tip": "看不清은 또렷하게 보이지 않는다는 뜻이에요."
    },
    {
      "question": "选择合适的词。",
      "options": [
        "又",
        "先",
        "再"
      ],
      "passage": "昨天下雨，今天【　】下雨了。",
      "tip": "오늘 이미 같은 일이 반복되었다고 말해요."
    },
    {
      "question": "选择合适的词。",
      "options": [
        "都",
        "只",
        "才不"
      ],
      "passage": "除了小李，班上的学生【　】到齐了。",
      "tip": "都가 小李를 제외한 학생 전체를 포함해요."
    },
    {
      "question": "选择合适的词。",
      "options": [
        "穿",
        "吃",
        "开"
      ],
      "passage": "外面越来越冷，你出门的时候最好【　】一件大衣。",
      "tip": "외투는 穿으로 입는다고 해요."
    },
    {
      "question": "小杨最后去了什么地方？",
      "options": [
        "书店",
        "游泳馆里",
        "妹妹家"
      ],
      "passage": "小杨星期天本来想去游泳，到了游泳馆才发现今天不开放。他就去了旁边的书店，给妹妹买了一本书。",
      "tip": "실제 이동은 就去了旁边的书店에서 확인해요."
    },
    {
      "question": "今天买东西可以怎么付钱？",
      "options": [
        "付现金",
        "刷银行卡",
        "明天再付款"
      ],
      "passage": "商店贴着通知：今天只收现金。刷卡的客人可以明天再来。",
      "tip": "只收现金이라고 안내해요."
    },
    {
      "question": "他为什么回家？",
      "options": [
        "忘了带钥匙",
        "没吃早饭",
        "手机没电了"
      ],
      "passage": "我虽然早上六点就起床了，但是出门后发现忘了带钥匙，只好回家找，结果还是上班迟到了。",
      "tip": "只好回家找는 앞의 钥匙를 찾기 위해 돌아갔다는 뜻이에요."
    },
    {
      "question": "妈妈最先做了什么？",
      "options": [
        "洗菜",
        "煮饭",
        "买盐"
      ],
      "passage": "妈妈先把菜洗好，再让弟弟去买盐。弟弟还没回来，她就先开始煮饭了。",
      "tip": "先把菜洗好가 처음이에요."
    },
    {
      "question": "什么情况下报名会提前结束？",
      "options": [
        "参加的人数满了",
        "周五下雨",
        "活动改到晚上"
      ],
      "passage": "报名截止时间是周五晚上八点。如果人数提前满了，报名就会提前结束。",
      "tip": "如果의 조건이 人数提前满了예요."
    },
    {
      "question": "经理为什么改坐地铁？",
      "options": [
        "路上堵车",
        "地铁免费",
        "护照在地铁站"
      ],
      "passage": "经理原来准备自己开车去机场。小赵告诉他路上堵车，建议坐地铁。他先回办公室拿了护照，再和小赵一起坐地铁去了机场。到了以后才知道飞机晚点，他就在机场吃了午饭。",
      "tip": "小赵가 알려 준 이유가 路上堵车예요."
    },
    {
      "question": "他出发前回办公室做什么？",
      "options": [
        "拿护照",
        "吃午饭",
        "给小赵打电话"
      ],
      "passage": "经理原来准备自己开车去机场。小赵告诉他路上堵车，建议坐地铁。他先回办公室拿了护照，再和小赵一起坐地铁去了机场。到了以后才知道飞机晚点，他就在机场吃了午饭。",
      "tip": "回办公室拿了护照에서 목적을 찾아요."
    },
    {
      "question": "经理在哪儿吃午饭？",
      "options": [
        "在机场",
        "在办公室",
        "在地铁站"
      ],
      "passage": "经理原来准备自己开车去机场。小赵告诉他路上堵车，建议坐地铁。他先回办公室拿了护照，再和小赵一起坐地铁去了机场。到了以后才知道飞机晚点，他就在机场吃了午饭。",
      "tip": "마지막 문장에 在机场吃了午饭라고 명시돼요."
    },
    {
      "question": "游泳馆今天几点开放？",
      "options": [
        "下午四点",
        "下午两点",
        "上午四点"
      ],
      "passage": "体育中心发布通知：游泳馆原定下午两点开放，因为工作人员临时检查设备，要到下午四点才开放。已经买了下午两点门票的客人，可以等到四点入场，也可以凭原来的票在门口换成明天的票。想退票的人请到一楼服务台办理。",
      "tip": "要到下午四点才开放이 변경된 시간이에요."
    },
    {
      "question": "想换成明天的票，应该去哪儿？",
      "options": [
        "游泳馆门口",
        "一楼服务台",
        "设备检查室"
      ],
      "passage": "体育中心发布通知：游泳馆原定下午两点开放，因为工作人员临时检查设备，要到下午四点才开放。已经买了下午两点门票的客人，可以等到四点入场，也可以凭原来的票在门口换成明天的票。想退票的人请到一楼服务台办理。",
      "tip": "환불과 달리 换票는 입구에서 한다고 해요."
    }
  ],
  [
    {
      "question": "你能□我检查一下这张表吗？",
      "clue": "bāng",
      "answer": "帮",
      "tip": "帮我는 나를 도와 달라는 뜻이에요.",
      "free": false,
      "options": []
    },
    {
      "question": "请在十点□交给老师。",
      "clue": "qián",
      "answer": "前",
      "tip": "시각 뒤의 前은 그 전에라는 뜻이에요.",
      "free": false,
      "options": []
    },
    {
      "question": "我今天坐公□车去上班。",
      "clue": "jiāo",
      "answer": "交",
      "tip": "公交车는 시내버스예요.",
      "free": false,
      "options": []
    },
    {
      "question": "他把自行车放在图书馆门□。",
      "clue": "kǒu",
      "answer": "口",
      "tip": "门口는 입구예요.",
      "free": false,
      "options": []
    },
    {
      "question": "房间已经准□好了。",
      "clue": "bèi",
      "answer": "备",
      "tip": "准备好는 준비가 끝났다는 말이에요.",
      "free": false,
      "options": []
    },
    {
      "question": "친구가 지금 있는 곳 근처의 시설을 안내하세요.",
      "clue": "附近",
      "answer": "这附近有一家书店。",
      "tip": "附近와 장소가 자연스럽게 연결되는지 확인하세요.",
      "free": true,
      "options": []
    },
    {
      "question": "기다리던 일이 마침내 일어났다고 쓰세요.",
      "clue": "终于",
      "answer": "等了半个小时，公交车终于来了。",
      "tip": "무엇이 마침내 일어났는지 밝히세요.",
      "free": true,
      "options": []
    },
    {
      "question": "물건이나 장소가 어떤 상황에 어울리는지 말하세요.",
      "clue": "适合",
      "answer": "这件外套很适合冬天穿。",
      "tip": "무엇에 적합한지 适合 뒤에 적으세요.",
      "free": true,
      "options": []
    },
    {
      "question": "행동을 원래 예정 시각보다 일찍 하는 상황을 쓰세요.",
      "clue": "提前",
      "answer": "我提前半个小时到了车站。",
      "tip": "얼마나 일찍 무엇을 했는지 써 보세요.",
      "free": true,
      "options": []
    },
    {
      "question": "원래 계획과 바뀐 일을 말하세요.",
      "clue": "原来",
      "answer": "我原来想坐公交车，后来改坐地铁了。",
      "tip": "原来 뒤에서 첫 계획을 말하고 后来로 바뀐 일을 이어 보세요.",
      "free": true,
      "options": []
    }
  ]
]
const mockNames = ['듣기', '독해', '쓰기']
const mockLimits = [23, 30, 20]
const mockStarts = [0, 30, 60]
const mockUnit = unitTitles.length - 1
let mockTimer

function examEscape(value = '') {
  return String(value).replace(/[&<>"']/g, character =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[character])
}
function mockLanding() {
  const status = s.mockExam?.finished ? '제출 완료' : s.mockExam ? '풀이 중' : '시작 전'
  return `<section class="mock-landing">
    <h2>HSK 3급 모의고사 1회</h2>
    <p>총 70문제 · 연습용 문항</p>
    <p>듣기 30문제 · 23분<br>독해 30문제 · 30분<br>쓰기 10문제 · 20분</p>
    <p>듣기는 브라우저 음성으로 재생해요. 제출 뒤 듣기 원문과 해설을 확인할 수 있어요.</p>
    <small>${status}</small>
    <div class="mock-controls">
      ${s.mockExam ? '<button class="go" onclick="resumeMock()">' + (s.mockExam.finished ? '결과 보기' : '이어서 풀기') + '</button>' : ''}
      <button ${s.mockExam ? '' : 'class="go"'} onclick="startMock(true)">제한 시간 모드</button>
      <button onclick="startMock(false)">시간 없이 풀기</button>
    </div>
  </section>`
}
function startMock(timed) {
  if (s.mockExam && !confirm('새로 시작하면 이전 모의고사 기록이 대체돼요. 새로 시작할까요?')) return
  s.selectedUnit = mockUnit
  s.mockExam = {
    section:0, position:0, timed, finished:false, answers:{}, resultsSection:0,
    deadline:timed ? Date.now() + mockLimits[0] * 60000 : null,
    order:mockSections.map(section => section.map(item => mix(item.options.map((_, index) => index))))
  }
  resumeMock()
}
function stopMockAudio() {
  if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel()
}
function resumeMock() {
  s.selectedUnit = mockUnit
  updateMockTime()
  if (s.mockExam.finished) showMockResult()
  else showMockItem()
}
function advanceMockSection(startedAt) {
  const exam = s.mockExam
  exam.position = 0
  if (exam.section === mockSections.length - 1) {
    exam.finished = true
    exam.deadline = null
  } else {
    exam.section++
    exam.deadline = exam.timed ? startedAt + mockLimits[exam.section] * 60000 : null
  }
}
function updateMockTime(now = Date.now()) {
  const exam = s.mockExam
  let changed = false
  while (exam.timed && !exam.finished && now >= exam.deadline) {
    advanceMockSection(exam.deadline)
    changed = true
  }
  return changed
}
function mockTimeText() {
  const seconds = Math.max(0, Math.ceil((s.mockExam.deadline - Date.now()) / 1000))
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0')
}
function mockNumber(section, index) {
  return mockStarts[section] + index + 1
}
function recordMockAnswer(number, value) {
  if (!s.mockExam || s.mockExam.finished) return
  if (updateMockTime()) { resumeMock(); return }
  if (number !== mockNumber(s.mockExam.section, s.mockExam.position)) return
  const exam = s.mockExam
  exam.answers[number] = value
  const answeredCount = $('mockAnswered')
  if (answeredCount) answeredCount.textContent = mockSectionCount(exam.section) + '문제 응답'
  save()
}
function mockSectionCount(section) {
  return mockSections[section].filter((_, index) =>
    String(s.mockExam.answers[mockNumber(section, index)] ?? '').trim() !== '').length
}
function changeMockItem(index) {
  if (updateMockTime()) { resumeMock(); return }
  if (!Number.isInteger(index) || index < 0 || index >= mockSections[s.mockExam.section].length) return
  stopMockAudio()
  s.mockExam.position = index
  showMockItem()
}
function submitMockSection() {
  const exam = s.mockExam
  if (updateMockTime()) { resumeMock(); return }
  const remaining = mockSections[exam.section].length - mockSectionCount(exam.section)
  const action = exam.section === 2 ? '시험을 제출할까요?' : '다음 영역으로 넘어갈까요?'
  if (!confirm((remaining ? '미응답 ' + remaining + '문제가 있어요. ' : '') + action)) return
  stopMockAudio()
  if (!updateMockTime()) advanceMockSection(Date.now())
  resumeMock()
}
function mockReadAudio(section, index) {
  const transcript = mockSections[section][index].passage
  if (section === 0 && transcript) say(transcript, .9)
}
function showMockItem() {
  const exam = s.mockExam
  const section = exam.section
  const items = mockSections[section]
  const index = exam.position
  const item = items[index]
  const number = mockNumber(section, index)
  const answer = exam.answers[number] ?? ''
  const heading = section === 0
    ? '<button onclick="mockReadAudio(0,' + index + ')">▷ 듣기</button>'
    : item.passage ? '<div class="mock-passage" lang="zh-CN">' + examEscape(item.passage) + '</div>' : ''
  const input = item.options.length
    ? '<fieldset class="mock-choices"><legend>답을 고르세요.</legend>' +
      exam.order[section][index].map(option => `<label lang="zh-CN"><input type="radio" name="mockOption" value="${option}"
        ${answer === option ? 'checked' : ''} onchange="recordMockAnswer(${number},${option})"> ${examEscape(item.options[option])}</label>`).join('') + '</fieldset>'
    : `<label for="mockInput">${item.free ? '중국어 문장 한 개를 입력하세요.' : '빈칸에 들어갈 간체자 한 글자를 입력하세요.'}</label>
      <textarea id="mockInput" lang="zh-CN" rows="${item.free ? 3 : 1}" maxlength="${item.free ? 160 : 12}" spellcheck="false" oninput="recordMockAnswer(${number},this.value)">${examEscape(answer)}</textarea>`
  show(`<div class="card mock-card">
    <div class="row"><button onclick="stopMockAudio();home()">‹ 목록</button><strong>${mockNames[section]}</strong>
    <small id="mockClock">${exam.timed ? mockTimeText() : '시간 제한 없음'}</small></div>
    <progress aria-label="영역 진행" value="${index+1}" max="${items.length}"></progress>
    <small>${number} / 70 · <span id="mockAnswered">${mockSectionCount(section)}문제 응답</span></small>
    ${heading}
    <h2>${examEscape(item.question)}</h2>
    ${item.clue ? '<div class="pin">' + examEscape(item.clue) + '</div>' : ''}
    ${input}
    <div id="msg" role="status"></div>
    <div class="mock-controls">
      <button onclick="changeMockItem(${index-1})" ${index===0?'disabled':''}>이전</button>
      ${index < items.length-1 ? '<button class="go" onclick="changeMockItem('+(index+1)+')">다음 →</button>' : ''}
      <button ${index===items.length-1?'class="go"':''} onclick="submitMockSection()">${section===2?'시험 제출':'영역 제출'}</button>
    </div>
  </div>`)
  if (exam.timed) mockTimer = setInterval(() => {
    if (updateMockTime()) {
      stopMockAudio()
      resumeMock()
    } else {
      $('mockClock').textContent = mockTimeText()
    }
  }, 250)
}
function mockCorrect(item, answer) {
  if (item.options.length) return answer === 0
  return typeof answer === 'string' &&
    answer.trim().normalize('NFKC').replace(/[\s。.!！?？]+$/u, '') === item.answer
}
function mockScore(section) {
  const autograded = mockSections[section].filter(item => !item.free).length
  let correct = 0
  mockSections[section].forEach((item, index) => {
    if (!item.free && mockCorrect(item, s.mockExam.answers[mockNumber(section,index)])) correct++
  })
  return correct + ' / ' + autograded
}
function showMockResult(section = s.mockExam.resultsSection) {
  if (!s.mockExam.finished) return
  stopMockAudio()
  s.mockExam.resultsSection = section
  const responses = mockSections[section].map((item, index) => {
    const number = mockNumber(section,index)
    const answer = s.mockExam.answers[number]
    const choice = item.options.length ? item.options[answer] : answer
    const status = item.free ? '예시와 비교' : mockCorrect(item, answer) ? '정답' : '복습'
    return `<details class="mock-review"><summary>${number}번 · ${status}</summary>
      ${item.passage ? '<div class="mock-passage" lang="zh-CN">' + examEscape(item.passage) + '</div>' : ''}
      ${section===0 ? '<button onclick="mockReadAudio(0,'+index+')">▷ 다시 듣기</button>' : ''}
      <p>${examEscape(item.question)}${item.clue ? ' · '+examEscape(item.clue) : ''}</p>
      <p>내 답안 · ${examEscape(choice?.trim() || '미응답')}</p>
      <p>${item.free ? '예시 답안' : '정답'} · <span lang="zh-CN">${examEscape(item.options.length ? item.options[0] : item.answer)}</span></p>
      <p>${examEscape(item.tip)}</p></details>`
  }).join('')
  show(`<div class="card mock-card">
    <div class="row"><button onclick="stopMockAudio();home()">‹ 목록</button><strong>모의고사 결과</strong></div>
    <div class="mock-controls">${mockNames.map((name,index) => `<button aria-pressed="${section===index}" onclick="showMockResult(${index})">${name} ${mockScore(index)}</button>`).join('')}</div>
    <p>자동 채점 65문제 · 작문 5문제는 예시와 직접 비교하세요.</p>
    <div id="msg" role="status"></div>
    ${responses}
  </div>`)
}

$('foot').textContent='무제한 학습 · 이 브라우저에 진도 자동 저장';home()
