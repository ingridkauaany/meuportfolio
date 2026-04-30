// 📅 Atualiza o ano no rodapé automaticamente
document.getElementById('year').textContent = new Date().getFullYear();

// ⌨️ Efeito de digitação no Hero
const words = ["código limpo.", "soluções escaláveis.", "experiências digitais.", "seu próximo projeto."];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingText = document.getElementById('typing-text');

function typeEffect() {
  if (!typingText) return;
  
  const currentWord = words[wordIndex];
  typingText.textContent = currentWord.substring(0, charIndex);

  if (!isDeleting && charIndex < currentWord.length) {
    charIndex++;
    setTimeout(typeEffect, 100);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 50);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) {
      wordIndex = (wordIndex + 1) % words.length;
    }
    setTimeout(typeEffect, isDeleting ? 1500 : 500);
  }
}
if (typingText) {
  document.addEventListener('DOMContentLoaded', typeEffect);
}

// 📜 Scroll suave para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ✨ Animação ao rolar a página (Intersection Observer)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// 📱 Formulário de Contato → Redireciona para WhatsApp
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Impede o recarregamento padrão da página

    const btn = this.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Abrindo WhatsApp...';
    btn.disabled = true;

    // 1️⃣ Captura os dados preenchidos
    const nome = this.querySelector('[name="nome"]').value.trim();
    const email = this.querySelector('[name="email"]').value.trim();
    const tipo = this.querySelector('[name="tipo"]').value;
    const mensagem = this.querySelector('[name="mensagem"]').value.trim();

    // 🔴 SUBSTITUA PELO SEU NÚMERO NO FORMATO INTERNACIONAL
    // Formato: 55 + DDD + NÚMERO (tudo junto, sem +, (), - ou espaços)
    // Exemplo real: 5511987654321
    const SEU_NUMERO_WHATSAPP = '5581997224426'; 

    // 2️⃣ Monta a mensagem formatada com quebras de linha e negrito do WhatsApp
    const textoFormatado = `👋 *Nova Solicitação de Freelance*\n\n` +
      `👤 *Nome:* ${nome}\n` +
      `📧 *E-mail:* ${email}\n` +
      `💻 *Tipo de Projeto:* ${tipo}\n` +
      `📝 *Mensagem:* ${mensagem}`;

    // 3️⃣ Codifica a mensagem para URL segura
    const urlWhatsApp = `https://wa.me/${SEU_NUMERO_WHATSAPP}?text=${encodeURIComponent(textoFormatado)}`;

    // 4️⃣ Abre o WhatsApp (app no celular ou web no desktop)
    window.open(urlWhatsApp, '_blank');

    // 5️⃣ Feedback visual e limpeza do formulário
    btn.textContent = '✅ WhatsApp aberto!';
    btn.style.background = '#10b981';

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.disabled = false;
      this.reset();
    }, 3000);
  });
}