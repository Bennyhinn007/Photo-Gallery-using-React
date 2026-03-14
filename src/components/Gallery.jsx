import { useState, useReducer, useCallback, useMemo } from "react";
import { useFetchPhotos } from "../hooks/useFetchPhotos";
import PhotoCard from "./PhotoCard";
import PhotoModal from "./PhotoModal";

const favoritesReducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE_FAVORITE":
      if (state.includes(action.payload)) {
        return state.filter((id) => id !== action.payload);
      } else {
        return [...state, action.payload];
      }
    case "LOAD_FAVORITES":
      return action.payload;
    default:
      return state;
  }
};

export default function Gallery() {
  const { photos, loading, error, retry } = useFetchPhotos();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [viewMode, setViewMode] = useState("all"); // 'all' or 'favorites'

  // Initialize favorites from localStorage
  const [favorites, dispatch] = useReducer(favoritesReducer, [], (initial) => {
    const stored = localStorage.getItem("favorites");
    return stored ? JSON.parse(stored) : [];
  });

  // Persist favorites to localStorage whenever they change
  const handleToggleFavorite = useCallback((photoId) => {
    dispatch({ type: "TOGGLE_FAVORITE", payload: photoId });
  }, []);

  // Update localStorage whenever favorites change
  useMemo(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Handle search query change with useCallback
  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value);
  }, []);

  // Filter photos by author name with useMemo
  const filteredPhotos = useMemo(() => {
    let result =
      viewMode === "favorites"
        ? photos.filter((photo) => favorites.includes(photo.id))
        : photos;

    if (!searchQuery.trim()) {
      return result;
    }
    return result.filter((photo) =>
      photo.author.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [photos, searchQuery, viewMode, favorites]);

  const getSelectedPhotoData = useCallback(() => {
    return photos.find((p) => p.id === selectedPhoto);
  }, [photos, selectedPhoto]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center bg-white p-8 rounded-lg shadow-lg max-w-md">
          <h1 className="text-3xl font-bold text-red-600 mb-3">
            ⚠️ Error Loading Photos
          </h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={retry}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Title and View Toggle */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">
                📸 Photo Gallery
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                {viewMode === "favorites"
                  ? `${filteredPhotos.length} favorite photo${filteredPhotos.length !== 1 ? "s" : ""}`
                  : `${filteredPhotos.length} of ${photos.length} photos`}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode("all")}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  viewMode === "all"
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                All Photos
              </button>
              <button
                onClick={() => setViewMode("favorites")}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 ${
                  viewMode === "favorites"
                    ? "bg-red-600 text-white shadow-md"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                ❤️ Favorites ({favorites.length})
              </button>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative">
            <input
              type="text"
              placeholder="🔍 Search by author name..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 text-xl"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="flex items-center justify-center min-h-96">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-gray-200 border-t-blue-500 mb-4"></div>
              <p className="text-lg text-gray-600 font-medium">
                Loading photos...
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Fetching from Picsum Photos API
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Grid */}
            {filteredPhotos.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredPhotos.map((photo) => (
                  <PhotoCard
                    key={photo.id}
                    photo={photo}
                    isFavorite={favorites.includes(photo.id)}
                    onFavoriteToggle={handleToggleFavorite}
                    onCardClick={() => setSelectedPhoto(photo.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-2xl font-semibold text-gray-400 mb-2">
                  {viewMode === "favorites" && favorites.length === 0
                    ? "💔 No favorites yet"
                    : searchQuery
                      ? `🔍 No photos found for "${searchQuery}"`
                      : "📭 No photos available"}
                </p>
                <p className="text-gray-500">
                  {viewMode === "favorites" && favorites.length === 0
                    ? "Add some photos to your favorites to see them here"
                    : searchQuery
                      ? "Try searching for a different author name"
                      : ""}
                </p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Photo Modal */}
      <PhotoModal
        photo={getSelectedPhotoData()}
        isOpen={selectedPhoto !== null}
        onClose={() => setSelectedPhoto(null)}
        isFavorite={selectedPhoto !== null && favorites.includes(selectedPhoto)}
        onToggleFavorite={handleToggleFavorite}
      />
    </div>
  );
}
