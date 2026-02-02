const symbols = ["♣", "♠", "♥", "♦", "🂠", "🂡"];
let lastTime = 0;
const delay = 120; // 停頓時間（毫秒，數字越大越慢）

document.addEventListener("mousemove", function (e) {
  const now = Date.now();
  if (now - lastTime < delay) return;
  lastTime = now;

  const effect = document.createElement("span");
  effect.className = "mouse-effect";
  effect.textContent = symbols[Math.floor(Math.random() * symbols.length)];

  // 位置（微隨機，較自然）
 effect.style.left = e.pageX + "px";
 effect.style.top = e.pageY + "px";

  // 隨機大小
  effect.style.fontSize = 12 + Math.random() * 8 + "px";

  document.body.appendChild(effect);

  setTimeout(() => {
    effect.remove();
  }, 1200);
});
