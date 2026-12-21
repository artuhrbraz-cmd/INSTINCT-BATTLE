import { useState } from 'react';
import { Swords, ShoppingBag, Users, Trophy, Settings, Play, Coins, Gem, Zap, CalendarDays, ClipboardCheck, Crosshair, Plus, X } from 'lucide-react';

export default function App() {
  const [modal,setModal]=useState('');
  const [active,setActive]=useState('JOGAR');
  const [coins]=useState('12.350');
  const immersive = () => {
    const root = document.documentElement;
    if (!document.fullscreenElement && root.requestFullscreen) root.requestFullscreen().catch(() => {});
    if (screen.orientation?.lock) screen.orientation.lock('landscape').catch(() => {});
  };
  const openModal = (name) => { immersive(); setModal(name); };
  const menu=[['LOJA',ShoppingBag],['PERSONAGENS',Swords],['AMIGOS',Users],['RANKING',Trophy]];
  return <main className="arcade-screen">
    <div className="arcade-sky"/><div className="arcade-city"><i/><i/><i/><i/><i/></div>
    <header className="arcade-top">
      <div className="profile-card"><div className="profile-pic">DS</div><div><b>DS</b><strong>NÍVEL 12</strong><div className="xp-track"><i/></div></div><small>XP</small></div>
      <div className="resources"><div className="resource coin"><Coins/> <b>{coins}</b><button><Plus/></button></div><div className="resource gem"><Gem/><b>420</b><button><Plus/></button></div><div className="resource energy"><Zap/><b>30/30</b><button><Plus/></button></div></div>
      <button className="settings-button" onClick={()=>openModal('AJUSTES')}><Settings/></button>
    </header>
    <div className="game-logo">INSTINCT<br/><span>BATTLE</span><i>♛</i></div>
    <nav className="arcade-menu">{menu.map(([label,Icon])=><button key={label} className={active===label?'active':''} onClick={()=>{immersive();setActive(label);if(label!=='JOGAR')setModal(label)}}><Icon/><b>{label}</b></button>)}</nav>
    <section className="arcade-hero"><div className="hero-aura"/><div className="hero-person"><div className="hero-head"><div className="hero-cap"/><div className="hero-eyes"/><div className="hero-smile"/></div><div className="hero-neck"/><div className="hero-jacket"><i/><b>★</b></div><div className="hero-arm left"/><div className="hero-arm right"/><div className="hero-glove"/><div className="hero-belt"/><div className="hero-pants"><i/><b/></div><div className="hero-boot left"/><div className="hero-boot right"/><div className="hero-rifle"><i/></div></div></section>
    <aside className="arcade-events"><button className="event-tile" onClick={()=>openModal('EVENTO ESPECIAL')}><div><CalendarDays/><b>EVENTO<br/>ESPECIAL</b></div><strong>⏱ 6d 12h</strong><span className="loot-box">🎁</span></button><button className="mission-tile" onClick={()=>openModal('MISSÕES DIÁRIAS')}><Trophy/><b>MISSÕES<br/>DIÁRIAS</b><strong>0/3</strong><ClipboardCheck/></button></aside>
    <button className="bomb-tile" onClick={()=>openModal('MODO BOMB')}><Crosshair/><div><b>MODO BOMB</b><strong>Desarme ou Destrua!</strong></div><span className="bomb-art">💣</span><b>›</b></button>
    <button className="big-play" onClick={()=>openModal('A ARENA ESTÁ SENDO PREPARADA')}><Crosshair/><b>JOGAR</b></button>
    {modal&&<div className="arcade-modal"><div><button className="close" onClick={()=>setModal('')}><X/></button><Swords/><h2>{modal}</h2><p>Este recurso será ativado em uma próxima atualização.</p><button className="ok" onClick={()=>setModal('')}>ENTENDI</button></div></div>}
  </main>;
}