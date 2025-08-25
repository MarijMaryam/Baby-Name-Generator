import React from 'react';
import { X, Users, Shuffle, Copy, CheckCircle } from 'lucide-react';
import { GeneratedName } from '../types';
import { useTheme } from '../hooks/useTheme';

interface SimilarNamesModalProps {
  isOpen: boolean;
  onClose: () => void;
  names: GeneratedName[];
  isLoading: boolean;
  error: string | null;
  originalName: string;
  type: 'similar' | 'sibling';
}

export const SimilarNamesModal: React.FC<SimilarNamesModalProps> = ({
  isOpen,
  onClose,
  names,
  isLoading,
  error,
  originalName,
  type
}) => {
  const [copiedItems, setCopiedItems] = React.useState<Set<number>>(new Set());
  const { isDark } = useTheme();

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedItems(prev => new Set([...prev, index]));
      setTimeout(() => {
        setCopiedItems(prev => {
          const newSet = new Set(prev);
          newSet.delete(index);
          return newSet;
        });
      }, 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  if (!isOpen) return null;

  const title = type === 'similar' ? 'Similar Names' : 'Sibling Names';
  const icon = type === 'similar' ? <Shuffle className="w-5 h-5" /> : <Users className="w-5 h-5" />;
  const description = type === 'similar' 
    ? `Names similar in style, origin, or meaning to "${originalName}"`
    : `Perfect sibling names that complement "${originalName}"`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className={`rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-dark-800' : 'bg-white'
      }`}>
        {/* Header */}
        <div className={`flex items-center justify-between p-4 sm:p-6 border-b transition-colors duration-300 ${
          isDark 
            ? 'border-dark-700 bg-gradient-to-r from-pink-900 to-blue-900' 
            : 'border-pink-200 bg-gradient-to-r from-pink-50 to-blue-50'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${
              type === 'similar' 
                ? isDark ? 'bg-pink-800 text-pink-300' : 'bg-pink-100 text-pink-600'
                : isDark ? 'bg-blue-800 text-blue-300' : 'bg-blue-100 text-blue-600'
            }`}>
              {icon}
            </div>
            <div>
              <h2 className={`text-xl font-bold transition-colors duration-300 ${
                isDark ? 'text-dark-100' : 'text-gray-800'
              }`}>{title}</h2>
              <p className={`text-sm transition-colors duration-300 ${
                isDark ? 'text-dark-300' : 'text-gray-600'
              }`}>{description}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${
              isDark ? 'hover:bg-dark-700 text-dark-400' : 'hover:bg-gray-100 text-gray-500'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto max-h-[60vh]">
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-12 h-12 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin mb-4"></div>
              <p className={`transition-colors duration-300 ${isDark ? 'text-dark-300' : 'text-gray-600'}`}>
                Finding {type === 'similar' ? 'similar' : 'sibling'} names...
              </p>
            </div>
          )}

          {error && (
            <div className="text-center py-12">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                isDark ? 'bg-red-900' : 'bg-red-100'
              }`}>
                <span className="text-2xl">😔</span>
              </div>
              <h3 className={`text-lg font-semibold mb-2 transition-colors duration-300 ${
                isDark ? 'text-dark-100' : 'text-gray-800'
              }`}>Something went wrong</h3>
              <p className={`transition-colors duration-300 ${isDark ? 'text-dark-300' : 'text-gray-600'}`}>
                {error}
              </p>
            </div>
          )}

          {!isLoading && !error && names.length === 0 && (
            <div className="text-center py-12">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                isDark ? 'bg-dark-700' : 'bg-gray-100'
              }`}>
                <span className="text-2xl">🤔</span>
              </div>
              <h3 className={`text-lg font-semibold mb-2 transition-colors duration-300 ${
                isDark ? 'text-dark-100' : 'text-gray-800'
              }`}>No names found</h3>
              <p className={`transition-colors duration-300 ${isDark ? 'text-dark-300' : 'text-gray-600'}`}>
                We couldn't find any {type === 'similar' ? 'similar' : 'sibling'} names at the moment.
              </p>
            </div>
          )}

          {!isLoading && !error && names.length > 0 && (
            <div className="grid gap-3">
              {names.map((nameObj, index) => (
                <div
                  key={index}
                  className={`group rounded-lg p-4 border transition-all duration-200 ${
                    isDark 
                      ? 'bg-gradient-to-r from-dark-700 to-dark-600 border-dark-600 hover:border-dark-500' 
                      : 'bg-gradient-to-r from-pink-50 to-blue-50 border-pink-100 hover:border-blue-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-xs ${
                          type === 'similar' 
                            ? 'bg-gradient-to-br from-pink-500 to-blue-600' 
                            : 'bg-gradient-to-br from-blue-500 to-pink-600'
                        }`}>
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className={`text-lg font-bold truncate transition-colors duration-300 ${
                            isDark ? 'text-dark-100' : 'text-gray-800'
                          }`}>
                            {nameObj.name}
                          </h3>
                          {nameObj.origin && (
                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                              isDark ? 'text-pink-300 bg-pink-900' : 'text-pink-600 bg-pink-100'
                            }`}>
                              {nameObj.origin}
                            </span>
                          )}
                        </div>
                      </div>
                      <p className={`text-sm leading-relaxed pl-8 break-words transition-colors duration-300 ${
                        isDark ? 'text-dark-300' : 'text-gray-600'
                      }`}>
                        {nameObj.meaning}
                      </p>
                    </div>
                    
                    <button
                      onClick={() => copyToClipboard(`${nameObj.name} - ${nameObj.meaning}${nameObj.origin ? ` (Origin: ${nameObj.origin})` : ''}`, index)}
                      className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200 hover:scale-110 flex-shrink-0 ${
                        copiedItems.has(index)
                          ? 'bg-green-100 text-green-600 border border-green-200'
                          : isDark
                            ? 'bg-dark-600 hover:bg-dark-500 text-dark-300 hover:text-dark-100 border border-dark-500 opacity-0 group-hover:opacity-100'
                            : 'bg-white hover:bg-pink-100 text-gray-500 hover:text-pink-700 border border-pink-200 opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {copiedItems.has(index) ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};