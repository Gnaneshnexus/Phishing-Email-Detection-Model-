function checkEmail() {
    let email = document.getElementById("emailText").value.toLowerCase();

    let phishingWords = [
        "click here",
        "verify account",
        "bank account",
        "urgent",
        "free prize",
        "winner",
        "claim now",
        "password",
        "login now"
    ];

    let score = 0;

    phishingWords.forEach(word => {
        if (email.includes(word)) {
            score++;
        }
    });

    let result = document.getElementById("result");

    if (score >= 2) {
        result.innerHTML = "⚠️ Phishing Email Detected";
        result.style.color = "red";
    } else {
        result.innerHTML = "✅ Safe Email";
        result.style.color = "green";
    }
}