import logo from "../../assets/icons/logo.svg";
import { brand, contact, legal, protocols, quickLinks, socials } from "../../content/footer.config";

const external = (href) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});
const body = "text-[18px] font-light leading-[22px] tracking-[0.0025em]";
const heading = "text-[19.5px] font-medium leading-[22px] tracking-[0.05em] whitespace-nowrap text-[var(--ft-heading)]";

function LinkColumn({ title, links, className = "", listClass = "" }) {
  return (
    <nav aria-label={title.toLowerCase()} className={className}>
      <h2 className={heading}>{title}</h2>
      <ul className={`flex flex-col gap-4 ${listClass}`}>
        {links.map((l) => (
          <li key={l.label} className="h-[22px]">
            <a className={`ft-link whitespace-nowrap ${body}`} href={l.href}>{l.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Brand() {
  return (
    <div className="lg:w-[282px]">
      <div className="flex items-center gap-2">
        <img src={logo} width="36" height="36" alt="" />
        <p className="relative -top-[1.5px] text-[19.5px] font-medium leading-[22px] tracking-[0.01em] text-[var(--ft-link)]">{brand.name}</p>
      </div>
      <p className="mt-[7px] text-[18px] font-light leading-[28px] tracking-[0.0025em] text-[var(--ft-link)]">
        {brand.tagline.map((line) => <span key={line} className="block">{line}</span>)}
      </p>
      <ul className="mt-9 -ml-px flex gap-[22px] lg:mt-[70px]">
        {socials.map((s) => (
          <li key={s.label} className="relative size-5">
            <a className="ft-icon block size-5 opacity-[0.94] before:absolute before:-inset-2.5" href={s.href} aria-label={s.label} {...external(s.href)}>
              <img src={s.icon} width="20" height="20" alt="" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Contact() {
  return (
    <address className="not-italic lg:w-[252.6px]">
      <h2 className={heading}>{contact.title}</h2>
      <ul className="relative mt-[28px] h-[171px]">
        {contact.items.map((i) => (
          <li key={i.label} className="absolute left-0 flex items-center whitespace-nowrap" style={{ top: i.top, gap: i.gap, height: i.size }}>
            <img src={i.icon} alt="" style={{ width: Math.ceil(i.size), height: Math.ceil(i.size), marginRight: i.size - Math.ceil(i.size), translate: `0 ${-(i.nudge ?? 0)}px` }} />
            <a className={`ft-link ${body}`} style={{ translate: `0 ${i.nudge ?? 0}px` }} href={i.href} {...external(i.href)}>{i.label}</a>
          </li>
        ))}
      </ul>
    </address>
  );
}

export default function FooterContent() {
  return (
    <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-14 sm:px-10 lg:h-[402px] lg:px-[70px] lg:pt-[70px]">
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:gap-x-10 lg:flex lg:h-[220px] lg:justify-between lg:gap-0">
        <div className="col-span-2 sm:col-span-1"><Brand /></div>
        <LinkColumn {...quickLinks} className="sm:order-3 lg:order-none lg:w-[126px] lg:-mt-px" listClass="mt-6" />
        <LinkColumn {...protocols} className="sm:order-4 lg:order-none lg:w-[134px]" listClass="mt-6" />
        <div className="col-span-2 sm:order-2 sm:col-span-1 lg:order-none"><Contact /></div>
      </div>

      <div className="mt-12 border-t-[0.5px] border-[var(--ft-line)] lg:-ml-px lg:mr-[6px] lg:mt-[46.25px]" />

      <div className="mt-6 flex flex-col-reverse gap-x-8 gap-y-4 pb-2 text-[16px] leading-6 tracking-[0.0025em] md:flex-row md:justify-between lg:-ml-px lg:mr-px lg:mt-[41px] lg:pb-0">
        <p className="ft-legal">{legal.copyright}</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {legal.links.map((l) => <li key={l.label}><a className="ft-link ft-legal whitespace-nowrap" href={l.href}>{l.label}</a></li>)}
        </ul>
      </div>
    </div>
  );
}
