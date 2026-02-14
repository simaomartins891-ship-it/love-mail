/* TIMER */
const startDate = new Date("2025-07-31T00:00:00");

function updateTimer() {
  const now = new Date();
  let diff = now - startDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff %= (1000 * 60 * 60 * 24);

  const hours = Math.floor(diff / (1000 * 60 * 60));
  diff %= (1000 * 60 * 60);

  const minutes = Math.floor(diff / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("timer").innerText =
    `My love for you started ${days} days ${hours} hours ${minutes} minutes ${seconds} seconds ago`;
}

/* CREATE SQUARE TREE */
function createLeaves() {
  const leaves = document.getElementById("leaves");

  for (let i = 0; i < 150; i++) {
    const leaf = document.createElement("div");
    leaf.className = "leaf";

    leaf.style.left = Math.random() * 240 + "px";
    leaf.style.top = Math.random() * 200 + "px";
    leaf.style.background = `hsl(${Math.random() * 20}, 80%, 55%)`;

    leaves.appendChild(leaf);
  }
}

/* INTRO SEQUENCE */
window.onload = () => {
  const trunk = document.getElementById("trunk");
  const leaves = document.getElementById("leaves");
  const text = document.getElementById("text");

  // grow trunk
  setTimeout(() => {
    trunk.classList.add("grow");
  }, 500);

  // show leaves
  setTimeout(() => {
    createLeaves();
    leaves.classList.add("show");
  }, 2500);

  // show text + timer
  setTimeout(() => {
    text.classList.add("show");
    updateTimer();
    setInterval(updateTimer, 1000);
  }, 4500);
};

/* FALLING LEAVES */
setInterval(() => {
  const leaf = document.createElement("div");
  leaf.className = "leaf falling";

  leaf.style.left = Math.random() * window.innerWidth + "px";
  leaf.style.animationDuration = 3 + Math.random() * 3 + "s";
  leaf.style.background = `hsl(${Math.random() * 20}, 80%, 55%)`;

  document.body.appendChild(leaf);
  setTimeout(() => leaf.remove(), 6000);
}, 500);
