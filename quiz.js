const quizData = {
 valorant: {
  title:"VALORANT", subtitle:"Твій ранг сьогодні залежить не від аіму, а від знань.",
  password:"VALO-2026",
  questions:[
   {q:"Яке завдання атакувальної команди на стандартному режимі з Spike?",a:["Захопити всі точки на мапі","Встановити Spike на одному з сайтів і не дати його знешкодити","Знищити всіх агентів за 30 секунд","Зібрати 100 сфер"],c:1,e:"Атакувальники мають встановити Spike на одному з сайтів і захистити його до вибуху."},
   {q:"Який агент має здібність Resurrection?",a:["Sage","Skye","Reyna","Clove"],c:0,e:"Sage може воскресити загиблого союзника за допомогою ультимативної здібності."},
   {q:"Яка зброя є снайперською гвинтівкою з найдорожчою ціною серед стандартної зброї?",a:["Marshal","Outlaw","Operator","Guardian"],c:2,e:"Operator — найдорожча стандартна зброя у VALORANT."},
   {q:"Який агент використовує здібність Gatecrash для телепортації?",a:["Omen","Yoru","Chamber","Astra"],c:1,e:"Yoru використовує Gatecrash для телепортації до розміщеного маяка."},
   {q:"Що потрібно зробити захисникам після встановлення Spike?",a:["Підібрати зброю","Дочекатися завершення раунду в укритті","Знешкодити Spike","Встановити другий Spike"],c:2,e:"Захисники повинні знешкодити Spike до його вибуху."},
   {q:"Яка здібність Brimstone створює димові завіси з тактичної карти?",a:["Stim Beacon","Incendiary","Sky Smoke","Orbital Strike"],c:2,e:"Sky Smoke дозволяє Brimstone розміщувати димові завіси на карті."},
   {q:"Який з цих агентів належить до ролі Sentinel?",a:["Jett","Sage","Sova","Raze"],c:1,e:"Sage — Sentinel, агент підтримки та оборони."},
   {q:"Яка мапа має три сайти для встановлення Spike?",a:["Ascent","Haven","Bind","Split"],c:1,e:"Haven відома трьома сайтами: A, B і C."},
   {q:"Який агент має здібність Recon Bolt?",a:["Sova","Fade","Breach","KAY/O"],c:0,e:"Recon Bolt — здібність Sova для виявлення ворогів."},
   {q:"Що дає Ultimate Orb у раунді?",a:["Безкоштовну броню","Заряд ультимативної здібності","Додатковий час","Випадкову зброю"],c:1,e:"Підбирання Ultimate Orb додає один бал до заряду ультимейта."}
  ]
 },
 rust: {
  title:"RUST", subtitle:"Тут помилка коштує не раунду, а всього луту.",
  password:"RUST-2026",
  questions:[
   {q:"Для чого потрібен Tool Cupboard (TC)?",a:["Для ремонту зброї","Для контролю будівельного привілею та upkeep","Для зберігання води","Для відкриття дверей"],c:1,e:"TC контролює будівельний привілей у зоні та потребує ресурсів для upkeep."},
   {q:"Що зазвичай потрібно, щоб переробити предмети на компоненти?",a:["Research Table","Recycler","Repair Bench","Mixing Table"],c:1,e:"Recycler переробляє багато предметів і компонентів на матеріали."},
   {q:"Який предмет дозволяє відродитися біля обраного місця?",a:["Sleeping Bag","Furnace","Workbench","Locker"],c:0,e:"Sleeping Bag дає точку відродження після смерті."},
   {q:"Для чого використовують Workbench?",a:["Для дослідження погоди","Для крафту предметів відповідного рівня","Для приручення тварин","Для продажу ресурсів"],c:1,e:"Workbench потрібен для крафту багатьох предметів і відкриває рецепти відповідного рівня."},
   {q:"Що потрібно зробити з Blueprint, щоб вивчити предмет?",a:["Покласти в піч","Використати Research Table або відповідний шлях дослідження","Викинути у воду","Покласти в TC"],c:1,e:"Research Table дозволяє дослідити предмет за Scrap."},
   {q:"Який ресурс є основною валютою для багатьох досліджень і покупок?",a:["Cloth","Scrap","Low Grade Fuel","Charcoal"],c:1,e:"Scrap широко використовується для досліджень і прогресу."},
   {q:"Що робить дверний кодовий замок?",a:["Захищає двері кодом","Збільшує міцність стін","Автоматично ремонтує базу","Відкриває будь-які двері на сервері"],c:0,e:"Code Lock обмежує доступ до дверей за допомогою коду."},
   {q:"Яке паливо зазвичай потрібне для роботи звичайної печі?",a:["Wood","Scrap","Metal Fragments","Cloth"],c:0,e:"Для звичайної печі використовується деревина."},
   {q:"Який предмет потрібен, щоб почати будувати базу з будівельних блоків?",a:["Building Plan","Hammer","Map","Camera"],c:0,e:"Building Plan дозволяє розміщувати будівельні плани."},
   {q:"Що означає upkeep у контексті бази?",a:["Час до вайпу","Ресурси, які TC споживає для підтримання будівель","Кількість гравців у команді","Швидкість бігу"],c:1,e:"Upkeep — ресурси, які потрібно підтримувати в TC, щоб база не руйнувалася."}
  ]
 },
 mix: {
  title:"GAMER CHAOS", subtitle:"Тут знання з різних ігор — єдина зброя.",
  password:"CHAOS-2026",
  questions:[
   {q:"У Deadlock що потрібно збирати, щоб купувати предмети та посилювати героя?",a:["Souls","Scrap","Roubles","Credits"],c:0,e:"У Deadlock основна валюта для купівлі предметів і розвитку — Souls."},
   {q:"У Deadlock що команда намагається знищити на ворожій базі?",a:["The Patron","The Recycler","The Tank","The Director"],c:0,e:"Головна ціль матчу — дістатися до ворожого Patron і знищити його."},
   {q:"У Project Zomboid що означає фраза «This is how you died»?",a:["Назву режиму PvP","Гасло гри","Назву предмета","Повідомлення про баг"],c:1,e:"Це відоме гасло Project Zomboid."},
   {q:"Який транспорт у Project Zomboid потребує пального та справних деталей, щоб нормально їздити?",a:["Автомобіль","Візок із супермаркету","Велосипед без модів","Жоден"],c:0,e:"Автомобілям потрібні пальне та справні компоненти."},
   {q:"У Escape from Tarkov як називається валюта, яку часто скорочують як ₽?",a:["Євро","Долар","Рубль","Крона"],c:2,e:"₽ — символ російського рубля, однієї з валют у грі."},
   {q:"Що означає успішно «евакуюватися» з рейду в Tarkov?",a:["Знайти босса","Дістатися до точки виходу й завершити рейд","Зібрати повний рюкзак","Загинути з цінним лутом"],c:1,e:"Потрібно дістатися активної точки виходу та завершити рейд."},
   {q:"Який герой Deadlock має здібність, пов'язану з киданням бомби та вибухами?",a:["Dynamo","Abrams","Bebop","Kelvin"],c:2,e:"Bebop відомий своїми вибуховими здібностями, зокрема Sticky Bomb."},
   {q:"Яка з цих речей у Project Zomboid найважливіша для довгого виживання?",a:["Постійно бігати","Їжа, вода, безпечне місце та обережність","Збирати лише прикраси","Ігнорувати втому"],c:1,e:"Виживання залежить від базових потреб, безпеки та планування."},
   {q:"Питання про Серёгу Пирата: який його трек або відео ти впізнаєш із перших секунд?",a:["ВАРІАНТ A — замінити","ВАРІАНТ B — замінити","ВАРІАНТ C — замінити","ВАРІАНТ D — замінити"],c:0,e:"Це персональне питання — варіанти й правильну відповідь налаштуємо під те, що він слухає."},
   {q:"Фінальне питання про Серёгу Пирата: яка фраза, пісня або мем найкраще асоціюється з його творчістю?",a:["ВАРІАНТ A — замінити","ВАРІАНТ B — замінити","ВАРІАНТ C — замінити","ВАРІАНТ D — замінити"],c:0,e:"Це ще одне персональне питання. Його краще зробити внутрішнім жартом."}
  ]
 }
};

let quizKey = document.body.dataset.quiz;
let data = quizData[quizKey];
let current = 0, score = 0, locked = false;
const $ = id => document.getElementById(id);
$("gameTitle").textContent = data.title;
$("introText").textContent = data.subtitle;
$("total").textContent = data.questions.length;
function render(){
 const item=data.questions[current]; locked=false;
 $("current").textContent=current+1;
 $("scoreNow").textContent=score;
 $("bar").style.width=(current/data.questions.length*100)+"%";
 $("qnum").textContent=`QUESTION ${String(current+1).padStart(2,"0")} / 10`;
 $("question").textContent=item.q;
 $("answers").innerHTML="";
 item.a.forEach((answer,i)=>{
  const b=document.createElement("button"); b.className="answer"; b.textContent=String.fromCharCode(65+i)+". "+answer;
  b.addEventListener("click",()=>choose(i)); $("answers").appendChild(b);
 });
 $("feedback").textContent=""; $("feedback").className="feedback";
 $("next").disabled=true; $("next").textContent=current===data.questions.length-1?"Показати результат":"Наступне питання";
}
function choose(i){
 if(locked)return; locked=true;
 const item=data.questions[current], buttons=[...$("answers").children];
 buttons.forEach((b,n)=>{b.disabled=true;if(n===item.c)b.classList.add("correct");else if(n===i)b.classList.add("wrong")});
 if(i===item.c){score++;$("feedback").textContent="✓ Правильно! "+item.e;$("feedback").className="feedback good"}
 else{$("feedback").textContent="✕ Не цього разу. "+item.e;$("feedback").className="feedback bad"}
 $("scoreNow").textContent=score;$("next").disabled=false;
}
$("next").addEventListener("click",()=>{
 if(current<data.questions.length-1){current++;render()}else showResult();
});
function showResult(){
 $("quizPanel").classList.add("hidden");$("resultPanel").classList.remove("hidden");
 $("bar").style.width="100%";$("finalScore").textContent=score+" / "+data.questions.length;
 let msg=score>=9?"Абсолютна легенда. Майже без шансів для суперників.":score>=7?"Сильний результат. Ти явно знаєш свою справу.":score>=5?"Непогано! Але є куди прокачуватися.":"Схоже, час повертатися на тренування.";
 $("resultMessage").textContent=msg;
}
$("unlockBtn").addEventListener("click",()=>{
 const entered=$("password").value.trim();
 if(entered.toUpperCase()===data.password.toUpperCase()){
  $("passwordError").textContent="";
  $("unlocked").classList.remove("hidden");
  $("giftText").textContent="🎁 Вітаємо! Ти розблокував свій різдвяний подарунок. Попроси організатора видати його тобі.";
 }else{$("passwordError").textContent="Неправильний код. Спробуй ще раз."}
});
render();
