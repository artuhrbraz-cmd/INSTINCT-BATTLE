import './style.css';

const root = document.getElementById('root');

root.innerHTML = `
<main class="shell">
  <div class="ambient ambient-one"></div><div class="ambient ambient-two"></div>
  <header class="topbar">
    <div class="brand"><div class="brand-mark">⚔</div><div><strong>INSTINCT<span> BATTLE</span></strong><small>DOMINE SEU INSTINTO</small></div></div>
    <div class="player-strip"><div class="avatar">R</div><div class="player-meta"><b>RECRUTA</b><small>NÍVEL 01 · NOVATO</small></div><div class="xp"><span>XP</span><div><i></i></div></div><div class="currency">◈ <b>0</b> +</div><button class="icon-button" aria-label="Notificações">♧<em></em></button></div>
  </header>
  <div class="layout">
    <aside class="sidebar">
      <div class="side-label">CENTRAL DE OPERAÇÕES</div>
      <button class="nav-item selected" data-label="JOGAR"><span>⚔</span> JOGAR <i class="nav-dot"></i></button>
      <button class="nav-item" data-label="EXPLORAR"><span>⌖</span> EXPLORAR</button>
      <button class="nav-item" data-label="AMIGOS"><span>♧</span> AMIGOS</button>
      <button class="nav-item" data-label="RANKING"><span>♛</span> RANKING</button>
      <div class="side-divider"></div><div class="side-label">SEU ESPAÇO</div>
      <button class="nav-item" data-label="ARSENAL">▣ ARSENAL <small>EM BREVE</small></button>
      <button class="nav-item" data-label="LOJA">◇ LOJA <small>EM BREVE</small></button>
      <button class="nav-item" data-label="PERFIL">◉ PERFIL <small>EM BREVE</small></button>
      <button class="nav-item" data-label="AJUSTES">⚙ AJUSTES <small>EM BREVE</small></button>
      <div class="side-bottom">⬡ <div><b>SEU PROGRESSO</b><small>Esta é a sua primeira missão.</small></div></div>
    </aside>
    <section class="stage">
      <div class="stage-top"><div class="season-tag"><span></span> TEMPORADA ZERO <b>·</b> RECRUTAMENTO</div><button class="sound" id="sound">◖ SOM DESLIGADO</button></div>
      <div class="world-grid"></div><div class="world-sun"></div>
      <div class="world-copy"><span class="eyebrow">A ARENA CHAMA</span><h1>FORJE SUA<br><span>LENDA.</span></h1><p>Explore. Enfrente. Sobreviva.<br>A batalha começa com seu instinto.</p></div>
      <div class="hero-wrap"><div class="hero-glow"></div><div class="hero-shadow"></div><div class="hero"><div class="cape"></div><div class="body"><div class="armor-line"></div><div class="belt"></div><div class="arm arm-left"></div><div class="arm arm-right"></div><div class="head"><div class="hood"></div><div class="face"><i></i><i></i></div></div><div class="legs"><i></i><i></i></div></div><div class="weapon"></div></div><div class="hero-caption"><b>OPERADOR 01</b><span>EXPLORADOR · NÍVEL 1</span></div></div>
      <div class="world-bottom"><div class="world-stat">⌖ <div><b>MUNDO EM CONSTRUÇÃO</b><small>Novas regiões serão desbloqueadas</small></div></div><div class="world-stat">ϟ <div><b>SEU PRÓXIMO DESAFIO</b><small>Entre na arena para começar</small></div></div></div>
    </section>
    <aside class="rightbar"><div class="right-heading">CENTRAL <span>DE BATALHA</span></div><div class="event-card"><div class="event-art"><div class="event-orbit"></div><span class="event-symbol">⚔</span><span>01</span></div><div class="event-info"><small>EVENTO DE ESTREIA</small><b>O DESPERTAR</b><p>Sua jornada começa aqui.</p><em>DISPONÍVEL EM BREVE</em></div></div><div class="right-heading quick-title">ACESSO RÁPIDO</div><div class="quick-grid"><button data-label="ARSENAL">▣<span>ARSENAL</span></button><button data-label="LOJA">◇<span>LOJA</span></button><button data-label="PERFIL">◉<span>PERFIL</span></button><button data-label="AJUSTES">⚙<span>AJUSTES</span></button></div><div class="room-card"><div class="room-head">♧ <b>SALA PRIVADA</b><span>BETA</span></div><p>Reúna sua equipe e prepare uma partida.</p><button id="create-room">＋ CRIAR SALA</button><button class="join-link" id="join-room">ENTRAR COM CÓDIGO</button></div><div class="friends-note"><span class="online-dot"></span> SISTEMA SOCIAL EM PREPARAÇÃO</div></aside>
  </div>
  <footer class="bottom-bar"><div class="status"><span class="online-dot"></span> <span id="notice">Bem-vindo à arena, combatente.</span></div><div class="version">INSTINCT BATTLE <b>BETA 0.1</b></div><button class="play-button" id="play">▶ ENTRAR NA ARENA <span>→</span></button></footer>
  <div class="modal-backdrop" id="modal" hidden><div class="modal"><button class="modal-close" id="close">✕</button><div class="modal-icon">⚔</div><small>INSTINCT BATTLE · BETA 0.1</small><h2 id="modal-title">A ARENA ESTÁ SENDO PREPARADA</h2><p id="modal-copy">Esta primeira versão é o lobby visual. As partidas serão implementadas nas próximas etapas.</p><button class="modal-action" id="understood">ENTENDI</button></div></div>
</main>`;

const notice = document.getElementById('notice');
const modal = document.getElementById('modal');
const showModal = (title, copy) => { document.getElementById('modal-title').textContent = title; document.getElementById('modal-copy').textContent = copy; modal.hidden = false; modal.style.display = 'grid'; };
document.querySelectorAll('[data-label]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('selected'));
  if (button.classList.contains('nav-item')) button.classList.add('selected');
  const label = button.dataset.label;
  notice.textContent = label === 'JOGAR' ? 'Prepare-se. A arena está esperando.' : label + ' estará disponível em uma próxima atualização.';
}));
document.getElementById('sound').addEventListener('click', e => { e.currentTarget.textContent = e.currentTarget.textContent.includes('DESLIGADO') ? '◖ SOM LIGADO' : '◖ SOM DESLIGADO'; });
document.getElementById('create-room').addEventListener('click', () => showModal('CRIAR SALA','As salas privadas e o multiplayer serão ativados em uma próxima etapa.'));
document.getElementById('join-room').addEventListener('click', () => showModal('ENTRAR NA SALA','O acesso por código ficará disponível quando o multiplayer estiver pronto.'));
document.getElementById('play').addEventListener('click', () => showModal('A ARENA ESTÁ SENDO PREPARADA','Esta primeira versão é o lobby visual. As partidas serão implementadas nas próximas etapas.'));
const closeModal = () => { modal.hidden = true; modal.style.display = 'none'; };
document.getElementById('close').addEventListener('click', closeModal);
document.getElementById('understood').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
modal.style.display = 'none';
