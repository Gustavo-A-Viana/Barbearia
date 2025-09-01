// Ao carregar o site, mostrar mensagem de boas-vindas
window.onload = () => {
    alert("Bem-vindo à Barbearia Mens!");
    mostrarHoraAtual();
    adicionarEventosNosServicos();
  };
  
  // Função chamada ao clicar no botão de agendar
  function marcarHorario() {
    const nome = prompt("Digite seu nome para agendar:");
    if (nome && nome.trim() !== "") {
      alert(`Obrigado, ${nome.trim()}! Entraremos em contato para confirmar seu horário.`);
    } else {
      alert("Agendamento cancelado. Nome não informado.");
    }
  }
  
  // Mostrar a hora atual no rodapé
  function mostrarHoraAtual() {
    const footer = document.querySelector("footer");
    const agora = new Date();
    const hora = agora.toLocaleTimeString("pt-BR", { hour: '2-digit', minute: '2-digit' });
    const p = document.createElement("p");
    p.style.fontSize = "12px";
    p.style.marginTop = "10px";
    p.style.color = "#999";
    p.textContent = `Horário atual: ${hora}`;
    footer.appendChild(p);
  }
  
  // Adiciona evento de mouseover em cada serviço
  function adicionarEventosNosServicos() {
    const cards = document.querySelectorAll(".card");
  
    cards.forEach(card => {
      card.addEventListener("mouseover", () => {
        card.style.backgroundColor = "#292929";
      });
  
      card.addEventListener("mouseout", () => {
        card.style.backgroundColor = "#1c1c1c";
      });
    });
  }
  