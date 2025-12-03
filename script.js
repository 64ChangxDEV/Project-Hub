// Search filter
document.getElementById("search").addEventListener("input", function () {
    const query = this.value.toLowerCase();
    const cards = document.querySelectorAll(".game-card");

    cards.forEach(card => {
        let name = card.getAttribute("data-name");
        card.style.display = name.includes(query) ? "block" : "none";
    });
});

// Open game in modal
function openGame(url) {
    document.getElementById("gameFrame").src = url;
    document.getElementById("modal").style.display = "flex";
}

// Close modal
function closeGame() {
    document.getElementById("modal").style.display = "none";
    document.getElementById("gameFrame").src = "";
}
