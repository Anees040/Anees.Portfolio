import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Monogram } from "@/components/portfolio/monogram";
import { profile } from "@/lib/portfolio-content";

export default function Loading() {
  return <>
    <noscript><style>{`@layer base{[data-case-loading]{display:none!important}body>div[hidden]:has(> .scroll-scene-provider){display:block!important}}`}</style></noscript>
    <a className="skip-link" href="#case-loading">Skip to content</a>
    <header className="site-header case-header"><div className="site-shell header-inner">
      <Link className="wordmark" href="/" aria-label="Muhammad Anees — home"><Monogram /><span>Muhammad Anees</span></Link>
      <Link className="text-link" href="/#work"><ArrowLeft size={18} aria-hidden="true" /><span>All work</span></Link>
      <a href={`mailto:${profile.email}`} className="case-contact">Let’s talk <ArrowUpRight size={16} aria-hidden="true" /></a>
    </div></header>
    <div id="case-loading" data-case-loading tabIndex={-1} className="case-study" role="status" aria-live="polite">
      <section className="case-hero site-shell">
        <div className="case-title-row"><p className="case-statement">Project study<span>.</span></p></div>
        <p className="case-summary" role="status">Opening the project study…</p>
      </section>
    </div>
  </>;
}
