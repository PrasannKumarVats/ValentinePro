const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const sound = document.getElementById("faah");
const music = document.getElementById("music");
const questionText = document.querySelector('p');

let noClickCount = 0;
let yesBtnGrowth = 1;

// Funny messages for the question text
const funnyMessages = [
    "Will you be my Valentine?",
    "Are you sure? 🥺",
    "Really? Think again! 💔",
    "The 'Yes' button is looking pretty good! 💕",
    "Don't break my heart! 😢",
    "Pretty please? 🙏",
    "I'll give you chocolate! 🍫",
    "Last chance! ❤️"
];

// Make "No" button move away FASTER on hover
noBtn.addEventListener("mouseenter", () => {
    sound.play().catch(err => console.log("Audio play failed:", err));
    moveNoButton();
    handleNoHover();
});

// Also move on touch for mobile devices - FASTER
noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    sound.play().catch(err => console.log("Audio play failed:", err));
    moveNoButton();
    handleNoHover();
});

// Faster movement with immediate position change
function moveNoButton() {
    const container = document.querySelector('.button-container');
    const containerRect = container.getBoundingClientRect();
    
    // Calculate safe boundaries within the button container
    const maxX = containerRect.width - noBtn.offsetWidth;
    const maxY = containerRect.height - noBtn.offsetHeight;
    
    // Generate random position within container
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    
    // INSTANT movement - no transition delay
    noBtn.style.transition = 'none';
    noBtn.style.transform = 'none';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    
    // Re-enable transitions after movement
    setTimeout(() => {
        noBtn.style.transition = 'all 0.2s ease';
    }, 10);
}

function handleNoHover() {
    noClickCount++;
    
    // Change question text based on hover count
    if (noClickCount < funnyMessages.length) {
        questionText.textContent = funnyMessages[noClickCount];
    }
    
    // Grow Yes button and shrink No button
    yesBtnGrowth += 0.15;
    yesBtn.style.transform = `translate(-120%, -50%) scale(${yesBtnGrowth})`;
    
    // Shrink No button
    const noShrink = Math.max(0.5, 1 - (noClickCount * 0.1));
    noBtn.style.fontSize = `${noShrink}rem`;
    
    // Add shake animation to Yes button
    yesBtn.classList.add('shake');
    setTimeout(() => {
        yesBtn.classList.remove('shake');
    }, 500);
}

// "Yes" button creates hearts and plays music
yesBtn.addEventListener("click", () => {
    music.play().catch(err => console.log("Audio play failed:", err));
    
    // Hide buttons and show celebration
    const container = document.querySelector('.container');
    container.innerHTML = `
        <h1 style="font-size: 3rem; animation: pulse 1s infinite;">🎉 Yay! 🎉</h1>
        <p style="font-size: 1.5rem; margin: 20px 0;">I knew you'd say Yes! 💕</p>
        <div class="celebration-image">
            <img src="pookie.jpeg" alt="Celebration" style="max-width: 400px; width: 100%; border-radius: 15px; box-shadow: 0 8px 16px rgba(255, 77, 77, 0.3);">
        </div>
        <p style="font-size: 1.2rem; margin-top: 30px; animation: fadeIn 2s;">Happy Valentine's Day! ❤️✨</p>
    `;
    
    createHearts();
    createConfetti();
});

function createHearts() {
    const heartCount = 40;
    const delay = 100;
    
    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            const heart = document.createElement("div");
            heart.classList.add("heart");
            
            // Variety of heart emojis
            const hearts = ["❤️", "💕", "💖", "💗", "💓", "💝"];
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            
            // Random horizontal position
            heart.style.left = Math.random() * window.innerWidth + "px";
            heart.style.bottom = "0px";
            
            // Random size
            heart.style.fontSize = Math.random() * 30 + 20 + "px";
            
            document.body.appendChild(heart);
            
            // Remove heart after animation completes (10s)
            setTimeout(() => {
                heart.remove();
            }, 10000);
        }, i * delay);
    }
}

function createConfetti() {
    const confettiCount = 50;
    const colors = ['#ff6b6b', '#ffd93d', '#6bcf7f', '#4d96ff', '#ff6bef', '#ff9a76'];
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement("div");
            confetti.classList.add("confetti");
            confetti.style.left = Math.random() * window.innerWidth + "px";
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = Math.random() * 10 + 5 + "px";
            confetti.style.height = Math.random() * 10 + 5 + "px";
            confetti.style.animationDuration = Math.random() * 3 + 2 + "s";
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 30);
    }
}

// Prevent button overflow on window resize
window.addEventListener("resize", () => {
    const container = document.querySelector('.button-container');
    const containerRect = container.getBoundingClientRect();
    const noBtnRect = noBtn.getBoundingClientRect();
    
    // If no button is outside container bounds, reset its position
    if (noBtn.style.transform === 'none') {
        const maxX = containerRect.width - noBtn.offsetWidth;
        const maxY = containerRect.height - noBtn.offsetHeight;
        
        const currentLeft = parseInt(noBtn.style.left) || 0;
        const currentTop = parseInt(noBtn.style.top) || 0;
        
        if (currentLeft > maxX || currentTop > maxY) {
            // Reset to default position
            noBtn.style.transform = 'translate(20%, -50%)';
            noBtn.style.left = '50%';
            noBtn.style.top = '50%';
        }
    }
});