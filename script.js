// UNIQUE ID
let userId = Date.now();

// STARS
const starContainer = document.getElementById("stars");

for (let i = 0; i < 100; i++) {
  let star = document.createElement("div");
  star.classList.add("star");

  star.style.width = "2px";
  star.style.height = "2px";
  star.style.top = Math.random() * 100 + "%";
  star.style.left = Math.random() * 100 + "%";

  starContainer.appendChild(star);
}

// GAME
let userName = "";
let answers = { q1:"", q2:"", q3:"", q4:"", q5:"" };

const correctAnswers = {
  q1: "More than 2 years",
  q2: "FIFA",
  q3: "More than 15",
  q4: "6013A",
  q5: "2"
};

function startGame() {
  userName = document.getElementById("name").value;
  if (!userName) return alert("Enter your name!");
  document.getElementById("welcome").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
}

function selectAnswer(btn, q) {
  let buttons = btn.parentElement.querySelectorAll("button");
  buttons.forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
  answers[q] = btn.innerText;
}

function submitGame() {
  let score = 0;
  for (let q in answers) {
    if (answers[q] === correctAnswers[q]) score += 20;
  }

  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");

  document.getElementById("scoreText").innerText =
    userName + ", your score is " + score + "%";

  document.getElementById("message").innerText =
    score === 100 ? "🔥 You know me very well!" :
    score >= 60 ? "😄 Not bad!" : "😂 We need to catch up!";

  // IMAGE
  document.getElementById("myPhoto").src =
    "https://i.postimg.cc/zX71wy1n/Untitled-design-(4).png";

  // SEND QUIZ DATA
  fetch("https://script.google.com/macros/s/AKfycbwzcoLfKNN74IFuAa3tu_H8bRO5j7kGkNCgJQVf4Vb0R9CN1F4kHvlG4skQlC9k1FPV/exec", {
    method: "POST",
    body: JSON.stringify({
      id: userId,
      name: userName,
      ...answers,
      wish: document.getElementById("wish").value,
      bkash: document.getElementById("bkash").value,
      score: score
    })
  });
}

function submitSalami() {
  let salami = document.getElementById("salamiAmount").value;

  if (!salami) return alert("Enter amount!");

  fetch("https://script.google.com/macros/s/AKfycbwzcoLfKNN74IFuAa3tu_H8bRO5j7kGkNCgJQVf4Vb0R9CN1F4kHvlG4skQlC9k1FPV/exec", {
    method: "POST",
    body: JSON.stringify({
      id: userId,
      salami: salami
    })
  });

  document.getElementById("thanksMsg").innerText =
    "✅ Salami saved!";
}