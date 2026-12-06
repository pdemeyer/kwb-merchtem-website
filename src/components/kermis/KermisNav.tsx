import * as React from 'react'
import { Link } from "gatsby";


export default function KermisNav() {
  return (
    <nav className="flex gap-4 justify-center my-6">
      <Link to="/kermis/vrijdag">Vrijdag</Link>
      <Link to="/kermis/zondag">Zondag</Link>
      <Link to="/kermis/maandag">Maandag</Link>
      <Link to="/kermis/dinsdag">Dinsdag</Link>
    </nav>
  );
}
