import React from 'react';
import { X, Heart, Copy, CheckCircle, Trash2 } from 'lucide-react';
import { GeneratedName } from '../types';
import { useFavorites } from '../hooks/useFavorites';
import { useTheme } from '../hooks/useTheme';

interface FavoritesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FavoritesModal: React.FC<FavoritesModalProps> = ({
  isOpen,
  onClose
}) => {
  const { getFavoritesList, removeFromFavorites, clearAllFavorites } = useFavorites();
  const [copiedItems, setCopiedItems] = React.useState<Set<string>>(new Set());
  const [copiedAll, setCopiedAll] = React.useState(false);
  const { isDark } = useTheme();

  // Get fresh favorites list each time the modal opens or favorites change
  const [favorites, setFavorites] = React.useState<GeneratedName[]>([]);

  React.useEffect(() => {
    if (isOpen) {
      const currentFavorites = getFavoritesList();
      console.log('Modal opened, loading favorites:', currentFavorites);
      setFavorites(currentFavorites);
    }
  }, [isOpen, getFavoritesList]);

  // Also update when the modal is open and favorites might change
  React.useEffect(() => {
    if (isOpen) {
      const currentFavorites = getFavoritesList();
      setFavorites(currentFavorites);
    }
  }, [isOpen, getFavoritesList]);

  const copyToClipboard = async (text: string, nameKey?: string) => {
    try {
      await navigator.clipboard.writeText(text);
      if (nameKey) {
        setCopiedItems(prev => new Set([...prev, nameKey]));
        setTimeout(() => {
          setCopiedItems(prev => {
            const newSet = new Set(prev);
            newSet.delete(nameKey);
            return newSet;
          });
        }, 2000);
      } else {
        setCopiedAll(true);
        setTimeout(() => setCopiedAll(false), 2000);
      }
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const copyAllFavorites = () => {
    const allFavoritesText = favorites
      .map(name => `${name.name} - ${name.meaning}${name.origin ? ` (Origin: ${name.origin})` : ''}`)
      .join('\n');
    copyToClipboard(allFavoritesText);
  };

  const handleRemoveFromFavorites = (nameKey: string) => {
    console.log('Removing favorite from modal:', nameKey);
    removeFromFavorites(nameKey);
    // Update local state immediately
    setFavorites(prev => prev.filter(name => name.name !== nameKey));
  };

  const handleClearAllFavorites = () => {
    console.log('Clearing all favorites from modal');
    clearAllFavorites();
    // Update local state immediately
    setFavorites([]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className={`rounded-xl shadow-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-dark-800' : 'bg-white'
      }`}>
        {/* Header */}
        <div className={`flex items-center justify-between p-4 sm:p-6 border-b transition-colors duration-300 ${
          isDark 
            ? 'border-dark-700 bg-gradient-to-r from-pink-900 to-blue-900' 
            : 'border-pink-200 bg-gradient-to-r from-pink-50 to-blue-50'
        }`}>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-pink-500 to-blue-600 rounded-lg">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className={`text-2xl font-bold transition-colors duration-300 ${
                isDark ? 'text-dark-100' : 'text-gray-800'
              }`}>Favorite Names</h2>
              <p className={`text-sm transition-colors duration-300 ${
                isDark ? 'text-dark-300' : 'text-gray-600'
              }`}>
                {favorites.length} name{favorites.length !== 1 ? 's' : ''} saved
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${
              isDark ? 'hover:bg-dark-700 text-dark-400' : 'hover:bg-gray-100 text-gray-500'
            }`}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto max-h-[60vh]">
          {favorites.length === 0 ? (
            <div className="text-center py-12">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                isDark ? 'bg-dark-700' : 'bg-pink-100'
              }`}>
                <Heart className={`w-8 h-8 ${isDark ? 'text-dark-400' : 'text-pink-400'}`} />
              </div>
              <h3 className={`text-lg font-semibold mb-2 transition-colors duration-300 ${
                isDark ? 'text-dark-100' : 'text-gray-800'
              }`}>No favorites yet</h3>
              <p className={`transition-colors duration-300 ${isDark ? 'text-dark-300' : 'text-gray-600'}`}>
                Start adding names to your favorites by clicking the heart icon!
              </p>
            </div>
          ) : (
            <>
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mb-6">
                <button
                  onClick={copyAllFavorites}
                  className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    copiedAll
                      ? 'bg-green-100 text-green-700 border border-green-200'
                      : isDark
                        ? 'bg-blue-800 hover:bg-blue-700 text-blue-200 border border-blue-600'
                        : 'bg-blue-100 hover:bg-blue-200 text-blue-700 border border-blue-200'
                  }`}
                >
                  {copiedAll ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Copied All!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy All Favorites
                    </>
                  )}
                </button>
                <button
                  onClick={handleClearAllFavorites}
                  className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 border ${
                    isDark
                      ? 'bg-red-800 hover:bg-red-700 text-red-200 border-red-600'
                      : 'bg-red-100 hover:bg-red-200 text-red-700 border-red-200'
                  }`}
                >
                  <Trash2 className="w-4 h-4" />
                  Clear All
                </button>
              </div>

              {/* Favorites List */}
              <div className="grid gap-4">
                {favorites.map((nameObj) => (
                  <div
                    key={nameObj.name}
                    className={`group rounded-lg p-4 border transition-all duration-200 ${
                      isDark 
                        ? 'bg-gradient-to-r from-dark-700 to-dark-600 border-dark-600 hover:border-dark-500' 
                        : 'bg-gradient-to-r from-pink-50 to-blue-50 border-pink-100 hover:border-blue-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className={`text-xl font-bold transition-colors duration-300 ${
                            isDark ? 'text-dark-100' : 'text-gray-800'
                          }`}>
                            {nameObj.name}
                          </h3>
                          {nameObj.origin && (
                            <span className={`text-sm px-2 py-1 rounded-full font-medium ${
                              isDark ? 'text-pink-300 bg-pink-900' : 'text-pink-600 bg-pink-100'
                            }`}>
                              {nameObj.origin}
                            </span>
                          )}
                        </div>
                        <p className={`leading-relaxed break-words transition-colors duration-300 ${
                          isDark ? 'text-dark-300' : 'text-gray-700'
                        }`}>
                          {nameObj.meaning}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                          onClick={() => copyToClipboard(`${nameObj.name} - ${nameObj.meaning}${nameObj.origin ? ` (Origin: ${nameObj.origin})` : ''}`, nameObj.name)}
                          className={`p-2 rounded-lg transition-all duration-200 hover:scale-110 ${
                            copiedItems.has(nameObj.name)
                              ? 'bg-green-100 text-green-600 border border-green-200'
                              : isDark
                                ? 'bg-dark-600 hover:bg-dark-500 text-dark-300 hover:text-dark-100 border border-dark-500'
                                : 'bg-white hover:bg-blue-100 text-gray-500 hover:text-blue-700 border border-blue-200'
                          }`}
                        >
                          {copiedItems.has(nameObj.name) ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          onClick={() => handleRemoveFromFavorites(nameObj.name)}
                          className={`p-2 rounded-lg transition-all duration-200 hover:scale-110 border ${
                            isDark
                              ? 'bg-red-800 hover:bg-red-700 text-red-300 hover:text-red-200 border-red-600'
                              : 'bg-white hover:bg-red-50 text-red-500 hover:text-red-600 border-red-200'
                          }`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};