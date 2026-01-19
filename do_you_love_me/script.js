const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const buttonsBox = document.querySelector(".buttons");

noBtn.addEventListener("mouseenter", () => {
  const boxRect = buttonsBox.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const maxX = boxRect.width - btnRect.width;
  const maxY = boxRect.height - btnRect.height;

  let x = Math.random() * Math.max(0, maxX);
  let y = Math.random() * Math.max(0, maxY);

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});


yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="
      display:flex;
      justify-content:center;
      align-items:center;
      height:100vh;
      background:#ffd6e7;
      font-family:Segoe UI, sans-serif;
      text-align:center;">
      <div>
        <h1 style="color:#ff4d88;">I knew it! ❤️🥰</h1>
        <p style="font-size:20px;">You just made my day 😘</p>
      </div>
    </div>
  `;
});
