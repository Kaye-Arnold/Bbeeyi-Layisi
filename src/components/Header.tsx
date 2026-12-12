import Link from 'next/link';
import BrandWordmark from './BrandWordmark';
export default function Header() {
 return <><div className="disclosure">An independent discovery guide <span>·</span> Links are currently non-affiliate</div><header className="shop-header shell"><Link className="brand-link" href="/" aria-label="Bbeeyi Layisi home"><BrandWordmark /></Link><nav className="shop-nav" aria-label="Main navigation"><Link href="/#browse">Shop all</Link><Link href="/#how-it-works">How it works</Link><Link href="/#our-promise">Our promise</Link></nav><Link className="header-cta" href="/#browse">Explore the edit <span>↗</span></Link></header></>;
}
