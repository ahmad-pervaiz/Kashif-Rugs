import { Link } from 'react-router-dom';
export default function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="eyebrow">Handmade. Naturally individual.</p>
      <h1 className="display" id="hero-title">A softer space.<br /><em>A little more you.</em></h1>
      <p>Thoughtfully chosen rugs. Natural texture, beautiful detail, and a feeling of home.</p>
      <div className="hero-actions"><Link to="/carpets" className="button">Explore the collection</Link><Link to="/about" className="text-link">Meet Kashif Rugs</Link></div>
      <p className="hero-origin">Handwoven traditions from Pakistan & Afghanistan</p>
    </div>
    <div className="hero-photo"><img src="/images/bokhara-detail.jpg" alt="Close-up of a handmade Bokhara rug with traditional geometric motifs" fetchPriority="high" /><div className="hero-caption"><span>The Bokhara collection</span><span>Made by hand</span></div></div>
  </section>;
}
