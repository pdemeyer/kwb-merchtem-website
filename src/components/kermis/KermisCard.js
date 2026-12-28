import * as React from 'react'

//import { GatsbyImage, getImage } from "gatsby-plugin-image"

export default function KermisCard({ accent, children, imgUrl }) {
  //const image = getImage(imgUrl);
  return (
    <div
      className="p-6 rounded-xl shadow-md bg-white"
      style={{ borderTop: `4px solid ${accent}` }}
    >
      <div className="relative h-64 rounded-t-lg rounded-b-none overflow-hidden">
          {/*
            <img src={imgUrl} alt="card-image" className="h-full w-full object-cover" />
          */}
          {/*
          <GatsbyImage image={image} alt="card-image" />
          */}
      </div>
      {children}
    </div>
  );
}
