const towerHeightReal = 33000; // cm
const tower = document.getElementById("tower");
const compareBtn = document.getElementById("compareBtn");
const resultText = document.getElementById("resultText");
const humanStack = document.getElementById("human-stack");
const bgMusic = document.getElementById("bgMusic");
const unitSelect = document.getElementById("unitSelect");
const ftInInputs = document.getElementById("ftInInputs");
const heightInput = document.getElementById("heightInput");

// toggle between cm input and ft/in inputs
unitSelect.addEventListener("change", () => {
  if (unitSelect.value === "ft") {
    ftInInputs.style.display = "flex";
    heightInput.style.display = "none";
  } else {
    ftInInputs.style.display = "none";
    heightInput.style.display = "inline-block";
  }
});

// ---- overlay to start music ----
const overlay = document.createElement("div");
overlay.textContent = "don’t make it awkward. just click.";
Object.assign(overlay.style, {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "rgba(0,0,0,0.85)",
  color: "white",
  fontSize: "2rem",
  textAlign: "center",
  padding: "0 20px",
  zIndex: "9999",
  cursor: "pointer",
  transition: "opacity 0.7s ease",
});
document.body.appendChild(overlay);

overlay.addEventListener("click", () => {
  bgMusic.volume = 0;
  bgMusic.muted = false;
  bgMusic.play().then(() => {
    let vol = 0;
    const fade = setInterval(() => {
      if (vol < 0.7) {
        vol += 0.05;
        bgMusic.volume = vol;
      } else clearInterval(fade);
    }, 120);
    overlay.style.opacity = "0";
    setTimeout(() => overlay.remove(), 700);
  }).catch(() => {
    overlay.style.opacity = "0";
    setTimeout(() => overlay.remove(), 700);
  });
});

// ---- comparison logic ----
compareBtn.addEventListener("click", () => {
  let userHeight;
  const unit = unitSelect.value;

  if (unit === "cm") {
    userHeight = parseFloat(heightInput.value);
  } else {
    const ft = parseFloat(document.getElementById("heightFt").value) || 0;
    const inch = parseFloat(document.getElementById("heightIn").value) || 0;
    userHeight = (ft * 30.48) + (inch * 2.54);
  }

  if (isNaN(userHeight) || userHeight <= 0) {
    resultText.textContent = "enter a valid height bestie 😭";
    return;
  }

  const towerDisplayPx = tower.clientHeight;
  const pxPerCm = towerDisplayPx / towerHeightReal;
  const humanPx = userHeight * pxPerCm;
  const stackCount = towerHeightReal / userHeight;
  const numHumans = Math.ceil(stackCount);

  humanStack.innerHTML = "";

  for (let i = 0; i < numHumans; i++) {
    const img = document.createElement("img");
    img.src = "human.png";
    img.style.height = `${humanPx}px`;
    img.style.width = "auto";
    humanStack.appendChild(img);
  }

  const remainder = stackCount % 1;
  if (remainder !== 0 && humanStack.lastChild) {
    humanStack.lastChild.style.height = `${humanPx * remainder}px`;
  }

  // Gen Z taglines
  let tagline = "";
  if (userHeight > 33000) tagline = "you literally are the Eiffel Tower, bruh 💀";
  else if (userHeight > 210) tagline = "walking skyscraper kinda vibes";
  else if (userHeight > 180) tagline = "tall privilege unlocked";
  else if (userHeight > 150) tagline = "perfectly balanced like unlike your sleep schedule";
  else if (userHeight > 100) tagline = "short king/queen energy 💅";
  else tagline = "fun-sized legend alert 😭💅";

  resultText.textContent = `It would take ${stackCount.toFixed(1)} of you to reach the Eiffel Tower. ${tagline}`;
});
