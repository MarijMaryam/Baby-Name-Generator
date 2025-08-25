import React, { useState } from 'react';
import { Baby, Star, Heart, BookOpen, Sparkles, Sun, Moon, Settings } from 'lucide-react';
import { NameGenerationForm } from './components/NameGenerationForm';
import { NameMeaningLookup } from './components/NameMeaningLookup';
import { NameResults } from './components/NameResults';
import { SimilarNamesModal } from './components/SimilarNamesModal';
import { DetailedNameModal } from './components/DetailedNameModal';
import { FavoritesModal } from './components/FavoritesModal';
import { ApiKeyModal } from './components/ApiKeyModal';
import { geminiApiService } from './utils/geminiApi';
import { FormData, GeneratedName, LoadingState } from './types';
import { useFavorites } from './hooks/useFavorites';
import { useTheme } from './hooks/useTheme';

type ActiveTab = 'generate' | 'lookup';

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('generate');
  const [formData, setFormData] = useState<FormData>({
    category: 'muslim',
    gender: 'male',
    startingLetter: 'A',
    count: 5,
    origin: 'any'
  });

  const [names, setNames] = useState<GeneratedName[]>([]);
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const [error, setError] = useState<string | null>(null);

  // Hooks
  const { favoritesCount, isLoaded } = useFavorites();
  const { theme, toggleTheme, isDark } = useTheme();

  // Similar names modal state
  const [similarNamesModal, setSimilarNamesModal] = useState({
    isOpen: false,
    names: [] as GeneratedName[],
    isLoading: false,
    error: null as string | null,
    originalName: '',
    type: 'similar' as 'similar' | 'sibling'
  });

  // Detailed name modal state
  const [detailedNameModal, setDetailedNameModal] = useState({
    isOpen: false,
    name: null as GeneratedName | null,
    isLoading: false,
    error: null as string | null
  });

  // Favorites modal state
  const [favoritesModal, setFavoritesModal] = useState({
    isOpen: false
  });

  // API Key modal state
  const [apiKeyModal, setApiKeyModal] = useState({
    isOpen: false
  });

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await generateNames();
  };

  const generateNames = async () => {
    setLoadingState('loading');
    setError(null);
    setNames([]);

    try {
      const response = await geminiApiService.generateNames(formData);
      
      if (response.success) {
        setNames(response.names);
        setLoadingState('success');
      } else {
        setError(response.error || 'Failed to generate names');
        setLoadingState('error');
      }
    } catch (err) {
      setError('Network error. Please check your connection and try again.');
      setLoadingState('error');
    }
  };

  const handleRetry = () => {
    if (activeTab === 'generate') {
      generateNames();
    }
  };

  const handleLookupResults = (lookupNames: GeneratedName[]) => {
    setNames(lookupNames);
    setLoadingState('success');
  };

  const handleLookupLoading = (loading: boolean) => {
    setLoadingState(loading ? 'loading' : 'idle');
  };

  const handleLookupError = (lookupError: string | null) => {
    setError(lookupError);
    setLoadingState(lookupError ? 'error' : 'idle');
  };

  const handleFindSimilar = async (name: string, type: 'similar' | 'sibling') => {
    setSimilarNamesModal({
      isOpen: true,
      names: [],
      isLoading: true,
      error: null,
      originalName: name,
      type
    });

    try {
      const response = await geminiApiService.findSimilarNames({
        name,
        type,
        gender: formData.gender !== 'unisex' ? formData.gender : undefined,
        count: 8
      });

      if (response.success) {
        setSimilarNamesModal(prev => ({
          ...prev,
          names: response.names,
          isLoading: false
        }));
      } else {
        setSimilarNamesModal(prev => ({
          ...prev,
          error: response.error || 'Failed to find similar names',
          isLoading: false
        }));
      }
    } catch (err) {
      setSimilarNamesModal(prev => ({
        ...prev,
        error: 'Network error. Please check your connection and try again.',
        isLoading: false
      }));
    }
  };

  const handleShowDetails = async (name: string) => {
    setDetailedNameModal({
      isOpen: true,
      name: null,
      isLoading: true,
      error: null
    });

    try {
      const response = await geminiApiService.getDetailedNameInfo({ name });
      
      if (response.success) {
        setDetailedNameModal(prev => ({
          ...prev,
          name: response.name,
          isLoading: false
        }));
      } else {
        setDetailedNameModal(prev => ({
          ...prev,
          error: response.error || 'Failed to load detailed information',
          isLoading: false
        }));
      }
    } catch (err) {
      setDetailedNameModal(prev => ({
        ...prev,
        error: 'Network error. Please check your connection and try again.',
        isLoading: false
      }));
    }
  };

  const closeSimilarNamesModal = () => {
    setSimilarNamesModal({
      isOpen: false,
      names: [],
      isLoading: false,
      error: null,
      originalName: '',
      type: 'similar'
    });
  };

  const closeDetailedNameModal = () => {
    setDetailedNameModal({
      isOpen: false,
      name: null,
      isLoading: false,
      error: null
    });
  };

  const openFavoritesModal = () => {
    console.log('Opening favorites modal, current count:', favoritesCount);
    setFavoritesModal({ isOpen: true });
  };

  const closeFavoritesModal = () => {
    setFavoritesModal({ isOpen: false });
  };

  const openApiKeyModal = () => {
    setApiKeyModal({ isOpen: true });
  };

  const closeApiKeyModal = () => {
    setApiKeyModal({ isOpen: false });
  };

  // Handle home navigation - reset everything to initial state
  const handleHomeClick = () => {
    // Reset all states to initial values
    setActiveTab('generate');
    setNames([]);
    setLoadingState('idle');
    setError(null);
    setFormData({
      category: 'muslim',
      gender: 'male',
      startingLetter: 'A',
      count: 5,
      origin: 'any'
    });
    
    // Close any open modals
    closeSimilarNamesModal();
    closeDetailedNameModal();
    closeFavoritesModal();
    closeApiKeyModal();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900' 
        : 'bg-gradient-to-br from-pink-50 via-blue-50 to-pink-100'
    }`}>
      {/* Header */}
      <header className={`shadow-xl border-b transition-colors duration-300 ${
        isDark 
          ? 'bg-dark-800 border-dark-700' 
          : 'bg-white border-pink-100'
      }`}>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="p-2 sm:p-3 bg-gradient-to-br from-pink-500 to-blue-600 rounded-xl shadow-lg animate-bounce-gentle">
                <Baby className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <div className="text-center sm:text-left">
                <h1 
                  onClick={handleHomeClick}
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-pink-600 to-blue-600 bg-clip-text text-transparent cursor-pointer hover:scale-105 transition-transform duration-200 select-none"
                  title="Click to go home and refresh"
                >
                  Baby Name Generator
                </h1>
                <p className={`text-sm sm:text-base mt-1 transition-colors duration-300 ${
                  isDark ? 'text-dark-300' : 'text-gray-600'
                }`}>
                  Discover beautiful names with meaningful Urdu translations
                </p>
              </div>
            </div>
            
            {/* Header Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* API Settings Button */}
              <button
                onClick={openApiKeyModal}
                className={`p-2 sm:p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                  isDark 
                    ? 'bg-dark-700 hover:bg-dark-600 text-dark-300' 
                    : 'bg-pink-100 hover:bg-pink-200 text-pink-600'
                }`}
                title="API Settings"
              >
                <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`p-2 sm:p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                  isDark 
                    ? 'bg-dark-700 hover:bg-dark-600 text-yellow-400' 
                    : 'bg-blue-100 hover:bg-blue-200 text-blue-600'
                }`}
                title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              >
                {isDark ? (
                  <Sun className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <Moon className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
              </button>

              {/* Favorites Button */}
              {isLoaded && (
                <button
                  onClick={openFavoritesModal}
                  className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-pink-500 to-blue-500 hover:from-pink-600 hover:to-blue-600 text-white rounded-xl font-medium transition-all duration-200 hover:scale-105 shadow-lg"
                >
                  <Heart className="w-4 h-4" />
                  <span className="text-sm hidden xs:inline">Favorites</span>
                  {favoritesCount > 0 && (
                    <span className="bg-white text-pink-600 text-xs font-bold px-2 py-1 rounded-full animate-bounce-gentle">
                      {favoritesCount}
                    </span>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 pt-4 sm:pt-8">
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className={`rounded-2xl shadow-xl border p-1 sm:p-2 w-full max-w-md transition-colors duration-300 ${
            isDark 
              ? 'bg-dark-800 border-dark-700' 
              : 'bg-white border-pink-100'
          }`}>
            <div className="flex gap-1 sm:gap-2">
              <button
                onClick={() => {
                  setActiveTab('generate');
                  setNames([]);
                  setError(null);
                  setLoadingState('idle');
                }}
                className={`flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-6 py-2 sm:py-3 rounded-xl font-medium transition-all duration-300 flex-1 text-sm sm:text-base ${
                  activeTab === 'generate'
                    ? 'bg-gradient-to-r from-pink-600 to-blue-600 text-white shadow-lg transform scale-105'
                    : isDark
                      ? 'text-dark-300 hover:bg-dark-700'
                      : 'text-gray-600 hover:bg-pink-50'
                }`}
              >
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline">Generate Names</span>
                <span className="xs:hidden">Generate</span>
              </button>
              <button
                onClick={() => {
                  setActiveTab('lookup');
                  setNames([]);
                  setError(null);
                  setLoadingState('idle');
                }}
                className={`flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-6 py-2 sm:py-3 rounded-xl font-medium transition-all duration-300 flex-1 text-sm sm:text-base ${
                  activeTab === 'lookup'
                    ? 'bg-gradient-to-r from-blue-600 to-pink-600 text-white shadow-lg transform scale-105'
                    : isDark
                      ? 'text-dark-300 hover:bg-dark-700'
                      : 'text-gray-600 hover:bg-blue-50'
                }`}
              >
                <BookOpen className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline">Find Meanings</span>
                <span className="xs:hidden">Meanings</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 pb-6 sm:pb-8">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
          {/* Form Section */}
          <div className="space-y-4 sm:space-y-6 animate-fade-in">
            {activeTab === 'generate' ? (
              <>
                <div className="text-center xl:text-left">
                  <div className="flex items-center justify-center xl:justify-start gap-2 mb-2 sm:mb-3">
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 text-pink-500 animate-bounce-gentle" />
                    <span className={`text-xs sm:text-sm font-medium uppercase tracking-wide transition-colors duration-300 ${
                      isDark ? 'text-dark-400' : 'text-gray-600'
                    }`}>
                      Step 1: Choose Your Preferences
                    </span>
                  </div>
                  <h2 className={`text-xl sm:text-2xl font-bold mb-2 transition-colors duration-300 ${
                    isDark ? 'text-dark-100' : 'text-gray-800'
                  }`}>
                    Customize Your Search
                  </h2>
                  <p className={`text-sm sm:text-base transition-colors duration-300 ${
                    isDark ? 'text-dark-300' : 'text-gray-600'
                  }`}>
                    Select your cultural background, geographical origin, preferred gender, and starting letter to get personalized name suggestions.
                  </p>
                </div>

                <NameGenerationForm
                  formData={formData}
                  onFormDataChange={setFormData}
                  onSubmit={handleFormSubmit}
                  isLoading={loadingState === 'loading'}
                />
              </>
            ) : (
              <>
                <div className="text-center xl:text-left">
                  <div className="flex items-center justify-center xl:justify-start gap-2 mb-2 sm:mb-3">
                    <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 animate-bounce-gentle" />
                    <span className={`text-xs sm:text-sm font-medium uppercase tracking-wide transition-colors duration-300 ${
                      isDark ? 'text-dark-400' : 'text-gray-600'
                    }`}>
                      Step 1: Enter Names
                    </span>
                  </div>
                  <h2 className={`text-xl sm:text-2xl font-bold mb-2 transition-colors duration-300 ${
                    isDark ? 'text-dark-100' : 'text-gray-800'
                  }`}>
                    Discover Name Meanings
                  </h2>
                  <p className={`text-sm sm:text-base transition-colors duration-300 ${
                    isDark ? 'text-dark-300' : 'text-gray-600'
                  }`}>
                    Enter any baby names you're curious about to discover their beautiful meanings in both English and Urdu.
                  </p>
                </div>

                <NameMeaningLookup
                  onResults={handleLookupResults}
                  onLoading={handleLookupLoading}
                  onError={handleLookupError}
                />
              </>
            )}
          </div>

          {/* Results Section */}
          <div className="space-y-4 sm:space-y-6 animate-slide-up">
            {(names.length > 0 || loadingState === 'loading' || error) && (
              <>
                <div className="text-center xl:text-left">
                  <div className="flex items-center justify-center xl:justify-start gap-2 mb-2 sm:mb-3">
                    <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-pink-500 animate-bounce-gentle" />
                    <span className={`text-xs sm:text-sm font-medium uppercase tracking-wide transition-colors duration-300 ${
                      isDark ? 'text-dark-400' : 'text-gray-600'
                    }`}>
                      Step 2: Your Beautiful Names
                    </span>
                  </div>
                  <h2 className={`text-xl sm:text-2xl font-bold mb-2 transition-colors duration-300 ${
                    isDark ? 'text-dark-100' : 'text-gray-800'
                  }`}>
                    {activeTab === 'generate' ? 'Perfect Names Await' : 'Name Meanings Revealed'}
                  </h2>
                  <p className={`text-sm sm:text-base transition-colors duration-300 ${
                    isDark ? 'text-dark-300' : 'text-gray-600'
                  }`}>
                    {activeTab === 'generate' 
                      ? 'Each name comes with its beautiful Urdu meaning and origin. Explore detailed information, similar names, and sibling suggestions!'
                      : 'Discover the beautiful meanings behind each name in both English and Urdu.'
                    }
                  </p>
                </div>

                <NameResults
                  names={names}
                  isLoading={loadingState === 'loading'}
                  error={error}
                  onRetry={handleRetry}
                  onFindSimilar={activeTab === 'generate' ? handleFindSimilar : undefined}
                  onShowDetails={handleShowDetails}
                />
              </>
            )}

            {/* Welcome Message */}
            {loadingState === 'idle' && names.length === 0 && (
              <div className={`rounded-2xl shadow-xl border p-6 sm:p-8 transition-colors duration-300 animate-fade-in ${
                isDark 
                  ? 'bg-dark-800 border-dark-700' 
                  : 'bg-white border-pink-100'
              }`}>
                <div className="text-center py-8 sm:py-12">
                  <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 transition-colors duration-300 ${
                    activeTab === 'generate'
                      ? isDark ? 'bg-gradient-to-br from-pink-900 to-blue-900' : 'bg-gradient-to-br from-pink-100 to-blue-100'
                      : isDark ? 'bg-gradient-to-br from-blue-900 to-pink-900' : 'bg-gradient-to-br from-blue-100 to-pink-100'
                  }`}>
                    {activeTab === 'generate' ? (
                      <Baby className={`w-8 h-8 sm:w-10 sm:h-10 ${isDark ? 'text-pink-400' : 'text-pink-600'}`} />
                    ) : (
                      <BookOpen className={`w-8 h-8 sm:w-10 sm:h-10 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                    )}
                  </div>
                  <h3 className={`text-xl sm:text-2xl font-bold mb-3 sm:mb-4 transition-colors duration-300 ${
                    isDark ? 'text-dark-100' : 'text-gray-800'
                  }`}>
                    {activeTab === 'generate' 
                      ? 'Welcome to Your Name Journey'
                      : 'Discover Name Meanings'
                    }
                  </h3>
                  <p className={`text-sm sm:text-base max-w-md mx-auto leading-relaxed mb-6 sm:mb-8 transition-colors duration-300 ${
                    isDark ? 'text-dark-300' : 'text-gray-600'
                  }`}>
                    {activeTab === 'generate'
                      ? 'Start by selecting your preferences on the left, then click "Generate Baby Names" to discover beautiful names with their origins and meanings.'
                      : 'Enter any baby names you\'re curious about to discover their beautiful meanings in both English and Urdu script.'
                    }
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-xs sm:max-w-sm mx-auto">
                    {activeTab === 'generate' ? (
                      <>
                        <div className={`text-center p-2 sm:p-3 rounded-xl transition-colors duration-300 ${
                          isDark ? 'bg-pink-900' : 'bg-pink-50'
                        }`}>
                          <div className="text-xl sm:text-2xl mb-1">🎯</div>
                          <div className={`text-xs sm:text-sm font-medium ${
                            isDark ? 'text-pink-300' : 'text-pink-700'
                          }`}>Personalized</div>
                        </div>
                        <div className={`text-center p-2 sm:p-3 rounded-xl transition-colors duration-300 ${
                          isDark ? 'bg-blue-900' : 'bg-blue-50'
                        }`}>
                          <div className="text-xl sm:text-2xl mb-1">🌍</div>
                          <div className={`text-xs sm:text-sm font-medium ${
                            isDark ? 'text-blue-300' : 'text-blue-700'
                          }`}>Global Origins</div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className={`text-center p-2 sm:p-3 rounded-xl transition-colors duration-300 ${
                          isDark ? 'bg-blue-900' : 'bg-blue-50'
                        }`}>
                          <div className="text-xl sm:text-2xl mb-1">🔍</div>
                          <div className={`text-xs sm:text-sm font-medium ${
                            isDark ? 'text-blue-300' : 'text-blue-700'
                          }`}>Discover</div>
                        </div>
                        <div className={`text-center p-2 sm:p-3 rounded-xl transition-colors duration-300 ${
                          isDark ? 'bg-pink-900' : 'bg-pink-50'
                        }`}>
                          <div className="text-xl sm:text-2xl mb-1">🌟</div>
                          <div className={`text-xs sm:text-sm font-medium ${
                            isDark ? 'text-pink-300' : 'text-pink-700'
                          }`}>Understand</div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Modals */}
      <SimilarNamesModal
        isOpen={similarNamesModal.isOpen}
        onClose={closeSimilarNamesModal}
        names={similarNamesModal.names}
        isLoading={similarNamesModal.isLoading}
        error={similarNamesModal.error}
        originalName={similarNamesModal.originalName}
        type={similarNamesModal.type}
      />

      <DetailedNameModal
        isOpen={detailedNameModal.isOpen}
        onClose={closeDetailedNameModal}
        name={detailedNameModal.name}
        isLoading={detailedNameModal.isLoading}
        error={detailedNameModal.error}
      />

      <FavoritesModal
        isOpen={favoritesModal.isOpen}
        onClose={closeFavoritesModal}
      />

      <ApiKeyModal
        isOpen={apiKeyModal.isOpen}
        onClose={closeApiKeyModal}
      />

      {/* Footer */}
      <footer className={`border-t mt-12 sm:mt-16 transition-colors duration-300 ${
        isDark 
          ? 'bg-dark-800 border-dark-700' 
          : 'bg-white border-pink-100'
      }`}>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-6 sm:py-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2 sm:mb-3">
              <Baby className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-300 ${
                isDark ? 'text-dark-400' : 'text-pink-400'
              }`} />
              <span className={`text-sm sm:text-base font-medium transition-colors duration-300 ${
                isDark ? 'text-dark-300' : 'text-gray-500'
              }`}>Baby Name Generator</span>
            </div>
            <p className={`text-xs sm:text-sm transition-colors duration-300 ${
              isDark ? 'text-dark-400' : 'text-gray-400'
            }`}>
              Powered by AI • Celebrating cultural diversity in naming • Enhanced with detailed information, favorites, and comprehensive name exploration
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;