const quizData = {
 

valorant: {
  title: "VALORANT",
  subtitle: "Твій ранг сьогодні залежить не від аіму, а від знань.",
  password: "VALO-2026",
  questions: [
    {
      q: "«JETT, REVIVE ME!» За якого агента грав автор цього легендарного мема в оригінальному відео 2020 року?",
      a: ["Phoenix", "Sova", "Omen", "Cypher"],
      c: 2,
      e: "Це був Omen! Легендарний мем став настільки популярним, що Riot навіть додали присвячений йому спрей у гру."
    },
    {
      q: "«DON’T STEAL MY ACE!» Ти зробила 4 кілли, але ворожа Sage воскресила одного із загиблих. Ти вбиваєш воскреслого агента ще раз, а останнього ворога забирає твій тіммейт. Чи зарахує гра тобі ACE?",
      a: [
        "Так, адже ти зробила 5 кіллів",
        "Ні, потрібно вбити кожного з п'яти різних ворогів",
        "Так, але тільки в Competitive",
        "Ні, після ульти Sage потрібно зробити 6 кіллів"
      ],
      c: 1,
      e: "Для ACE потрібно вбити кожного ворожого гравця хоча б один раз. П'ять кіллів не завжди означають ACE. Але тіммейта все одно можна звинуватити!"
    },
    {
      q: "Yoru знову грає в ігри розуму. Ворожий Fakeout біжить у твій бік, ти стріляєш у нього. Як саме працює його flash?",
      a: [
        "Клон одразу засліплює всіх навколо на 360°",
        "Flash спрацьовує лише на Yoru",
        "Клон продовжує бігти й вибухає біля найближчого гравця",
        "Клон повертається до того, хто в нього стріляв, і після короткої затримки засліплює у конусі"
      ],
      c: 3,
      e: "Fakeout повертається в бік того, хто його підстрелив, і створює направлений flash. Можна встигнути відвернутися."
    },
    {
      q: "KAY/O кинув ZERO/point за стіну. Імпульс зачепив двох ворогів, яких він не бачить. Яку інформацію отримає команда?",
      a: [
        "Точні позиції обох ворогів крізь стіну",
        "Які саме агенти потрапили під suppression, але не їхні точні позиції",
        "Тільки кількість ворогів без імен агентів",
        "Жодної інформації, бо стіна блокує імпульс"
      ],
      c: 1,
      e: "На відміну від підсвічування Sova, ніж KAY/O проходить крізь геометрію та повідомляє, кого подавлено, але не показує точних координат."
    },
    {
      q: "«Give me a corpse!» Cypher успішно активував Neural Theft, але загинув до першого сканування. Що станеться з ультою, якщо раунд триває?",
      a: [
        "Здібність скасовується повністю",
        "Вона спрацює лише один раз",
        "Відбудуться обидва сканування живих ворогів",
        "Вона спрацює, тільки якщо Sage воскресить Cypher"
      ],
      c: 2,
      e: "Neural Theft продовжує працювати після смерті Cypher: двічі розкриває позиції живих суперників."
    },
    {
      q: "Omen кидає Paranoia через стіну. На траєкторії стоять один ворог і один союзник. Що з ними відбудеться?",
      a: [
        "Обидва отримають обмеження видимості",
        "Лише ворог отримає ефект, бо friendly fire вимкнений",
        "Лише союзник, якщо він ближче до Omen",
        "Ніхто: Paranoia не проходить через стіни"
      ],
      c: 0,
      e: "Paranoia проходить через стіни та зменшує дальність видимості всіх гравців, яких зачіпає, включно із союзниками. Класичний team flash."
    },
    {
      q: "Phoenix залишився з 10 HP та 25 броні. Замість того щоб просити Sage про heal, він активує Run It Back і гине під час ульти. З яким здоров'ям та бронею він повернеться?",
      a: [
        "10 HP і 25 броні",
        "100 HP і 50 броні",
        "100 HP без броні",
        "100 HP і 25 броні"
      ],
      c: 3,
      e: "Phoenix повернеться з повним здоров'ям та бронею, яку мав перед активацією ульти. Sage, можеш залишити свій heal собі!"
    },
    {
      q: "«Я ЙОГО НА 140! ONE SHOT!» Ворог почав дуель зі 100 HP та повною Heavy Armor, не лікувався і не отримував інших ефектів. Після 140 шкоди скільки HP у нього залишилося?",
      a: [
        "35 HP",
        "10 HP",
        "25 HP",
        "0 HP — це баг Riot"
      ],
      c: 1,
      e: "100 HP + 50 броні = 150 ефективного здоров’я. Після 140 шкоди лишається 10 HP і нуль броні. Цього разу callout справді правильний."
    },
    {
      q: "Мем: Odin enjoyer у твоїй команді вже натиснув кнопку стрільби. Recon Bolt Sova приземлився за непрозорою стіною, яка повністю закриває ворога від болта. Чому ворог не підсвітився, хоча він у радіусі сканування?",
      a: [
        "Odin глушить Recon Bolt",
        "Recon Bolt діє тільки на ворогів, які рухаються",
        "Сканування потребує прямої видимості між болтом і ворогом",
        "Ворог має Heavy Armor, яка блокує підсвічування"
      ],
      c: 2,
      e: "Recon Bolt не бачить крізь непрозорі перешкоди: одного радіуса замало. Навіть Odin enjoyer не може змусити його працювати інакше."
    },
    {
      q: "Фінальний бос — agent select. Четверо тіммейтів уже instalock: Jett, Reyna, Raze і Phoenix. Потім у чаті: «WE NEED SMOKES». Кого з цих агентів треба вибрати, якщо хочеш закрити роль Controller?",
      a: [
        "Astra",
        "Chamber",
        "Sage",
        "Breach"
      ],
      c: 0,
      e: "Astra — Controller, її дими перекривають огляд. Чотири дуелісти й один вимушений Controller — привіт, ranked!"
    }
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
const endings = {
  valorant: {
    lines: [
      "Хай буде щастя і кохання,",
      "Хай здійсняться усі бажання.",
      "А що ж найбільше хочеться красуні?"
    ],
    video: "../videos/valorant.mp4"
  },
  rust: {
    lines: [
      "Хай буде лут, хай здійсняться всі плани,",
      "Хай розлітаються ворожі клани.",
      "А що кричать тобі вони на світанні?"
    ],
    video: "../videos/rust.mp4"
  },
  mix: {
    lines: [
      "Бажаю щастя і добра,",
      "Щоб доля щедрою була.",
      "А наостанок, як годиться,",
      "Китайський мудрець з тобою мудрістю поділиться…"
    ],
    video: "../videos/gamer-mix.mp4"
  }
};

let resultShown = false;

function showResult() {
  if (resultShown) return;
  resultShown = true;

  $("quizPanel").classList.add("hidden");
  $("resultPanel").classList.remove("hidden");
  $("bar").style.width = "100%";
  $("finalScore").textContent =
    score + " / " + data.questions.length;

  $("resultMessage").textContent =
    score >= 9 ? "Легендарний результат!"
    : score >= 7 ? "Сильна гра!"
    : score >= 5 ? "Хороший результат!"
    : "Головне — участь. GG!";

  const ending = endings[quizKey];
  if (!ending) return;

  const box = $("password")?.closest(".password-wrap")
    || document.createElement("div");

  if (!box.parentNode) {
    $("resultPanel").appendChild(box);
  }

  box.replaceChildren();
  box.className = "password-wrap";
  box.style.textAlign = "center";

  const poem = document.createElement("div");
  poem.style.cssText =
    "display:grid;gap:10px;margin:8px 0 20px;font-size:clamp(17px,4vw,21px);line-height:1.6;";
  poem.setAttribute("aria-live", "polite");

  const video = document.createElement("video");
  video.controls = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.style.cssText =
    "display:none;width:100%;max-height:430px;object-fit:contain;background:#080c10;border:1px solid var(--line);margin:16px auto;";

  const play = document.createElement("button");
  play.className = "next";
  play.textContent = "▶ Відтворити відео";
  play.hidden = true;

  const fallback = document.createElement("p");
  fallback.className = "small";
  fallback.textContent = "Відео наразі недоступне.";
  fallback.hidden = true;

  const gift = document.createElement("p");
  gift.textContent =
    "🎄 З Різдвом! Твій подарунок чекає! 🎁";
  gift.style.cssText =
    "font-weight:800;font-size:clamp(20px,5vw,28px);color:var(--accent);margin:24px 0 8px;";
  gift.hidden = true;

  let failed = false;

  const revealGift = () => {
    gift.hidden = false;
  };

  video.addEventListener("ended", revealGift);

  video.addEventListener("playing", () => {
    play.hidden = true;
  });

  video.addEventListener("error", () => {
    failed = true;
    video.style.display = "none";
    play.hidden = true;
    fallback.hidden = false;
    revealGift();
  });

  async function tryPlay() {
    if (failed) return;

    try {
      await video.play();
      play.hidden = true;
    } catch {
      if (!failed) play.hidden = false;
    }
  }

  play.addEventListener("click", tryPlay);

  box.append(poem, video, play, fallback, gift);

  const reduceMotion =
    typeof matchMedia === "function" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches;

  const interval = reduceMotion ? 0 : 1200;

  ending.lines.forEach((line, index) => {
    setTimeout(() => {
      const row = document.createElement("p");
      row.textContent = line;
      row.style.margin = "0";

      if (index === ending.lines.length - 1) {
        row.style.fontWeight = "800";
        row.style.color = "var(--accent)";
      }

      poem.appendChild(row);
    }, interval * index);
  });

  setTimeout(() => {
    video.style.display = "block";
    video.src = ending.video;
    tryPlay();
  }, interval * (ending.lines.length - 1)
    + (reduceMotion ? 0 : 1000));
}

render();
