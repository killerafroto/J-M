const correctPassword = "jomana";

const message = `عايز أقولك اني بحبك اوي
انتي الوحيدة اللي حبيتها وحبيت وجودها جمبي انا بحب كل حاجة فيكي بحب شكلك وبحب ضحكتك وهزارك وكل تفاصيلك بحبها عشت معاكي حاجات كتير محدش هيفهمها غيرنا انا مش برتاح غير معاكي وعارف اني ساعات بزعلك مني بس عشان بكون خايف عليكي انا بخاف عليكي اكتر ما بخاف على نفسي انتي تربيتي وبتكبري قدام عيني ومبسوط اكن بنتي الي بتكبر قدامي يمكن مش بتحسي ب الحب دا عشان مش بقول كلام حب بس كل أفعالي بتقول اني محبتش غيرك انتي الناس بلنسبالي ربنا يخليكي ليا وينور عيني ❤🌍`;

function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  const error = document.getElementById("errorMessage");

  if (input === correctPassword) {
    document.getElementById("passwordScreen").style.display = "none";
    document.getElementById("mainContent").classList.remove("hidden");

    const music = document.getElementById("bgMusic");
    music.play();

    typeText();
    startCounter();
  } else {
    error.innerText = "الباسورد غلط انتي مين اطلعي برا🤨";
  }
}

function typeText() {
  const textElement = document.getElementById("typedText");
  let index = 0;

  function typing() {
    if (index < message.length) {
      textElement.innerHTML += message.charAt(index);
      index++;
      setTimeout(typing, 45);
    }
  }

  typing();
}

function startCounter() {
  const startDate = new Date("2024-03-19T00:00:00");

  function updateCounter() {
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("counter").innerHTML =
      `${days} يوم 💗<br>
       ${hours} ساعة 💗<br>
       ${minutes} دقيقة 💗<br>
       ${seconds} ثانية 💗`;
  }

  updateCounter();
  setInterval(updateCounter, 1000);
}
