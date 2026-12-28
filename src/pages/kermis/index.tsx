import * as React from 'react'
import KermisLayout from "../../components/kermis/KermisLayout";
import KermisCard from "../../components/kermis/KermisCard";

export default function KermisIndex() {
  return (
    <KermisLayout day="vrijdag">
      <h2 className="text-2xl font-bold mb-6">Kermisweekend 2026</h2>
{/*
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <KermisCard accent="var(--kermis-friday-accent)" imgUrl="kermis-corrida.jpg">
          <a href="/kermis/corrida">Vrijdag: Corrida</a>
        </KermisCard>

        <KermisCard accent="var(--kermis-sunday-accent)" imgUrl="/images/kermis-zondag.jpg">
          <a href="/kermis/zondag">Zondag: Terrasdag</a>
        </KermisCard>

        <KermisCard accent="var(--kermis-monday-accent)" imgUrl="/images/kermis-maandag.jpg"    >
          <a href="/kermis/maandag">Maandag: Petanque & Darts</a>
        </KermisCard>

        <KermisCard accent="var(--kermis-tuesday-accent)" imgUrl="/images/kermis-dinsdag.jpg">
          <a href="/kermis/dinsdag">Dinsdag: Terras & optredens</a>
        </KermisCard>
      </div>
*/}
    </KermisLayout>
  );
}
