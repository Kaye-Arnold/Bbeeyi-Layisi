import Link from 'next/link';
import BrandWordmark from './BrandWordmark';
export default function Header() {
 return <><div className="disclosure">An independent discovery guide <span>·</span> Links currently go to sellers without affiliate tracking.</div><header className="header shell"><Link href="/" aria-label="Bbeeyi Layisi home"><BrandWordmark /></Link><div className="header-right"><span className="status-dot"/> MADE FOR CAMPUS <span className="header-location"> / NKOZI, UG</span></div></header></>;
}
