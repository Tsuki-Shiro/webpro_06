const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

let hyakkiyako = [
  { id: 1, category: "本編", title: "姑獲鳥の夏", summary: "20ヶ月も子供を身ごもり続ける女の謎と、密室から消えた夫を追う。" },
  { id: 2, category: "本編", title: "魍魎の匣", summary: "美少女バラバラ殺人事件と、巨大な「匣」のような建物にまつわる事件が交錯する。" },
  { id: 3, category: "本編", title: "狂骨の夢", summary: "何度も夫を殺したと語る女と、白骨や夢にまつわる不可解な事件の謎を追う。" },
  { id: 4, category: "本編", title: "鉄鼠の檻", summary: "箱根の山中にある謎の禅寺で、僧侶が次々と殺害される事件が発生する。" },
  { id: 5, category: "本編", title: "絡新婦の理", summary: "女学校で起こる怪事件と連続殺人事件が、蜘蛛の巣のように複雑に絡み合う。" },
  { id: 6, category: "本編", title: "塗仏の宴 宴の支度", summary: "忽然と消えた伊豆の村の謎を巡り、怪しげな宗教団体や様々な人物が動き始める。" },
  { id: 7, category: "本編", title: "塗仏の宴 宴の始末", summary: "15年前の村の事件を巡る謀略が明らかになり、京極堂は一連の事件の背後に潜む人物と対峙する。" },
  { id: 8, category: "本編", title: "陰摩羅鬼の瑕", summary: "白樺湖畔の洋館で、伯爵に嫁いだ花嫁が婚礼の夜に次々と命を落とす謎を追う。" },
  { id: 9, category: "本編", title: "邪魅の雫", summary: "各地で発生する毒殺事件と、被害者たちと榎木津礼二郎の意外な関係を巡る謎を追う。" },
  { id: 10, category: "本編", title: "鵼の碑", summary: "日光を舞台に、殺人の記憶を持つ娘、消えた死体、発掘された古文書など、様々な怪異が交錯する。" },
  { id: 11, category: "番外編", title: "百鬼夜行ー陰", summary: "日常の乱れから生まれる心の闇と、さまざまな人々の恐怖を描いた短編集。" },
  { id: 12, category: "番外編", title: "百鬼夜行ー陽", summary: "罪や恐れから生じる異形や怪異を、本編とは異なる視点から描いた短編集。" },
  { id: 13, category: "番外編", title: "百鬼夜行ー雲", summary: "本編と世界観を共有し、登場人物たちの周辺で起こる怪異を描いた外伝。" },
  { id: 14, category: "番外編", title: "百鬼夜行ー風", summary: "型破りな探偵・榎木津礼二郎らを中心に展開するスピンオフ作品。" },
  { id: 15, category: "番外編", title: "百鬼夜行ー月", summary: "百鬼夜行シリーズに関連する外伝・番外編作品。" },
];

let chibatech = [
  { id: 1, faculty: "工学部", department: "機械工学科", description: "材料力学・熱力学・流体力学・機械設計などの機械工学の基礎を学び、創造的なものづくりの力を身につける。" },
  { id: 2, faculty: "工学部", department: "電気電子工学科", description: "電気エネルギーの発生・輸送・制御や、電子デバイス・計測・制御などの技術を学ぶ。" },
  { id: 3, faculty: "工学部", department: "情報通信システム工学科", description: "通信に用いられる電子回路などのハードウェアから、コンピュータ・ネットワークのソフトウェアまでを一貫して学ぶ。" },
  { id: 4, faculty: "工学部", department: "応用化学科", description: "有機・無機・物理・分析化学などの基礎と実験を通して、機能性材料や環境分野に貢献する化学技術を学ぶ。" },
  { id: 5, faculty: "工学部", department: "宇宙・半導体工学科", description: "機械工学・電子工学を融合した知識・技術を学び、宇宙・半導体などの最先端分野で活躍できる人材を育成する。" },
  { id: 6, faculty: "工学部", department: "先端材料工学科", description: "ものづくりの基盤となる材料を多角的に研究し、先端材料の開発やリサイクル・代替材料などの技術を学ぶ。" },
  { id: 7, faculty: "創造工学部", department: "建築学科", description: "建築設計や耐震構造、まちづくりなど、自然科学から文化・芸術までを踏まえた建築を学ぶ。" },
  { id: 8, faculty: "創造工学部", department: "都市環境工学科", description: "都市計画・環境工学・力学・測量などを通して、安全で快適な社会インフラやまちづくりを学ぶ。" },
  { id: 9, faculty: "創造工学部", department: "デザイン科学科", description: "フィールドワークやデジタルファブリケーションを通して、課題発見から解決策をカタチにするデザイン力を養う。" },
  { id: 10, faculty: "先進工学部", department: "未来ロボティクス学科", description: "機械・電気・情報から心理学・認知科学まで幅広く学び、ロボット開発の実践力を修得する。" },
  { id: 11, faculty: "先進工学部", department: "生命科学科", description: "タンパク質や分子の解析、バイオテクノロジーなど、生命の仕組みとその応用技術を学ぶ。" },
  { id: 12, faculty: "先進工学部", department: "知能メディア工学科", description: "音・画像信号処理、データ解析、情報デザインなど、人と情報をつなぐメディア技術を学ぶ。" },
  { id: 13, faculty: "情報変革科学部", department: "情報工学科", description: "メディア・通信・計算技術を組み合わせ、高度情報化社会をリードする情報工学技術を学ぶ。" },
  { id: 14, faculty: "情報変革科学部", department: "認知情報科学科", description: "人の知覚や思考を解明する認知科学を土台に、AIやXRなど人に優しい情報技術を学ぶ。" },
  { id: 15, faculty: "情報変革科学部", department: "高度応用情報科学科", description: "データサイエンス、サイバーセキュリティ、機械学習、IoTなど、情報技術の幅広い応用分野を横断的に学ぶ。" },
  { id: 16, faculty: "未来変革科学部", department: "デジタル変革科学科", description: "デジタル技術を活用し、社会やビジネスの仕組みを変革するための知識と実践力を学ぶ。" },
  { id: 17, faculty: "未来変革科学部", department: "経営デザイン科学科", description: "経営の視点とデザインの思考を組み合わせ、新しい価値や事業を生み出す力を身につける。" },
];

let kanzaki = [
  { id: 1, edition: "単行本", title: "あの夏が飽和する", summary: "13年前に恋人・流花を失い無気力に生きる千尋の前に、流花に生き写しの高校生・瑠花が現れる。彼女と同級生の武命が抱える闇と破滅を前に、千尋が2人を救おうとする物語。" },
  { id: 2, edition: "単行本", title: "親愛なる貴方へ", summary: "小説家を目指す春樹とミュージシャンを夢見る雪。それぞれの哀しみを抱えて高校3年間を寄り添う2人の平穏な日々に悲劇が訪れ、卒業式当日にすべての答えが明かされる。" },
  { id: 3, edition: "単行本", title: "自由に捕らわれる", summary: "琥太郎の遺体を発見した姿夜が、高校の先輩・美生心とともに事故か自殺かを探る中で、次々と浮かび上がる家族の闇と苦悩に迫る青春サスペンス。" },
  { id: 4, edition: "単行本", title: "命に嫌われている", summary: "東日本大震災、いじめ、崩壊した家族――14歳の誕生日に多くを揺るがされた経験から、生と死の問いに向き合う、実体験をもとにした物語。" },
  { id: 5, edition: "文庫版", title: "あの夏が飽和する（文庫）", summary: "『あの夏が飽和する』の文庫版。13年前の後悔を抱える千尋と、破滅へ向かう瑠花・武命のひと夏の闘いを描く。" },
  { id: 6, edition: "文庫版", title: "親愛なる貴方へ（文庫）", summary: "『親愛なる貴方へ』の文庫版。オリジナル楽曲「爆弾」をベースに描かれた、小説家志望の春樹と音楽を夢見る雪の物語。" },
  { id: 7, edition: "限定版", title: "あの夏が飽和する（限定版）", summary: "『あの夏が飽和する』の限定版。流花・千尋・瑠花・武命をめぐるデビュー小説の特別仕様。" },
  { id: 8, edition: "限定版", title: "自由に捕らわれる（限定版）", summary: "『自由に捕らわれる』の限定版（CD付き特装完全版）。姿夜と美生心が琥太郎の死の真相を追う青春サスペンスの特別仕様。" },
];


app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.get("/janken2", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
if (hand === cpu) {
  judgement = 'あいこ';
}
else if ((hand === 'グー' && cpu === 'チョキ') ||(hand === 'チョキ' && cpu === 'パー') ||(hand === 'パー' && cpu === 'グー')) {
  judgement = '勝ち';
  win += 1;
}
else {
  judgement = '負け';
}

total += 1;
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken2', display );
});

app.get("/keiyo", (req, res) => {
 // 本来ならここにDBとのやり取りが入る
  res.render('db1', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.render('db1', { data: station }); 
});

app.get("/keiyo2/create", (req, res) => {
  res.redirect("/public/keiyo2_new.html");
});

app.get("/keiyo2", (req, res) => {
  res.render('keiyo2', { data: station2 });
});

app.get("/keiyo2/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = station2[number];
  if (!detail) {
    return res.status(404).send("指定された駅が見つかりません。");
  }
  res.render('keiyo2_detail', { data: detail });
});

app.post("/keiyo2", (req, res) => {
  const { code, name, change = "", passengers, distance } = req.body;
  if (!code || !name || !passengers || !distance) {
    return res.status(400).send("駅コード、駅名、乗車人員、距離を入力してください。");
  }
  const passengerCount = Number(passengers);
  const distanceKm = Number(distance);
  if (!Number.isSafeInteger(passengerCount) || passengerCount < 0 ||
      !Number.isFinite(distanceKm) || distanceKm < 0) {
    return res.status(400).send("乗車人員には0以上の整数、距離には0以上の数値を入力してください。");
  }
  station2.push({
    id: station2.length + 1, code, name, change,
    passengers: passengerCount, distance: distanceKm
  });
  res.redirect(303, "/keiyo2");
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

app.get("/keiyo2/edit/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = station2[number];

  if (!detail) {
    return res.status(404).send("指定された駅が見つかりません。");
  }

  res.render("keiyo2_edit", { data: detail, number: number });
});

app.get("/hyakkiyako", (req, res) => {
  res.render("hyakkiyako", { data: hyakkiyako });
});

app.get("/hyakkiyako/create", (req, res) => {
  res.redirect("/public/hyakkiyako_new.html");
});

app.post("/hyakkiyako", (req, res) => {
  const { category, title, summary } = req.body;
  if (!category || !title || !summary) {
    return res.status(400).send("区分、タイトル、あらすじを入力してください。");
  }
  const maxId = hyakkiyako.reduce((max, item) => Math.max(max, item.id), 0);
  hyakkiyako.push({
    id: maxId + 1,
    category,
    title,
    summary,
  });
  res.redirect(303, "/hyakkiyako");
});

app.get("/hyakkiyako/edit/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = hyakkiyako[number];
  if (!detail) {
    return res.status(404).send("指定された作品が見つかりません。");
  }
  res.render("hyakkiyako_edit", { data: detail, number: number });
});

app.post("/hyakkiyako/update/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = hyakkiyako[number];
  if (!detail) {
    return res.status(404).send("指定された作品が見つかりません。");
  }
  const { category, title, summary } = req.body;
  if (!category || !title || !summary) {
    return res.status(400).send("区分、タイトル、あらすじを入力してください。");
  }
  hyakkiyako[number] = {
    id: detail.id,
    category,
    title,
    summary,
  };
  res.redirect(303, "/hyakkiyako");
});

app.get("/hyakkiyako/delete/:number", (req, res) => {
  const number = Number(req.params.number);
  if (!hyakkiyako[number]) {
    return res.status(404).send("指定された作品が見つかりません。");
  }
  hyakkiyako.splice(number, 1);
  res.redirect("/hyakkiyako");
});

app.get("/hyakkiyako/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = hyakkiyako[number];
  if (!detail) {
    return res.status(404).send("指定された作品が見つかりません。");
  }
  res.render("hyakkiyako_detail", { data: detail, number: number });
});

app.get("/chibatech", (req, res) => {
  res.render("chibatech", { data: chibatech });
});

app.get("/chibatech/create", (req, res) => {
  res.redirect("/public/chibatech_new.html");
});

app.post("/chibatech", (req, res) => {
  const { faculty, department, description } = req.body;
  if (!faculty || !department || !description) {
    return res.status(400).send("学部名、学科名、説明文を入力してください。");
  }
  const maxId = chibatech.reduce((max, item) => Math.max(max, item.id), 0);
  chibatech.push({
    id: maxId + 1,
    faculty,
    department,
    description,
  });
  res.redirect(303, "/chibatech");
});

app.get("/chibatech/edit/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = chibatech[number];
  if (!detail) {
    return res.status(404).send("指定された学科が見つかりません。");
  }
  res.render("chibatech_edit", { data: detail, number: number });
});

app.post("/chibatech/update/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = chibatech[number];
  if (!detail) {
    return res.status(404).send("指定された学科が見つかりません。");
  }
  const { faculty, department, description } = req.body;
  if (!faculty || !department || !description) {
    return res.status(400).send("学部名、学科名、説明文を入力してください。");
  }
  chibatech[number] = {
    id: detail.id,
    faculty,
    department,
    description,
  };
  res.redirect(303, "/chibatech");
});

app.get("/chibatech/delete/:number", (req, res) => {
  const number = Number(req.params.number);
  if (!chibatech[number]) {
    return res.status(404).send("指定された学科が見つかりません。");
  }
  chibatech.splice(number, 1);
  res.redirect("/chibatech");
});

app.get("/chibatech/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = chibatech[number];
  if (!detail) {
    return res.status(404).send("指定された学科が見つかりません。");
  }
  res.render("chibatech_detail", { data: detail, number: number });
});

app.get("/kanzaki", (req, res) => {
  res.render("kanzaki", { data: kanzaki });
});

app.get("/kanzaki/create", (req, res) => {
  res.redirect("/public/kanzaki_new.html");
});

app.post("/kanzaki", (req, res) => {
  const { edition, title, summary } = req.body;
  if (!edition || !title || !summary) {
    return res.status(400).send("区分、タイトル、あらすじを入力してください。");
  }
  const maxId = kanzaki.reduce((max, item) => Math.max(max, item.id), 0);
  kanzaki.push({
    id: maxId + 1,
    edition,
    title,
    summary,
  });
  res.redirect(303, "/kanzaki");
});

app.get("/kanzaki/edit/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = kanzaki[number];
  if (!detail) {
    return res.status(404).send("指定された作品が見つかりません。");
  }
  res.render("kanzaki_edit", { data: detail, number: number });
});

app.post("/kanzaki/update/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = kanzaki[number];
  if (!detail) {
    return res.status(404).send("指定された作品が見つかりません。");
  }
  const { edition, title, summary } = req.body;
  if (!edition || !title || !summary) {
    return res.status(400).send("区分、タイトル、あらすじを入力してください。");
  }
  kanzaki[number] = {
    id: detail.id,
    edition,
    title,
    summary,
  };
  res.redirect(303, "/kanzaki");
});

app.get("/kanzaki/delete/:number", (req, res) => {
  const number = Number(req.params.number);
  if (!kanzaki[number]) {
    return res.status(404).send("指定された作品が見つかりません。");
  }
  kanzaki.splice(number, 1);
  res.redirect("/kanzaki");
});

app.get("/kanzaki/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = kanzaki[number];
  if (!detail) {
    return res.status(404).send("指定された作品が見つかりません。");
  }
  res.render("kanzaki_detail", { data: detail, number: number });
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
