import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, Heart, HandHeart, Soup, Hospital, Users, Play, Church, Wheat, PackageCheck, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import photo from "@/assets/grupo-iglesia.jpg.asset.json";
import film from "@/assets/grupo-misericordia.mp4.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Grupo de misericordia | Alimento y amor para compartir" },
    { name: "description", content: "Conoce al Grupo de misericordia de la iglesia catedral. Compartimos alimento y amor en las calles, hospitales y centros de ancianos. Colabora con alimentos." },
    { property: "og:title", content: "Grupo de misericordia | Alimento y amor" },
    { property: "og:description", content: "La fe se hace acción. Conoce nuestra misión y cómo colaborar con alimentos." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [donationOpen, setDonationOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <main>
      <section className="hero section-wrap">
        <div className="hero-copy">
          <span className="eyebrow"><span className="little-line" /> FE QUE SE CONVIERTE EN ACCIÓN</span>
          <h1>Un plato de alimento.<br />Un gesto de <em>amor.</em></h1>
          <p>Salimos al encuentro de quienes más lo necesitan, compartiendo alimento, compañía y el amor de Dios.</p>
          <div className="hero-actions"><a className="button primary-button" href="#colaborar">Quiero donar alimentos <ArrowUpRight size={19} /></a><button className="watch-button" onClick={() => setVideoOpen(true)} disabled={!ready}><span className="play-circle"><Play size={15} fill="currentColor" /></span> Conoce nuestra misión</button></div>
          <div className="hero-note"><Heart size={16} /> Cada pequeño gesto puede hacer una gran diferencia.</div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit" /><div className="tiny-cross">✦</div>
          <img className="hero-photo" src={photo.url} alt="Integrantes del Grupo de misericordia reunidos en la iglesia" fetchPriority="high" />
          <span className="photo-tag"><span /> JUNTOS, AL SERVICIO DE LOS DEMÁS</span>
          <div className="love-note"><span className="love-icon"><HandHeart size={30} /></span><div><strong>Más que alimento,<br />llevamos esperanza.</strong><span>Grupo de misericordia</span></div></div>
        </div>
      </section>

      <div className="mission-ribbon"><span><Church size={19} /> Somos parte de la iglesia catedral</span><span className="ribbon-dot">✦</span><span>Una misma fe. Un mismo propósito. <strong>Servir con amor.</strong></span></div>

      <section id="nosotros" className="about-section section-wrap">
        <div><span className="eyebrow">QUIÉNES SOMOS</span><h2>El amor no se queda<br />entre cuatro paredes.</h2></div>
        <div className="about-copy"><p>Somos el <strong>Grupo de misericordia</strong>, una comunidad de la iglesia catedral que vive la fe a través del servicio.</p><p>Salimos a las calles, visitamos hospitales y acompañamos a personas mayores. Allí donde hace falta un plato de comida, una palabra de aliento o alguien que escuche, queremos estar.</p><a className="text-link" href="#mision">Así compartimos el amor <ArrowRight size={18} /></a></div>
      </section>

      <section id="mision" className="mission-section"><div className="section-wrap"><div className="section-heading"><div><span className="eyebrow">NUESTRA MISIÓN</span><h2>Donde hay una necesidad,<br />queremos estar.</h2></div><p>Pequeñas acciones que abrigan el corazón<br />y nos acercan unos a otros.</p></div><div className="mission-grid">
        <article className="mission-card"><span className="card-icon"><Soup size={28} /></span><span className="card-number">01</span><h3>En las calles</h3><p>Compartimos alimento y cercanía con quienes necesitan una mano amiga.</p><div className="card-bottom">ALIMENTO Y DIGNIDAD <ArrowUpRight size={20} /></div></article>
        <article className="mission-card"><span className="card-icon"><Hospital size={28} /></span><span className="card-number">02</span><h3>En los hospitales</h3><p>Llevamos compañía, una palabra de esperanza y el amor de Dios.</p><div className="card-bottom">COMPAÑÍA Y ESPERANZA <ArrowUpRight size={20} /></div></article>
        <article className="mission-card"><span className="card-icon"><Users size={28} /></span><span className="card-number">03</span><h3>Con nuestros mayores</h3><p>Visitamos centros de ancianos para escuchar, acompañar y compartir cariño.</p><div className="card-bottom">ESCUCHA Y CARIÑO <ArrowUpRight size={20} /></div></article>
      </div></div></section>

      <section id="colaborar" className="donation-section section-wrap"><div className="donation-copy"><span className="eyebrow">TU AYUDA SE CONVIERTE EN AMOR</span><h2>Hay un lugar para<br />tu generosidad.</h2><p>Un alimento que compartes puede llegar a la mesa de alguien que lo necesita. Súmate a esta misión con lo que esté a tu alcance.</p><button className="button primary-button" onClick={() => setDonationOpen(true)}>Cómo donar alimentos <ArrowUpRight size={19} /></button></div><div className="donation-options"><div><span className="option-icon"><Wheat size={25} /></span><div><h3>Comparte alimentos</h3><p>Los alimentos no perecederos son una forma de ayudar. Coordina con el grupo qué se necesita.</p></div></div><div><span className="option-icon"><HandHeart size={25} /></span><div><h3>Comparte tu tiempo</h3><p>Tu compañía y tus manos también pueden ser parte de esta labor.</p></div></div><div><span className="option-icon"><PackageCheck size={25} /></span><div><h3>Comparte nuestra misión</h3><p>Invita a otras personas a conocer el grupo y multiplicar la solidaridad.</p></div></div></div></section>

      <section className="quote-section"><Heart size={25} /><blockquote>La misericordia se hace visible<br />cuando el amor se convierte en acción.</blockquote><span>NUESTRO COMPROMISO, CADA DÍA</span></section>
      <Dialog open={videoOpen} onOpenChange={setVideoOpen}><DialogContent className="video-dialog"><DialogTitle>Conoce al Grupo de misericordia</DialogTitle><DialogDescription>Un encuentro con nuestra comunidad y nuestra misión.</DialogDescription>{videoOpen && <video src={film.url} poster={photo.url} controls playsInline preload="none" className="group-video" aria-label="Video del Grupo de misericordia" />}</DialogContent></Dialog>
      <Dialog open={donationOpen} onOpenChange={setDonationOpen}><DialogContent className="donation-dialog"><span className="card-icon"><HandHeart size={28} /></span><DialogTitle>Gracias por querer compartir</DialogTitle><DialogDescription>Antes de preparar tu aporte, coordina con el Grupo de misericordia de la iglesia catedral.</DialogDescription><ol className="donation-steps"><li><strong>Consulta qué alimentos se necesitan.</strong><p>Las necesidades pueden cambiar en cada salida.</p></li><li><strong>Revisa que estén en buen estado.</strong><p>Para alimentos envasados, verifica que estén cerrados y vigentes.</p></li><li><strong>Acuerda la entrega con el grupo.</strong><p>Confirma el lugar y el horario antes de llevar tu donación.</p></li></ol><a className="button primary-button" href="https://wa.me/56931822797?text=Hola%2C%20quiero%20colaborar%20con%20alimentos%20para%20el%20Grupo%20de%20misericordia." target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> Coordinar por WhatsApp <ArrowUpRight size={17} /></a><p className="contact-pending">Escríbenos al +56 9 3182 2797. Gracias por ser parte de esta misión.</p></DialogContent></Dialog>
    </main>
  );
}
