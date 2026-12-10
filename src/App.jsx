import React from "react";
import { Header, Footer, MobileActions } from "./components/shared.jsx";
import {
  Hero,
  Awards,
  Story,
  Method,
  Tartufo,
  Counter,
  Emporio,
  Press,
  Gallery,
  Visit,
} from "./components/sections.jsx";
import { Menu } from "./components/menu.jsx";
export default function App({ full = false }) {
  const base = full ? "../" : "./",
    home = full ? "../" : "";
  return (
    <>
      <Header base={base} home={home} full={full} />
      <main id="conteudo" tabIndex="-1">
        {full ? (
          <Menu full base={base} />
        ) : (
          <>
            <Hero base={base} />
            <Awards />
            <Story base={base} />
            <Method />
            <Tartufo base={base} />
            <Menu base={base} />
            <Counter base={base} />
            <Emporio base={base} />
            <Press />
            <Gallery base={base} />
            <Visit base={base} />
          </>
        )}
      </main>
      <Footer base={base} home={home} />
      <MobileActions />
    </>
  );
}
