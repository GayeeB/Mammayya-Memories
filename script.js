const gallery = document.getElementById("galleryContainer");
const quotes = [
"Every beautiful memory begins with you, Mamayya! ❤️",
"Your smile makes our family brighter! 😊",
"Our bond is forever special! 🥰",
"Life is beautiful with you around! 💕",
"Our family superstar! 🌟",
"One Photo, a thousand memories! 📸",
"Your happiness is our happiness! ❤️",
"Our favourite person forever! 😘",
"Behind every smile is a beautiful memory! 💗",
"We are lucky to have you! 💎",
"Growing older but never growing boring! 😂",
"Your love makes every moment special! 🫶",
"Together is our favourite place! 🏡",
"A little craziness, a lot of happiness! 😜",
"Memories stay forever in our hearts! ❤️",
"You make our family complete! 🥹",
"Our forever favourite troublemaker! 😂",
"Family means love that never ends! 💞",
"More than photos, these are pieces of our hearts! ❤️",
"Happy Birthday, Mamayya! Love you endlessly! 🎂"
];
for (let i = 1; i <= 20; i++) {
    const card = document.createElement("div");
    card.className = "photo-card";

    const img = document.createElement("img");
    img.src = `Photo${i}.jpg`;
    img.alt = `Family memory ${i}`;

    const caption = document.createElement("p");
    caption.textContent = caption.textContent = quotes[(i - 1) % quotes.length];
       img.onerror = function () {
    if (!this.dataset.retry) {
        this.dataset.retry = "yes";
        this.src = `photo${i}.jpg`;
        return;
    }
    this.style.display = "none";
    caption.textContent = `Please add Photo${i}.jpg`;
};
    img.onclick = function () {
        if (img.naturalWidth === 0) return;

        document.getElementById("largeImage").src = img.src;
        document.getElementById("caption").textContent =
            `Family Memory ${i}`;

        document.getElementById("lightbox").style.display = "flex";
    };

    card.appendChild(img);
    card.appendChild(caption);
    gallery.appendChild(card);
}

document.getElementById("close").onclick = function () {
    document.getElementById("lightbox").style.display = "none";
};

const qrContainer = document.getElementById("qrcode");

if (typeof QRCode !== "undefined") {
    new QRCode(qrContainer, {
        text: window.location.href.split("#")[0] + "#gallery",
        width: 200,
        height: 200
    });
} else {
    qrContainer.textContent = "QR library not loaded. Check internet.";
}
