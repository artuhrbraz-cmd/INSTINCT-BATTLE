import { useState } from 'react';

export default function App() {
  const [modal,setModal]=useState('');
  const [active,setActive]=useState('JOGAR');
  const menu=[['⚔','JOGAR'],['🧭','EXPLORAR'],['🛍','LOJA'],['🦸','PERSONAGENS'],['♟','AMIGOS'],['🏆','RANKING']];
  const immersive=()=>{const e=document.documentElement;if(!document.fullscreenElement&&e.requestFullscreen)e.requestFullscreen().catch(()=>{});if(screen.orientation?.lock)screen.orientation.lock('landscape').catch(()=>{});};
  return <main className="ib-lobby">
    <div className="ib-bg"><span/><span/><span/><span/></div>
    <header className="ib-header">
      <div className="ib-brand"><b>⚔</b><strong>INSTINCT <em>BATTLE</em><small>DOMINE SEU INSTINTO</small></strong></div>
      <div className="ib-player"><div className="ib-avatar">DS</div><div><b>RECRUTA</b><small>NÍVEL 01 · NOVATO</small><div className="ib-xp"><i/></div></div></div>
      <div className="ib-currencies"><b>🪙 12.350 <i>＋</i></b><b>💎 420 <i>＋</i></b></div>
      <button className="ib-settings" onClick={()=>{immersive();setModal('CONFIGURAÇÕES')}}>⚙</button>
    </header>
    <div className="ib-logo">INSTINCT <strong>BATTLE</strong><small>ENTRE NA ARENA. ESCREVA SUA LENDA.</small></div>
    <nav className="ib-nav">{menu.map(([ico,label])=><button key={label} className={active===label?'chosen':''} onClick={()=>{immersive();setActive(label);if(label!=='JOGAR')setModal(label)}}><span>{ico}</span>{label}<b>›</b></button>)}</nav>
    <section className="ib-character" aria-label="Personagem do jogo"><div className="ib-glow"/><div className="ib-hero"><div className="ib-head"><i/><b/></div><div className="ib-body"><i>★</i><b/></div><div className="ib-arm a"/><div className="ib-arm b"/><div className="ib-legs"><i/><b/></div><div className="ib-boots"><i/><b/></div><div className="ib-gun"/></div><div className="ib-nameplate"><b>RECRUTA</b><small>PRONTO PARA A BATALHA</small></div></section>
    <aside className="ib-right"><button onClick={()=>setModal('EVENTO ESPECIAL')} className="ib-event"><small>EVENTO ESPECIAL</small><b>⚡ DESAFIO DA ARENA</b><strong>⏱ 6d 12h restantes</strong><span>🎁</span></button><button onClick={()=>setModal('MISSÕES DIÁRIAS')} className="ib-mission"><b>🏆 MISSÕES DIÁRIAS</b><strong>0/3 concluídas</strong><i/></button></aside>
    <button className="ib-bomb" onClick={()=>setModal('MODO BOMB')}><span>💣</span><b>MODO BOMB<small>Desarme ou destrua!</small></b><strong>›</strong></button>
    <button className="ib-play" onClick={()=>{immersive();setModal('A ARENA ESTÁ SENDO PREPARADA')}}><span>⚔</span> JOGAR <b>➜</b></button>
    {modal&&<div className="ib-modal"><div><button onClick={()=>setModal('')}>✕</button><span>⚔</span><h2>{modal}</h2><p>Este recurso será disponibilizado nas próximas etapas do INSTINCT BATTLE.</p><button className="ib-ok" onClick={()=>setModal('')}>VOLTAR AO MENU</button></div></div>}
  </main>;
}