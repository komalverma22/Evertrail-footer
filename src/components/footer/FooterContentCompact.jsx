import logo from "../../assets/icons/logo.svg";
import { brand, contact, legal, protocols, quickLinks, socials } from "../../content/footer.config";

const external = (href) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

function LinkColumn({ title, links, area }) {
  return (
    <nav aria-label={title.toLowerCase()} style={{ gridArea: area }}>
      <h2 className="fc-heading">{title}</h2>
      <ul className="fc-list">
        {links.map((l) => <li key={l.label}><a className="ft-link" href={l.href}>{l.label}</a></li>)}
      </ul>
    </nav>
  );
}

/** Same content and hierarchy as the Figma footer; sizes follow --f (type) and --s (space). */
export default function FooterContentCompact() {
  return (
    <div data-footer-content className="fc relative z-10 mx-auto">
      <div className="fc-grid">
        <div className="flex items-center gap-2" style={{ gridArea: "brand" }}>
          <img className="fc-logo" src={logo} alt="" />
          <p className="fc-brand">{brand.name}</p>
        </div>
        <p className="fc-tagline" style={{ gridArea: "tag" }}>
          {brand.tagline.map((line) => <span key={line}>{line} </span>)}
        </p>
        <ul className="fc-social" style={{ gridArea: "social" }}>
          {socials.map((s) => (
            <li key={s.label} className="relative">
              <a className="ft-icon block opacity-[0.94] before:absolute before:-inset-2" href={s.href} aria-label={s.label} {...external(s.href)}>
                <img src={s.icon} alt="" />
              </a>
            </li>
          ))}
        </ul>
        <LinkColumn {...quickLinks} area="links" />
        <LinkColumn {...protocols} area="proto" />
        <address className="not-italic" style={{ gridArea: "contact" }}>
          <h2 className="fc-heading">{contact.title}</h2>
          <ul className="fc-list fc-contact">
            {contact.items.map((i) => (
              <li key={i.label}>
                <img src={i.icon} alt="" />
                <a className="ft-link" href={i.href} {...external(i.href)}>{i.label}</a>
              </li>
            ))}
          </ul>
        </address>
      </div>
      <div className="fc-legal">
        <p className="ft-legal">{legal.copyright}</p>
        <ul>{legal.links.map((l) => <li key={l.label}><a className="ft-link ft-legal" href={l.href}>{l.label}</a></li>)}</ul>
      </div>
    </div>
  );
}
