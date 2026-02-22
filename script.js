// =========================
// Animação dos cards
// =========================
const cards = document.querySelectorAll('.card');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const index = Array.from(cards).indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 200);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

cards.forEach(card => observer.observe(card));

// =========================
// Formulário de Contato
// =========================
const formContato = document.getElementById('form-contato');
if(formContato){
  const mensagemSucesso = document.getElementById('mensagem-sucesso');

  formContato.addEventListener('submit', function(e){
      e.preventDefault(); // não recarrega a página

      const nome = formContato.nome.value.trim();
      const email = formContato.email.value.trim();
      const mensagem = formContato.mensagem.value.trim();

      if(nome === '' || email === '' || mensagem === ''){
          alert('Por favor, preencha todos os campos!');
          return;
      }

      mensagemSucesso.style.display = 'block'; // mostra mensagem
      formContato.reset(); // limpa formulário

      setTimeout(() => {
          mensagemSucesso.style.display = 'none';
      }, 3000);
  });
}