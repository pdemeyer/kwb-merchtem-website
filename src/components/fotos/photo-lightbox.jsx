import * as React from "react";

const PhotoLightbox = ({ pictures, activeIndex, setActiveIndex, onClose }) => {
  const dialogRef = React.useRef(null);
  const closeButtonRef = React.useRef(null);
  const touchStartX = React.useRef(null);
  const picture = pictures[activeIndex];

  const showPrevious = React.useCallback(() => {
    setActiveIndex((index) => (index - 1 + pictures.length) % pictures.length);
  }, [pictures.length, setActiveIndex]);

  const showNext = React.useCallback(() => {
    setActiveIndex((index) => (index + 1) % pictures.length);
  }, [pictures.length, setActiveIndex]);

  React.useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        showPrevious();
      } else if (event.key === "ArrowRight") {
        showNext();
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusableElements = dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose, showNext, showPrevious]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const distance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(distance) > 50) {
      if (distance > 0) showPrevious();
      else showNext();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 text-white sm:p-6"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Foto ${activeIndex + 1} van ${pictures.length}`}
        tabIndex={-1}
        className="relative flex h-full w-full max-w-7xl flex-col items-center justify-center outline-none"
        onClick={(event) => event.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Foto sluiten"
          className="absolute right-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-black/60 text-3xl leading-none text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          &times;
        </button>

        {pictures.length > 1 && (
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Vorige foto"
            className="absolute left-0 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-3xl leading-none text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-2 sm:h-14 sm:w-14"
          >
            &lsaquo;
          </button>
        )}

        {picture?.url ? (
          <img
            src={picture.url}
            alt={`Foto ${activeIndex + 1} van ${pictures.length}`}
            className="max-h-[calc(100dvh-7rem)] max-w-full select-none object-contain sm:max-h-[calc(100dvh-8rem)]"
            draggable="false"
          />
        ) : (
          <p role="status">Deze foto kan niet worden weergegeven.</p>
        )}

        {pictures.length > 1 && (
          <button
            type="button"
            onClick={showNext}
            aria-label="Volgende foto"
            className="absolute right-0 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-3xl leading-none text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-2 sm:h-14 sm:w-14"
          >
            &rsaquo;
          </button>
        )}

        <p className="absolute bottom-1 left-0 right-0 text-center text-sm text-white sm:bottom-2">
          {activeIndex + 1} / {pictures.length}
        </p>
      </div>
    </div>
  );
};

export default PhotoLightbox;
