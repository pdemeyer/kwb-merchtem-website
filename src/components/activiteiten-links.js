import * as React from "react";
import { Typography } from "@material-tailwind/react";

import ActiviteitLink from "./activiteit-link";
import VerticalCard3 from "./cards/vertical-card-3";

const ActiviteitenLinks = ({
  activiteiten,
  titel,
  showTitle,
  imgUrl,
  buttonUrl,
}) => {
  return (
    <VerticalCard3
      imgUrl={imgUrl}
      buttonText={`Alle ${titel}`}
      buttonUrl={buttonUrl}
    >
      {showTitle && <Typography variant="h3"> {titel} </Typography>}
      {activiteiten.length === 0 ? (
        <Typography>
          Er zijn momenteel geen {titel.toLowerCase()} beschikbaar.
        </Typography>
      ) : (
        <section>
          <ul className="mt-2 space-y-1">
            {activiteiten.map(({ node }) => (
              <li key={node.id} className="leading-snug">
                <ActiviteitLink
                  slug={node.frontmatter.slug}
                  title={node.frontmatter.title}
                  date={node.frontmatter.date}
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </VerticalCard3>
  );
};

export default ActiviteitenLinks;
