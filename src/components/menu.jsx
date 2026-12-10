import React from "react";
import menu from "../data/menu.json";
import { Action, Label, Italian } from "./shared.jsx";
import { Drawing, Icon } from "./marks.jsx";
// TODO: revalidar os preços e a pizza do mês com a Goomer antes da abertura pública.
const money = (price) =>
  price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
    maximumFractionDigits: 2,
  });
export function Menu({ full = false, base = "./" }) {
  const Heading = full ? "h1" : "h2";
  const Subheading = full ? "h2" : "h3";
  const ItemHeading = full ? "h3" : "h4";
  return (
    <section
      id="cardapio"
      className={"menu-section section-pad" + (full ? " menu-full" : "")}
    >
      <div className="wrap">
        <Label>
          III — <Italian>Il Menù</Italian>
        </Label>
        <div className="section-title">
          <Heading>{full ? "Cardápio completo." : "À mesa."}</Heading>
          <p>Pizzas individuais de aproximadamente 28 cm.</p>
        </div>
        <div className="monthly">
          <Drawing name="tomato" />
          <div>
            <p className="eyebrow">
              <Italian>Pizza del mese</Italian> · {menu.edition}
            </p>
            <div className="item-line">
              <Subheading className="monthly-name">
                <Italian>{menu.monthly.name}</Italian>
              </Subheading>
              <span className="dots" />
              <strong>{money(menu.monthly.price)}</strong>
            </div>
            <p>{menu.monthly.ingredients}</p>
          </div>
        </div>
        <div className="menu-control" aria-label="Categorias do cardápio">
          {menu.categories.map((c) => (
            <a
              key={c.id}
              id={"tab-" + c.id}
              href={"#lista-" + c.id}
              data-tab={c.id}
            >
              {c.id === "bebidas" || c.id === "emporio" ? (
                c.label
              ) : (
                <Italian>{c.label}</Italian>
              )}
            </a>
          ))}
        </div>
        {menu.categories.map((c) => (
          <section
            key={c.id}
            id={"lista-" + c.id}
            className="menu-panel"
            data-panel={c.id}
          >
            <Subheading className="panel-title">{c.label}</Subheading>
            <div className="item-grid">
              {c.items.map((item) => (
                <article className="menu-item" key={item.name}>
                  <div className="item-line">
                    <ItemHeading className="item-name">{item.name}</ItemHeading>
                    {item.price != null && (
                      <>
                        <span className="dots" />
                        <span className="price">{money(item.price)}</span>
                      </>
                    )}
                  </div>
                  <p>{item.ingredients}</p>
                  {item.tags && (
                    <div className="item-tags">
                      {item.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
            {c.id === "bebidas" && (
              <p className="small-note">
                Consulte a disponibilidade dos vinhos no dia.
              </p>
            )}
          </section>
        ))}
        <div className="menu-bottom">
          <div className="actions">
            <Action type="order" style="btn primary" icon="bag">
              Pedir pelo Goomer
            </Action>
            {!full && (
              <a className="text-link" href={base + "cardapio/"}>
                <Icon name="book" />
                Cardápio completo
              </a>
            )}
          </div>
          <p className="small-note">
            Preços e disponibilidade sujeitos a alteração.
          </p>
        </div>
      </div>
    </section>
  );
}
