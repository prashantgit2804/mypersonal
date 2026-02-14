// Initialize AOS Animation
AOS.init({
    duration: 1200,
    once: true,
});

// Typing Effects
document.addEventListener('DOMContentLoaded', function() {
    
    // Hero Typing Effect
    new Typed('#heroTitle', {
        strings: ["For Priya ❤️", "The Love of My Life...", "From the moment you entered my life...", "Everything changed..."],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true
    });

    // Proposal Typing Effect (Starts when user scrolls to section)
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                new Typed('#proposalQuestion', {
                    strings: ["Priya...", "Will you be mine forever?", "Will you marry me someday?"],
                    typeSpeed: 60,
                    backSpeed: 30,
                    backDelay: 1000,
                    loop: false,
                    showCursor: false,
                    onComplete: function() {
                        // Show buttons after typing simulates finishing
                        document.querySelector('.buttons-wrapper').style.opacity = 1;
                    }
                });
                observer.disconnect(); // Only run once
            }
        });
    });
    
    const proposalSection = document.querySelector('#proposal');
    if(proposalSection) {
        observer.observe(proposalSection);
    }
});

// Floating Hearts Background Logic
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-bg');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 7 + 's'; // 7-10s
    heart.style.width = Math.random() * 20 + 10 + 'px';
    heart.style.height = heart.style.width;
    
    document.querySelector('.hearts-container').appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 500);

// Music Control
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicBtn.innerHTML = '<i class="fas fa-music"></i> Play Music';
    } else {
        bgMusic.play();
        musicBtn.innerHTML = '<i class="fas fa-pause"></i> Pause Music';
    }
    isPlaying = !isPlaying;
});

// Attempt autoplay on first interaction
document.body.addEventListener('click', function() {
    if (!isPlaying) {
        bgMusic.play().then(() => {
            isPlaying = true;
            musicBtn.innerHTML = '<i class="fas fa-pause"></i> Pause Music';
        }).catch(e => console.log("Autoplay blocked"));
    }
}, { once: true });


// Runaway NO Button
const noBtn = document.getElementById('noBtn');

noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', moveButton); // Mobile support

function moveButton() {
    const container = document.querySelector('.buttons-wrapper');
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    // Calculate new position within window bounds
    const newX = Math.random() * (window.innerWidth - btnRect.width - 50);
    const newY = Math.random() * (window.innerHeight - btnRect.height - 50);
    
    noBtn.style.position = 'fixed'; // Change to fixed to move freely
    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
    
    // Change text for fun
    const funTexts = ["Catch me if you can! 😜", "Nope!", "Try again!", "Too slow!", "I'm fast!"];
    noBtn.innerText = funTexts[Math.floor(Math.random() * funTexts.length)];
}

// YES Button Action
const yesBtn = document.getElementById('yesBtn');

yesBtn.addEventListener('click', () => {
    // Confetti Explosion
    fireConfetti();
    
    // Sweet Alert
    Swal.fire({
        title: 'He said YES! ❤️',
        text: 'You just made me the happiest person alive! I Love You! ',
        imageUrl: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif', // Cute excited gif
        imageWidth: 400,
        imageHeight: 200,
        imageAlt: 'Custom image',
        confirmButtonText: 'Love You Too! 😘',
        background: '#fff0f5',
        backdrop: `
            rgba(0,0,123,0.4)
            url("https://sweetalert2.github.io/images/nyan-cat.gif")
            left top
            no-repeat
        `
    }).then(() => {
        // Maybe play a different song or show a hidden message
        document.getElementById('hiddenSurprise').classList.remove('d-none');
        document.getElementById('hiddenSurprise').scrollIntoView({ behavior: 'smooth' });
    });
});

function fireConfetti() {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // since particles fall down, start a bit higher than random
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

// Hidden Surprise Toggle
function toggleSurprise() {
    const surprise = document.getElementById('hiddenSurprise');
    surprise.classList.toggle('d-none');
    if(!surprise.classList.contains('d-none')) {
        surprise.scrollIntoView({ behavior: 'smooth' });
    }
}
