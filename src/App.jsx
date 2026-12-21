import { useEffect, useState } from 'react';
import { Swords, Compass, Users, Trophy, Backpack, ShoppingBag, UserRound, Settings, Bell, Coins, Play, Plus, Copy, Volume2, X, Shield, Zap, Map } from 'lucide-react';

const nav = [
  { id:'jogar', label:'JOGAR', icon:Swords },
  { id:'explorar', label:'EXPLORAR', icon:Compass },
  { id:'amigos', label:'AMIGOS', icon:Users },
  { id:'ranking', label:'RANKING', icon:Trophy },
];
const shortcuts = [
  { id:'inventario', label:'ARSENAL', icon:Backpack },
  { id:'loja', label:'LOJA', icon:ShoppingBag },
  { id:'perfil', label:'PERFIL', icon:UserRound },
  { id:'config', label:'AJUSTES', icon:Settings },
];

function App() {
  const [active, setActive] = useState('jogar');
  const [modal, setModal] = useState('');
  const [muted, setMuted] = useState(true);
  const [roomCode, setRoomCode] = useState('');
  const [notice, setNotice] = useState('Bem-vindo à arena, combatente.');
  const [nickname] = useState('RECRUTA');

  useEffect(() => {
    const enterOnFirstTap = () => {
      const root = document.documentElement;
      if (!document.fullscreenElement && root.requestFullscreen) {
        root.requestFullscreen().catch(() => {});
      }
      if (screen.orientation?.lock) screen.orientation.lock('landscape').catch(() => {});
    };
    document.addEventListener('pointerdown', enterOnFirstTap, { once: true, capture: true });
    return () => document.removeEventListener('pointerdown', enterOnFirstTap, true);
  }, []);

  const enterFullscreen = () => {
    const root = document.documentElement;
    if (!document.fullscreenElement && root.requestFullscreen) root.requestFullscreen().catch(() => {});
    if (screen.orientation?.lock) screen.orientation.lock('landscape').catch(() => {});
  };

  const select = (id, label) => {
    enterFullscreen();
    setActive(id);
    if (id !== 'jogar') setNotice(label + ' estará disponível em uma próxima atualização.');
    else setNotice('Prepare-se. A arena está esperando.');
  };

  return <main className="shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <div className="brand"><div className="brand-mark"><Swords size={23}/></div><div><strong>INSTINCT<span> BATTLE</span></strong><small>DOMINE SEU INSTINTO</small></div></div>
      <div className="player-strip"><div className="avatar">R</div><div className="player-meta"><b>{nickname}</b><small>NÍVEL 01 · NOVATO</small></div><div className="xp"><span>XP</span><div><i /></div></div><div className="currency"><Coins size={17}/><b>0</b><Plus size={13}/></div><button className="icon-button" aria-label="Notificações" onClick={() => setNotice('Você está em dia com as notificações.')}><Bell size={18}/><em /></button></div>
    </header>

    <div className="layout">
      <aside className="sidebar">
        <div className="side-label">CENTRAL DE OPERAÇÕES</div>
        {nav.map(item => { const Icon = item.icon; return <button key={item.id} className={'nav-item '+(active===item.id?'selected':'')} onClick={() => select(item.id,item.label)}><Icon size={18}/><span>{item.label}</span>{item.id==='jogar' && <i className="nav-dot"/>}</button>; })}
        <div className="side-divider"/>
        <div className="side-label">SEU ESPAÇO</div>
        {shortcuts.map(item => { const Icon = item.icon; return <button key={item.id} className="nav-item" onClick={() => select(item.id,item.label)}><Icon size={17}/><span>{item.label}</span><small>EM BREVE</small></button>; })}
        <div className="side-bottom"><Shield size={17}/><div><b>SEU PROGRESSO</b><small>Esta é a sua primeira missão.</small></div></div>
      </aside>

      <section className="stage">
        <div className="stage-top"><div className="season-tag"><span/> TEMPORADA ZERO <b>·</b> RECRUTAMENTO</div><button className="sound" onClick={() => setMuted(!muted)}><Volume2 size={16}/>{muted?'SOM DESLIGADO':'SOM LIGADO'}</button></div>
        <div className="world-grid"/>
        <div className="world-sun"/>
        <div className="world-copy"><span className="eyebrow">A ARENA CHAMA</span><h1>FORJE SUA<br/><span>LENDA.</span></h1><p>Explore. Enfrente. Sobreviva.<br/>A batalha começa com seu instinto.</p></div>
        <div className="hero-wrap" aria-label="Personagem combatente"><div className="hero-glow"/><div className="hero-shadow"/><div className="hero"><div className="cape"/><div className="body"><div className="armor-line"/><div className="belt"/><div className="arm arm-left"/><div className="arm arm-right"/><div className="head"><div className="hood"/><div className="face"><i/><i/></div></div><div className="legs"><i/><i/></div></div><div className="weapon"/></div><div className="hero-caption"><b>OPERADOR 01</b><span>EXPLORADOR · NÍVEL 1</span></div></div>
        <div className="world-bottom"><div className="world-stat"><Map size={17}/><div><b>MUNDO EM CONSTRUÇÃO</b><small>Novas regiões serão desbloqueadas</small></div></div><div className="world-stat"><Zap size={17}/><div><b>SEU PRÓXIMO DESAFIO</b><small>Entre na arena para começar</small></div></div></div>
      </section>

      <aside className="rightbar"><div className="right-heading">CENTRAL <span>DE BATALHA</span></div><div className="event-card"><div className="event-art"><div className="event-orbit"/><Swords size={35}/><span>01</span></div><div className="event-info"><small>EVENTO DE ESTREIA</small><b>O DESPERTAR</b><p>Sua jornada começa aqui.</p><em>DISPONÍVEL EM BREVE</em></div></div><div className="right-heading quick-title">ACESSO RÁPIDO</div><div className="quick-grid">{shortcuts.map(item => {const Icon=item.icon;return <button key={item.id} onClick={()=>select(item.id,item.label)}><Icon size={19}/><span>{item.label}</span></button>})}</div><div className="room-card"><div className="room-head"><Users size={17}/><b>SALA PRIVADA</b><span>BETA</span></div><p>Reúna sua equipe e prepare uma partida.</p><button onClick={()=>setModal('room')}><Plus size={16}/> CRIAR SALA</button><button className="join-link" onClick={()=>setModal('join')}>ENTRAR COM CÓDIGO</button></div><div className="friends-note"><span className="online-dot"/> SISTEMA SOCIAL EM PREPARAÇÃO</div></aside>
    </div>

    <footer className="bottom-bar"><div className="status"><span className="online-dot"/> {notice}</div><div className="version">INSTINCT BATTLE <b> BETA 0.1</b></div><button className="play-button" onClick={()=>{enterFullscreen();setModal('play')}}><Play size={19} fill="currentColor"/> ENTRAR NA ARENA <span>→</span></button></footer>

    {modal && <div className="modal-backdrop" onClick={()=>setModal('')}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setModal('')}><X size={19}/></button><div className="modal-icon">{modal==='room'||modal==='join'?<Users/>:<Swords/>}</div><small>INSTINCT BATTLE · BETA 0.1</small><h2>{modal==='room'?'CRIAR SALA':modal==='join'?'ENTRAR NA SALA':'A ARENA ESTÁ SENDO PREPARADA'}</h2><p>{modal==='room'?'As salas privadas e o multiplayer serão ativados em uma próxima etapa.':modal==='join'?'O acesso por código ficará disponível quando o multiplayer estiver pronto.':'Esta primeira versão é o lobby visual. As partidas serão implementadas nas próximas etapas.'}</p>{modal==='join'&&<input value={roomCode} onChange={e=>setRoomCode(e.target.value)} placeholder="Digite o código da sala"/>}<button className="modal-action" onClick={()=>setModal('')}>ENTENDI</button></div></div>}
  </main>;
}
export default App;