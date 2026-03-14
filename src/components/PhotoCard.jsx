export default function PhotoCard({
  photo,
  isFavorite,
  onFavoriteToggle,
  onCardClick,
}) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer h-full flex flex-col">
      {/* Photo Image */}
      <div
        className="relative w-full h-48 bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden group"
        onClick={onCardClick}
      >
        <img
          src={photo.download_url}
          alt={photo.author}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-colors duration-300 flex items-center justify-center">
          <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg font-semibold">
            View Full Size
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex-1 mb-3">
          <p className="text-sm text-gray-600 font-medium mb-1">
            {photo.author}
          </p>
          <p className="text-xs text-gray-500">
            {photo.width} × {photo.height} ·{" "}
            {((photo.width * photo.height) / 1000000).toFixed(1)} MP
          </p>
        </div>

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onFavoriteToggle(photo.id);
          }}
          className={`w-full py-2 px-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 text-sm ${
            isFavorite
              ? "bg-red-100 text-red-700 hover:bg-red-200"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <span className="text-lg">{isFavorite ? "❤️" : "🤍"}</span>
          <span>{isFavorite ? "Favorited" : "Favorite"}</span>
        </button>
      </div>
    </div>
  );
}
