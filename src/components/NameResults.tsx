import React from 'react';
import { Copy, CheckCircle, Heart, Sparkles, RefreshCw, Users, Shuffle, Info, Star } from 'lucide-react';
import { GeneratedName } from '../types';
import { useFavorites } from '../hooks/useFavorites';
import { useTheme } from '../hooks/useTheme';

interface NameResultsProps {
  names: GeneratedName[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  onFindSimilar?: (name: string, type: 'similar' | 'sibling') => void;
  onShowDetails?: (name: string) => void;
}

export const NameResults: React.FC<NameResultsProps> = ({
  names,
  isLoading,
  error,
  onRetry,
  onFindSimilar,
  onShowDetails
}) => {
  const [copiedItems, setCopiedItems] = React.useState<Set<number>>(new Set());
  const [copiedAll, setCopiedAll] = React.useState(false);
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const { isDark } = useTheme();

  const copyToClipboard = async (text: string, index?: number) => {
    try {
      await navigator.clipboard.writeText(text);
      if (index !== undefined) {
        setCopiedItems(prev => new Set([...prev, index]));
        setTimeout(() => {
          setCopiedItems(prev => {
            const newSet = new Set(prev);
            newSet.delete(index);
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

  const copyAllNames = () => {
    const allNamesText = names
      .map(name => `${name.name} - ${name.meaning}${name.origin ? ` (Origin: ${name.origin})` : ''}`)
      .join('\n');
    copyToClipboard(allNamesText);
  };

  const handleFavoriteToggle = (nameObj: GeneratedName) => {
    if (isFavorite(nameObj.name)) {
      removeFromFavorites(nameObj.name);
    } else {
      addToFavorites(nameObj);
    }
  };

  if (isLoading) {
    return (
      <div className={`rounded-2xl shadow-xl border p-6 sm:p-8 transition-colors duration-300 ${
        isDark 
          ? 'bg-dark-800 border-dark-700' 
          : 'bg-white border-pink-100'
      }`}>
        <div className="flex flex-col items-center justify-center py-8 sm:py-12">
          <div className="relative">
            <div className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-pink-500 animate-pulse" />
            </div>
          </div>
          <h3 className={`mt-4 sm:mt-6 text-lg sm:text-xl font-semibold transition-colors duration-300 ${
            isDark ? 'text-dark-100' : 'text-gray-800'
          }`}>
            Generating Beautiful Names
          </h3>
          <p className={`mt-2 text-sm sm:text-base text-center max-w-md transition-colors duration-300 ${
            isDark ? 'text-dark-300' : 'text-gray-600'
          }`}>
            Our AI is carefully selecting meaningful names just for you...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`rounded-2xl shadow-xl border p-6 sm:p-8 transition-colors duration-300 ${
        isDark 
          ? 'bg-dark-800 border-red-800' 
          : 'bg-white border-red-200'
      }`}>
        <div className="flex flex-col items-center justify-center py-8 sm:py-12">
          <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mb-4 sm:mb-6 ${
            isDark ? 'bg-red-900' : 'bg-red-100'
          }`}>
            <span className="text-xl sm:text-2xl">😔</span>
          </div>
          <h3 className={`text-lg sm:text-xl font-semibold mb-2 transition-colors duration-300 ${
            isDark ? 'text-dark-100' : 'text-gray-800'
          }`}>
            Oops! Something went wrong
          </h3>
          <p className={`text-sm sm:text-base text-center max-w-md mb-4 sm:mb-6 transition-colors duration-300 ${
            isDark ? 'text-dark-300' : 'text-gray-600'
          }`}>
            {error}
          </p>
          <button
            onClick={onRetry}
            className="flex items-center gap-1 sm:gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-pink-600 to-blue-600 hover:from-pink-700 hover:to-blue-700 text-white rounded-xl font-medium transition-all duration-200 hover:scale-105 shadow-lg text-sm sm:text-base"
          >
            <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (names.length === 0) {
    return null;
  }

  return (
    <div className={`rounded-2xl shadow-xl border p-4 sm:p-6 transition-colors duration-300 animate-fade-in ${
      isDark 
        ? 'bg-dark-800 border-dark-700' 
        : 'bg-white border-pink-100'
    }`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="p-2 sm:p-3 bg-gradient-to-br from-pink-500 to-blue-600 rounded-xl shadow-lg">
            <Heart className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <h2 className={`text-lg sm:text-2xl font-bold transition-colors duration-300 ${
              isDark ? 'text-dark-100' : 'text-gray-800'
            }`}>Generated Names</h2>
            <p className={`text-sm sm:text-base transition-colors duration-300 ${
              isDark ? 'text-dark-300' : 'text-gray-600'
            }`}>
              {names.length} beautiful name{names.length !== 1 ? 's' : ''} for your little one
            </p>
          </div>
        </div>
        
        <button
          onClick={copyAllNames}
          className={`flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-medium transition-all duration-300 hover:scale-105 text-sm sm:text-base border ${
            copiedAll
              ? 'bg-green-100 text-green-700 border-green-200'
              : isDark
                ? 'bg-dark-700 hover:bg-dark-600 text-dark-200 border-dark-600'
                : 'bg-pink-100 hover:bg-pink-200 text-pink-700 border-pink-200'
          }`}
        >
          {copiedAll ? (
            <>
              <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline">Copy All</span>
            </>
          )}
        </button>
      </div>

      <div className="grid gap-3 sm:gap-4">
        {names.map((nameObj, index) => (
          <div
            key={index}
            className={`group relative rounded-xl p-3 sm:p-5 border transition-all duration-300 hover:shadow-lg animate-slide-up ${
              isDark 
                ? 'bg-gradient-to-r from-dark-700 to-dark-600 border-dark-600 hover:border-dark-500' 
                : 'bg-gradient-to-r from-pink-50 to-blue-50 border-pink-100 hover:border-blue-200'
            }`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start justify-between gap-3 sm:gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-pink-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className={`text-lg sm:text-xl font-bold transition-colors duration-300 truncate ${
                        isDark 
                          ? 'text-dark-100 group-hover:text-pink-300' 
                          : 'text-gray-800 group-hover:text-pink-700'
                      }`}>
                        {nameObj.name}
                      </h3>
                      <button
                        onClick={() => handleFavoriteToggle(nameObj)}
                        className={`p-1 rounded-full transition-all duration-200 hover:scale-110 ${
                          isFavorite(nameObj.name)
                            ? 'text-red-500 hover:text-red-600'
                            : isDark
                              ? 'text-dark-400 hover:text-red-400'
                              : 'text-gray-400 hover:text-red-500'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isFavorite(nameObj.name) ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                    {nameObj.origin && (
                      <span className={`text-xs sm:text-sm px-2 py-1 rounded-full font-medium ${
                        isDark 
                          ? 'text-pink-300 bg-pink-900' 
                          : 'text-pink-600 bg-pink-100'
                      }`}>
                        {nameObj.origin}
                      </span>
                    )}
                  </div>
                </div>
                <p className={`text-sm sm:text-base leading-relaxed pl-8 sm:pl-11 break-words transition-colors duration-300 ${
                  isDark ? 'text-dark-300' : 'text-gray-600'
                }`}>
                  {nameObj.meaning}
                </p>
                
                {/* Action Buttons */}
                <div className="flex items-center gap-2 mt-2 sm:mt-3 pl-8 sm:pl-11">
                  {onShowDetails && (
                    <button
                      onClick={() => onShowDetails(nameObj.name)}
                      className={`flex items-center gap-1 px-2 sm:px-3 py-1 text-xs sm:text-sm rounded-lg transition-all duration-300 border hover:scale-105 ${
                        isDark 
                          ? 'text-blue-300 hover:bg-blue-900 border-blue-700 hover:border-blue-600' 
                          : 'text-blue-600 hover:bg-blue-50 border-blue-200 hover:border-blue-300'
                      }`}
                    >
                      <Info className="w-3 h-3" />
                      <span className="hidden sm:inline">Details</span>
                    </button>
                  )}
                  {onFindSimilar && (
                    <>
                      <button
                        onClick={() => onFindSimilar(nameObj.name, 'similar')}
                        className={`flex items-center gap-1 px-2 sm:px-3 py-1 text-xs sm:text-sm rounded-lg transition-all duration-300 border hover:scale-105 ${
                          isDark 
                            ? 'text-pink-300 hover:bg-pink-900 border-pink-700 hover:border-pink-600' 
                            : 'text-pink-600 hover:bg-pink-50 border-pink-200 hover:border-pink-300'
                        }`}
                      >
                        <Shuffle className="w-3 h-3" />
                        <span className="hidden sm:inline">Similar</span>
                      </button>
                      <button
                        onClick={() => onFindSimilar(nameObj.name, 'sibling')}
                        className={`flex items-center gap-1 px-2 sm:px-3 py-1 text-xs sm:text-sm rounded-lg transition-all duration-300 border hover:scale-105 ${
                          isDark 
                            ? 'text-blue-300 hover:bg-blue-900 border-blue-700 hover:border-blue-600' 
                            : 'text-blue-600 hover:bg-blue-50 border-blue-200 hover:border-blue-300'
                        }`}
                      >
                        <Users className="w-3 h-3" />
                        <span className="hidden sm:inline">Sibling</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
              
              <button
                onClick={() => copyToClipboard(`${nameObj.name} - ${nameObj.meaning}${nameObj.origin ? ` (Origin: ${nameObj.origin})` : ''}`, index)}
                className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl transition-all duration-300 hover:scale-110 flex-shrink-0 border ${
                  copiedItems.has(index)
                    ? 'bg-green-100 text-green-600 border-green-200'
                    : isDark
                      ? 'bg-dark-700 hover:bg-dark-600 text-dark-300 hover:text-dark-100 border-dark-600 opacity-0 group-hover:opacity-100'
                      : 'bg-white hover:bg-pink-100 text-gray-500 hover:text-pink-700 border-pink-200 opacity-0 group-hover:opacity-100'
                }`}
              >
                {copiedItems.has(index) ? (
                  <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                ) : (
                  <Copy className="w-3 h-3 sm:w-4 sm:h-4" />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className={`mt-4 sm:mt-6 p-3 sm:p-4 rounded-xl border transition-colors duration-300 ${
        isDark 
          ? 'bg-gradient-to-r from-pink-900 to-blue-900 border-pink-700' 
          : 'bg-gradient-to-r from-pink-50 to-blue-50 border-pink-100'
      }`}>
        <div className={`flex items-center gap-1 sm:gap-2 mb-1 transition-colors duration-300 ${
          isDark ? 'text-pink-300' : 'text-pink-700'
        }`}>
          <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-sm sm:text-base font-medium">Pro Tip</span>
        </div>
        <p className={`text-xs sm:text-sm transition-colors duration-300 ${
          isDark ? 'text-pink-400' : 'text-pink-600'
        }`}>
          Click the heart to add names to favorites, explore detailed information, or find similar and sibling name suggestions for each name.
        </p>
      </div>
    </div>
  );
};