// CREATE BACKGROUND STARS

const starContainer = document.getElementById("stars");

for (let i = 0; i < 70; i++) {

    const star = document.createElement("span");

    star.className = "star";
    star.innerHTML = "✦";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.fontSize =
        (5 + Math.random() * 12) + "px";

    star.style.animationDelay =
        Math.random() * 3 + "s";

    starContainer.appendChild(star);
}


// OPEN SPECIAL LETTER

function openLetter() {

    const letter = document.getElementById("letter");

    letter.style.display = "block";

    document.querySelector(".surprise-btn").innerHTML =
        "Your Special Letter ❤️";

    letter.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    celebrate();
}


// CELEBRATION ANIMATION

function celebrate() {

    const symbols = [
        "❤️", "💛", "✨", "🎉", "🌟", "💖"
    ];

    for (let i = 0; i < 80; i++) {

        const particle = document.createElement("div");

        particle.className = "particle";

        particle.innerHTML =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = Math.random() * 100 + "vw";

        particle.style.fontSize =
            (15 + Math.random() * 25) + "px";

        particle.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        document.body.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 7000);
    }
}


// CONTINUOUS FLOATING HEARTS

setInterval(() => {

    const heart = document.createElement("div");

    heart.className = "particle";
    heart.innerHTML = "💛";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = "20px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);

}, 1200);