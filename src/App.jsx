import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Heart, Images, LockKeyhole, Menu, X } from 'lucide-react';

const sections = [
  { number: '01', title: 'A cerimónia', detail: 'O momento em que dissemos sim.' },
  { number: '02', title: 'Os noivos', detail: 'Dois caminhos, uma escolha.' },
  { number: '03', title: 'A celebração', detail: 'A alegria partilhada com quem importa.' },
  { number: '04', title: 'Família & amigos', detail: 'As pessoas que fizeram parte deste dia.' },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="topbar">
        <a className="wordmark" href="#inicio" onClick={closeMenu}>J<span>&</span>A<span className="wordmark-dot">.</span></a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#historia" onClick={closeMenu}>A nossa história</a>
          <a href="#momentos" onClick={closeMenu}>Momentos</a>
          <a href="#galeria" onClick={closeMenu}>Galeria</a>
        </nav>
        <a className="top-cta" href="#galeria">Ver memórias <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-grain" />
        <div className="hero-content">
          <p className="eyebrow light">12 DE DEZEMBRO DE 2026 <span /></p>
          <h1>Juvenal <i>&</i><br />Amina<span className="hero-period">.</span></h1>
          <p className="hero-subtitle">Um dia. Duas vidas. Memórias para sempre.</p>
          <a className="hero-link" href="#galeria">Explorar as memórias <ArrowDown size={16} /></a>
        </div>
        <div className="hero-side-note">UMA HISTÓRIA ESCRITA A DOIS</div>
        <div className="hero-bottom"><span>WEDDING MEMORIES</span><span>MAPUTO · MOÇAMBIQUE</span></div>
      </section>

      <section className="intro section-pad" id="historia">
        <p className="eyebrow">A NOSSA HISTÓRIA</p>
        <div className="intro-grid">
          <h2>O amor não se conta.<br /><i>Vive-se.</i></h2>
          <div className="intro-copy">
            <p>Há dias que passam. E há dias que ficam connosco para sempre.</p>
            <p>Este espaço reúne os momentos, os sorrisos e as pessoas que fizeram do nosso casamento uma memória inesquecível.</p>
            <div className="signature">Juvenal & Amina <Heart size={15} /></div>
          </div>
        </div>
      </section>

      <section className="moments section-pad" id="momentos">
        <div className="section-heading">
          <div><p className="eyebrow">CADA DETALHE CONTA</p><h2>Momentos que <i>ficam.</i></h2></div>
          <span className="section-index">12 / 12 / 2026</span>
        </div>
        <div className="moment-list">
          {sections.map((item) => (
            <a className="moment-row" href="#galeria" key={item.number}>
              <span className="moment-number">{item.number}</span>
              <span className="moment-title">{item.title}</span>
              <span className="moment-detail">{item.detail}</span>
              <ArrowUpRight className="moment-arrow" size={20} />
            </a>
          ))}
        </div>
      </section>

      <section className="gallery-intro" id="galeria">
        <div className="gallery-copy">
          <p className="eyebrow light">AS FOTOGRAFIAS</p>
          <h2>Revive cada<br /><i>instante.</i></h2>
          <p>As imagens deste dia pertencem também a todos os que o partilharam connosco. Em breve, todas as fotografias estarão disponíveis aqui.</p>
          <button className="gallery-button" onClick={() => setGalleryOpen(!galleryOpen)}><Images size={17} /> {galleryOpen ? 'Fechar informação' : 'Aceder à galeria'} <ArrowUpRight size={16} /></button>
          {galleryOpen && <p className="gallery-notice">A galeria de fotografias será activada quando os ficheiros forem carregados. Volte em breve.</p>}
        </div>
        <div className="gallery-visual"><div className="visual-frame"><span>J <i>&</i> A</span><small>EST. 2026</small></div><div className="visual-caption">THE BEGINNING OF FOREVER</div></div>
      </section>

      <footer className="footer">
        <div className="footer-top"><a className="wordmark footer-mark" href="#inicio">J<span>&</span>A<span className="wordmark-dot">.</span></a><p>Com amor, Juvenal & Amina.</p><a href="#inicio" className="back-top">Voltar ao início ↑</a></div>
        <div className="footer-bottom"><span>© 2026 JUVENAL & AMINA</span><span><LockKeyhole size={12} /> MEMÓRIAS PARTILHADAS COM AMOR</span><span>FEITO PARA RECORDAR</span></div>
      </footer>
    </main>
  );
}