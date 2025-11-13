    const balloon = document.getElementById('balloon');
    const message = document.getElementById('message');
    const secret = document.getElementById('secret');
    const secretMessage = document.getElementById('secretMessage');

    // Função para criar confetes
    function createConfetti() {
      for (let i = 0; i < 80; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        document.body.appendChild(confetti);
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 60%)`;
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = balloon.offsetTop + 'px';
        confetti.style.animationDuration = (Math.random() * 2 + 1) + 's';
        setTimeout(() => confetti.remove(), 3000);
      }
    }

    balloon.addEventListener('click', () => {
      balloon.style.display = 'none';
      createConfetti();
    
      const frase = `Hoje é um dia lindo como você, Kerollayne. 🌷
      Que ele seja cheio de risadas, abraços e momentos que façam seu coração sorrir.
      O mundo fica mais leve quando você sorri — seu sorriso tem o poder de transformar qualquer dia comum em algo especial.
      E quando olho nos seus olhos, vejo brilho, bondade e a energia de quem espalha alegria por onde passa.
    
      Que a vida te retribua tudo isso em dobro: amor, sucesso e dias incríveis.
      Feliz aniversário, você merece o melhor sempre! 🎂✨`;
    
      message.textContent = frase;
      message.classList.add('fade-in');
      message.style.whiteSpace = 'pre-line';

    });
    
    

    // Botão secreto animado com efeito de digitação
secret.addEventListener('click', () => {
  const frase = "💌 Tô esperando,\nEspero que lembre de mim…\nAgora,\nManda uma mensagem,\nOu vou achar que esqueceu de mim";
  
  secretMessage.textContent = '';
  secretMessage.style.display = 'block';
  
  let i = 0;
  const velocidade = 50; // milissegundos por letra
  
  function digitar() {
    if (i < frase.length) {
      secretMessage.textContent += frase.charAt(i);
      i++;
      setTimeout(digitar, velocidade);
    } else {
      setTimeout(() => {
        secretMessage.style.display = 'none';
      }, 6000); // some após 6 segundos
    }
  }
  
  digitar();
});

