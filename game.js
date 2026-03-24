let score = 0;

const animalsList = [
    { emoji: "🐶", type: "mammal" },
    { emoji: "🦊", type: "mammal" },
    { emoji: "🦅", type: "bird" },
    { emoji: "🦉", type: "bird" },
    { emoji: "🦎", type: "reptile" },
    { emoji: "🐊", type: "reptile" },
    { emoji: "🐸", type: "amphibian" },
    { emoji: "🐟", type: "fish" },
    { emoji: "🦋", type: "invertebrate" },
    { emoji: "🕷️", type: "invertebrate" }
];

const totalAnimals = animalsList.length;

// LOAD SOUNDS
const soundCorrect = new Audio("correct.mp3");
const soundWrong = new Audio("wrong.mp3");
const soundWin = new Audio("win.mp3");

// LOAD ANIMALS
const animalsDiv = document.getElementById("animals");

animalsList.forEach((animal, i) => {
    const div = document.createElement("div");
    div.classList.add("animal");
    div.textContent = animal.emoji;
    div.draggable = true;
    div.dataset.type = animal.type;
    div.id = "animal" + i;

    // Drag start
    div.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("animal", div.id);
    });

    animalsDiv.appendChild(div);
});

// CATEGORIES
const categories = document.querySelectorAll(".category");

categories.forEach(cat => {
    cat.addEventListener("dragover", (e) => e.preventDefault());

    cat.addEventListener("drop", (e) => {
        const animalId = e.dataTransfer.getData("animal");
        const animal = document.getElementById(animalId);

        if (!animal) return;

        if (animal.dataset.type === cat.dataset.type) {
            cat.classList.add("correct");
            setTimeout(() => cat.classList.remove("correct"), 600);
            animal.remove();
            score++;
            document.getElementById("score").textContent = "Score: " + score;

            // Play correct sound
            soundCorrect.play();

        } else {
            cat.classList.add("wrong");
            setTimeout(() => cat.classList.remove("wrong"), 600);

            // Play wrong sound
            soundWrong.play();
        }
    });
});

// FINISH BUTTON
document.getElementById("finishBtn").addEventListener("click", () => {
    const resultDiv = document.getElementById("result");

    if (score === totalAnimals) {
        resultDiv.textContent = "🎉 YOU WIN!!! 🎉";
        launchConfetti();

        // Play win sound
        soundWin.play();

    } else if (score >= totalAnimals / 2) {
        resultDiv.textContent = "👍 Good job!";
    } else {
        resultDiv.textContent = "😢 Try again!";
    }
});

// CONFETTI EFFECT
function launchConfetti() {
    for (let i = 0; i < 40; i++) {
        const piece = document.createElement("div");
        piece.textContent = "🎊";
        piece.style.position = "fixed";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.top = "-20px";
        piece.style.fontSize = "30px";
        piece.style.animation = "drop 2s linear forwards";
        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 2000);
    }
}