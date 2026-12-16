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
        "Ні, потрібно вбити 5 різних ворогів",
        "Так, але тільки в Competitive",
        "Ні, після ульти Sage потрібно зробити 6 кіллів"
      ],
      c: 1,
      e: "Для ACE потрібно вбити кожного ворожого гравця хоча б один раз. П'ять кіллів не завжди означають ACE. Але тіммейта все одно можна звинуватити!"
    },
    {
      q: "Yoru знову грає в ігри розуму. Ворожий клон біжить у твій бік, ти стріляєш у нього. Як саме працює його осліплення?",
      a: [
        "Клон одразу засліплює всіх навколо на 360°",
        "Сліпить лише Yoru",
        "Клон продовжує бігти й вибухає біля найближчого гравця",
        "Клон повертається до того, хто в нього стріляв, і після короткої затримки засліплює у конусі"
      ],
      c: 3,
      e: "Клон повертається в бік того, хто його підстрелив, і створює направлене осліплення. Можна встигнути відвернутися."
    },
    {
      q: "KAY/O кинув кинжал за стіну. Імпульс зачепив двох ворогів, яких він не бачить. Яку інформацію отримає команда?",
      a: [
        "Точні позиції обох ворогів крізь стіну",
        "Які саме агенти подавлені, але не їхні точні позиції",
        "Тільки кількість ворогів без імен агентів",
        "Жодної інформації, бо стіна блокує імпульс"
      ],
      c: 1,
      e: "На відміну від підсвічування Sova, ніж KAY/O проходить крізь геометрію та повідомляє, кого подавлено, але не показує точних координат."
    },
    {
      q: "«Мені потрібний труп!» Cypher успішно кинув капелюха, але загинув до першого сканування. Що станеться з ультою, якщо раунд триває?",
      a: [
        "Здібність скасовується повністю",
        "Вона спрацює лише один раз",
        "Відбудуться обидва сканування живих ворогів",
        "Вона спрацює, тільки якщо Sage воскресить Cypher"
      ],
      c: 2,
      e: "Ульта продовжує працювати після смерті Cypher: двічі розкриває позиції живих суперників."
    },
    {
      q: "Omen кидає Paranoia через стіну. На траєкторії стоять один ворог і один союзник. Що з ними відбудеться?",
      a: [
        "Обидва отримають обмеження видимості",
        "Лише ворог отримає ефект, бо союзників не флешить",
        "Лише союзник, якщо він ближче до Omen",
        "Ніхто: Paranoia не проходить через стіни"
      ],
      c: 0,
      e: "Paranoia проходить через стіни та зменшує дальність видимості всіх гравців, яких зачіпає, включно із союзниками. Класична «фішична»."
    },
    {
      q: "Phoenix залишився з 10 HP та 25 броні. Замість того щоб просити Sage про хіл, він активує ульту і фіде. З яким здоров'ям та бронею він повернеться?",
      a: [
        "10 HP і 25 броні",
        "100 HP і 50 броні",
        "100 HP без броні",
        "100 HP і 25 броні"
      ],
      c: 3,
      e: "Phoenix повернеться з повним здоров'ям та бронею, яку мав перед активацією ульти. Sage, можеш залишити свій хіл собі!"
    },
    {
      q: "«ЙОБАНІ 140! ОДНА ТИЧКА!» Ворог почав дуель зі 100 HP та фулл армором, не лікувався і не отримував інших ефектів. Після 140 шкоди скільки HP у нього залишилося?",
      a: [
        "35 HP",
        "10 HP",
        "25 HP",
        "0 HP — це баг Riot"
      ],
      c: 1,
      e: "100 HP + 50 броні = 150 ефективного здоров’я. Після 140 шкоди лишається 10 HP і нуль броні. Цього разу не набрехав."
    },
    {
      q: "Odin enjoyer у твоїй команді вже натиснув кнопку стрільби. Розвідувальна стріла Sova приземлилася за стіною, яка повністю закриває ворога від болта. Чому ворог не підсвітився, хоча він у радіусі сканування?",
      a: [
        "Odin глушить стрілу",
        "Стріла діє тільки на ворогів, які рухаються",
        "Сканування потребує прямої видимості між болтом і ворогом",
        "Ворог має армор, який блокує підсвічування"
      ],
      c: 2,
      e: "Розвідувальна стріла не бачить крізь непрозорі перешкоди: одного радіуса замало. Навіть Odin enjoyer не може змусити її працювати інакше."
    },
    {
      q: "Фінальний бос — вибір агентів. Четверо тіммейтів уже інсталокнули: Jett, Reyna, Raze і Phoenix. Потім у чаті: «WE NEED SMOKES». Кого з цих агентів треба вибрати, якщо хочеш закрити роль Controller?",
      a: [
        "Omen",
        "Chamber",
        "Sage",
        "Breach"
      ],
      c: 0,
      e: "Omen — Controller, його дими перекривають огляд. Чотири дуелісти й один вимушений Controller — привіт, ранкед!"
    }
  ]
},
 
rust: {
  title: "RUST",
  subtitle: "Тут помилка коштує не раунду, а всього луту.",
  questions: [
    {
      q: "«У нас же шкаф стоїть!» У тебе є шкаф, але якийсь голий чєл умудрився щось пристроїти до твоєї хати без авторизації. Що саме він може поставити?",
      a: [
        "Кам’яні стіни",
        "Солом’яні перекриття та дерев’яні драбини",
        "МВК-двері",
        "Будь-які фундаменти"
      ],
      c: 1,
      e: "Шкаф не блокує солом’яні перекриття й драбини. Так шо не дивуйся, коли якийсь голий заліз на кришу."
    },
    {
      q: "Геній планування. Ти накидав п’ять спальників в одній кімнаті, щоб безкінечно респавнитись під час рейду. Що пішло не по плану?",
      a: [
        "Спальники автоматично зникнуть",
        "Тільки останній спальнік працюватиме",
        "Кожен респавн коштуватиме скрап",
        "Спальники поблизу мають пов’язані таймери респавну"
      ],
      c: 3,
      e: "Спальники поруч ставлять один одного на кулдаун. П’ять спальників — це не п’ять життів."
    },
    {
      q: "«Всьо, пацани, я лівнув». Тебе зарейдили та зламали шкаф, у якому було ресів на декілька днів утримання хати. Що станеться з частиною ресів?",
      a: [
        "Витратяться на захист хати від гниття до 24 годин",
        "Всі реси просто зникнуть",
        "Хата одразу почне гнити, незалежно від ресів",
        "Перетворяться на скрап"
      ],
      c: 0,
      e: "При знищенні шкафа частина ресів іде на тимчасовий захист від гниття. Ще є шанс відбудуватися, не поспішай лівати."
    },
    {
      q: "Турельний завод. Ти обставив хату турельками, електрики хватає, але деякі світяться синім і не стріляють. Шо за фігня?",
      a: [
        "Треба перезавантажити сервер",
        "Турельки перегрілися",
        "Спрацював ліміт одночасно активних турелей у зоні",
        "Треба заново вивчити БП"
      ],
      c: 2,
      e: "Це механіка обмеження турелей (Turret Interference). Достатньо електрики — ще не значить, що всі турельки працюватимуть."
    },
    {
      q: "Агроном 80-го рівня. Твій тімейт замість фарму сірки вже три години сидить на грядках. Нарешті він вивів генетику GGGYYY. Чого він такий довольний?",
      a: [
        "Рослина більше не потребує води",
        "Рослина швидше росте та дає більше урожаю",
        "Рослина не боїться будь-якої температури",
        "Рослина сама фармить скрап"
      ],
      c: 1,
      e: "G — швидкість росту, Y — урожайність. Тімейт пройшов Farming Simulator у RUST."
    },
    {
      q: "Бізнесмен року. Всі поїхали на вишку, а твій тімейт уже годину збирає коняче гівно. Чим він там займається?",
      a: [
        "Робить паливо для печки",
        "Хоче приручити ведмедя",
        "Знижує радіацію на хаті",
        "Переробляє його на добриво"
      ],
      c: 3,
      e: "Кінський гній можна перетворити на добриво в компостері. Не гівно, а бізнес-план."
    },
    {
      q: "Різдвяний растер. Нафіга тобі різдвяний плюшевий ведмедик Pookie Bear, крім того, щоб прикрасити свою 2×2?",
      a: [
        "Дає комфорт",
        "Зменшує кількість ресів для утримання хати",
        "Прискорює респавн",
        "Відлякує справжніх ведмедів"
      ],
      c: 0,
      e: "Ведмедик дає ефект комфорту. Навіть растеру іноді потрібен затишок."
    },
    {
      q: "Енергетична криза. Після обнови Power Trip зелені перероботчики можуть працювати ефективніше. Від чого це залежить?",
      a: [
        "Від кількості чєлів на сервері",
        "Від рівня твого верстака",
        "Від живлення загальної електромережі через електростанцію",
        "Від часу після вайпу"
      ],
      c: 2,
      e: "Подача електрики від електростанції підвищує ефективність зелених перероботчиків. Тепер навіть растеру треба шарити за електрику."
    },
    {
      q: "Скільки ракет потрібно на фулову МВК-стіну?",
      a: [
        "8",
        "12",
        "15",
        "16"
      ],
      c: 2,
      e: "15 ракет. Сподіваюсь, цього разу запам’ятав. 😂"
    },
    {
      q: "Дієта справжнього растера. У тебе мало хп, їсти нема чого, і ти вирішуєш закинутися банкою огірків. Шо може піти не так?",
      a: [
        "Персонаж засне",
        "Почнеться кровотеча",
        "З’явиться радіація",
        "Може знудити й стане ще гірше з їжею та водою"
      ],
      c: 3,
      e: "Від огірків може знудити, а ситість і гідратація — впасти. Приємного апетиту!"
    }
  ]
},
 
 mix: {
  title: "GAMER CHAOS",
  subtitle: "Тест на таланта",
  questions: [
   {
    q: "Яку з цих абілок можна запарірувати звичайним натисканням F?",
    a: ["Хук Бібопа", "Кулак Віскуса", "Ульту Леша", "Укус Шіва"],
    c: 1,
    e: "Навіть желешка може отримати по їбалу."
   },
   {
    q: "Що збирає справжній талант на Антімага, поки тіма думає, що він фармить БФ?",
    a: ["Мідос", "Дагер", "Радік", "Рапіру"],
    c: 2,
    e: "Ви просто не викупаєте його геніальний білд."
   },
   {
    q: "Ой страшно бігать тут шось...",
    a: ["Давай обійдемо", "Та не очкуй", "Я тоже чую когось", "Тихо, я шось чув"],
    c: 1,
    e: "Та не очкуй 😂",
    image: "../videos/tarkov-meme.webp",
    video: "../videos/tarkov-meme.mp4",
    retry: true
   },
   {
    q: "Тебе вбили на Лабі, але ніхто не залутав твою застраховану снарягу. Що поверне Прапор?",
    a: ["Тільки пушку", "Все, крім броні", "Все застраховане", "Ніхуя"],
    c: 3,
    e: "Дякуємо за фінансову підтримку Прапора."
   },
   {
    q: "Що відбувається з об’єктами, які потрапляють під купол Кельвіна?",
    a: ["Отримують подвійний урон", "Стають невразливими", "Починають відновлювати ХП", "Купол на них не впливає"],
    c: 1,
    e: "Кельвін знову засейвив ворожу базу. GG."
   },
   {
    q: "З ким Сірьога записав трек «Зомби апокалипсис»?",
    a: ["Mzlff", "Lida", "Слава КПСС", "qeqoqeq"],
    c: 3,
    e: "Офіційний саундтрек до вашої наступної катки в Зомбоід."
   },
   {
    q: "Тебе вкусив зомбак. Ти продезінфікував рану, перев’язав її та наївся антибіотиків. Які твої шанси вижити зі стандартними налаштуваннями?",
    a: ["0%", "7%", "25%", "50%"],
    c: 0,
    e: "This is how you died. Починай створювати нового персонажа."
   },
   {
    q: "Яка з цих дій підвищує карму Дикого?",
    a: ["Вбити мирного бота-Дикого", "Вбити боса", "Вбити Дикого-зрадника", "Вбити його охоронця"],
    c: 2,
    e: "Чікі-брикі, Скупщик тобою пишається."
   },
   {
    q: "Що відновлює друга абілка Динамо у своїй актуальній версії?",
    a: ["Патрони", "Стаміну", "Здоров’я", "Кулдаун ульти"],
    c: 1,
    e: "Якщо вибрав патрони — пора читати патчноути."
   },
   {
    q: "Ім’я якого голлівудського актора Сірьога Пірат використав у назві свого треку?",
    a: ["Джекі Чан", "Бред Пітт", "Том Круз", "Рассел Кроу"],
    c: 3,
    e: "Вітаю, ти офіційно сертифікований талант."
   }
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

let questionMedia = null;

function clearQuestionMedia() {
 if (!questionMedia) return;
 const video = questionMedia.querySelector("video");
 if (video) video.pause();
 questionMedia.remove();
 questionMedia = null;
}

function showQuestionImage(item) {
 if (!item.image) return;

 questionMedia = document.createElement("div");
 questionMedia.style.cssText = "width:100%;margin:0 0 16px;";

 const img = document.createElement("img");
 img.src = item.image;
 img.alt = "Кадр з вашого мема у Tarkov";
 img.style.cssText = "display:block;width:100%;height:auto;max-height:400px;object-fit:contain;border-radius:8px;background:#080c10;";

 img.addEventListener("error", () => {
  const note = document.createElement("p");
  note.textContent = "Картинка наразі недоступна.";
  img.replaceWith(note);
 });

 questionMedia.appendChild(img);
 $("answers").before(questionMedia);
}

function playQuestionVideo(item) {
 const media = questionMedia;
 const video = document.createElement("video");

 video.controls = true;
 video.playsInline = true;
 video.muted = false;
 video.preload = "auto";
 video.style.cssText = "display:block;width:100%;max-height:430px;object-fit:contain;background:#080c10;border-radius:8px;";
 video.setAttribute("aria-label", "Відео з локальним мемом");

 const note = document.createElement("p");
 note.className = "small";
 note.hidden = true;

 const finish = () => {
  if (questionMedia !== media) return;
  $("next").hidden = false;
  $("next").disabled = false;
 };

 $("next").hidden = true;
 $("next").disabled = true;

 video.addEventListener("ended", finish);

 video.addEventListener("playing", () => {
  note.hidden = true;
 });

 video.addEventListener("error", () => {
  if (questionMedia !== media) return;
  video.hidden = true;
  video.style.display = "none";
  note.textContent = "Відео наразі недоступне. Можна перейти далі.";
  note.hidden = false;
  finish();
 });

 media.replaceChildren(video, note);
 video.src = item.video;

 video.play().catch(() => {
  if (questionMedia !== media || video.error) return;
  note.textContent = "Натисни ▶, щоб запустити відео зі звуком.";
  note.hidden = false;
 });
}

if (quizKey === "mix") {
 const hint = document.querySelector(".quiz-shell > .small");
 if (hint) {
  hint.textContent = "Відповіді перевіряються одразу. На питанні з мемом можна спробувати ще раз.";
 }
}

function render() {
 clearQuestionMedia();
 $("next").hidden = false;

 const item = data.questions[current];
 locked = false;

 $("current").textContent = current + 1;
 $("scoreNow").textContent = score;
 $("bar").style.width = (current / data.questions.length * 100) + "%";
 $("qnum").textContent = `QUESTION ${String(current + 1).padStart(2, "0")} / 10`;
 $("question").textContent = item.q;

 showQuestionImage(item);

 $("answers").innerHTML = "";

 item.a.forEach((answer, i) => {
  const b = document.createElement("button");
  b.className = "answer";
  b.textContent = String.fromCharCode(65 + i) + ". " + answer;
  b.addEventListener("click", () => choose(i));
  $("answers").appendChild(b);
 });

 $("feedback").textContent = "";
 $("feedback").className = "feedback";
 $("next").disabled = true;
 $("next").textContent =
  current === data.questions.length - 1
  ? "Показати результат"
  : "Наступне питання";
}

function choose(i) {
 if (locked) return;

 const item = data.questions[current];
 const buttons = [...$("answers").children];

 if (item.retry && i !== item.c) {
  buttons[i].disabled = true;
  buttons[i].classList.add("wrong");

  $("feedback").textContent = "✕ Не канон, давай ще раз.";
  $("feedback").className = "feedback bad";
  return;
 }

 locked = true;

 buttons.forEach((b, n) => {
  b.disabled = true;
  if (n === item.c) b.classList.add("correct");
  else if (n === i) b.classList.add("wrong");
 });

 if (i === item.c) {
  score++;
  $("feedback").textContent = "✓ Правильно! " + item.e;
  $("feedback").className = "feedback good";
 } else {
  $("feedback").textContent = "✕ Не цього разу. " + item.e;
  $("feedback").className = "feedback bad";
 }

 $("scoreNow").textContent = score;

 if (item.video && i === item.c) {
  playQuestionVideo(item);
 } else {
  $("next").disabled = false;
 }
}

$("next").addEventListener("click", () => {
 if (current < data.questions.length - 1) {
  current++;
  render();
 } else {
  showResult();
 }
});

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
