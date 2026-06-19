(function() {
  var cur = 0;
  var pages = ['p0','p1','p2','p3','p4','p5'];

  // Unlock
  document.getElementById('unlockBtn').addEventListener('click', function() {
    var password = document.getElementById('passwordInput').value;

    if (password === "052026") {
      document.getElementById("bgMusic").play();
      document.getElementById('passwordPage').classList.remove('active');
      document.getElementById('p0').classList.add('active');
      document.querySelector('.page-dots').style.display = 'flex';
    } else {
      document.getElementById('passwordMessage').textContent = "Wrong password ❤️";
    }
  });

  function goTo(n) {
    document.getElementById(pages[cur]).classList.remove('active');
    document.querySelector('.dot[data-page="' + cur + '"]').classList.remove('active');
    cur = n;
    document.getElementById(pages[cur]).classList.add('active');
    document.querySelector('.dot[data-page="' + cur + '"]').classList.add('active');
  }

  // Navigation buttons
  document.getElementById('envBtn').addEventListener('click', function(){ goTo(1); });
  document.getElementById('annivNext').addEventListener('click', function(){ goTo(2); });
  document.getElementById('memoryBack').addEventListener('click', function(){ goTo(2); });
  document.getElementById('memoryNext').addEventListener('click', function(){ goTo(4); });
  document.getElementById('flowersBack').addEventListener('click', function(){ goTo(3); });
  document.getElementById('flowersNext').addEventListener('click', function(){ goTo(5); });
  document.getElementById('songBack').addEventListener('click', function(){ goTo(4); });

  document.querySelectorAll('.dot').forEach(function(d) {
    d.addEventListener('click', function() {
      goTo(parseInt(d.getAttribute('data-page')));
    });
  });

  // Petals
  var emojis = ['🌹','🌸','🌺','❤️','🩷'];
  var pc = document.getElementById('petals');

  for (var i = 0; i < 12; i++) {
    var p = document.createElement('div');
    p.className = 'petal';
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    p.style.left = (Math.random() * 100) + 'vw';
    p.style.fontSize = (11 + Math.random() * 13) + 'px';
    p.style.animationDuration = (7 + Math.random() * 10) + 's';
    p.style.animationDelay = (Math.random() * 14) + 's';
    pc.appendChild(p);
  }

  // Floating hearts
  function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💗";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";
    heart.style.fontSize = (12 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 6000);
  }

  setInterval(createHeart, 400);

  // Letters — 3 letters
const letters = [
  {
    content: `<p><span class="dropcap-v2">H</span>i my Angel, Happy 1st monthsary my love and more monthsary pa ito. I don't know paano ako mag sisimula HAHAHAHA pero yun nga, gusto kong mag thankyou sayo dahil tinaggap mo ako and minahal mo ako. Di ko alam pero parang nananaginip ako sa nararamdaman ko tuwing napapasaya kita, napapakilig kita, lalo na pag na aasar kita (hehe i love u 😛). Bebe, sobrang dami nating misunderstanding pero u still choose and stay with me and I appreciate that so much.</p>`
  },
  {
    content: `<p><span class="dropcap-v2">M</span>y Love,

We've known each other for almost two years now, and we've gone through so many ups and downs, misunderstandings, and moments where things felt uncertain. But despite everything, we still found our way back to each other.

When we decided to fix things and focus on us this March, it reminded me that what we have is worth fighting for. I want you to know that I'm here, and I'm serious about us. I may not be perfect, and we may still face challenges along the way, but I promise to keep choosing you, communicating with you, and working through things together.</p>`
  },
  {
    content: `<p><span class="dropcap-v2">T</span>hank you for giving us another chance. No matter what happens, I want you to remember that you're important to me, and I'll continue doing my best to make this relationship a place where you feel loved, valued, and secure.

I love you, always. ❤️</p>`
  }
];

let current = 0;
const bodyEl    = document.getElementById('letter-body');
const nextBtn   = document.getElementById('next-btn');
const prevBtn   = document.getElementById('letterPrev');
const indicator = document.getElementById('page-indicator');
const continueBtn = document.getElementById('letterContinue');
const letterCard  = document.getElementById('letterCard');

function showLetter(idx) {
  letterCard.classList.add('flipping');

  setTimeout(() => {
    current = idx;
    bodyEl.innerHTML = letters[idx].content;
    indicator.textContent = `letter ${idx + 1} of ${letters.length}`;

    prevBtn.disabled = idx === 0;
    prevBtn.style.opacity = idx === 0 ? '0.4' : '1';

    if (idx < letters.length - 1) {
      nextBtn.style.display = '';
      continueBtn.style.display = 'none';
    } else {
      nextBtn.style.display = 'none';
      continueBtn.style.display = '';
    }

    letterCard.classList.remove('flipping');
  }, 260);
}

nextBtn.addEventListener('click', () => {
  if (current < letters.length - 1) showLetter(current + 1);
});
prevBtn.addEventListener('click', () => {
  if (current > 0) showLetter(current - 1);
});

showLetter(0);

document.getElementById('letterContinue').addEventListener('click', function(){ goTo(3); });
document.getElementById('letterBack').addEventListener('click', function(){ goTo(1); });

  // YouTube player with thumbnail fallback
const SONG_VIDEO_ID = 'I_A9y1DCEx0';
const playerWrap = document.getElementById('songPlayerWrap');
const songFallback = document.getElementById('songFallback');
const songFallbackLink = document.getElementById('songFallbackLink');

const showSongFallback = () => {
  playerWrap.style.display = 'none';
  songFallback.style.backgroundImage =
    `url(https://img.youtube.com/vi/${SONG_VIDEO_ID}/hqdefault.jpg)`;
  if (songFallbackLink)
    songFallbackLink.href = `https://www.youtube.com/watch?v=${SONG_VIDEO_ID}`;
  songFallback.hidden = false;
};

const ytTag = document.createElement('script');
ytTag.src = 'https://www.youtube.com/iframe_api';
document.head.appendChild(ytTag);

window.onYouTubeIframeAPIReady = function () {
  new YT.Player('songPlayer', {
    width: '100%',
    height: '180',
    videoId: SONG_VIDEO_ID,
    playerVars: { rel: 0 },
    events: { onError: showSongFallback }
  });
};

setTimeout(() => {
  if (!window.YT || !window.YT.Player) showSongFallback();
}, 4000);

  // Edit
  document.getElementById('editBtn').addEventListener('click', function() {
    document.getElementById('eEnvTitle').value = document.getElementById('envTitle').textContent;
    document.getElementById('eLetter').value = bodyEl.textContent;
    document.getElementById('eR1').value = document.getElementById('r1').textContent;
    document.getElementById('eR2').value = document.getElementById('r2').textContent;
    document.getElementById('eR3').value = document.getElementById('r3').textContent;
    document.getElementById('eR4').value = document.getElementById('r4').textContent;
    document.getElementById('eSongCaption').value = document.getElementById('songCaption').textContent;
    document.getElementById('editOverlay').classList.add('open');
  });

  document.getElementById('cancelEdit').addEventListener('click', function() {
    document.getElementById('editOverlay').classList.remove('open');
  });

  document.getElementById('saveEdit').addEventListener('click', function() {
    document.getElementById('envTitle').textContent =
      document.getElementById('eEnvTitle').value;

    letters[current].content =
      "<p>" + document.getElementById('eLetter').value + "</p>";

    showLetter(current);

    document.getElementById('r1').textContent = document.getElementById('eR1').value;
    document.getElementById('r2').textContent = document.getElementById('eR2').value;
    document.getElementById('r3').textContent = document.getElementById('eR3').value;
    document.getElementById('r4').textContent = document.getElementById('eR4').value;
    document.getElementById('songCaption').textContent =
      document.getElementById('eSongCaption').value;

    document.getElementById('editOverlay').classList.remove('open');
  });

})();