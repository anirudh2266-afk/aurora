const breathingBtn = document.getElementById("breathingBtn");
const breathingPopup = document.getElementById("breathingPopup");
const closeBreathing = document.getElementById("closeBreathing");
const breathingText = document.getElementById("breathingText");
const breathingCircle = document.getElementById("breathingCircle");

let breathingCycleTimeouts = [];

breathingBtn.addEventListener("click", function() {
    breathingPopup.style.display = "flex";
    breathingText.textContent = "Get Ready...";

    // Remove any previous countdown
    breathingCircle.innerHTML = "";

    // Show animated countdown inside the circle
    let countdown = 3;
    function showCountdown(num) {
        breathingCircle.innerHTML = `<span class="countdown-text">${num}</span>`;
        // Trigger fade-in by removing/adding the element
        const cdElem = breathingCircle.querySelector(".countdown-text");
        cdElem.style.opacity = "1";
        cdElem.style.animation = "fadeIn 0.6s";
    }
    showCountdown(countdown);

    let countdownInterval = setInterval(() => {
        countdown -= 1;
        if (countdown > 0) {
            showCountdown(countdown);
        } else {
            clearInterval(countdownInterval);
            breathingCircle.innerHTML = "";
            startBreathingCycles();
        }
    }, 1000);

    function startBreathingCycles() {
        let steps = [
            { text: "Breathe in...", time: 4000, scale: 1.4 },
            { text: "Hold...",       time: 2000, scale: 1.4 },
            { text: "Breathe out...",time: 4000, scale: 1.0 }
        ];
        let i = 0;
        let cycle = 0;
        function runBreathingStep() {
            breathingText.textContent = steps[i].text;
            breathingCircle.style.transition = "transform 2s cubic-bezier(0.42, 0, 0.58, 1)";
            breathingCircle.style.transform = `scale(${steps[i].scale})`;
            breathingCircle.innerHTML = "";

            let t = setTimeout(function() {
                i = (i + 1) % steps.length;
                if (breathingPopup.style.display !== "flex") return;
                if (i === 0) cycle++;
                if (cycle < 5) {
                    runBreathingStep();
                } else {
                    breathingText.textContent = "Great job! You’ve finished the breathing exercise.";
                    breathingCircle.style.transform = "scale(1)";
                    breathingCircle.innerHTML = "";
                }
            }, steps[i].time);
            breathingCycleTimeouts.push(t);
        }
        i = 0;
        cycle = 0;
        runBreathingStep();
    }
});

closeBreathing.addEventListener("click", function() {
    breathingPopup.style.display = "none";
    breathingText.textContent = "Breathe in...";
    breathingCircle.style.transform = "scale(1)";
    breathingCircle.innerHTML = "";
    breathingCycleTimeouts.forEach(clearTimeout);
    breathingCycleTimeouts = [];
});
document.getElementById("analyzeBtn").addEventListener("click", function() {
    const text = document.getElementById("moodInput").value.toLowerCase();
    const result = document.getElementById("moodResult");

    if (text.includes("sad") || text.includes("down") || text.includes("upset")) {
        result.textContent = "I'm here for you. It's okay to feel sad.";
    } else if (text.includes("happy") || text.includes("good") || text.includes("excited")) {
        result.textContent = "That's wonderful! Keep the positive energy going!";
    } else if (text.trim() === "") {
        result.textContent = "Please type something so I can understand your mood.";
    } else {
        result.textContent = "Thank you for sharing. I'm here to support you.";
    }
});

document.getElementById("groundingBtn").addEventListener("click", function() {
    document.getElementById("exerciseResult").textContent =
        "🌿 Grounding Exercise:\n5 things you see\n4 things you touch\n3 things you hear\n2 things you smell\n1 thing you taste";
});

document.getElementById("circleBtn").addEventListener("click", function() {
    document.getElementById("circleResult").textContent =
        "🫂 Joining support circle… (Coming soon)";
});
const soundToggleBtn = document.getElementById("soundToggle");
const calmSound = document.getElementById("calmSound");

soundToggleBtn.addEventListener("click", function() {
    if (calmSound.paused) {
        calmSound.play();
        soundToggleBtn.textContent = "🔊 Sound: On";
    } else {
        calmSound.pause();
        soundToggleBtn.textContent = "🔈 Sound: Off";
    }
});
document.getElementById("loginBtn").addEventListener("click", () => {
  alert("Login feature coming soon!");
  // Or redirect to login page:
  // window.location.href = "/login.html";
});
