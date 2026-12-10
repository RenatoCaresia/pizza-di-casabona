import React from "react";
import {
  Label,
  Action,
  External,
  Photo,
  Picture,
  Italian,
  addr,
  links,
  formatTime,
} from "./shared.jsx";
import { Icon, Seal, Drawing } from "./marks.jsx";
import media from "../data/media.json";
import editorial from "../data/editorial.json";
import menu from "../data/menu.json";
import hours from "../data/hours.json";
export function Hero({ base }) {
  // TODO: receber foto autorizada em alta resolução e, opcionalmente, o vídeo do forno.
  const hasCover = media.hero.files.length > 0;
  return (
    <section
      id="inicio"
      className={"hero" + (hasCover ? " hero-real" : "")}
      aria-labelledby="hero-title"
    >
      {hasCover && (
        <Picture
          base={base}
          id="hero"
          loading="eager"
          className="hero-real-photo"
        />
      )}
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <Label>
            <span className="hero-label-text">
              <i lang="it">La vera pizza napoletana</i> · Santos – SP
            </span>
          </Label>
          {/* H1 alternativos aprovados no briefing: “Nápoles fica a um balcão de distância.” e “Feita como em Nápoles. Servida em Santos.” */}
          <h1 id="hero-title">
            <span>Tempo, fogo </span>
            <span>
              <em>e paciência.</em>
            </span>
          </h1>
          <p className="hero-description">
            Massa de 20 a 30 horas de fermentação, tomates San Marzano e{" "}
            <Italian>mozzarella di bufala</Italian>. Pelo terceiro ano seguido,
            entre as 50 melhores pizzarias da América Latina.
          </p>
          <div className="actions">
            <Action type="order" icon="bag" style="btn primary">
              Peça agora
            </Action>
            <Action type="route" icon="pin" style="btn outline">
              Como chegar
            </Action>
          </div>
          <p className="service-status">
            <span className="status-dot" aria-hidden="true" />
            <span data-hours>Consulte os horários da casa</span>
          </p>
        </div>
        <figure className="hero-art">
          {!hasCover && (
            <picture>
              <source
                type="image/avif"
                media="(max-width: 760px)"
                srcSet={base + "assets/gravura-640.avif"}
              />
              <source
                type="image/webp"
                media="(max-width: 760px)"
                srcSet={base + "assets/gravura-640.webp"}
              />
              <source
                type="image/avif"
                srcSet={[540, 900, 1440]
                  .map((w) => base + "assets/gravura-" + w + ".avif " + w + "w")
                  .join(", ")}
                sizes="(max-width: 720px) 95vw, 55vw"
              />
              <img
                src={base + "assets/gravura-900.webp"}
                srcSet={[540, 900, 1440]
                  .map((w) => base + "assets/gravura-" + w + ".webp " + w + "w")
                  .join(", ")}
                sizes="(max-width: 720px) 95vw, 55vw"
                width="1440"
                height="960"
                loading="eager"
                fetchPriority="high"
                alt="Gravura editorial de uma pizza napoletana sobre a pá"
              />
            </picture>
          )}
          <Seal />
          {hasCover && media.hero.credit && (
            <figcaption className="image-credit">{media.hero.credit}</figcaption>
          )}
          {!hasCover && (
            <figcaption>
              Gravura provisória · Foto prevista: pizza saindo do forno.
            </figcaption>
          )}
        </figure>
      </div>
    </section>
  );
}
export function Awards() {
  return (
    <section className="awards" aria-labelledby="awards-title">
      <div className="wrap awards-content">
        <div className="award-lead">
          <p className="eyebrow gold">
            <span aria-hidden="true">✦</span> 50 Top Pizza Latin America
          </p>
          <h2 id="awards-title">
            Três anos entre as melhores
            <br /> da América Latina.
          </h2>
        </div>
        <ol className="rank-list">
          {[
            [2024, 45],
            [2025, 37],
            [2026, 36],
          ].map(([year, rank]) => (
            <li key={year}>
              <span className="rank-year">{year}</span>
              <span className="rank">
                <span data-count={rank === 36 ? "36" : undefined}>{rank}</span>
                <sup>ª</sup>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
export function Story({ base }) {
  // TODO: confirmar o ano de fundação e receber a frase autorizada do Eduardo.
  return (
    <section id="casa" className="wrap section-pad story">
      <div className="story-visual">
        <Photo id="chef" base={base} motif="peel" />
        <p className="figure-name">
          Eduardo Casabona <span>Chef e proprietário</span>
        </p>
      </div>
      <div className="story-copy" data-reveal>
        <Label>
          I — <Italian>La Casa</Italian>
        </Label>
        <h2>
          Da cozinha de casa
          <br />
          <em>ao balcão.</em>
        </h2>
        <p>
          Tudo começou numa cozinha de apartamento, no Boqueirão. Durante a
          pandemia, Eduardo Casabona abria as massas enquanto a mãe cuidava dos
          bastidores, e cada pizza saía pela cidade como um convite.
        </p>
        <p>
          Ítalo-brasileiro, Eduardo morou na Itália e trabalhou numa pizzaria
          por lá. Trouxe o respeito pelo tempo da massa e pelo ingrediente
          certo. Do delivery veio um pequeno salão. Hoje, a casa tem salão
          próprio.
        </p>
        <p>
          A Pizza di Casabona foi a primeira pizzaria do litoral sul de São
          Paulo a entrar no 50 Top Pizza Latin America.
        </p>
        {editorial.chefQuote ? (
          <blockquote className="chef-quote">
            <p>{editorial.chefQuote}</p>
            <cite>Eduardo Casabona</cite>
          </blockquote>
        ) : (
          <aside className="pending-quote">
            <span aria-hidden="true">“</span>
            <i>Espaço reservado para uma frase do chef, após aprovação.</i>
          </aside>
        )}
      </div>
    </section>
  );
}
const steps = [
  ["flour", "Farinha italiana tipo 00"],
  ["clock", "20 a 30 horas de fermentação lenta"],
  ["tomato", "San Marzano, fior di latte e bufala"],
  ["oven", "Forno napoletano em alta temperatura"],
];
export function Method() {
  // TODO: confirmar o combustível e a temperatura antes de especificá-los.
  return (
    <section id="massa" className="method section-pad">
      <div className="wrap">
        <Label>
          II — <Italian>L’Impasto</Italian>
        </Label>
        <div className="method-intro">
          <div data-reveal>
            <h2>
              O tempo <em>da massa.</em>
            </h2>
            <p>
              Nossa massa descansa de 20 a 30 horas antes de encontrar o forno.
              É esse tempo que deixa o <Italian>cornicione</Italian> alto, leve
              e aerado.
            </p>
          </div>
          <div className="metrics">
            {[
              ["20–", "30", "h", "Fermentação"],
              ["", "00", "", "Farinha tipo"],
              ["", "28", " cm", "Diâmetro aprox."],
            ].map(([prefix, value, suffix, label]) => (
              <div key={label}>
                <strong>
                  {prefix}
                  <span data-count={value}>{value}</span>
                  <small>{suffix}</small>
                </strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <ol className="steps">
          {steps.map(([art, label], i) => (
            <li key={art}>
              <span className="step-num">0{i + 1}</span>
              <Drawing name={art} />
              <h3>{label}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
export function Tartufo({ base }) {
  return (
    <section className="tartufo">
      <div className="wrap feature-grid">
        <div data-reveal>
          <Label>
            <Italian>Speciale della casa</Italian>
          </Label>
          <h2>
            <Italian>
              Tartufo
              <br />
              di Casabona.
            </Italian>
          </h2>
          <p className="feature-lead">
            Criada para celebrar a 36ª posição no 50 Top Pizza.
          </p>
          <p>
            <Italian>Mozzarella fior di latte</Italian>, cogumelos assados na
            manteiga, <Italian>stracciatella</Italian> fresca, geleia de damasco
            e salsa de trufas negras.
          </p>
          <a className="text-link" href="#cardapio">
            Ver no cardápio
          </a>
        </div>
        <Photo id="tartufo" base={base} motif="truffle" />
      </div>
    </section>
  );
}
export function Counter({ base }) {
  return (
    <section id="balcao" className="counter section-pad">
      <div className="wrap">
        <Label>
          IV — <Italian>Il Banco</Italian>
        </Label>
        <div className="counter-content">
          <div data-reveal>
            <h2>
              De frente
              <br />
              <em>para o forno.</em>
            </h2>
            <p>
              Sente-se no balcão, de frente para o forno, e veja sua pizza
              nascer. É o lugar mais disputado da casa e, muitas vezes, o mais
              rápido de conseguir.
            </p>
            <p>
              Arcos de tijolo aparente, madeira, luz quente e música italiana.
              Um salão intimista, climatizado, com cerca de 50 lugares.
            </p>
          </div>
          <Photo id="counter" motif="oven" base={base} />
        </div>
      </div>
    </section>
  );
}
export function Emporio({ base }) {
  return (
    <section className="emporio section-pad wrap">
      <Label>
        <Italian>L’Emporio</Italian>
      </Label>
      <h2>
        Para levar <em>para casa.</em>
      </h2>
      <div className="product-grid">
        {menu.categories
          .find((x) => x.id === "emporio")
          .items.map((item, i) => (
            <article key={item.name}>
              <Photo
                base={base}
                id={"emporio" + (i + 1)}
                motif={["bottle", "jar", "jar", "bottle", "bread"][i]}
              />
              <h3>{item.name}</h3>
              <p>{item.ingredients}</p>
            </article>
          ))}
      </div>
    </section>
  );
}
export function Press() {
  // TODO: receber avaliação real, autoria, link de origem e autorização.
  return (
    <section className="press">
      <div className="wrap">
        <Label>Na mídia</Label>
        <div className="press-names">
          <span>50 Top Pizza</span>
          <span>Diário do Litoral</span>
          <External href="https://www.dgabc.com.br/Noticia/4318065/pizzaria-de-santos-entre-melhores-da-america-latina-e-opcao-no-litoral">
            DGABC
          </External>
          <span>ABC do ABC</span>
        </div>
        {editorial.review ? (
          <blockquote className="chef-quote">
            <p>{editorial.review.text}</p>
            <cite>
              {editorial.review.author} ·{" "}
              <External href={editorial.review.url}>
                {editorial.review.source}
              </External>
            </cite>
          </blockquote>
        ) : (
          <p className="review-pending">
            Avaliações de clientes · Espaço reservado para depoimentos
            autorizados.
          </p>
        )}
      </div>
    </section>
  );
}
export function Gallery({ base }) {
  return (
    <section className="gallery section-pad wrap">
      <div className="section-title">
        <div>
          <Label>Instagram</Label>
          <h2>
            Da nossa <em>bancada.</em>
          </h2>
        </div>
        <External className="text-link" href={addr.instagram}>
          <Icon name="instagram" />
          Siga @pizzadicasabona
        </External>
      </div>
      <div className="gallery-grid">
        {["peel", "bread", "basil", "oven", "oven", "flour"].map((art, i) => (
          <External
            key={i}
            href={addr.instagram}
            aria-label={
              (media["instagram" + (i + 1)].files.length
                ? ""
                : "Foto pendente · ") +
              media["instagram" + (i + 1)].caption +
              " · Ver no Instagram"
            }
          >
            <Photo base={base} id={"instagram" + (i + 1)} motif={art} />
          </External>
        ))}
      </div>
    </section>
  );
}
export function Visit({ base }) {
  // TODO: confirmar o fechamento de sexta e sábado, as reservas e o canal de atendimento.
  return (
    <section id="visite" className="visit section-pad">
      <div className="wrap">
        <Label>
          V — <Italian>Vieni a trovarci</Italian>
        </Label>
        <div className="visit-grid">
          <div>
            <h2>
              Nos vemos
              <br />
              <em>no Boqueirão.</em>
            </h2>
            <address>
              {addr.street}
              <br />
              {addr.neighborhood}, {addr.city} ({addr.state}) · CEP {addr.cep}
            </address>
            <p className="visit-phone">
              <Action type="call" style="text-link" icon="phone">
                {addr.phone}
              </Action>
              <Action type="whatsapp" style="text-link" icon="chat">
                WhatsApp
              </Action>
            </p>
            <table className="hours">
              <caption>Horários do salão</caption>
              <tbody>
                {[1, 2, 3, 4, 5, 6, 0].map((i) => (
                  <tr key={i}>
                    <th scope="row">{hours.days[i].day}</th>
                    <td>
                      {hours.days[i].opens
                        ? formatTime(hours.days[i].opens) +
                          " às " +
                          formatTime(hours.days[i].closes)
                        : "Fechado"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="small-note">
              Ar-condicionado · Retirada no local · Delivery em Santos
            </p>
          </div>
          <div className="visit-map">
            <div className="map-figure">
              <a
                href={links.route}
                target="_blank"
                rel="noopener"
                data-conversion="rota"
                aria-label="Traçar rota até a Pizza di Casabona"
              >
                <img
                  src={base + "assets/boqueirao.svg"}
                  width="840"
                  height="630"
                  loading="lazy"
                  alt="Mapa das ruas do Boqueirão, com a pizzaria na Rua Machado de Assis"
                />
                <span className="map-marker">
                  <Icon name="pin" size={30} />
                  <b>Pizza di Casabona</b>
                </span>
              </a>
              <External
                className="attribution"
                href="https://www.openstreetmap.org/copyright"
              >
                © OpenStreetMap
              </External>
            </div>
            <div className="actions">
              <Action type="route" style="btn primary" icon="pin">
                Abrir no Google Maps
              </Action>
              <Action type="waze" style="btn outline">
                Abrir no Waze
              </Action>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
