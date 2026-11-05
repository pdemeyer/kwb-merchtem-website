import * as React from "react";
import { Link } from "gatsby";
import formatAlbumDate from "./format-album-date";

const AlbumCard = ({ album, to }) => {
  const [imageFailed, setImageFailed] = React.useState(false);

  return (
    <Link
      to={to}
      className="block overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-link"
      aria-label={`Bekijk fotoalbum ${album.activity}, ${formatAlbumDate(
        album.year,
        album.month
      )}`}
    >
      <article>
        <div className="aspect-[4/3] overflow-hidden bg-gray-200">
          {album.firstPictureUrl && !imageFailed ? (
            <img
              src={album.firstPictureUrl}
              alt={`Eerste foto van ${album.activity}`}
              loading="lazy"
              className="h-full w-full object-cover"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div
              className="flex h-full items-center justify-center text-sm text-gray-600"
              role="img"
              aria-label={`Geen voorbeeldfoto beschikbaar voor ${album.activity}`}
            >
              Geen voorbeeldfoto beschikbaar
            </div>
          )}
        </div>
        <div className="p-5">
          <h2 className="text-xl font-semibold text-theme-heading">
            {album.activity}
          </h2>
          <p className="mt-1 text-theme-text">
            {formatAlbumDate(album.year, album.month)}
          </p>
          <p className="mt-3 text-sm text-gray-600">
            {album.count} {album.count === 1 ? "foto" : "foto's"}
          </p>
        </div>
      </article>
    </Link>
  );
};

export default AlbumCard;
