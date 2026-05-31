import * as React from 'react'

import KermisLayout from "../../components/kermis/KermisLayout";
import KermisHero from "../../components/kermis/KermisHero";
import KermisNav from "../../components/kermis/KermisNav";

export default function Vrijdag() {
  return (
    <KermisLayout day="vrijdag">
      <KermisHero
        title="Corrida"
        accent="var(--kermis-friday-accent)"
      />

      <KermisNav />

      <section className="mt-8">
        <h2 className="text-xl font-bold mb-4">Informatie</h2>
        <p>Start om 19u, parcours doorheen Merchtem.</p>
      </section>
    </KermisLayout>
  );
}
