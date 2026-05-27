/* dados dos personagens que eu amo gosto idolatro admiro casaria namoraria casaria duas vezes*/
const dadosPersonagens = {
  "Daenerys Targaryen": {
    titulos: "Daenerys da Casa Targaryen · Filha da Tormenta · Primeira de seu nome · A Não Queimada · Rainha dos Ândalos, dos Roanres e dos Primeiros Homens ·Quebradora de Correntes · Rainha de Meereen · Khaleesi do Grande Mar de Grama · Mãe de dragões ",
    sobre: "Daenerys começou como uma jovem tímida usada como moeda de troca por seu irmão. Após se casar com Khal Drogo e chocar três ovos de dragão em uma pira funerária, ela ressurgiu como uma líder implacável. Passou anos libertando cidades escravas em Essos, montou um exército de Imaculados e Dothraki, e cruzou o oceano com um único objetivo: retomar o Trono de Ferro que pertencia à sua dinastia."
  },
  "Jon Snow": {
    titulos: "O Bastardo de Winterfell · 998º Lorde Comandante da Patrulha da Noite · O Rei no Norte · O Lobo Branco · Protetor do Norte",
    sobre: "Criado sob a sombra da bastardia em Winterfell, Jon sempre buscou honra e seu lugar no mundo. Alistou-se na Patrulha da Noite, aprendeu a sobreviviver entre os Selvagens e tornou-se Lorde Comandante. Foi o primeiro líder a entender que as guerras em Porto Real eram insignificantes perto da verdadeira ameaça: o avanço do Rei da Noite e seu exército de mortos."
  },
  "Margaery Tyrell": {
    titulos: "Rainha dos Sete Reinos · Senhora de Porto Real",
    sobre: "Uma das jogadoras mais inteligentes de Westeros. Educada por sua sagaz avó Olenna, ela domina a arte de usar gentileza e carisma como ferramentas de poder. Ao contrário de outros governantes que controlam pelo medo, Margaery conquista o amor genuíno do povo, tornando-se quase intocável enquanto manipula alianças para se manter no poder."
  },
  "Oberyn Martell": {
    titulos: "Príncipe de Dorne · A Víbora Vermelha",
    sobre: "Conhecido como a 'Víbora Vermelha', o Príncipe Oberyn é uma lenda viva em Dorne. Sua personalidade magnética, impulsiva e perigosa é combinada com uma maestria impecável com lanças e venenos. Ele foi até Porto Real com um único objetivo real: conseguir a confissão e a execução de Gregor Clegane, o homem que assassinou sua irmã Elia durante a queda dos Targaryen."
  },
  "Olenna Tyrell": {
    titulos: "A Rainha dos Espinhos · Senhora de Jardim de Cima (Highgarden)",
    sobre: "A matriarca da Casa Tyrell e apelidada de 'Rainha dos Espinhos'. Uma idosa de mente afiada e língua ferina que não tem paciência para hipocrisia. Seu foco absoluto é a sobrevivência e ascensão de seus netos. Movendo-se como uma peça fantasma nos bastidores, ela comanda conspirações silenciosas de alto escalão e usa sua imensa fortuna para ditar os rumos políticos da capital."
  },
  "Rhaenyra Targaryen": {
    titulos: "Herdeira do Trono de Ferro · Princesa da Pedra do Dragão · Rainha dos Ândalos",
    sobre: "Filha mais velha do Rei Viserys I, quebrou séculos de tradição ao ser nomeada herdeira do Trono de Ferro. Montadora do dragão Syrax, ela possui o temperamento forte da Velha Valíria. Sua legitimidade foi posta à prova quando uma facção rival coroou seu meio-irmão Aegon por ele ser homem, forçando Rhaenyra a liderar os 'Pretos' em uma brutal guerra civil de dragões."
  },
  "Sansa Stark": {
    titulos: "Senhora de Winterfell · Rainha no Norte · Princesa de Winterfell",
    sobre: "Sansa começou como uma garota ingênua cujo maior desejo era se casar com um príncipe. Mas sua realidade virou um pesadelo quando seu pai foi executado e ela se tornou refém dos Lannister e, depois, dos Bolton. Passando por abusos e traições, Sansa usou o sofrimento para aprender as táticas de manipulação de seus captores e se transformou na estrategista fria que assumiu o comando de Winterfell."
  },
  "Shireen Baratheon": {
    titulos: "Princesa de Pedra do Dragão",
    sobre: "A doce e solitária filha de Stannis Baratheon. Quando bebê, sobreviveu à terrível doença do Escamamane, que deixou metade de seu rosto coberto por uma pele cinza e rígida. Mantida isolada em uma torre, Shireen encontrou refúgio nos livros, desenvolvendo um intelecto brilhante e uma bondade genuína. Sua relação mais forte é com Sor Davos Seaworth, a quem ela ensinou a ler com extrema paciência."
  },
  "Tommen Baratheon": {
    titulos: "Rei dos Ândalos · Senhor dos Sete Reinos · Protetor do Reino · Senhor de Porto Real",
    sobre: "Tommen assume a coroa ainda criança após o envenenamento do irmão Joffrey. Diferente da crueldade do irmão, Tommen é extremamente dócil e carinhoso — ama seus gatos e deseja genuinamente ser um bom rei. Por causa de sua inocência, ele acaba se tornando alvo em uma guerra devastadora entre sua mãe superprotetora Cersei Lannister e sua esposa manipuladora Margaery Tyrell."
  },
  "Tyrion Lannister": {
    titulos: "Mão do Rei · Mão da Rainha (para Daenerys) · Mestre da Moeda · O Duende (The Imp)",
    sobre: "Tyrion nasceu em uma das famílias mais ricas do mundo, mas passou a vida sendo humilhado por seu pai e sua irmã por causa de seu nanismo. Sabendo que nunca venceria pelo físico, dedicou-se inteiramente aos livros. Apesar de sua fachada cínica regada a vinho e bordéis, ele possui um senso de justiça raro na corte e uma grande compaixão por aqueles que o mundo rejeita."
  }
};

// pegando as paradas do html pra mexer com js depois
const cards = document.querySelectorAll('.card');
const modalOverlay = document.getElementById('modal-overlay');
const modalContent = document.getElementById('modal-content');
const modalClose = document.getElementById('modal-close');
const busca = document.getElementById('busca');

// vendo se ja tem favorito salvo no navegador, se nao tiver comeca do zero
let favoritos = JSON.parse(localStorage.getItem('got-favoritos') || '[]');

// relogio - pegando a hora atual do pc pra atualizar direto
function atualizarRelogio() {
  const agora = new Date(); // uso do date

  // arrumando a hora pra ficar bonitinha com dois numeros tipo 08:05
  const horas    = String(agora.getHours()).padStart(2, '0');
  const minutes  = String(agora.getMinutes()).padStart(2, '0');
  const segundos = String(agora.getSeconds()).padStart(2, '0');

  // formata a data no padrão brasileiro brasiç potgues br do brazileiro
  const dia  = String(agora.getDate()).padStart(2, '0');
  const mes  = String(agora.getMonth() + 1).padStart(2, '0');
  const ano  = agora.getFullYear();

  // colocando a hora e a data pra aparecer la no html da pagina
  document.getElementById('time-display').textContent = `${horas}:${minutes}:${segundos}`;
  document.getElementById('date-display').textContent = `${dia}/${mes}/${ano}`;
}

// faz o relogio rodar a cada 1 segundo sozinho sem parar
setInterval(atualizarRelogio, 1000); //setInterval()
atualizarRelogio(); // chama uma vez imediatamente para não ter delay inicial

// modal la o bglh de abrir e fechar

// Abre o modal e preenche com os dados do personagem clicado
function abrirModal(card) {
  const nome = card.dataset.name;
  const casa = card.dataset.house;
  const titulo = card.dataset.title;
  const frase = card.dataset.quote;
  const img = card.dataset.img;

  const dados = dadosPersonagens[nome] || {};
  const titulos = dados.titulos || titulo;
  const sobre = dados.sobre   || 'Informações não disponíveis.';

  const ehFavorito = favoritos.includes(nome);

  // colocando conteudo novo dentro do html do modal
  modalContent.innerHTML = `
    <img src="${img}" alt="${nome}" onerror="this.style.display='none'"/>
    <h2>${nome}</h2>
    <p class="modal-house">${casa}</p>

    <div class="modal-titulos">
      <span class="modal-titulos-label">⚜ Títulos</span>
      <p>${titulos}</p>
    </div>

    <div class="modal-sobre">
      <span class="modal-sobre-label">📜 Sobre</span>
      <p>${sobre}</p>
    </div>

    <p class="modal-quote">"${frase}"</p>

    <button
      class="btn-favoritar ${ehFavorito ? 'favoritado' : ''}"
      id="btn-fav-modal"
      data-nome="${nome}"
    >
      ${ehFavorito ? '★ Favoritado!' : '☆ Favoritar'}
    </button>
  `;

  // fica ouvindo o clique do mouse no botao de favoritar pra rodar a funcao
  document.getElementById('btn-fav-modal').addEventListener('click', toggleFavorito); // <-- addEventListener()

  // muda o css pra tirar o jgnegocio escondido e mostrar o modal na tela
  modalOverlay.classList.remove('hidden');
  // muda o css pra travar a rolagem da pagina com o modal aberto
  document.body.style.overflow = 'hidden';
}

// Fecha o modal
function fecharModal() {
  // muda o css pra esconder o modal de novo
  modalOverlay.classList.add('hidden');
  // muda o css pra deixar a pagina rolar normal de novo
  document.body.style.overflow = '';
}

// fica ouvindo o clique no x pra fechar o modal
modalClose.addEventListener('click', fecharModal); // <-- addEventListener() | evento de mouse: click

// fica ouvindo o clique na parte escura fora do modal pra fechar ele
modalOverlay.addEventListener('click', function (e) { // <-- addEventListener() | evento de mouse: click
  if (e.target === modalOverlay) fecharModal();
});

// fica ouvindo se a pessoa apertou a tecla esc do teclado pra fechar o modal
document.addEventListener('keydown', function (e) { // <-- addEventListener()
  if (e.key === 'Escape') fecharModal();
});

// espera o clique no card para abrir a tela de detalhes dele
cards.forEach(card => {
  card.addEventListener('click', function () { // <-- addEventListener() | evento de mouse: click
    abrirModal(this);
  });
});

// liga e desliga o favorito quando clica
function toggleFavorito(e) {
  const btn  = e.currentTarget;
  const nome = btn.dataset.nome;

  if (favoritos.includes(nome)) {
    // Remove dos favoritos
    favoritos = favoritos.filter(f => f !== nome);

    // mudando o texto do html pro botao ficar normal
    btn.textContent = '☆ Favoritar';
    // mudando o estilo css pra tirar a cor de ativado do botao
    btn.classList.remove('favoritado');
  } else {
    // Adiciona aos favoritos
    favoritos.push(nome);

    // mudando o texto do html pro botao mostrar que foi salvo
    btn.textContent = '★ Favoritado!';
    // mudando o estilo css pra deixar o botao brilhando
    btn.classList.add('favoritado');

    // Dispara a animação de corações voadores
    dispararCoracoes(btn);
  }

  // Salva os favoritos no localStorage
  localStorage.setItem('got-favoritos', JSON.stringify(favoritos));

  // Atualiza os badges (estrelas) nos cards
  atualizarBadgesFavorito();
}

// Cria os corações voadores ao favoritar
function dispararCoracoes(botao) {
  const rect = botao.getBoundingClientRect();

  for (let i = 0; i < 6; i++) {
    const coracao = document.createElement('span');
    coracao.classList.add('coracao-voador');
    coracao.textContent = '♥';

    const offsetX = (Math.random() - 0.5) * 80;
    const offsetY = -(Math.random() * 60 + 20);

    // mudando o css direto no estilo pra fazer o coracao voar pra direcoes aleatorias
    coracao.style.cssText = `
      left: ${rect.left + rect.width / 2 + offsetX}px;
      top:  ${rect.top  + rect.height / 2}px;
      --ty: ${offsetY}px;
      animation-delay: ${i * 0.07}s;
    `;

    // jogando o elemento do coracao criado dentro do html da pagina
    document.body.appendChild(coracao);

    // fica ouvindo o final da animacao pra sumir com o coracao do html
    coracao.addEventListener('animationend', () => coracao.remove()); // <-- addEventListener()
  }
}

// Atualiza a badge ★ nos cards que estão favoritados
function atualizarBadgesFavorito() {
  cards.forEach(card => {
    const nome       = card.dataset.name;
    const badgeExist = card.querySelector('.badge-fav');

    if (favoritos.includes(nome)) {
      if (!badgeExist) {
        // criando uma estrela no html e jogando no card do personagem
        const badge = document.createElement('span');
        badge.classList.add('badge-fav');
        badge.textContent = '★';
        card.appendChild(badge);
      }
    } else {
      if (badgeExist) badgeExist.remove();
    }
  });
}

// Aplica os badges dos favoritos já salvos ao carregar a página
atualizarBadgesFavorito();

// fica rodando sozinho o efeito de dar brilho em um card aleatorio a cada 4 segundos
setInterval(function () { // <-- setInterval() #2
  // limpando o estilo de filtro de todos os cards
  cards.forEach(c => { c.style.filter = ''; });

  const cardAtivo = cards[Math.floor(Math.random() * cards.length)];
  if (cardAtivo) {
    // muda o css do card sorteado pra colocar um efeito de brilho ouro
    cardAtivo.style.filter = 'drop-shadow(0 0 6px var(--gold))';

    setTimeout(() => {
      // tira o brilho do css depois de um tempinho
      cardAtivo.style.filter = '';
    }, 1800);
  }
}, 4000);

// cria as brasas subindo do fundo da tela
function criarBrasa() {
  // criando uma caixinha div nova no html pra ser a brasa
  const brasa = document.createElement('div');
  brasa.classList.add('brasa');

  // mudando o css pra deixar o tamanho e posicao da brasa bem aleatorios
  brasa.style.left = Math.random() * 100 + 'vw';

  const tamanho = Math.random() * 6 + 4;
  brasa.style.width  = tamanho + 'px';
  brasa.style.height = tamanho + 'px';

  brasa.style.animationDuration = (Math.random() * 4 + 3) + 's';
  brasa.style.animationDelay    = (Math.random() * 3) + 's';

  // colocando a brasa criada la dentro do html do body
  document.body.appendChild(brasa);

  // ativa o brilho dourado quando o usuário clica para digitar na busca
  brasa.addEventListener('animationend', () => brasa.remove()); // <-- addEventListener()
}

// faz o gerador de brasas rodar sozinho a cada 400 milissegundos
setInterval(criarBrasa, 400); // <-- setInterval() #3

// tira o brilho quando o usuário clica fora da barra de busca
busca.addEventListener('focus', function () { // <-- addEventListener() | evento de foco: focus
  // muda o css pra deixar a barra brilhando quando o foco estiver nela
  busca.style.boxShadow   = '0 0 14px rgba(195, 155, 86, 0.7)';
  busca.style.borderColor = '#e8c97a';
});

// detecta o mouse passando por cima para dar destaque na barra
busca.addEventListener('blur', function () { // <-- addEventListener() | evento de foco: blur
  // muda o css pra tirar o brilho quando perder o foco da barra
  busca.style.boxShadow   = '';
  busca.style.borderColor = '';
});

// tira o destaque quando o mouse sai de cima da barra de busca
busca.addEventListener('mouseover', function () { // <-- addEventListener() | evento de mouse: mouseover
  // muda o css pra dar um mini destaque na borda com o mouse em cima
  busca.style.borderColor = 'rgba(195, 155, 86, 0.8)';
});

// fica ouvindo quando o mouse sai de cima da barra de busca
busca.addEventListener('mouseout', function () { // <-- addEventListener() | evento de mouse: mouseout
  // se a pessoa nao tiver digitando la dentro, tira o destaque do css
  if (document.activeElement !== busca) {
    busca.style.borderColor = '';
  }
});

console.log('Game of Thrones — carregado com sucesso!');