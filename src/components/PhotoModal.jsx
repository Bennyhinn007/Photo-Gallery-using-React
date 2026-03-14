import { useEffect } from "react";

export default function PhotoModal({
  photo,
  isOpen,
  onClose,
  isFavorite,
  onToggleFavorite,
}) {
  // Close modal on ESC key
  useEffect(() => {
    if (!isOpen) return;

    const handleEsc = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || !photo) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleDownload = async () => {
    try {
      const response = await fetch(photo.download_url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `photo-${photo.id}.jpg`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error("Download failed:", err);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-lg shadow-2xl max-w-3xl w-full max-h-90vh overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="sticky top-0 right-0 float-right m-4 text-gray-500 hover:text-gray-700 text-2xl font-bold z-10 bg-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors"
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Image */}
        <div className="w-full bg-gray-200">
          <img
            src={photo.download_url}
            alt={photo.author}
            className="w-full h-auto"
          />
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Author */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {photo.author}
          </h2>

          {/* Photo Details */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              Photo Details
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">
                  Photo ID
                </p>
                <p className="text-lg font-mono text-gray-900">{photo.id}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">
                  Dimensions
                </p>
                <p className="text-lg font-mono text-gray-900">
                  {photo.width} × {photo.height}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">
                  Resolution
                </p>
                <p className="text-lg font-mono text-gray-900">
                  {((photo.width * photo.height) / 1000000).toFixed(2)} MP
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">
                  Source URL
                </p>
                <a
                  href={photo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-mono text-blue-600 hover:text-blue-800 truncate"
                >
                  View Original
                </a>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => onToggleFavorite(photo.id)}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center gap-2 ${
                isFavorite
                  ? "bg-red-100 text-red-700 hover:bg-red-200"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              <span className="text-2xl">{isFavorite ? "❤️" : "🤍"}</span>
              {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
            </button>
            <button
              onClick={handleDownload}
              className="flex-1 py-3 px-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <span>⬇️</span>
              Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
