const password = "24052024"; // ← твой пароль
const loveMusic = new Audio('sounds/yeah.mp3');
let input = "";

// Элементы
const display = document.getElementById('display');
const buttons = document.querySelectorAll('#keyboard button');

// Обработчики кнопок
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const num = btn.dataset.num;
    input += num;
    updateDisplay();
  });
});

document.getElementById('submit').addEventListener('click', () => {
  if (input === password) {
    document.getElementById('message').textContent = "ДААААА МОЛОДЧИНКААА❤✅";

    createHearts();

    loveMusic.play().catch(e => console.log("Не удалось включить музыку", e));
    
    setTimeout(() => {
      window.location.href = "secret.html"; // Открываем открытку
    }, 2000);
  } else {
    document.getElementById('message').textContent = "Нееееет ты знаешь его!";
    input = "";
    updateDisplay();
  }
});

// Обновление экранчика
function updateDisplay() {
  let masked = input.split('').map(() => '•').join('');
  display.textContent = masked;
}

function createHearts() {
  for (let i = 0; i < 50; i++) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    document.body.appendChild(heart);

    // Случайное положение
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = Math.random() * 100 + 'vh';

    // Случайный размер
    const size = Math.random() * 30 + 10;
    heart.style.fontSize = size + 'px';

    // Анимация полёта и исчезновения
    heart.style.animation = `float ${Math.random() * 3 + 2}s ease-out forwards`;
  }
}