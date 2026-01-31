const card = document.getElementById("card");
const form = document.getElementById("nameForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nameInput = document.getElementById("username").value.trim();

    if (nameInput === "") {
        alert("Please enter your name 😊");
        return;
    }

    // Special case for "kimtech"
    const displayName = nameInput.toLowerCase() === "kimtech" ? "Puppy": nameInput;

    // Show question
    card.innerHTML = `
        <p class="name">Hello, ${displayName} 👋</p>

        <img src="https://i.pinimg.com/736x/e4/cd/0e/e4cd0e722c4fdcf27b24ba2fcc57c065.jpg" alt="Colorful Image"
             style="width:150px; border-radius:10px; margin-bottom:15px; display:block; margin-left:auto; margin-right:auto;">

        <p>What is your favorite color?</p>

        <input type="text" id="answer" placeholder="Type your answer">

        <button id="nextBtn">Next Question</button>
    `;

    document.getElementById("nextBtn").addEventListener("click", () => {
        const answer = document.getElementById("answer").value.trim();

        card.innerHTML = `
            <p class="name">Thank you, ${displayName} 💖</p>
            <p>Your answer:</p>
            <p><strong>${answer || "No answer given"}</strong></p>
        `;
    });
});

