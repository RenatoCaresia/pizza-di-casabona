import React from "react";
import contacts from "../data/contacts.json";
import hours from "../data/hours.json";
import editorial from "../data/editorial.json";
import media from "../data/media.json";
import { Icon, Drawing } from "./marks.jsx";

export const nav = [
  ["casa", "A Casa"],
  ["massa", "A Massa"],
  ["cardapio", "Cardápio"],
  ["balcao", "O Balcão"],
  ["visite", "Visite-nos"],
];
export const addr = contacts;
export const links = {
  order: contacts.order,
  whatsapp:
    contacts.whatsapp + "?text=" + encodeURIComponent(contacts.whatsappMessage),
  route:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(
      contacts.street +
        ", " +
        contacts.neighborhood +
        ", " +
        contacts.city +
        " - " +
        contacts.state +
        ", " +
        contacts.cep,
    ),
  waze:
    "https://www.waze.com/ul?ll=" +
    contacts.latitude +
    "%2C" +
    contacts.longitude +
    "&navigate=yes",
  call: "tel:" + contacts.tel,
};
export const events = {
  order: "pedir",
  whatsapp: "whatsapp",
  route: "rota",
  waze: "rota",
  call: "ligar",
};
export function Action({ type, children, icon, style = "btn", ...props }) {
  return (
    <a
      className={style}
      href={links[type]}
      target="_blank"
      rel="noopener"
      data-conversion={events[type]}
      {...props}
    >
      {icon && <Icon name={icon} />}
      <span>{children}</span>
    </a>
  );
}
export function External({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener" {...props}>
      {children}
    </a>
  );
}
export function Logo({ base }) {
  return (
    <img
      className="brand-img"
      src={base + "assets/marca.webp"}
      width="288"
      height="162"
      alt="Pizza di Casabona — La Vera Pizza Italiana"
    />
  );
}
export function Label({ children }) {
  return (
    <p className="eyebrow section-label">
      <span aria-hidden="true" />
      {children}
    </p>
  );
}
export function formatTime(time) {
  return time.replace(":00", "h").replace(":", "h");
}
export function summaryHours() {
  const open = hours.days
    .map((r, i) => ({ ...r, i }))
    .filter((r) => r.opens)
    .sort((a, b) => ((a.i + 6) % 7) - ((b.i + 6) % 7));
  const first = open[0],
    last = open.at(-1);
  return open.length > 0 &&
    open.every(
      (r, i) =>
        r.opens === first.opens &&
        r.closes === first.closes &&
        (!i || (open[i - 1].i + 1) % 7 === r.i),
    )
    ? first.day[0].toUpperCase() +
        first.day.slice(1) +
        " a " +
        last.day +
        ", " +
        formatTime(first.opens) +
        " às " +
        formatTime(first.closes)
    : "Consulte os horários da semana";
}
export function Header({ base, home, full }) {
  const anchors = nav.map(([id, title]) => (
    <a
      key={id}
      href={full && id === "cardapio" ? "#cardapio" : home + "#" + id}
    >
      {title}
    </a>
  ));
  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="topbar">
        <div className="wrap header-inner">
          <a
            href={home + "#inicio"}
            className="brand"
            aria-label="Pizza di Casabona, início"
          >
            <Logo base={base} />
          </a>
          <nav className="desktop-nav" aria-label="Principal">
            {anchors}
          </nav>
          <div className="header-actions">
            <Action type="whatsapp" style="whats" icon="chat">
              WhatsApp
            </Action>
            <Action type="order" style="btn primary small" icon="bag">
              Peça agora
            </Action>
            <button
              id="nav-open"
              aria-label="Abrir menu"
              aria-controls="nav-dialog"
              aria-haspopup="dialog"
            >
              <Icon name="menu" size={25} />
            </button>
          </div>
        </div>
      </header>
      <dialog id="nav-dialog" aria-label="Menu de navegação">
        <div className="dialog-head">
          <Logo base={base} />
          <button id="nav-close" aria-label="Fechar menu">
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label="Navegação móvel">{anchors}</nav>
        <div className="dialog-foot">
          <p>
            {addr.street} · {addr.neighborhood}
          </p>
          <p>{summaryHours()}</p>
        </div>
      </dialog>
    </>
  );
}
export function Picture({ id, base, loading = "lazy", className = "" }) {
  const m = media[id];
  if (!m.files.length) return null;
  const groups = Object.groupBy(m.files, (x) => x.type);
  const sorted = Object.entries(groups).sort(
    ([a], [b]) => (a === "image/avif" ? -1 : 0) - (b === "image/avif" ? -1 : 0),
  );
  const last = sorted.at(-1)[1];
  return (
    <picture className={className}>
      {sorted.map(([type, items]) => (
        <source
          key={type}
          type={type}
          srcSet={items
            .map((f) => base + f.path + " " + f.width + "w")
            .join(", ")}
          sizes={id === "hero" ? "100vw" : "(max-width: 700px) 100vw, 55vw"}
        />
      ))}
      <img
        src={base + last.at(-1).path}
        alt={m.alt}
        width={m.width}
        height={m.height}
        loading={loading}
        fetchPriority={loading === "eager" ? "high" : "auto"}
      />
    </picture>
  );
}
export function Photo({ id, base, motif = "basil", className = "" }) {
  const m = media[id];
  return (
    <figure
      className={
        "photo " + className + (m.files.length ? " has-photo" : " pending")
      }
    >
      {m.files.length ? (
        <>
          <Picture id={id} base={base} />
          {m.credit && <figcaption className="image-credit">{m.credit}</figcaption>}
        </>
      ) : (
        <>
          <div className="matting" aria-hidden="true">
            <Drawing name={motif} />
          </div>
          <figcaption>
            <Icon name="camera" size={15} />
            <span>Foto pendente · {m.caption}</span>
          </figcaption>
        </>
      )}
    </figure>
  );
}
export function MobileActions() {
  return (
    <nav className="mobile-actions" aria-label="Ações rápidas">
      <Action type="order" style="quick order" icon="bag">
        Pedir
      </Action>
      <Action type="whatsapp" style="quick" icon="chat">
        WhatsApp
      </Action>
      <Action type="route" style="quick" icon="pin">
        Rota
      </Action>
    </nav>
  );
}
export function Footer({ base, home }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <a href={home + "#inicio"} aria-label="Voltar ao início">
              <Logo base={base} />
            </a>
            <p lang="it">
              <i>La Vera Pizza Italiana</i>
            </p>
          </div>
          <nav aria-label="Rodapé">
            {nav.map(([id, n]) => (
              <a key={id} href={home + "#" + id}>
                {n}
              </a>
            ))}
          </nav>
          <div>
            <p>
              {addr.street}
              <br />
              {addr.neighborhood}, {addr.city} ({addr.state})
            </p>
            <p>{summaryHours()}</p>
          </div>
          <div>
            <External href={addr.instagram}>Instagram</External>
            <External href={addr.facebook}>Facebook</External>
            <Action type="whatsapp" style="">
              WhatsApp
            </Action>
          </div>
        </div>
        <div className="footer-end">
          <span>© 2026 Pizza di Casabona</span>
          <span>36ª · 50 Top Pizza Latin America 2026</span>
          {editorial.agency && <span>{editorial.agency}</span>}
        </div>
      </div>
    </footer>
  );
}
export function Italian({ children }) {
  return <i lang="it">{children}</i>;
}
