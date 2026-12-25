(function(global){
  "use strict";

  const heroes=[
    {name:"溜溜球狂・阿酷",short:"阿酷",role:"位移近戰・繞線切割",rarity:"普通",unlockCost:0,attack:"定點旋轉溜溜球",super:"繞背絕殺",color:"#5bd3ff",hp:1050,damage:92,range:330,speed:185,attackType:"yoyo",superSkill:{type:"yoyoGrapple"}},
    {name:"拳擊手・鐵拳傑克",short:"傑克",role:"近戰刺客・反擊",rarity:"稀有",unlockCost:100,attack:"三段直拳",super:"絕對反擊",color:"#ff806f",hp:1350,damage:110,range:100,speed:165,attackType:"boxer",superSkill:{type:"counter"}},
    {name:"滑板少年・K",short:"K",role:"高速位移・加速區",rarity:"史詩",unlockCost:180,attack:"噴漆加速罐",super:"飛越地形",color:"#ffcf59",hp:980,damage:82,range:285,speed:215,attackType:"spray",superSkill:{type:"skateJump"}},
    {name:"忍者・影丸",short:"影丸",role:"扇形爆發・分身",rarity:"稀有",unlockCost:120,attack:"近距離手裏劍",super:"影分身",color:"#6fd8d0",hp:900,damage:74,range:250,speed:210,attackType:"shuriken",superSkill:{type:"shadowClone"}},
    {name:"彈簧怪・波波",short:"波波",role:"彈射衝撞・連跳",rarity:"史詩",unlockCost:180,attack:"彈珠衝撞",super:"瘋狂連跳",color:"#88dc73",hp:1250,damage:98,range:220,speed:180,attackType:"springBall",superSkill:{type:"crazyHops"}},
    {name:"吸血鬼・德古拉",short:"德古拉",role:"扇形吸血・蝙蝠化",rarity:"稀有",unlockCost:110,attack:"吸血蝙蝠群",super:"血月化身",color:"#b77aff",hp:1080,damage:88,range:190,speed:175,attackType:"vampire",superSkill:{type:"batCloud"}},
    {name:"撞球高手・8號",short:"8號",role:"反彈彈道・擊飛",rarity:"史詩",unlockCost:200,attack:"反彈母球",super:"一桿進洞",color:"#71c7ff",hp:1120,damage:88,range:430,speed:375,attackType:"billiard",superSkill:{type:"cueBall"}},
    {name:"弓箭手・蘿賓",short:"蘿賓",role:"蓄力遠射・貫穿",rarity:"史詩",unlockCost:200,attack:"蓄力箭",super:"穿透巨箭",color:"#a6db71",hp:880,damage:95,range:430,speed:185,attackType:"archer",superSkill:{type:"superArrow"}},
    {name:"迴力鏢客・雷歐",short:"雷歐",role:"來回彈道・切割",rarity:"稀有",unlockCost:120,attack:"大型迴力鏢",super:"雙重風暴",color:"#ffd36f",hp:1000,damage:86,range:365,speed:270,attackType:"boomerang",superSkill:{type:"boomerangStorm"}},
    {name:"左輪牛仔・比利",short:"比利",role:"六發速射・鎖定爆擊",rarity:"普通",unlockCost:80,attack:"六連左輪",super:"午時已到",color:"#f3a55d",hp:1020,damage:112,range:390,speed:570,ammo:6,reloadSeconds:1.45,attackType:"revolver",superSkill:{type:"deadeye"}},
    {name:"狙擊手・零",short:"零",role:"站定蓄勢・遠距狙擊",rarity:"史詩",unlockCost:220,attack:"距離增傷狙擊",super:"光學迷彩",color:"#9edbff",hp:820,damage:60,range:530,speed:650,attackType:"sniper",superSkill:{type:"scope"}},
    {name:"投石車・岩巨人",short:"岩巨人",role:"越牆拋射・範圍暈眩",rarity:"稀有",unlockCost:130,attack:"高拋巨石",super:"碎石分裂",color:"#b59a79",hp:1450,damage:115,range:400,speed:135,attackType:"catapult",superSkill:{type:"meteor"}},
    {name:"砲台工程師・魯班",short:"魯班",role:"追蹤彈・砲台",rarity:"普通",unlockCost:90,attack:"追蹤螺栓",super:"自動哨戒砲",color:"#84c9a1",hp:1050,damage:75,range:350,speed:155,attackType:"homing",superSkill:{type:"turret"}},
    {name:"養蜂人・貝蒂",short:"貝蒂",role:"持續毒傷・蜂巢召喚",rarity:"稀有",unlockCost:120,attack:"毒蜂三連射",super:"女王蜂巢",color:"#f5d14f",hp:940,damage:54,range:330,speed:205,attackType:"bees",superSkill:{type:"hive"}},
    {name:"木偶師・傑佩托",short:"傑佩托",role:"牽引干擾・複製傀儡",rarity:"史詩",unlockCost:180,attack:"牽引絲線",super:"傀儡替身",color:"#ca92bd",hp:980,damage:82,range:220,speed:155,attackType:"puppetString",superSkill:{type:"puppet"}},
    {name:"炸彈客・瘋狂爆",short:"瘋狂爆",role:"彈跳爆炸・遙控地雷",rarity:"普通",unlockCost:85,attack:"彈跳定時炸彈",super:"遙控 C4",color:"#ff8d62",hp:1080,damage:112,range:300,speed:185,attackType:"bomb",superSkill:{type:"c4"}},
    {name:"磁鐵博士・N",short:"N",role:"極性連鎖・黑洞控場",rarity:"史詩",unlockCost:210,attack:"正負極磁球",super:"強磁引力",color:"#83a8ff",hp:1000,damage:78,range:330,speed:230,attackType:"magnet",superSkill:{type:"blackHole"}},
    {name:"方塊建築師・史蒂夫",short:"史蒂夫",role:"近戰蓄能・築牆",rarity:"稀有",unlockCost:120,attack:"稿子敲擊",super:"實體築牆",color:"#b9a875",hp:1380,damage:92,range:110,speed:150,attackType:"pickaxe",superSkill:{type:"brickWall"}},
    {name:"魔術師・大衛",short:"大衛",role:"鬼牌干擾・位置互換",rarity:"普通",unlockCost:80,attack:"第四張鬼牌",super:"大變活人",color:"#d28bff",hp:920,damage:82,range:335,speed:170,attackType:"cards",superSkill:{type:"swapHat"}},
    {name:"DJ・電音喵",short:"電音喵",role:"穿透音波・隊伍輔助",rarity:"稀有",unlockCost:130,attack:"治療音浪",super:"安可派對",color:"#ff81c8",hp:1080,damage:66,range:300,speed:170,attackType:"sonic",superSkill:{type:"party"}},
    {name:"醫生・南丁",short:"南丁",role:"治療與緩速・緊急救援",rarity:"稀有",unlockCost:125,attack:"麻醉/補血針",super:"緊急搶救",color:"#8de2c0",hp:980,damage:68,range:365,speed:165,attackType:"medic",superSkill:{type:"lifeline"}},
    {name:"時間管理大師・T",short:"T",role:"延長裝彈・時光回溯",rarity:"史詩",unlockCost:190,attack:"時鐘齒輪",super:"倒轉乾坤",color:"#93d9ef",hp:950,damage:76,range:345,speed:165,attackType:"clock",superSkill:{type:"rewind"}},
    {name:"催眠師・莫比烏斯",short:"莫比烏斯",role:"連續混亂・敵我錯亂",rarity:"史詩",unlockCost:195,attack:"三擊混亂波",super:"噩夢降臨",color:"#be8cff",hp:910,damage:68,range:330,speed:165,attackType:"hypnosis",superSkill:{type:"nightmare"}},
    {name:"駭客・01",short:"01",role:"穿牆數據・全場沉默",rarity:"史詩",unlockCost:200,attack:"穿牆代碼",super:"系統當機",color:"#58f2c0",hp:880,damage:82,range:430,speed:170,attackType:"hacker",superSkill:{type:"emp"}},
    {name:"吞噬怪・貪食者",short:"貪食者",role:"擊殺成長・吞噬控制",rarity:"稀有",unlockCost:120,attack:"成長撕咬",super:"一口吞下",color:"#91d45e",hp:1370,damage:120,range:105,speed:145,attackType:"devourer",superSkill:{type:"swallow"}},
    {name:"賭徒・梭哈",short:"梭哈",role:"隨機傷害・命運輪盤",rarity:"普通",unlockCost:80,attack:"骰子傷害",super:"輪盤賭",color:"#ffd267",hp:1000,damage:100,range:330,speed:235,attackType:"dice",superSkill:{type:"roulette"}},
    {name:"鏡像師・艾麗絲",short:"艾麗絲",role:"反彈碎片・反射屏障",rarity:"史詩",unlockCost:210,attack:"反彈玻璃碎片",super:"鏡像反射",color:"#c1eaff",hp:940,damage:78,range:360,speed:280,attackType:"glass",superSkill:{type:"mirror"}},
    {name:"礦工・鑽頭哥",short:"鑽頭哥",role:"近戰穿牆・無敵潛行",rarity:"稀有",unlockCost:120,attack:"鐵鏟近戰",super:"地底潛行",color:"#c99a68",hp:1300,damage:112,range:105,speed:155,attackType:"miner",superSkill:{type:"underground"}},
    {name:"大廚・阿基",short:"阿基",role:"掉落治療・灼熱滑油",rarity:"普通",unlockCost:85,attack:"平底鍋小籠包",super:"滾燙油鍋",color:"#ff9a55",hp:1120,damage:98,range:280,speed:160,attackType:"chef",superSkill:{type:"oil"}},
    {name:"複製人・Ditto",short:"Ditto",role:"複製敵人・全能變身",rarity:"傳奇",unlockCost:250,attack:"複製能量球",super:"完美拷貝",color:"#d2aaff",hp:1000,damage:88,range:350,speed:175,attackType:"energy",superSkill:{type:"copy"}}
  ];

  const abilityDescriptions={
    yoyo:{attackDescription:"甩出溜溜球；飛到射程盡頭後原地旋轉 1 秒，再收回。",superDescription:"把溜溜球釘向目標並高速拉近；途中撞到的敵人會暈眩。"},
    boxer:{attackDescription:"向前連續出拳並微幅突進；第三拳會把敵人擊退。",superDescription:"進入 1.5 秒反擊架勢；擋下第一下攻擊並瞬間反擊攻擊者。"},
    spray:{attackDescription:"丟出噴漆罐，命中處留下短暫區域，踩上去可加速。",superDescription:"跳過牆壁衝向目標，落地震退附近敵人並補回一發彈藥。"},
    shuriken:{attackDescription:"扇形丟出三枚手裏劍；近距離命中傷害更高。",superDescription:"留下一個會追敵攻擊的分身，本體隱身 2.5 秒。"},
    springBall:{attackDescription:"化作彈珠衝撞敵人；撞到牆壁會反彈並提升威力。",superDescription:"朝指定方向連跳四次；落地範圍逐次擴大，最後把敵人吸向中心。"},
    vampire:{attackDescription:"以扇形蝙蝠攻擊前方敵人，並依造成的傷害回復生命。",superDescription:"化為蝙蝠雲飛行 2 秒；穿過敵人會偷取其部分最大生命。"},
    billiard:{attackDescription:"擊出可反彈兩次的母球；每次反彈都會增加傷害。",superDescription:"射出巨型撞球，撞中敵人會將其擊飛並造成連鎖碰撞。"},
    archer:{attackDescription:"短按散射三箭；按住蓄力可提高箭矢傷害、粗度與射程。",superDescription:"射出貫穿敵人與牆壁的巨箭，距離越遠傷害越高。"},
    boomerang:{attackDescription:"投出迴力鏢，飛出與折返途中都能命中敵人。",superDescription:"向兩側投出巨型迴力鏢，在目標附近交會切割。"},
    revolver:{attackDescription:"快速射出左輪子彈；六發打完後需要較長時間裝填。",superDescription:"鎖定視野內敵人 1.5 秒，之後對鎖定目標必中爆擊。"},
    sniper:{attackDescription:"站定瞄準後射擊；子彈會隨飛行距離增加傷害。",superDescription:"架設瞄準鏡一段時間，下一發普攻變成可穿透護盾的雷射。"},
    catapult:{attackDescription:"拋射巨石，可越過牆壁並在落點造成範圍傷害。",superDescription:"召下隕石造成範圍傷害與暈眩，之後分裂成六顆爆炸碎石。"},
    homing:{attackDescription:"發射會轉向追蹤敵人的螺栓。",superDescription:"在原地建造一座持續存在、會自動攻擊敵人的砲台。"},
    bees:{attackDescription:"放出三隻直線飛行的蜜蜂；命中後會持續造成毒傷。",superDescription:"放置蜂巢，持續孵化會追擊附近敵人的蜜蜂。"},
    puppetString:{attackDescription:"揮出絲線攻擊最近敵人，並把對方拉近一段距離。",superDescription:"在敵人附近召喚傀儡，短時間模仿目標走位並攻擊。"},
    bomb:{attackDescription:"丟出會彈跳兩次的定時炸彈，在引信結束時範圍爆炸。",superDescription:"放置隱形 C4；再次施放大招可手動引爆。"},
    magnet:{attackDescription:"交替發射正、負極磁球；同一敵人被相反磁極命中會爆炸。",superDescription:"放出黑洞磁鐵，吸引並短暫定住範圍內敵人與飛行道具。"},
    pickaxe:{attackDescription:"用稿子敲擊前方敵人；每次命中累積築牆能量。",superDescription:"在指定位置建造實體磚牆；累積能量越多，牆段越多。"},
    cards:{attackDescription:"投出撲克牌；每第四張是帶有額外效果的鬼牌。",superDescription:"命中敵人後與其瞬間交換位置。"},
    sonic:{attackDescription:"發射可穿透敵人的音波；命中友軍會為其治療。",superDescription:"展開音響結界；敵人在範圍內無法攻擊，友軍則會加速。"},
    medic:{attackDescription:"射出麻醉針；命中敵人會造成傷害與緩速，命中友軍會治療。",superDescription:"連結血量最低的友軍，使其短時間免死並持續回血；沒有友軍時會連結自己。"},
    clock:{attackDescription:"發射時鐘齒輪；命中敵人會增加其裝填延遲。",superDescription:"回到數秒前的位置與生命狀態。"},
    hypnosis:{attackDescription:"發射螺旋波；連續命中同一敵人三次會使其方向混亂。",superDescription:"使最近敵人在短時間內陷入混亂。"},
    hacker:{attackDescription:"發射可穿透牆壁與敵人的數據彈。",superDescription:"釋放全場 EMP，使敵人暫時無法施放大招並暴露草叢位置。"},
    devourer:{attackDescription:"撕咬前方近距離敵人，並依造成的傷害回復生命。",superDescription:"吞下最近敵人並帶著移動；效果結束後將其吐出。"},
    dice:{attackDescription:"投出骰子；點數越高，這次攻擊傷害越大。",superDescription:"啟動命運輪盤，隨機觸發一種效果。"},
    glass:{attackDescription:"發射三枚玻璃碎片；碰牆可反彈並分裂。",superDescription:"在身前展開鏡面，短時間反射打來的敵方攻擊。"},
    miner:{attackDescription:"用鐵鏟敲擊前方近距離敵人。",superDescription:"鑽入地下快速穿牆移動並免疫傷害，鑽出時震退附近敵人。"},
    chef:{attackDescription:"丟出平底鍋攻擊；命中後會留下可拾取的治療包子。",superDescription:"倒出一條熱油地帶；敵人經過時會滑行並持續受傷。"},
    energy:{attackDescription:"發射一顆造成基本傷害的能量球。",superDescription:"複製指定敵人的角色、生命比例與技能，持續 10 秒。"}
  };
  for(const hero of heroes){
    const description=abilityDescriptions[hero.attackType];
    if(!description)throw new Error(`Missing ability description for ${hero.attackType}`);
    Object.assign(hero,description);
  }

  const spriteStyles=[
    {hair:"#194554",head:"swept",prop:"yoyo",accent:"#9af4ff"},
    {hair:"#4e2324",head:"spikes",prop:"gloves",accent:"#ffd18b"},
    {hair:"#51381d",head:"cap",prop:"spray",accent:"#b9ff74"},
    {hair:"#122d35",head:"ninja",prop:"shuriken",accent:"#d7fff8"},
    {hair:"#4b7f35",head:"antenna",prop:"spring",accent:"#d8ff9b"},
    {hair:"#352344",head:"vampire",prop:"bats",accent:"#f0c2ff"},
    {hair:"#172331",head:"billiard",prop:"cue",accent:"#e6f4ff"},
    {hair:"#40532b",head:"hood",prop:"bow",accent:"#efffc4"},
    {hair:"#593e1c",head:"band",prop:"boomerang",accent:"#fff0aa"},
    {hair:"#51351f",head:"cowboy",prop:"revolver",accent:"#ffe0a2"},
    {hair:"#2b4453",head:"visor",prop:"rifle",accent:"#cbf3ff"},
    {hair:"#514337",head:"stone",prop:"rock",accent:"#efe0c8"},
    {hair:"#354d42",head:"engineer",prop:"wrench",accent:"#d1ffe1"},
    {hair:"#514218",head:"bee",prop:"bee",accent:"#fff1a1"},
    {hair:"#412e46",head:"puppet",prop:"strings",accent:"#ffd1eb"},
    {hair:"#3d2721",head:"bomb",prop:"bomb",accent:"#ffd2ad"},
    {hair:"#263752",head:"goggles",prop:"magnet",accent:"#d5dfff"},
    {hair:"#483c28",head:"block",prop:"pickaxe",accent:"#f2e7bf"},
    {hair:"#332544",head:"topHat",prop:"cards",accent:"#f4d8ff"},
    {hair:"#512d49",head:"catphones",prop:"sound",accent:"#ffd9ed"},
    {hair:"#344b41",head:"doctor",prop:"syringe",accent:"#e0fff2"},
    {hair:"#263d48",head:"clock",prop:"clock",accent:"#dcfaff"},
    {hair:"#342546",head:"spiral",prop:"spiral",accent:"#ecd7ff"},
    {hair:"#153d37",head:"hacker",prop:"tablet",accent:"#b4ffe8"},
    {hair:"#354c20",head:"monster",prop:"fangs",accent:"#e4ffb2"},
    {hair:"#58451e",head:"gambler",prop:"dice",accent:"#fff0ba"},
    {hair:"#334454",head:"mirror",prop:"mirror",accent:"#e5f7ff"},
    {hair:"#513a28",head:"miner",prop:"drill",accent:"#ffe0b7"},
    {hair:"#60341e",head:"chef",prop:"pan",accent:"#ffe1c1"},
    {hair:"#45305c",head:"clone",prop:"clone",accent:"#f3ddff"}
  ];

  function roundedPath(ctx,x,y,w,h,r){
    const radius=Math.min(r,w/2,h/2);
    ctx.beginPath();ctx.moveTo(x+radius,y);ctx.lineTo(x+w-radius,y);ctx.quadraticCurveTo(x+w,y,x+w,y+radius);ctx.lineTo(x+w,y+h-radius);ctx.quadraticCurveTo(x+w,y+h,x+w-radius,y+h);ctx.lineTo(x+radius,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-radius);ctx.lineTo(x,y+radius);ctx.quadraticCurveTo(x,y,x+radius,y);ctx.closePath();
  }
  function drawHeroProp(ctx,prop,color,accent){
    ctx.save();ctx.lineCap="round";ctx.lineJoin="round";ctx.lineWidth=2;ctx.strokeStyle="#162738";ctx.fillStyle=color;
    if(prop==="yoyo"){ctx.strokeStyle=accent;ctx.beginPath();ctx.moveTo(-2,-2);ctx.quadraticCurveTo(8,-7,12,1);ctx.stroke();ctx.fillStyle=accent;ctx.beginPath();ctx.arc(13,4,5,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#162738";ctx.stroke();ctx.beginPath();ctx.arc(13,4,1.5,0,Math.PI*2);ctx.fillStyle="#162738";ctx.fill()}
    else if(prop==="gloves"){ctx.fillStyle="#ed5d56";ctx.beginPath();ctx.arc(11,1,6,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle="#ff9d87";ctx.beginPath();ctx.arc(11,1,2.6,Math.PI,Math.PI*2);ctx.stroke()}
    else if(prop==="spray"){roundedPath(ctx,7,-4,9,18,3);ctx.fillStyle=accent;ctx.fill();ctx.stroke();ctx.fillStyle="#394958";ctx.fillRect(9,-7,5,4);ctx.fillStyle="#d8f6ff";ctx.fillRect(10,-2,2,7)}
    else if(prop==="shuriken"){ctx.translate(13,2);ctx.rotate(Math.PI/4);ctx.fillStyle="#dcecf2";ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(2,-2);ctx.lineTo(8,0);ctx.lineTo(2,2);ctx.lineTo(0,8);ctx.lineTo(-2,2);ctx.lineTo(-8,0);ctx.lineTo(-2,-2);ctx.closePath();ctx.fill();ctx.stroke()}
    else if(prop==="spring"){ctx.strokeStyle=accent;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(9,-8);for(let i=0;i<5;i++)ctx.lineTo(i%2?10:17,-5+i*4);ctx.stroke();ctx.fillStyle="#baf080";ctx.beginPath();ctx.arc(13,12,4,0,Math.PI*2);ctx.fill();ctx.stroke()}
    else if(prop==="bats"){ctx.fillStyle="#332448";ctx.beginPath();ctx.moveTo(8,1);ctx.lineTo(11,-5);ctx.lineTo(14,0);ctx.lineTo(18,-4);ctx.lineTo(17,5);ctx.lineTo(13,8);ctx.closePath();ctx.fill();ctx.stroke()}
    else if(prop==="cue"||prop==="rifle"||prop==="drill"){ctx.strokeStyle=prop==="cue"?"#d3a56e":prop==="rifle"?"#496575":"#c88a50";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(7,11);ctx.lineTo(17,-9);ctx.stroke();ctx.lineWidth=1;ctx.strokeStyle=accent;ctx.beginPath();ctx.moveTo(8,9);ctx.lineTo(18,-11);ctx.stroke()}
    else if(prop==="bow"){ctx.strokeStyle="#9f7243";ctx.lineWidth=3;ctx.beginPath();ctx.arc(13,0,10,-1.05,1.05);ctx.stroke();ctx.strokeStyle=accent;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(3,-9);ctx.lineTo(3,9);ctx.stroke();ctx.beginPath();ctx.moveTo(2,0);ctx.lineTo(18,0);ctx.stroke()}
    else if(prop==="boomerang"){ctx.fillStyle=accent;ctx.beginPath();ctx.moveTo(5,-5);ctx.lineTo(18,0);ctx.lineTo(8,4);ctx.lineTo(14,0);ctx.closePath();ctx.fill();ctx.stroke()}
    else if(prop==="revolver"){roundedPath(ctx,8,-2,13,6,2);ctx.fillStyle="#a5aab0";ctx.fill();ctx.stroke();ctx.fillStyle="#78533d";roundedPath(ctx,8,2,5,10,1);ctx.fill();ctx.stroke();ctx.fillStyle="#ffd36f";ctx.beginPath();ctx.arc(11,1,1.4,0,Math.PI*2);ctx.fill()}
    else if(prop==="rock"){ctx.fillStyle="#a9977d";ctx.beginPath();ctx.moveTo(7,8);ctx.lineTo(8,-3);ctx.lineTo(15,-7);ctx.lineTo(21,0);ctx.lineTo(18,10);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle="#e1cfad";ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(15,-4);ctx.stroke()}
    else if(prop==="wrench"||prop==="pickaxe"){ctx.strokeStyle="#aebbc3";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(8,10);ctx.lineTo(17,-8);ctx.stroke();ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(13,-7);ctx.lineTo(20,-10);ctx.moveTo(13,-7);ctx.lineTo(15,-1);ctx.stroke()}
    else if(prop==="bee"){ctx.fillStyle="#f2c743";ctx.beginPath();ctx.ellipse(14,2,5,4,.2,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.strokeStyle="#3b3426";ctx.beginPath();ctx.moveTo(13,-2);ctx.lineTo(13,6);ctx.moveTo(17,-1);ctx.lineTo(17,5);ctx.stroke();ctx.fillStyle="#f4ffff";ctx.beginPath();ctx.ellipse(11,-3,3,2,-.5,0,Math.PI*2);ctx.ellipse(17,-4,3,2,.5,0,Math.PI*2);ctx.fill()}
    else if(prop==="strings"){ctx.strokeStyle=accent;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(8,-9);ctx.lineTo(17,10);ctx.moveTo(12,-10);ctx.lineTo(17,10);ctx.moveTo(17,10);ctx.lineTo(21,6);ctx.stroke()}
    else if(prop==="bomb"){ctx.fillStyle="#344450";ctx.beginPath();ctx.arc(14,3,7,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.strokeStyle="#ffd47a";ctx.beginPath();ctx.moveTo(14,-4);ctx.quadraticCurveTo(19,-10,17,-12);ctx.stroke();ctx.fillStyle="#fff0a0";ctx.beginPath();ctx.arc(17,-12,2,0,Math.PI*2);ctx.fill()}
    else if(prop==="magnet"){ctx.strokeStyle="#e65e6b";ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(9,-5);ctx.lineTo(9,4);ctx.quadraticCurveTo(9,12,16,12);ctx.quadraticCurveTo(22,12,22,4);ctx.lineTo(22,-5);ctx.stroke();ctx.strokeStyle="#cde4ff";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(7,-7);ctx.lineTo(11,-7);ctx.moveTo(20,-7);ctx.lineTo(24,-7);ctx.stroke()}
    else if(prop==="cards"){for(let i=0;i<2;i++){ctx.save();ctx.translate(12+i*4,-1-i*2);ctx.rotate(-.16);roundedPath(ctx,-4,-7,9,14,1);ctx.fillStyle=i?accent:"#fff";ctx.fill();ctx.stroke();ctx.fillStyle=color;ctx.beginPath();ctx.arc(0,0,1.5,0,Math.PI*2);ctx.fill();ctx.restore()}}
    else if(prop==="sound"){ctx.fillStyle=accent;ctx.beginPath();ctx.moveTo(8,-3);ctx.lineTo(13,-3);ctx.lineTo(19,-8);ctx.lineTo(19,8);ctx.lineTo(13,3);ctx.lineTo(8,3);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.beginPath();ctx.arc(18,0,8,-.8,.8);ctx.stroke()}
    else if(prop==="syringe"){ctx.rotate(-.55);ctx.fillStyle="#e8ffff";roundedPath(ctx,9,-7,7,17,1);ctx.fill();ctx.stroke();ctx.strokeStyle="#6cbda4";ctx.beginPath();ctx.moveTo(12,-9);ctx.lineTo(12,10);ctx.moveTo(8,-4);ctx.lineTo(17,-4);ctx.moveTo(12,10);ctx.lineTo(12,16);ctx.stroke()}
    else if(prop==="clock"){ctx.fillStyle="#ffe28a";ctx.beginPath();ctx.arc(15,1,7,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.strokeStyle="#3c3b35";ctx.beginPath();ctx.moveTo(15,1);ctx.lineTo(15,-4);ctx.moveTo(15,1);ctx.lineTo(19,3);ctx.stroke()}
    else if(prop==="spiral"){ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<=36;i++){const a=i*.34,r=1+i*.16,x=14+Math.cos(a)*r,y=1+Math.sin(a)*r;if(!i)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.stroke()}
    else if(prop==="tablet"){roundedPath(ctx,7,-8,14,20,2);ctx.fillStyle="#101e2b";ctx.fill();ctx.stroke();ctx.fillStyle=accent;for(let i=0;i<3;i++)ctx.fillRect(10,-4+i*4,8-i,1.5)}
    else if(prop==="fangs"){ctx.fillStyle="#dcff9e";ctx.beginPath();ctx.moveTo(7,-2);ctx.lineTo(20,-2);ctx.lineTo(17,8);ctx.lineTo(14,3);ctx.lineTo(11,8);ctx.closePath();ctx.fill();ctx.stroke()}
    else if(prop==="dice"){roundedPath(ctx,8,-5,13,13,3);ctx.fillStyle="#f7f1df";ctx.fill();ctx.stroke();ctx.fillStyle="#d84e55";for(const [dx,dy] of [[11,-2],[18,-2],[14,1],[11,5],[18,5]]){ctx.beginPath();ctx.arc(dx,dy,1,0,Math.PI*2);ctx.fill()}}
    else if(prop==="mirror"){roundedPath(ctx,8,-10,12,22,5);ctx.fillStyle="#bdeaff";ctx.fill();ctx.stroke();ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(12,-6);ctx.lineTo(10,0);ctx.moveTo(17,2);ctx.lineTo(14,8);ctx.stroke()}
    else if(prop==="pan"){ctx.fillStyle="#9baab3";ctx.beginPath();ctx.arc(12,1,7,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.strokeStyle="#795840";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(18,5);ctx.lineTo(23,11);ctx.stroke()}
    else if(prop==="clone"){ctx.fillStyle="#e7d5ff";ctx.beginPath();ctx.arc(13,2,5,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle="#b99ce0";ctx.beginPath();ctx.arc(21,-5,3,0,Math.PI*2);ctx.fill();ctx.stroke()}
    ctx.restore();
  }
  function drawHeroHeadgear(ctx,style,color){
    ctx.save();ctx.lineJoin="round";ctx.lineCap="round";ctx.lineWidth=2;ctx.strokeStyle="#172738";ctx.fillStyle=style.hair;
    if(style.head==="cowboy"){ctx.beginPath();ctx.ellipse(0,-25,17,4,0,0,Math.PI*2);ctx.fillStyle="#8b5d37";ctx.fill();ctx.stroke();roundedPath(ctx,-9,-38,18,14,5);ctx.fillStyle="#9e7042";ctx.fill();ctx.stroke();ctx.fillStyle="#e8c978";ctx.fillRect(-8,-29,16,3)}
    else if(style.head==="topHat"){roundedPath(ctx,-10,-42,20,21,3);ctx.fill();ctx.stroke();ctx.fillRect(-15,-23,30,4);ctx.strokeRect(-15,-23,30,4);ctx.fillStyle=style.accent;ctx.fillRect(-9,-27,18,3)}
    else if(style.head==="chef"){roundedPath(ctx,-13,-39,26,18,8);ctx.fill();ctx.stroke();ctx.fillRect(-12,-25,24,5);ctx.strokeRect(-12,-25,24,5)}
    else if(style.head==="hood"||style.head==="ninja"||style.head==="vampire"||style.head==="hacker"){ctx.beginPath();ctx.moveTo(-15,-18);ctx.quadraticCurveTo(-20,-42,0,-40);ctx.quadraticCurveTo(20,-42,15,-18);ctx.lineTo(11,-22);ctx.quadraticCurveTo(0,-31,-11,-22);ctx.closePath();ctx.fill();ctx.stroke();if(style.head==="vampire"){ctx.fillStyle="#3b2947";ctx.beginPath();ctx.moveTo(-15,-19);ctx.lineTo(-22,-7);ctx.lineTo(-9,-13);ctx.lineTo(0,-6);ctx.lineTo(8,-13);ctx.lineTo(21,-7);ctx.lineTo(15,-20);ctx.closePath();ctx.fill();ctx.stroke()}}
    else if(style.head==="cap"||style.head==="engineer"||style.head==="miner"||style.head==="gambler"){ctx.beginPath();ctx.ellipse(0,-28,14,9,0,Math.PI,Math.PI*2);ctx.lineTo(17,-24);ctx.quadraticCurveTo(8,-20,0,-22);ctx.closePath();ctx.fill();ctx.stroke();if(style.head==="miner"){ctx.fillStyle="#ffe1a0";ctx.beginPath();ctx.ellipse(0,-29,4,5,0,0,Math.PI*2);ctx.fill();ctx.stroke()}}
    else if(style.head==="band"||style.head==="swept"||style.head==="spikes"||style.head==="puppet"||style.head==="block"){ctx.beginPath();ctx.moveTo(-12,-19);ctx.quadraticCurveTo(-13,-37,-2,-37);ctx.quadraticCurveTo(9,-39,13,-24);ctx.lineTo(8,-28);ctx.lineTo(4,-22);ctx.lineTo(0,-28);ctx.lineTo(-6,-21);ctx.closePath();ctx.fill();ctx.stroke();if(style.head==="band"){ctx.fillStyle=style.accent;ctx.fillRect(-14,-29,28,4);ctx.strokeRect(-14,-29,28,4)}if(style.head==="block"){ctx.fillStyle="#8e7850";ctx.fillRect(-13,-36,26,8);ctx.strokeRect(-13,-36,26,8)}}
    else if(style.head==="goggles"||style.head==="visor"||style.head==="mirror"||style.head==="billiard"){ctx.fillStyle=style.hair;ctx.beginPath();ctx.arc(0,-24,14,Math.PI,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle=style.head==="billiard"?"#15191d":style.head==="mirror"?"#a9e5ff":"#334958";ctx.beginPath();ctx.ellipse(0,-24,14,5,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle=style.accent;ctx.beginPath();ctx.ellipse(-5,-24,4,3,0,0,Math.PI*2);ctx.ellipse(5,-24,4,3,0,0,Math.PI*2);ctx.fill();ctx.stroke()}
    else if(style.head==="catphones"||style.head==="doctor"||style.head==="clock"||style.head==="bee"||style.head==="antenna"||style.head==="clone"||style.head==="spiral"){ctx.beginPath();ctx.arc(0,-24,13,Math.PI,Math.PI*2);ctx.fill();ctx.stroke();if(style.head==="catphones"){ctx.fillStyle=style.hair;for(const sign of [-1,1]){ctx.beginPath();ctx.moveTo(sign*8,-31);ctx.lineTo(sign*14,-42);ctx.lineTo(sign*17,-28);ctx.closePath();ctx.fill();ctx.stroke()}ctx.strokeStyle=style.accent;ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,-24,16,Math.PI,Math.PI*2);ctx.stroke();ctx.fillStyle="#273542";ctx.fillRect(-18,-24,5,10);ctx.fillRect(13,-24,5,10)}else if(style.head==="doctor"){ctx.fillStyle="#f1fff8";roundedPath(ctx,-10,-35,20,9,3);ctx.fill();ctx.stroke();ctx.fillStyle="#e95866";ctx.fillRect(-2,-33,4,5);ctx.fillRect(-5,-30,10,2)}else if(style.head==="clock"){ctx.fillStyle="#ffd976";ctx.beginPath();ctx.arc(0,-35,7,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.strokeStyle="#3c3e42";ctx.beginPath();ctx.moveTo(0,-35);ctx.lineTo(0,-40);ctx.moveTo(0,-35);ctx.lineTo(4,-33);ctx.stroke()}else if(style.head==="antenna"||style.head==="bee"){ctx.strokeStyle=style.accent;ctx.lineWidth=2;for(const sign of [-1,1]){ctx.beginPath();ctx.moveTo(sign*6,-34);ctx.quadraticCurveTo(sign*14,-45,sign*12,-48);ctx.stroke();ctx.fillStyle=style.accent;ctx.beginPath();ctx.arc(sign*12,-48,3,0,Math.PI*2);ctx.fill();ctx.stroke()}}else if(style.head==="clone"){ctx.fillStyle=style.accent;ctx.beginPath();ctx.arc(0,-35,8,Math.PI,Math.PI*2);ctx.fill();ctx.stroke()}else{ctx.fillStyle=style.accent;ctx.beginPath();ctx.arc(0,-35,6,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.strokeStyle=style.hair;ctx.beginPath();ctx.arc(0,-35,3,0,Math.PI*1.6);ctx.stroke()}}
    ctx.restore();
  }
  function drawHero(ctx,hero,x,y,size,facing=1,opacity=1,skin=null){
    if(!hero)return;
    const index=heroes.indexOf(hero),baseStyle=hero.spriteStyle||spriteStyles[index]||spriteStyles[0],style=skin?{...baseStyle,hair:skin.hair||baseStyle.hair,accent:skin.accent||baseStyle.accent}:baseStyle,heroColor=skin&&skin.color||hero.color,scale=size/26;
    ctx.save();ctx.translate(x,y);ctx.scale(scale*(facing<0?-1:1),scale);ctx.globalAlpha*=opacity;ctx.lineJoin="round";ctx.lineCap="round";
    ctx.fillStyle="#0006";ctx.beginPath();ctx.ellipse(0,19,20,6,0,0,Math.PI*2);ctx.fill();
    if(style.head==="vampire"){ctx.fillStyle="#483351";ctx.strokeStyle="#172738";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-12,-3);ctx.lineTo(-21,14);ctx.lineTo(-10,10);ctx.lineTo(0,16);ctx.lineTo(10,10);ctx.lineTo(21,14);ctx.lineTo(12,-3);ctx.closePath();ctx.fill();ctx.stroke()}
    const legWidth=style.body==="round"?11:9,legX=style.body==="wide"||style.body==="heavy"?12:11;
    ctx.fillStyle="#1e2b39";roundedPath(ctx,-legX,10,legWidth,11,3);ctx.fill();ctx.strokeStyle="#111d2a";ctx.lineWidth=2;ctx.stroke();roundedPath(ctx,legX-legWidth,10,legWidth,11,3);ctx.fill();ctx.stroke();
    const armWidth=style.body==="wide"||style.body==="heavy"?10:8,armX=style.body==="wide"||style.body==="heavy"?15:15;
    ctx.fillStyle="#202d38";roundedPath(ctx,-armX,-6,armWidth,17,4);ctx.fill();ctx.stroke();roundedPath(ctx,armX-armWidth,-6,armWidth,17,4);ctx.fill();ctx.stroke();
    ctx.fillStyle=heroColor;
    if(style.body==="round"){ctx.beginPath();ctx.ellipse(0,3,15,15,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#172738";ctx.lineWidth=2.2;ctx.stroke()}
    else if(style.body==="block"||style.body==="android"){roundedPath(ctx,-15,-9,30,24,style.body==="block"?2:5);ctx.fill();ctx.strokeStyle="#172738";ctx.lineWidth=2.2;ctx.stroke()}
    else if(style.body==="slim"||style.body==="hood"){roundedPath(ctx,-10,-8,20,22,6);ctx.fill();ctx.strokeStyle="#172738";ctx.lineWidth=2.2;ctx.stroke()}
    else{roundedPath(ctx,-15,-8,30,22,style.body==="wide"||style.body==="heavy"?5:7);ctx.fill();ctx.strokeStyle="#172738";ctx.lineWidth=2.2;ctx.stroke()}
    if(style.body==="armor"||style.body==="heavy"){ctx.fillStyle=style.accent;ctx.beginPath();ctx.moveTo(-14,-6);ctx.lineTo(-20,-3);ctx.lineTo(-15,4);ctx.lineTo(-10,1);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(14,-6);ctx.lineTo(20,-3);ctx.lineTo(15,4);ctx.lineTo(10,1);ctx.closePath();ctx.fill();ctx.stroke()}
    if(style.body==="android"){ctx.fillStyle="#152735";roundedPath(ctx,-7,-4,14,12,2);ctx.fill();ctx.strokeStyle=style.accent;ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle=style.accent;ctx.beginPath();ctx.arc(0,2,2,0,Math.PI*2);ctx.fill()}
    if(style.body==="block"){ctx.fillStyle=style.accent;ctx.fillRect(-11,-6,22,4);ctx.fillStyle="#4b4438";ctx.fillRect(-8,0,16,8)}
    if(style.body==="apron"){ctx.fillStyle="#f5e8ce";ctx.beginPath();ctx.moveTo(-8,-5);ctx.lineTo(8,-5);ctx.lineTo(11,14);ctx.lineTo(-11,14);ctx.closePath();ctx.fill();ctx.strokeStyle="#695943";ctx.lineWidth=1.4;ctx.stroke();ctx.fillStyle=heroColor;ctx.fillRect(-3,1,6,2)}
    if(style.body==="coat"||style.body==="cape"){ctx.fillStyle=style.body==="cape"?"#352744":heroColor;ctx.beginPath();ctx.moveTo(-12,-5);ctx.lineTo(-17,15);ctx.lineTo(-5,11);ctx.lineTo(0,15);ctx.lineTo(5,11);ctx.lineTo(17,15);ctx.lineTo(12,-5);ctx.closePath();ctx.globalAlpha*=style.body==="cape"?.8:1;ctx.fill();ctx.globalAlpha=opacity;ctx.strokeStyle="#172738";ctx.lineWidth=1.5;ctx.stroke()}
    ctx.fillStyle=style.accent;roundedPath(ctx,-3,-5,6,15,2);ctx.fill();
    if(skin&&skin.motif)drawSkinEmblem(ctx,skin.motif,skin.accent||style.accent);
    ctx.fillStyle="#1a2631";roundedPath(ctx,-13,7,26,5,2);ctx.fill();ctx.fillStyle="#e7cc76";roundedPath(ctx,-2,6,5,6,1);ctx.fill();ctx.strokeStyle="#172738";ctx.lineWidth=1.4;ctx.stroke();
    ctx.fillStyle="#e8b99a";ctx.beginPath();ctx.arc(0,-16,11,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#172738";ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle="#e8b99a";ctx.beginPath();ctx.arc(-10,-16,3,0,Math.PI*2);ctx.arc(10,-16,3,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle=style.hair;ctx.beginPath();ctx.arc(0,-20,10,Math.PI,Math.PI*2);ctx.lineTo(10,-17);ctx.quadraticCurveTo(4,-21,0,-18);ctx.quadraticCurveTo(-5,-15,-10,-18);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle="#152632";ctx.beginPath();ctx.arc(-4,-15,1.2,0,Math.PI*2);ctx.arc(4,-15,1.2,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle="#8a493e";ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-2,-10);ctx.quadraticCurveTo(0,-9,2,-10);ctx.stroke();
    if(style.head==="ninja"||style.head==="hacker"){ctx.fillStyle=hero.color;ctx.fillRect(-9,-13,18,5);ctx.fillStyle=style.accent;ctx.fillRect(-5,-12,3,1)}
    if(style.head==="monster"||style.body==="monster"){ctx.fillStyle="#efffae";ctx.beginPath();ctx.moveTo(-6,-10);ctx.lineTo(-3,-10);ctx.lineTo(-5,-5);ctx.closePath();ctx.moveTo(3,-10);ctx.lineTo(6,-10);ctx.lineTo(5,-5);ctx.closePath();ctx.fill()}
    drawHeroHeadgear(ctx,style,hero.color);
    ctx.strokeStyle="#172738";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(9,-2);ctx.lineTo(13,1);ctx.stroke();ctx.fillStyle="#e8b99a";ctx.beginPath();ctx.arc(13,1,3.5,0,Math.PI*2);ctx.fill();ctx.stroke();
    drawHeroProp(ctx,style.prop,hero.color,style.accent);
    if(style.head==="engineer"||style.head==="miner"){ctx.fillStyle=style.accent;ctx.beginPath();ctx.arc(-5,-25,3,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#172738";ctx.lineWidth=1.5;ctx.stroke()}
    if(style.head==="mirror"){ctx.strokeStyle="#f8ffff";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-7,-27);ctx.lineTo(-3,-30);ctx.stroke()}
    ctx.restore();
  }
  function drawStructure(ctx,structure,color,ownerHero){
    const{x,y}=structure;
    ctx.save();ctx.translate(x,y);ctx.strokeStyle="#162738";ctx.lineWidth=3;ctx.lineJoin="round";
    if(structure.type==="shadow"||structure.type==="puppet"){drawHero(ctx,ownerHero,0,0,17,1,.72)}
    else if(structure.type==="wall"){ctx.fillStyle="#9b7758";ctx.fillRect(-25,-18,50,36);ctx.strokeRect(-25,-18,50,36);ctx.beginPath();ctx.moveTo(-25,0);ctx.lineTo(25,0);ctx.moveTo(0,-18);ctx.lineTo(0,0);ctx.moveTo(-12,0);ctx.lineTo(-12,18);ctx.stroke()}
    else if(structure.type==="turret"){ctx.fillStyle="#526a79";ctx.fillRect(-15,-12,30,24);ctx.fillRect(-5,-23,10,14);ctx.strokeRect(-15,-12,30,24);ctx.strokeStyle=color;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,-19);ctx.lineTo(20,-19);ctx.stroke()}
    else if(structure.type==="hive"){ctx.fillStyle="#f1c84e";ctx.beginPath();ctx.moveTo(0,-18);ctx.lineTo(17,-9);ctx.lineTo(17,9);ctx.lineTo(0,18);ctx.lineTo(-17,9);ctx.lineTo(-17,-9);ctx.closePath();ctx.fill();ctx.strokeStyle="#574625";ctx.stroke();ctx.fillStyle="#49341e";ctx.beginPath();ctx.arc(0,5,5,0,Math.PI*2);ctx.fill()}
    else{ctx.fillStyle="#313c47";ctx.beginPath();ctx.arc(0,0,12,0,Math.PI*2);ctx.fill();ctx.strokeStyle=color;ctx.stroke();ctx.fillStyle="#ef835f";ctx.beginPath();ctx.arc(0,0,4,0,Math.PI*2);ctx.fill()}
    ctx.restore();
  }
  heroes.forEach((hero,index)=>{hero.spriteStyle=spriteStyles[index]});

  const rarityTiers=[
    {name:"初始",diamondCost:0,heroIndices:[9]},
    {name:"稀有",diamondCost:160,heroIndices:[1,11,12,27,28,15,20]},
    {name:"超稀有",diamondCost:430,heroIndices:[6,7,10,13,4,2,19]},
    {name:"史詩",diamondCost:925,heroIndices:[0,3,8,5,16,23]},
    {name:"神話",diamondCost:1900,heroIndices:[18,17,26,24,22]},
    {name:"傳奇",diamondCost:3800,heroIndices:[21,14,25,29]}
  ];
  rarityTiers.forEach(tier=>tier.heroIndices.forEach(index=>{heroes[index].rarity=tier.name;heroes[index].unlockCost=tier.diamondCost}));

  const skins=[
    {id:"neon",name:"霓虹雨",rarity:"史詩",effect:"spark",filter:"hue-rotate(70deg) saturate(1.7)",color:"#39cfe8",accent:"#b4fbff",hair:"#153a52",glow:"#57f7ff"},
    {id:"gold",name:"金色風暴",rarity:"傳奇",effect:"crown",filter:"sepia(1) saturate(2.2)",color:"#d49e36",accent:"#ffe59a",hair:"#594015",glow:"#ffd34f"}
  ];
  const skinPalettes=[
    {rarity:"稀有",suffix:"雨境巡衛",effect:"aura",colors:[195,145,42]},
    {rarity:"超稀有",suffix:"星塵旅者",effect:"glow",colors:[280,190,55]},
    {rarity:"史詩",suffix:"雷霆守望",effect:"spark",colors:[325,210,35]},
    {rarity:"傳奇",suffix:"永恆風暴",effect:"crown",colors:[48,165,270]}
  ];
  const skinColors=skinPalettes.map(palette=>palette.colors);
  const skinMotifs=["orbit","fist","spray","shuriken","spring","bat","eight","arrow","boomerang","bullet","scope","meteor","gear","bee","strings","bomb","magnet","pickaxe","card","sound","cross","clock","spiral","code","fang","dice","mirror","drill","bao","clone"];
  const bodyStyles=["slim","wide","slim","slim","round","cape","heavy","hood","slim","coat","slim","heavy","armor","slim","coat","round","armor","block","coat","slim","coat","slim","slim","android","monster","coat","slim","heavy","apron","android"];
  heroes.forEach((hero,heroIndex)=>{
    hero.spriteStyle.body=bodyStyles[heroIndex];
    skinPalettes.forEach((palette,tierIndex)=>{
      const hue=(skinColors[tierIndex][heroIndex%skinColors[tierIndex].length]+heroIndex*31)%360;
      skins.push({
        id:`hero-${heroIndex}-${tierIndex}`,
        name:`${palette.suffix}・${hero.short}`,
        heroIndex,
        rarity:palette.rarity,
        effect:palette.effect,
        motif:skinMotifs[heroIndex],
        color:`hsl(${hue} 72% ${tierIndex===0?55:62}%)`,
        accent:`hsl(${(hue+48)%360} 90% 78%)`,
        hair:`hsl(${hue} 35% 20%)`,
        glow:`hsl(${hue} 100% 68%)`
      });
    });
  });
  function drawSkinEmblem(ctx,motif,color){
      ctx.save();ctx.translate(0,1);ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=1.5;ctx.lineCap="round";ctx.lineJoin="round";
      if(motif==="orbit"){ctx.beginPath();ctx.ellipse(0,0,5,2,Math.PI/4,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(0,0,1.7,0,Math.PI*2);ctx.fill()}
      else if(motif==="fist"){ctx.fillRect(-4,-3,8,6);ctx.strokeRect(-4,-3,8,6);for(let x=-2;x<=2;x+=2){ctx.beginPath();ctx.moveTo(x,-3);ctx.lineTo(x,-5);ctx.stroke()}}
      else if(motif==="spray"){ctx.strokeRect(-3,-4,6,8);ctx.beginPath();ctx.moveTo(-1,-5);ctx.lineTo(3,-7);ctx.moveTo(4,-3);ctx.lineTo(6,-3);ctx.stroke()}
      else if(motif==="shuriken"){ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(1.5,-1.5);ctx.lineTo(6,0);ctx.lineTo(1.5,1.5);ctx.lineTo(0,6);ctx.lineTo(-1.5,1.5);ctx.lineTo(-6,0);ctx.lineTo(-1.5,-1.5);ctx.closePath();ctx.fill()}
      else if(motif==="spring"){ctx.beginPath();ctx.moveTo(-3,-5);ctx.lineTo(3,-3);ctx.lineTo(-3,-1);ctx.lineTo(3,1);ctx.lineTo(-3,3);ctx.lineTo(3,5);ctx.stroke()}
      else if(motif==="bat"){ctx.beginPath();ctx.moveTo(-6,-2);ctx.lineTo(-3,-1);ctx.lineTo(-2,-4);ctx.lineTo(0,-1);ctx.lineTo(2,-4);ctx.lineTo(3,-1);ctx.lineTo(6,-2);ctx.lineTo(4,3);ctx.lineTo(0,5);ctx.lineTo(-4,3);ctx.closePath();ctx.fill()}
      else if(motif==="eight"){ctx.beginPath();ctx.arc(0,-2.5,3,0,Math.PI*2);ctx.arc(0,2.5,3,0,Math.PI*2);ctx.stroke()}
      else if(motif==="arrow"){ctx.beginPath();ctx.moveTo(-5,4);ctx.lineTo(4,-5);ctx.moveTo(0,-5);ctx.lineTo(4,-5);ctx.lineTo(4,-1);ctx.stroke()}
      else if(motif==="boomerang"){ctx.beginPath();ctx.moveTo(-5,-4);ctx.lineTo(5,0);ctx.lineTo(-2,2);ctx.lineTo(2,0);ctx.closePath();ctx.fill()}
      else if(motif==="bullet"){ctx.beginPath();ctx.moveTo(-2,5);ctx.lineTo(-2,-2);ctx.quadraticCurveTo(0,-6,2,-2);ctx.lineTo(2,5);ctx.closePath();ctx.fill()}
      else if(motif==="scope"){ctx.beginPath();ctx.arc(0,0,4,0,Math.PI*2);ctx.moveTo(-6,0);ctx.lineTo(6,0);ctx.moveTo(0,-6);ctx.lineTo(0,6);ctx.stroke()}
      else if(motif==="meteor"){ctx.beginPath();ctx.arc(1,0,3,0,Math.PI*2);ctx.moveTo(-1,-3);ctx.lineTo(-5,-6);ctx.moveTo(-3,1);ctx.lineTo(-7,3);ctx.stroke()}
      else if(motif==="gear"){ctx.beginPath();ctx.arc(0,0,3,0,Math.PI*2);ctx.stroke();for(let i=0;i<4;i++){ctx.save();ctx.rotate(i*Math.PI/2);ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(0,-6);ctx.stroke();ctx.restore()}}
      else if(motif==="bee"){ctx.beginPath();ctx.ellipse(0,0,4,3,0,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.moveTo(-1,-2);ctx.lineTo(-1,2);ctx.moveTo(2,-2);ctx.lineTo(2,2);ctx.stroke()}
      else if(motif==="strings"){ctx.beginPath();ctx.moveTo(-4,-5);ctx.lineTo(2,5);ctx.moveTo(0,-5);ctx.lineTo(2,5);ctx.moveTo(2,5);ctx.lineTo(5,2);ctx.stroke()}
      else if(motif==="bomb"){ctx.beginPath();ctx.arc(0,1,4,0,Math.PI*2);ctx.moveTo(2,-3);ctx.quadraticCurveTo(5,-6,3,-7);ctx.stroke()}
      else if(motif==="magnet"){ctx.beginPath();ctx.moveTo(-4,-4);ctx.lineTo(-4,1);ctx.quadraticCurveTo(-4,5,0,5);ctx.quadraticCurveTo(4,5,4,1);ctx.lineTo(4,-4);ctx.moveTo(-5,-3);ctx.lineTo(-2,-3);ctx.moveTo(2,-3);ctx.lineTo(5,-3);ctx.stroke()}
      else if(motif==="pickaxe"){ctx.beginPath();ctx.moveTo(0,5);ctx.lineTo(0,-4);ctx.moveTo(-5,-4);ctx.quadraticCurveTo(0,-7,5,-4);ctx.stroke()}
      else if(motif==="card"){roundedPath(ctx,-4,-5,8,10,1);ctx.stroke();ctx.beginPath();ctx.arc(0,0,1.5,0,Math.PI*2);ctx.fill()}
      else if(motif==="sound"){ctx.beginPath();ctx.moveTo(-5,-2);ctx.lineTo(-2,-2);ctx.lineTo(1,-5);ctx.lineTo(1,5);ctx.lineTo(-2,2);ctx.lineTo(-5,2);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.arc(1,0,5,-.8,.8);ctx.stroke()}
      else if(motif==="cross"){ctx.fillRect(-1.5,-5,3,10);ctx.fillRect(-5,-1.5,10,3)}
      else if(motif==="clock"){ctx.beginPath();ctx.arc(0,0,5,0,Math.PI*2);ctx.moveTo(0,0);ctx.lineTo(0,-3);ctx.moveTo(0,0);ctx.lineTo(3,2);ctx.stroke()}
      else if(motif==="spiral"){ctx.beginPath();for(let i=0;i<24;i++){const a=i*.35,r=.3+i*.16,x=Math.cos(a)*r,y=Math.sin(a)*r;if(!i)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.stroke()}
      else if(motif==="code"){ctx.font="bold 8px monospace";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("01",0,0)}
      else if(motif==="fang"){ctx.beginPath();ctx.moveTo(-5,-3);ctx.lineTo(5,-3);ctx.lineTo(3,5);ctx.lineTo(0,2);ctx.lineTo(-3,5);ctx.closePath();ctx.stroke()}
      else if(motif==="dice"){roundedPath(ctx,-4,-4,8,8,1);ctx.stroke();ctx.beginPath();ctx.arc(-2,-2,1,0,Math.PI*2);ctx.arc(2,2,1,0,Math.PI*2);ctx.fill()}
      else if(motif==="mirror"){ctx.beginPath();ctx.moveTo(-3,-5);ctx.lineTo(3,-5);ctx.lineTo(5,4);ctx.lineTo(-5,4);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.moveTo(1,-3);ctx.lineTo(-2,1);ctx.stroke()}
      else if(motif==="drill"){ctx.beginPath();ctx.moveTo(-5,-4);ctx.lineTo(4,-4);ctx.lineTo(-1,0);ctx.lineTo(4,0);ctx.lineTo(-1,4);ctx.lineTo(4,4);ctx.stroke()}
      else if(motif==="bao"){ctx.beginPath();ctx.arc(0,1,4,Math.PI,Math.PI*2);ctx.lineTo(4,3);ctx.quadraticCurveTo(0,6,-4,3);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.moveTo(-2,0);ctx.lineTo(-1,-2);ctx.moveTo(1,-2);ctx.lineTo(2,0);ctx.stroke()}
      else{ctx.beginPath();ctx.arc(0,0,4,0,Math.PI*2);ctx.arc(0,0,1.5,0,Math.PI*2);ctx.stroke()}
      ctx.restore();
  }

  function fireAttack(c,ux,uy,h,range,api,charge=0){
    const shoot=(power,kind,extra={})=>api.fireShot(c,ux,uy,power,range,h.color,false,false,1,{kind,...extra});
    const spread=(angle,power,kind,extra={})=>api.fireShot(c,ux*Math.cos(angle)-uy*Math.sin(angle),uy*Math.cos(angle)+ux*Math.sin(angle),power,range,h.color,false,false,1,{kind,...extra});
    switch(h.attackType){
      case "yoyo":shoot(h.damage,"yoyo",{hold:1});break;
      case "boxer":c.punchIndex=((c.punchIndex||0)+1)%3;api.moveBy(c,ux*16,uy*16);api.areaDamage(c,c.x+ux*38,c.y+uy*38,50,h.damage*(c.punchIndex===0?1.18:1));if(c.punchIndex===0)api.pushEnemies(c,c.x+ux*38,c.y+uy*38,50,24);break;
      case "spray":shoot(h.damage,"paint",{zoneRadius:70,zoneDuration:4});break;
      case "shuriken":[-.18,0,.18].forEach(a=>spread(a,h.damage,"shuriken",{closeBonus:1.9}));break;
      case "springBall":api.startRollingBall(c,ux,uy,h.damage,range);break;
      case "vampire":api.heal(c,api.coneDamage(c,ux,uy,range,.82,h.damage)*.25);break;
      case "billiard":shoot(h.damage,"ricochet",{bouncesLeft:2,bounceBonus:.5});break;
      case "archer":if(charge<.18){[-.12,0,.12].forEach(a=>spread(a,h.damage*.48,"arrow",{radius:4}));}else{const ratio=Math.min(1,(charge-.18)/1.6);shoot(h.damage*(1+ratio*1.25),"arrow",{range:range*(1+ratio*.8),radius:4+ratio*8});}break;
      case "boomerang":shoot(h.damage,"boomerang",{turnAt:range*.52});break;
      case "revolver":shoot(h.damage,"bullet",{speed:600,radius:2});break;
      case "sniper":shoot(h.damage*(c.stationaryTime>=.6?1.35:.65),"sniper",{speed:700,radius:2,distanceBonus:.9});break;
      case "catapult":shoot(h.damage,"lob",{speed:220,ignoreWalls:true,impactRadius:56});break;
      case "homing":shoot(h.damage,"homing",{turnRate:4});break;
      case "bees":[-1,0,1].forEach(i=>spread(i*.1,h.damage/3,"bee",{poisonDps:14,poisonTime:2.5}));break;
      case "puppetString":{const t=api.closestEnemy(c,range);if(t){api.damage(t,h.damage,c);api.pull(t,c,42);api.addEffect({type:"tether",x:c.x,y:c.y,x2:t.x,y2:t.y,color:h.color,t:.25})}break}
      case "bomb":shoot(h.damage,"bomb",{speed:210,bouncesLeft:2,fuse:.75,impactRadius:68,ignoreWalls:true});break;
      case "magnet":c.polarity=c.polarity==="positive"?"negative":"positive";shoot(h.damage,"magnet",{polarity:c.polarity});break;
      case "pickaxe":api.areaDamage(c,c.x+ux*42,c.y+uy*42,48,h.damage);c.blockEnergy=Math.min(100,(c.blockEnergy||0)+18);break;
      case "cards":c.cardCount=(c.cardCount||0)+1;shoot(h.damage,"card",{joker:c.cardCount%4===0});break;
      case "sonic":shoot(h.damage,"sonic",{pierce:true,allyHeal:20});break;
      case "medic":shoot(h.damage,"medic",{allyHeal:75,slowTime:1.3});break;
      case "clock":shoot(h.damage,"clock",{reloadTax:.45});break;
      case "hypnosis":shoot(h.damage,"hypnosis",{confuseHits:3});break;
      case "hacker":shoot(h.damage,"data",{pierce:true,ignoreWalls:true});break;
      case "devourer":{const dealt=api.areaDamage(c,c.x+ux*38,c.y+uy*38,52,h.damage);api.heal(c,dealt*.08);break}
      case "dice":{const roll=Math.ceil(api.rand(1,6));shoot(h.damage*(.25+roll*.36),"dice",{roll});break}
      case "glass":[-.16,0,.16].forEach(a=>spread(a,h.damage*.6,"glass",{bouncesLeft:1,splitOnWall:true}));break;
      case "miner":api.areaDamage(c,c.x+ux*43,c.y+uy*43,48,h.damage);break;
      case "chef":shoot(h.damage,"pan",{foodHeal:90});break;
      default:shoot(h.damage,"energy");
    }
  }

  function drawAimPreview(ctx,attackType,sx,sy,ex,ey,range,color,scale,charge=0){
    const dx=ex-sx,dy=ey-sy,length=Math.hypot(dx,dy)||1,ux=dx/length,uy=dy/length,angle=Math.atan2(dy,dx),sideX=-uy,sideY=ux;
    const stroke=(x1,y1,x2,y2,width=2,dash=[])=>{ctx.lineWidth=width;ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()};
    const wedge=(radius,spread)=>{ctx.beginPath();ctx.moveTo(sx,sy);ctx.arc(sx,sy,radius,angle-spread,angle+spread);ctx.closePath();ctx.fill();ctx.stroke()};
    ctx.save();ctx.strokeStyle=color;ctx.fillStyle=color;ctx.shadowColor=color;ctx.shadowBlur=7;ctx.globalAlpha=.42;
    ctx.lineWidth=1.5;ctx.setLineDash([4,7]);ctx.beginPath();ctx.arc(sx,sy,range,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
    ctx.globalAlpha=.22;stroke(sx,sy,ex,ey,1,[5,7]);ctx.globalAlpha=.8;
    if(["boxer","pickaxe","miner","devourer"].includes(attackType)){
      wedge(Math.min(48*scale,length),.68);ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(ex,ey,Math.min(15*scale,7),0,Math.PI*2);ctx.stroke();
    }else if(["shuriken","vampire","bees","sonic"].includes(attackType)){
      const spreadAngle=attackType==="vampire"?.48:attackType==="sonic"?.2:.3;
      wedge(Math.min(length,range),spreadAngle);ctx.globalAlpha=.65;
      for(const sign of [-1,1]){const edge=angle+sign*spreadAngle;stroke(sx,sy,sx+Math.cos(edge)*range,sy+Math.sin(edge)*range,1,[3,5])}
    }else if(attackType==="archer"){
      const width=(4+Math.min(8,Math.max(0,charge)*5))*scale;
      stroke(sx,sy,ex,ey,width+4,[2,5]);ctx.globalAlpha=1;stroke(sx,sy,ex,ey,width,[]);
      for(const sign of [-1,1])stroke(sx+sideX*width,sy+sideY*width,ex+sideX*width,ey+sideY*width,1,[]);
    }else if(["sniper","revolver","medic","clock","hacker","puppetString"].includes(attackType)){
      const width=(attackType==="sniper"?2.2:attackType==="revolver"?1.2:2)*scale;
      ctx.globalAlpha=.24;stroke(sx,sy,ex,ey,width+5,[]);ctx.globalAlpha=.95;stroke(sx,sy,ex,ey,width,[]);
      if(attackType==="sniper"){ctx.beginPath();ctx.arc(ex,ey,7*scale,0,Math.PI*2);ctx.stroke();stroke(ex-sideX*7*scale,ey-sideY*7*scale,ex+sideX*7*scale,ey+sideY*7*scale,1,[])}
      if(attackType==="puppetString"){ctx.beginPath();ctx.moveTo(ex-ux*12*scale-sideX*6*scale,ey-uy*12*scale-sideY*6*scale);ctx.lineTo(ex,ey);ctx.lineTo(ex-ux*12*scale+sideX*6*scale,ey-uy*12*scale+sideY*6*scale);ctx.stroke()}
    }else if(["catapult","bomb"].includes(attackType)){
      const controlX=(sx+ex)/2-sideX*40*scale,controlY=(sy+ey)/2-sideY*40*scale;
      ctx.beginPath();ctx.moveTo(sx,sy);ctx.quadraticCurveTo(controlX,controlY,ex,ey);ctx.stroke();
      ctx.globalAlpha=.2;ctx.beginPath();ctx.arc(ex,ey,Math.max(25*scale,9),0,Math.PI*2);ctx.fill();ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(ex,ey,Math.max(25*scale,9),0,Math.PI*2);ctx.stroke();
    }else if(attackType==="boomerang"){
      const controlX=(sx+ex)/2+sideX*65*scale,controlY=(sy+ey)/2+sideY*65*scale;
      ctx.beginPath();ctx.moveTo(sx,sy);ctx.quadraticCurveTo(controlX,controlY,ex,ey);ctx.stroke();ctx.beginPath();ctx.arc(ex,ey,8*scale,0,Math.PI*2);ctx.stroke();
    }else if(["billiard","glass"].includes(attackType)){
      const bounceX=ex-sideX*length*.3,bounceY=ey-sideY*length*.3,secondX=bounceX-sideX*length*.35,secondY=bounceY-sideY*length*.35;
      stroke(sx,sy,bounceX,bounceY,2,[5,5]);stroke(bounceX,bounceY,secondX,secondY,2,[5,5]);stroke(secondX,secondY,ex,ey,2,[5,5]);
      ctx.beginPath();ctx.arc(bounceX,bounceY,4*scale,0,Math.PI*2);ctx.stroke();
    }else if(attackType==="yoyo"){
      stroke(sx,sy,ex,ey,2,[]);ctx.beginPath();ctx.arc(ex,ey,10*scale,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(ex,ey,4*scale,0,Math.PI*2);ctx.stroke();
    }else if(["spray","dice","homing","magnet","cards","hypnosis","energy"].includes(attackType)){
      if(attackType==="homing"){ctx.beginPath();ctx.moveTo(sx,sy);ctx.quadraticCurveTo((sx+ex)/2+sideX*36*scale,(sy+ey)/2+sideY*36*scale,ex,ey);ctx.stroke()}
      else if(attackType==="hypnosis"){ctx.beginPath();ctx.arc(ex,ey,10*scale,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(ex,ey,5*scale,0,Math.PI*2);ctx.stroke()}
      else{ctx.beginPath();ctx.arc(ex,ey,attackType==="spray"?Math.max(28*scale,12):8*scale,0,Math.PI*2);ctx.stroke()}
    }else{
      const width=(attackType==="springBall"?15:attackType==="boomerang"?8:6)*scale;
      stroke(sx,sy,ex,ey,width+4,[4,6]);ctx.globalAlpha=.95;stroke(sx,sy,ex,ey,width,[]);
    }
    ctx.globalAlpha=.95;ctx.beginPath();ctx.arc(ex,ey,4*scale,0,Math.PI*2);ctx.fill();ctx.restore();
  }

  function castSuper(c,target,h,api){
    const dx=target.x-c.x,dy=target.y-c.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,skill=h.superSkill;
    const hypercharged=c.hyperchargeTime>0,hypercharge=api.hyperchargeConfig;
    const fire=(power,kind,extra={})=>{const{range=api.heroRange(c)*1.5,pierce=false,...shotOptions}=extra,boost=hypercharged?hypercharge.superRangeMultiplier:1;api.fireShot(c,ux,uy,power,range*boost,h.color,true,!!pierce,1,{kind,...shotOptions})};
    const enemy=api.closestEnemy(c,api.heroRange(c)*1.6);
    switch(skill.type){
      case "yoyoGrapple":api.grapple(c,target,ux,uy);break;
      case "counter":c.counterTime=1.5;c.counterSpent=false;break;
      case "skateJump":api.dash(c,target.x,target.y,{duration:.45,throughWalls:true,landingDamage:h.damage*2.2,radius:95,knockback:55,resetAttack:true});break;
      case "shadowClone":api.addStructure(c,"shadow",c.x,c.y,{duration:2.5});c.invisible=2.5;break;
      case "crazyHops":api.addEffect({type:"hops",owner:c,x:c.x,y:c.y,dx:ux,dy:uy,count:4,step:105,radius:55,color:h.color,t:2.4});break;
      case "batCloud":c.batTime=2;c.batHit=[];c.invisible=2;c.speedBoost=2;c.invulnerable=2;break;
      case "cueBall":fire(h.damage*3,"cueBall",{pierce:true,knockback:100,range:api.world.w+api.world.h});break;
      case "superArrow":fire(h.damage*2.1,"superArrow",{pierce:true,ignoreWalls:true,distanceBonus:1.3,range:Math.hypot(api.world.w,api.world.h)});break;
      case "boomerangStorm":[-.42,.42].forEach(a=>api.fireShot(c,ux*Math.cos(a)-uy*Math.sin(a),uy*Math.cos(a)+ux*Math.sin(a),h.damage*1.35,api.heroRange(c)*1.5*(hypercharged?hypercharge.superRangeMultiplier:1),h.color,true,false,1,{kind:"stormBoomerang",targetX:target.x,targetY:target.y}));break;
      case "deadeye":c.deadeye={time:1.5,targets:api.alive().filter(o=>api.isEnemy(c,o)&&api.dist(c,o)<api.heroRange(c)*1.7).map(o=>o.uid)};break;
      case "scope":c.scopeTime=8;c.nextPierce=true;break;
      case "meteor":api.addEffect({type:"meteor",owner:c,x:target.x,y:target.y,r:105,color:h.color,t:1.1,damage:h.damage*2.2});break;
      case "turret":api.addStructure(c,"turret",c.x,c.y,{hp:520,duration:999999,range:420,damage:h.damage*.55});break;
      case "hive":api.addStructure(c,"hive",target.x,target.y,{hp:380,duration:15,spawnEvery:1.1,beeDamage:h.damage*.55});break;
      case "puppet":if(enemy)api.addStructure(c,"puppet",enemy.x+ux*35,enemy.y+uy*35,{hp:220,duration:3,targetUid:enemy.uid,copyMoves:true});break;
      case "c4":{const mine=api.findStructure(c,"c4");if(mine)api.detonate(mine,h.damage*7,180);else api.addStructure(c,"c4",target.x,target.y,{hp:240,duration:60,hidden:true,armed:true});break}
      case "blackHole":api.addEffect({type:"blackhole",owner:c,x:target.x,y:target.y,r:190,color:h.color,t:2});break;
      case "brickWall":{const blocks=3+Math.min(3,Math.floor((c.blockEnergy||0)/30));c.blockEnergy=0;for(let i=0;i<blocks;i++){const offset=i-(blocks-1)/2;api.addStructure(c,"wall",target.x-uy*offset*35,target.y+ux*offset*35,{hp:360,duration:20,r:22})}break}
      case "swapHat":if(enemy){const x=c.x,y=c.y;c.x=enemy.x;c.y=enemy.y;enemy.x=x;enemy.y=y;api.addEffect({type:"swap",x,y,x2:c.x,y2:c.y,color:h.color,t:.5})}break;
      case "party":api.addEffect({type:"party",owner:c,x:target.x,y:target.y,r:210,color:h.color,t:2});break;
      case "lifeline":{const ally=api.closestAlly(c,api.alive(),false)||c;c.lifeline={targetUid:ally.uid,time:3};break}
      case "rewind":api.rewind(c,3);break;
      case "nightmare":if(enemy)enemy.confusedTime=3;break;
      case "emp":for(const c2 of api.alive())if(api.isEnemy(c,c2)){c2.silenceTime=4;c2.revealedTime=4}break;
      case "swallow":if(enemy){enemy.swallowedBy=c.uid;enemy.swallowedTime=2.5;c.swallowUid=enemy.uid}break;
      case "roulette":api.roulette(c);break;
      case "mirror":c.mirrorTime=2.5;break;
      case "underground":api.dash(c,target.x,target.y,{duration:1.1,throughWalls:true,invulnerable:true,landingDamage:h.damage*2,radius:100,knockback:65});break;
      case "oil":api.addEffect({type:"oil",owner:c,x:c.x+ux*90,y:c.y+uy*90,dx:ux,dy:uy,r:72,length:430,color:h.color,t:5,damage:h.damage*.22});break;
      case "copy":if(enemy){c.copyHero=enemy.copyHero===undefined?enemy.hero:enemy.copyHero;c.copyTime=10;c.copyBaseMaxHp=c.maxHp;c.copyBaseHpRatio=c.hp/c.maxHp;c.copyBaseAmmo=heroes[c.hero].ammo||3;c.copyHpRatio=enemy.hp/enemy.maxHp;c.maxHp=enemy.maxHp;c.hp=c.maxHp*c.copyHpRatio;c.ammo=Math.min(heroes[c.copyHero].ammo||3,Math.max(1,c.ammo))}break;
    }
    if(hypercharged)api.addEffect({type:"hypercharge",owner:c,x:target.x,y:target.y,r:hypercharge.pulseRadius,color:"#a855f7",t:hypercharge.pulseDuration,pulse:0,interval:hypercharge.pulseInterval,damage:h.damage*hypercharge.pulseDamageMultiplier,slow:hypercharge.pulseSlow});
  }

  function updateEffects(effects,dt,api){
    for(let i=effects.length-1;i>=0;i--){
      const effect=effects[i];effect.t-=dt;
      if(effect.type==="hypercharge"&&effect.t>0){effect.pulse=(effect.pulse||0)-dt;if(effect.pulse<=0){api.areaDamage(effect.owner,effect.x,effect.y,effect.r,effect.damage,true);for(const c of api.alive())if(api.isEnemy(effect.owner,c)&&api.dist(c,effect)<effect.r)c.slow=Math.max(c.slow||0,effect.slow);effect.pulse=effect.interval}}
      if(effect.type==="rain"&&effect.t>0){effect.pulse-=dt;if(effect.pulse<=0){api.areaDamage(effect.owner,effect.x,effect.y,effect.r,68,effect.superEffect);effect.pulse=.5}}
      if(effect.type==="frost"&&effect.t>0){for(const c of api.alive())if(api.isEnemy(effect.owner,c)&&api.dist(c,effect)<effect.r){c.slow=1.4;api.damage(c,18*dt*api.heroPowerMultiplier(effect.owner),effect.owner,effect.superEffect)}}
      if(effect.type==="meteor"&&effect.t<=0){api.areaDamage(effect.owner,effect.x,effect.y,effect.r,effect.damage,true);for(const c of api.alive())if(api.isEnemy(effect.owner,c)&&api.dist(c,effect)<effect.r)c.stun=1.1;for(let stone=0;stone<6;stone++){const angle=api.rand(0,Math.PI*2);api.fireShot(effect.owner,Math.cos(angle),Math.sin(angle),effect.damage*.38,220,effect.color,false,false,1,{kind:"bomb",speed:210,fuse:.45,impactRadius:34})}api.addEffect({type:"ring",x:effect.x,y:effect.y,r:effect.r,color:effect.color,t:.45})}
      if(effect.type==="hops"&&effect.t>0){effect.stepTimer=(effect.stepTimer||0)-dt;if(effect.stepTimer<=0){const step=effect.count===1?effect.step*1.65:effect.step;effect.x=api.clamp(effect.x+effect.dx*step,30,api.world.w-30);effect.y=api.clamp(effect.y+effect.dy*step,30,api.world.h-30);effect.count--;effect.stepTimer=.48;const radius=effect.r*(1+(4-effect.count)*.2);api.areaDamage(effect.owner,effect.x,effect.y,radius,90,true);if(effect.count===0){for(const c of api.alive())if(api.isEnemy(effect.owner,c)&&api.dist(c,effect)<radius+65)api.pull(c,effect,Math.min(70,api.dist(c,effect)));effect.t=0}}}
      if(effect.type==="blackhole"&&effect.t>0){for(const c of api.alive())if(api.isEnemy(effect.owner,c)&&api.dist(c,effect)<effect.r){api.pull(c,effect,Math.min(165*dt,api.dist(c,effect)));c.stun=Math.max(c.stun||0,.1)}if(api.shots)for(const shot of api.shots())if(api.dist(shot,effect)<effect.r){const d=api.dist(shot,effect)||1;shot.dx+=(effect.x-shot.x)/d*dt*3;shot.dy+=(effect.y-shot.y)/d*dt*3;const magnitude=Math.hypot(shot.dx,shot.dy)||1;shot.dx/=magnitude;shot.dy/=magnitude}}
      if(effect.type==="party"&&effect.t>0){for(const c of api.alive())if(api.dist(c,effect)<effect.r){if(api.isEnemy(effect.owner,c))c.danceTime=.12;else c.speedBoost=.15}}
      if(effect.type==="oil"&&effect.t>0){for(const c of api.alive())if(api.isEnemy(effect.owner,c)&&Math.abs((c.x-effect.x)*effect.dy-(c.y-effect.y)*effect.dx)<effect.r&&((c.x-effect.x)*effect.dx+(c.y-effect.y)*effect.dy)>0&&((c.x-effect.x)*effect.dx+(c.y-effect.y)*effect.dy)<effect.length){c.oilTime=.2;c.oilDx=effect.dx;c.oilDy=effect.dy;api.damage(c,effect.damage*dt,effect.owner,true)}}
      if(effect.type==="paint"&&effect.t>0){for(const c of api.alive())if(api.dist(c,effect)<effect.r){if(api.isEnemy(effect.owner,c))c.slow=.15;else c.speedBoost=.15}}
      if(effect.type==="food"&&effect.t>0){for(const c of api.alive())if(c.team===effect.team&&api.dist(c,effect)<24){api.heal(c,effect.heal);effect.t=0;break}}
      if(effect.t<=0)effects.splice(i,1);
    }
  }

  function drawEffects(ctx,effects,clamp){
    for(const e of effects){
      if(e.type==="text"){ctx.font="bold 20px system-ui";ctx.textAlign="center";ctx.fillStyle=e.color;ctx.globalAlpha=clamp(e.t/.3,0,1);ctx.fillText(e.text,e.x,e.y-e.t*28);ctx.globalAlpha=1}
      else if(e.type==="rain"||e.type==="frost"||e.type==="blackhole"||e.type==="party"||e.type==="meteor"||e.type==="paint"||e.type==="food"||e.type==="hypercharge"){ctx.globalAlpha=e.type==="meteor"?.18:e.type==="hypercharge"?.12:.20;ctx.fillStyle=e.color||"#fff";ctx.beginPath();if(e.type==="oil"){ctx.rect(e.x,e.y,e.length,e.r)}else ctx.arc(e.x,e.y,e.r||16,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=e.color||"#fff";ctx.lineWidth=e.type==="hypercharge"?4:3;ctx.beginPath();ctx.arc(e.x,e.y,e.r||16,0,Math.PI*2);ctx.stroke()}
      else if(e.type==="oil"){ctx.globalAlpha=.3;ctx.strokeStyle=e.color;ctx.lineWidth=e.r*2;ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(e.x+e.dx*e.length,e.y+e.dy*e.length);ctx.stroke();ctx.globalAlpha=1}
      else if(e.type==="ring"||e.type==="pop"||e.type==="smoke"){ctx.globalAlpha=clamp(e.t,0,1);ctx.strokeStyle=e.color;ctx.lineWidth=5;ctx.beginPath();ctx.arc(e.x,e.y,e.r*(1+(1-e.t)),0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1}
      else if(e.type==="rainbow"){ctx.globalAlpha=.4;ctx.strokeStyle=e.color;ctx.lineWidth=e.r;ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(e.x2,e.y2);ctx.stroke();ctx.globalAlpha=1}
    }
  }

  global.RainGodBrawlContent={heroes,rarityTiers,skins,fireAttack,castSuper,updateEffects,drawEffects,drawHero,drawStructure,drawAimPreview};
})(window);
