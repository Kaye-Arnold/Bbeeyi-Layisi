import Image from 'next/image';
import Link from 'next/link';
import Catalog from '@/components/Catalog';
import { publicProducts } from '@/data/products';
export const dynamic = 'force-dynamic';
export default function Home() { return <>
  <section className="shop-hero shell">
    <div className="shop-hero-copy"><p className="shop-kicker"><span className="status-dot"/> THE EVERYDAY EDIT</p><h1>Good things<br/><em>for your everyday.</em></h1><p>A considered selection of useful finds for work, study and life. Discover the details here, then shop directly with the seller.</p><Link href="/store" className="button button-lime">Shop the collection <span>↗</span></Link><div className="hero-note"><strong>Curated finds.</strong> Clear sources. No guesswork.</div></div>
    <div className="shop-hero-image"><Image src="https://images.pexels.com/photos/8316281/pexels-photo-8316281.jpeg?auto=compress&w=1260&h=750&dpr=1" alt="" fill priority unoptimized sizes="(max-width: 800px) 100vw, 55vw"/><span>STOCK PHOTO · <a href="https://www.pexels.com/photo/close-up-shot-of-a-laptop-beside-a-black-headphones-on-a-white-desk-8316281/">RIEKUS / PEXELS</a></span></div>
  </section>
  <div className="service-strip"><div className="shell service-items"><div><b>01</b><span><strong>Thoughtfully selected</strong><small>Useful finds for everyday life</small></span></div><div><b>02</b><span><strong>Know where you’re going</strong><small>Each listing links to its source</small></span></div><div><b>03</b><span><strong>Shop with confidence</strong><small>Confirm details with the seller</small></span></div></div></div>
  <Catalog products={publicProducts()}/>
  <section className="how shell" id="how-it-works"><div><p className="shop-kicker">SIMPLE BY DESIGN</p><h2>A better way<br/>to discover.</h2><p>Good shopping starts with good information. We bring interesting finds together and make it easy to see where each one comes from.</p><a href="#browse" className="text-link">Explore the collection ↗</a></div><div className="how-steps"><div><span>01</span><p><strong>Find something useful</strong><br/>Browse our selection and explore the details.</p></div><div><span>02</span><p><strong>Visit the seller</strong><br/>Follow the link to the product on Jumia.</p></div><div><span>03</span><p><strong>Check before you buy</strong><br/>Confirm the current price, stock, delivery and returns there.</p></div></div></section>
</> }
