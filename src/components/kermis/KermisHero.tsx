import * as React from 'react'

export default function KermisHero({ title, accent }) {

  return (
    <div
      className="py-10 text-center rounded-b-3xl"
      style={{
        background: accent,
        color: "var(--theme-heading)",
      }}
    >
      <h1 className="text-4xl font-bold">{title}</h1>
    </div>
  );
}
