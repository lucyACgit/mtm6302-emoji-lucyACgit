const emojis = [
  128507, 128508, 128509, 128510, 128511, 128512, 128513, 128514, 128515,
  128516, 128517, 128518,
];

const gallery = document.getElementById("emojis");
const htmlArray = [];

for (let i = 0; i < 12; i++) {
  const code = emojis[i];
  htmlArray.push(`
    <div class="emoji-box">
      <div class="emoji">&#${code};</div>
      <div class="emoji-code">${code}</div>
    </div>
  `);
}

gallery.innerHTML = htmlArray.join("");
