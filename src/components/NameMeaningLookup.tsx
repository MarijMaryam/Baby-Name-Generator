import React, { useState } from 'react';
import { Search, Plus, X, BookOpen, Sparkles } from 'lucide-react';
import { geminiApiService } from '../utils/geminiApi';
import { GeneratedName, LoadingState } from '../types';
import { useTheme } from '../hooks/useTheme';

interface NameMeaningLookupProps {
  onResults: (names: GeneratedName[]) => void;
  onLoading: (loading: boolean) => void;
  onError: (error: string | null) => void;
}

export const NameMeaningLookup: React.FC<NameMeaningLookupProps> = ({
  onResults,
  onLoading,
  onError
}) => {
  const [inputNames, setInputNames] = useState<string[]>(['']);
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const { isDark } = useTheme();

  const addNameInput = () => {
    if (inputNames.length < 10) {
      setInputNames([...inputNames, '']);
    }
  };

  const removeNameInput = (index: number) => {
    if (inputNames.length > 1) {
      const newNames = inputNames.filter((_, i) => i !== index);
      setInputNames(newNames);
    }
  };

  const updateNameInput = (index: number, value: string) => {
    const newNames = [...inputNames];
    newNames[index] = value;
    setInputNames(newNames);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validNames = inputNames
      .map(name => name.trim())
      .filter(name => name.length > 0);

    if (validNames.length === 0) {
      onError('Please enter at least one name to look up');
      return;
    }

    setLoadingState('loading');
    onLoading(true);
    onError(null);

    try {
      const response = await geminiApiService.findNameMeanings({ names: validNames });
      
      if (response.success) {
        onResults(response.names);
        setLoadingState('success');
      } else {
        onError(response.error || 'Failed to find name meanings');
        setLoadingState('error');
      }
    } catch (err) {
      onError('Network error. Please check your connection and try again.');
      setLoadingState('error');
    } finally {
      onLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
      <div className={`rounded-2xl shadow-xl border p-4 sm:p-6 transition-colors duration-300 ${
        isDark 
          ? 'bg-dark-800 border-dark-700' 
          : 'bg-white border-blue-100'
      }`}>
        <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
          <div className="p-2 sm:p-3 bg-gradient-to-br from-blue-500 to-pink-600 rounded-xl shadow-lg">
            <BookOpen className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
          </div>
          <h2 className={`text-lg sm:text-2xl font-bold transition-colors duration-300 ${
            isDark ? 'text-dark-100' : 'text-gray-800'
          }`}>Name Meaning Lookup</h2>
        </div>

        <div className="mb-4 sm:mb-6">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <Search className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-300 ${
              isDark ? 'text-dark-400' : 'text-gray-600'
            }`} />
            <label className={`text-base sm:text-lg font-semibold transition-colors duration-300 ${
              isDark ? 'text-dark-200' : 'text-gray-700'
            }`}>Enter Names to Find Meanings</label>
          </div>
          
          <div className="space-y-2 sm:space-y-3">
            {inputNames.map((name, index) => (
              <div key={index} className="flex items-center gap-2 sm:gap-3">
                <div className="flex-1">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => updateNameInput(index, e.target.value)}
                    placeholder={`Enter name ${index + 1}...`}
                    className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-sm sm:text-base ${
                      isDark 
                        ? 'border-dark-600 bg-dark-700 text-dark-100 placeholder-dark-400' 
                        : 'border-blue-300 bg-white text-gray-900 placeholder-gray-500'
                    }`}
                  />
                </div>
                
                {inputNames.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeNameInput(index)}
                    className={`p-1 sm:p-2 rounded-xl transition-all duration-300 hover:scale-110 ${
                      isDark 
                        ? 'text-red-400 hover:bg-red-900' 
                        : 'text-red-500 hover:bg-red-50'
                    }`}
                  >
                    <X className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {inputNames.length < 10 && (
            <button
              type="button"
              onClick={addNameInput}
              className={`mt-2 sm:mt-3 flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-xl transition-all duration-300 hover:scale-105 border ${
                isDark 
                  ? 'text-blue-400 hover:bg-blue-900 border-blue-600 hover:border-blue-500' 
                  : 'text-blue-600 hover:bg-blue-50 border-blue-200 hover:border-blue-300'
              }`}
            >
              <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
              Add Another Name
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={loadingState === 'loading'}
          className={`w-full py-3 sm:py-4 px-4 sm:px-6 rounded-2xl font-bold text-base sm:text-lg transition-all duration-300 ${
            loadingState === 'loading'
              ? isDark
                ? 'bg-dark-600 text-dark-400 cursor-not-allowed'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 to-pink-600 hover:from-blue-700 hover:to-pink-700 text-white shadow-xl hover:shadow-2xl transform hover:scale-105'
          }`}
        >
          {loadingState === 'loading' ? (
            <div className="flex items-center justify-center gap-2 sm:gap-3">
              <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm sm:text-base">Finding Meanings...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-1 sm:gap-2">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">Find Name Meanings</span>
            </div>
          )}
        </button>

        <div className={`mt-3 sm:mt-4 p-3 sm:p-4 rounded-xl border transition-colors duration-300 ${
          isDark 
            ? 'bg-gradient-to-r from-blue-900 to-pink-900 border-blue-700' 
            : 'bg-gradient-to-r from-blue-50 to-pink-50 border-blue-100'
        }`}>
          <div className={`flex items-center gap-1 sm:gap-2 mb-1 transition-colors duration-300 ${
            isDark ? 'text-blue-300' : 'text-blue-700'
          }`}>
            <BookOpen className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-sm sm:text-base font-medium">How it works</span>
          </div>
          <p className={`text-xs sm:text-sm transition-colors duration-300 ${
            isDark ? 'text-blue-400' : 'text-blue-600'
          }`}>
            Enter any baby names you're curious about, and our AI will provide their meanings in both English and Urdu. Perfect for understanding names you've heard or considering!
          </p>
        </div>
      </div>
    </form>
  );
};