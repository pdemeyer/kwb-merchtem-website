import * as React from "react";
import { Link } from "gatsby";
import Layout from "../../components/cards/layout";
import Seo from "../../components/seo";
import formatAlbumDate from "../../components/fotos/format-album-date";
import PhotoCard from "../../components/fotos/photo-card";
import PhotoLightbox from "../../components/fotos/photo-lightbox";

const ALBUM_API_URL =
  "https://kwb-foto-api-eagjgkbrhzc2fefe.westeurope-01.azurewebsites.net/api/album";

const isPicture = (picture) =>
  picture &&
  typeof picture.name === "string" &&
  typeof picture.url === "string";

const AlbumPage = ({ location }) => {
  const [album, setAlbum] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");
  const [retryCount, setRetryCount] = React.useState(0);
  const [activePhotoIndex, setActivePhotoIndex] = React.useState(null);
  const search = location?.search || "";
  const closeLightbox = React.useCallback(() => setActivePhotoIndex(null), []);

  React.useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams(search);
    const year = params.get("year");
    const month = params.get("month");
    const activity = params.get("activity");

    const loadAlbum = async () => {
      setLoading(true);
      setError("");

      if (!year || !month || !activity) {
        setError("De gegevens van dit fotoalbum ontbreken in de link.");
        setLoading(false);
        return;
      }

      const apiUrl = new URL(ALBUM_API_URL);
      apiUrl.searchParams.set("year", year);
      apiUrl.searchParams.set("month", month);
      apiUrl.searchParams.set("album", activity);

      try {
        const response = await fetch(apiUrl.toString(), {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `De foto's konden niet worden geladen (${response.status}).`
          );
        }

        const data = await response.json();
        if (
          !data ||
          typeof data.activity !== "string" ||
          typeof data.year !== "string" ||
          typeof data.month !== "string" ||
          !Array.isArray(data.pictures) ||
          !data.pictures.every(isPicture)
        ) {
          throw new Error("De fotoalbum-API gaf een onverwacht antwoord.");
        }

        setAlbum(data);
      } catch (loadError) {
        if (loadError.name !== "AbortError") {
          setError(
            loadError instanceof TypeError
              ? "De foto's konden niet worden geladen. Controleer je internetverbinding en of de foto-API toegang vanuit deze website toestaat (CORS)."
              : loadError.message || "De foto's konden niet worden geladen."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadAlbum();
    return () => controller.abort();
  }, [search, retryCount]);

  const title = album?.activity || "Fotoalbum";

  return (
    <Layout showLogo="1" pageTitle={title}>
      <section className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          to="/fotos/"
          className="text-theme-link hover:text-theme-link-hover"
        >
          &larr; Alle fotoalbums
        </Link>

        {album && (
          <header className="mb-8 mt-6 text-center">
            <h1 className="text-3xl font-bold text-theme-heading">
              {album.activity}
            </h1>
            <p className="mt-2 text-theme-text">
              {formatAlbumDate(album.year, album.month)} ·{" "}
              {album.pictures.length}{" "}
              {album.pictures.length === 1 ? "foto" : "foto's"}
            </p>
          </header>
        )}

        {loading && (
          <p className="py-12 text-center text-theme-text" role="status">
            Foto's laden...
          </p>
        )}

        {!loading && error && (
          <div className="py-8 text-center" role="alert">
            <p className="text-theme-text">{error}</p>
            <button
              type="button"
              className="mt-4 rounded-md bg-theme-contrast-bg px-4 py-2 font-medium text-theme-contrast-text hover:opacity-90"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Opnieuw proberen
            </button>
          </div>
        )}

        {!loading && !error && album?.pictures.length === 0 && (
          <p className="py-12 text-center text-theme-text">
            Dit album bevat nog geen foto's.
          </p>
        )}

        {!loading && !error && album?.pictures.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {album.pictures.map((picture, index) => (
              <PhotoCard
                key={picture.url}
                picture={picture}
                index={index}
                onClick={() => setActivePhotoIndex(index)}
              />
            ))}
          </div>
        )}
      </section>
      {activePhotoIndex !== null && album?.pictures[activePhotoIndex] && (
        <PhotoLightbox
          pictures={album.pictures}
          activeIndex={activePhotoIndex}
          setActiveIndex={setActivePhotoIndex}
          onClose={closeLightbox}
        />
      )}
    </Layout>
  );
};

export const Head = ({ location }) => {
  const params = new URLSearchParams(location?.search || "");
  const activity = params.get("activity");

  return <Seo title={activity ? `Fotoalbum ${activity}` : "Fotoalbum"} />;
};

export default AlbumPage;
