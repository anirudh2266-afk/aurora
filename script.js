// MOOD ANALYSIS (simple logic)
document.querySelector("#analyzeBtn").addEventListener("click", () => {
    let moodText = document.querySelector("#moodInput").value.toLowerCase();
    let result = "";

    if (moodText.includes("sad") || moodText.includes("down")) {
        result = "You seem sad. It's okay to feel like this. Try the breathing exercise below.";
    } 
    else if (moodText.includes("happy") || moodText.includes("good")) {
        result = "You're feeling good! Keep the positivity flowing ✨";
    } 
    else if (moodText.includes("anxious") || moodText.includes("stress")) {
        result = "You seem stressed. Let’s take a grounding exercise together.";
    } 
    else {
        result = "Thanks for sharing. I'm here with you.";
    }

    document.querySelector("#result").innerText = result;
});
breathingBtn.addEventListener("click", () => {
    breathingPopup.style.display = "flex";
    setTimeout(() => {
        breathingPopup.style.display = "none";
    }, 60000); // 60000ms = 1 minute
});
