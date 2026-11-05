import * as React from "react";
import Layout from "../../components/cards/layout";
import Seo from "../../components/seo";
import AlbumCard from "../../components/fotos/album-card";

const ALBUMS_API_URL =
  "https://kwb-foto-api-eagjgkbrhzc2fefe.westeurope-01.azurewebsites.net/api/albums";

const isAlbum = (album) =>
  album &&
  typeof album.id === "string" &&
  typeof album.year === "string" &&
  typeof album.month === "string" &&
  typeof album.activity === "string" &&
  typeof album.count === "number" &&
  (typeof album.firstPictureUrl === "string" || album.firstPictureUrl === null);

const FotosPage = () => {
  const [albums, setAlbums] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");
  const [retryCount, setRetryCount] = React.useState(0);

  React.useEffect(() => {
    const controller = new AbortController();

    const loadAlbums = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(ALBUMS_API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `De fotoalbums konden niet worden geladen (${response.status}).`
          );
        }

        const data = await response.json();
        if (!Array.isArray(data) || !data.every(isAlbum)) {
          throw new Error("De fotoalbum-API gaf een onverwacht antwoord.");
        }

        setAlbums(data);
      } catch (loadError) {
        if (loadError.name !== "AbortError") {
          setError(
            loadError instanceof TypeError
              ? "De fotoalbums konden niet worden geladen. Controleer je internetverbinding en of de foto-API toegang vanuit deze website toestaat (CORS)."
              : loadError.message || "De fotoalbums konden niet worden geladen."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadAlbums();
    return () => controller.abort();
  }, [retryCount]);

  return (
    <Layout showLogo="1" pageTitle="Fotoalbums">
      <section className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-theme-heading">Fotoalbums</h1>
          <p className="mt-2 text-theme-text">
            Herbeleef onze activiteiten in beeld.
          </p>
        </div>

        {loading && (
          <p className="py-12 text-center text-theme-text" role="status">
            Fotoalbums laden...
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

        {!loading && !error && albums.length === 0 && (
          <p className="py-12 text-center text-theme-text">
            Er zijn momenteel geen fotoalbums beschikbaar.
          </p>
        )}

        {!loading && !error && albums.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {albums.map((album) => {
              const params = new URLSearchParams({
                year: album.year,
                month: album.month,
                activity: album.activity,
              });

              return (
                <AlbumCard
                  key={album.id}
                  album={album}
                  to={`/fotos/album/?${params.toString()}`}
                />
              );
            })}
          </div>
        )}
      </section>
    </Layout>
  );
};

export const Head = () => <Seo title="Fotoalbums" />;

export default FotosPage;
