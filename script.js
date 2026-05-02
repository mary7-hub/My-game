let score = 0;
const player = document.getElementById('player');
const scoreDisplay = document.getElementById('score');

// Создаем Грома-Защитника 🐺
const groom = document.createElement('div');
groom.id = 'groom'; groom.innerHTML = '🐺';
document.body.appendChild(groom);

// 1. Движение Костяна и Грома
document.addEventListener('mousemove', (e) => {
  player.style.left = e.pageX - 25 + 'px';
  player.style.top = e.pageY - 25 + 'px';
  // Гром бежит за тобой
  setTimeout(() => {
    groom.style.left = e.pageX + 60 + 'px';
    groom.style.top = e.pageY + 60 + 'px';
  }, 200);
});

function createItem(type) {
  const item = document.createElement('div');
  item.className = 'item';
  item.style.zIndex = "1000"; 
  
  if (type === 'laptop') {
    item.innerHTML = '💻';
    item.onclick = () => { score += 100; updateUI(); item.remove(); createItem('laptop'); };
  } else if (type === 'milk') {
    item.innerHTML = '🥛';
    item.onclick = () => { 
      score = Math.floor(score / 2);
      document.body.classList.add('shake');
      document.body.style.backgroundColor = 'red';
      setTimeout(() => { document.body.classList.remove('shake'); document.body.style.backgroundColor = '#1a1a1a'; }, 200);
      updateUI(); item.remove(); setTimeout(() => createItem('milk'), 3000); 
    };
  } else if (type === 'money') {
    item.innerHTML = '💵';
    item.style.filter = "drop-shadow(0 0 15px gold)";
    item.onclick = () => { 
      score *= 2; 
      document.body.style.backgroundColor = 'gold';
      setTimeout(() => document.body.style.backgroundColor = '#1a1a1a', 200);
      updateUI(); item.remove(); setTimeout(() => createItem('money'), 8000); 
    };
  } else if (type === 'violin') {
    item.innerHTML = '🎻';
    item.onclick = () => {
      document.body.style.filter = 'sepia(1) hue-rotate(200deg) brightness(1.2)';
      setTimeout(() => document.body.style.filter = 'none', 5000);
      item.remove(); setTimeout(() => createItem('violin'), 15000);
    };
  }

  item.style.left = Math.random() * (window.innerWidth - 60) + 'px';
  item.style.top = Math.random() * (window.innerHeight - 60) + 'px';
  document.body.appendChild(item);
}

function updateUI() {
  scoreDisplay.innerHTML = `Твой Капитал: ${score} ₽ | До Lenovo: ${Math.max(0, 39499 - score)} ₽`;
  if (score >= 39499) {
    scoreDisplay.innerHTML = "🏆 ТЫ КУПИЛА LENOVO В РЕАЛЬНОСТИ! 🏆";
    scoreDisplay.style.color = "gold";
  }
}

// Старт системы
for(let i=0; i<6; i++) createItem('laptop');
createItem('milk'); 
createItem('money'); 
createItem('violin');