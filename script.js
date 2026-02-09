const emojis = [
  0x1f600, 0x1f602, 0x1f60d, 0x1f44d, 0x2764, 0x1f389, 0x1f525, 0x1f31f,
  0x1f680, 0x1f38a, 0x1f60e, 0x1f929,
];

const gallery = document.getElementById("emojis");

emojis.forEach((code) => {
  // create the square box
  const box = document.createElement("div");
  box.className = "emoji-box";

  // create the emoji icon
  const emojiList = document.createElement("div");
  emojiList.className = "emoji";
  emojiList.innerHTML = `&#${code};`;

  // create the emoji code
  const emojiCode = document.createElement("div");
  emojiCode.className = "emoji-code";
  emojiCode.textContent = code;

  // put icon and code together
  box.appendChild(emojiList);
  box.appendChild(emojiCode);

  // put the box in the gallery
  gallery.appendChild(box);
});
