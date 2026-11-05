import * as React from "react";

const PhotoCard = ({ picture, index, onClick }) => {
  const [imageFailed, setImageFailed] = React.useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Vergroot foto ${index + 1}`}
      className="block w-full overflow-hidden rounded-xl bg-gray-100 shadow-md transition-shadow hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-link"
    >
      <div className="flex aspect-[4/3] items-center justify-center overflow-hidden">
        {picture.url && !imageFailed ? (
          <img
            src={picture.url}
            alt={`Foto ${index + 1}`}
            loading="lazy"
            className="h-full w-full object-cover"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <p
            className="px-4 text-center text-sm text-gray-600"
            role="img"
            aria-label={`Foto ${index + 1} kon niet worden geladen`}
          >
            Foto niet beschikbaar
          </p>
        )}
      </div>
    </button>
  );
};

export default PhotoCard;
