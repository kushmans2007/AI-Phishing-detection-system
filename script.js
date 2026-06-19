function analyzeMessage() {

    let text = document.getElementById("message").value.toLowerCase();

    let score = 0;
    let reasons = [];

    const phishingKeywords = [
        "urgent",
        "immediately",
        "verify",
        "suspended",
        "locked",
        "bank",
        "password",
        "click here",
        "login",
        "account",
        "security alert",
        "update now",
        "free",
        "winner",
        "prize",
        "bitcoin",
        "gift card"
    ];

    phishingKeywords.forEach(keyword => {
        if (text.includes(keyword)) {
            score += 10;
            reasons.push(`Detected keyword: "${keyword}"`);
        }
    });

    const urlPattern = /(https?:\/\/[^\s]+)/g;

    if (urlPattern.test(text)) {
        score += 20;
        reasons.push("Contains suspicious URL");
    }

    if (text.includes("!")) {
        score += 5;
        reasons.push("Uses excessive urgency punctuation");
    }

    if (score > 100) {
        score = 100;
    }

    let riskLevel = "";
    let className = "";

    if (score >= 70) {
        riskLevel = "HIGH RISK";
        className = "high-risk";
    }
    else if (score >= 40) {
        riskLevel = "MEDIUM RISK";
        className = "medium-risk";
    }
    else {
        riskLevel = "LOW RISK";
        className = "low-risk";
    }

    let resultHTML = `
        <h2>${riskLevel}</h2>
        <p><strong>Phishing Probability:</strong> ${score}%</p>
        <p><strong>Reasons:</strong></p>
        <ul>
            ${reasons.map(r => `<li>${r}</li>`).join("")}
        </ul>
    `;

    const result = document.getElementById("result");
    result.className = className;
    result.style.display = "block";
    result.innerHTML = resultHTML;
}