const emojis = [
    128512,
    128513,
    128514,
    128515,
    128516,
    128517,
    128518,
    128519,
    128520,
    128521,
    128522,
    128525
];

const section = document.getElementById("emoji-gallery");

for (let i = 0; i < emojis.length; i++) {

    const card = document.createElement("div");
    card.classList.add("emoji-card");

    const emoji = document.createElement("p");
    emoji.classList.add("emoji");
    emoji.innerHTML = `&#${emojis[i]};`;

    const code = document.createElement("code");
    code.textContent = emojis[i];

    card.appendChild(emoji);
    card.appendChild(code);

    section.appendChild(card);
}