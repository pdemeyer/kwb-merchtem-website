import React from "react";
import FooterWithLogo from '../footer-with-logo'

import hoofdLogo from "../../images/KWB_Raak_rood_geel.png";

import "../../themes/kermis-theme.css"; // kermis thema

import { useKermisTheme } from "../../themes/kermis";

import { Typography } from '@material-tailwind/react';

import TopNavbar from '../TopNavBar';

export default function KermisLayout({ day, children }) {
  const theme = useKermisTheme(day);

  return (
    <div className="kermis-theme"
      style={{
        background: theme.bg,
        color: "var(--theme-text)",
      }}
    >
      <TopNavbar />
      
            <div className="w-full bg-theme-header-bg text-theme-header-text py-6 flex justify-center items-center">
              <figure>
                  <img src={hoofdLogo} alt="kwb Merchtem" className="h-24 w-auto" />
                <Typography variant="lead" className="text-theme-header-text">KWB Merchtem Kermis</Typography>
              </figure>
            </div> 
            {/*}
      <header
        className="py-6 shadow-md"
        style={{ background: "var(--theme-header-bg)" }}
      >
        <h1 className="text-center text-3xl font-bold">
          KWB Kermisweekend
        </h1>
      </header>
      */}

      <main className="max-w-4xl mx-auto p-6">{children}</main>
      
      <FooterWithLogo />
    </div>
  );
}
