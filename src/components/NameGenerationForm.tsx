import React from 'react';
import { Settings, Baby, Globe, Hash, MapPin } from 'lucide-react';
import { FormData } from '../types';
import { useTheme } from '../hooks/useTheme';

interface NameGenerationFormProps {
  formData: FormData;
  onFormDataChange: (data: FormData) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

const CATEGORIES = [
  { value: 'muslim', label: 'Muslim', icon: '☪️' },
  { value: 'christian', label: 'Christian', icon: '✝️' },
  { value: 'hindu', label: 'Hindu', icon: '🕉️' },
  { value: 'general', label: 'General', icon: '🌍' }
];

const ORIGINS = [
  { value: 'any', label: 'Any Origin', icon: '🌍' },
  { value: 'arabic', label: 'Arabic', icon: '🕌' },
  { value: 'persian', label: 'Persian', icon: '🏛️' },
  { value: 'turkish', label: 'Turkish', icon: '🌙' },
  { value: 'urdu', label: 'Urdu', icon: '📜' },
  { value: 'indian', label: 'Indian', icon: '🇮🇳' },
  { value: 'african', label: 'African', icon: '🌍' },
  { value: 'european', label: 'European', icon: '🏰' },
  { value: 'hebrew', label: 'Hebrew', icon: '✡️' },
  { value: 'greek', label: 'Greek', icon: '🏛️' },
  { value: 'latin', label: 'Latin', icon: '📚' },
  { value: 'celtic', label: 'Celtic', icon: '🍀' },
  { value: 'scandinavian', label: 'Scandinavian', icon: '❄️' },
  { value: 'slavic', label: 'Slavic', icon: '🏔️' },
  { value: 'japanese', label: 'Japanese', icon: '🌸' },
  { value: 'chinese', label: 'Chinese', icon: '🐉' }
];

const GENDERS = [
  { value: 'male', label: 'Male', icon: '👦' },
  { value: 'female', label: 'Female', icon: '👧' },
  { value: 'unisex', label: 'Unisex', icon: '👶' }
];

const ALPHABETS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export const NameGenerationForm: React.FC<NameGenerationFormProps> = ({
  formData,
  onFormDataChange,
  onSubmit,
  isLoading
}) => {
  const { isDark } = useTheme();

  const handleInputChange = (field: keyof FormData, value: string | number) => {
    onFormDataChange({
      ...formData,
      [field]: value
    });
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6 sm:space-y-8">
      <div className={`rounded-2xl shadow-xl border p-4 sm:p-6 transition-colors duration-300 ${
        isDark 
          ? 'bg-dark-800 border-dark-700' 
          : 'bg-white border-pink-100'
      }`}>
        <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
          <div className="p-2 sm:p-3 bg-gradient-to-br from-pink-500 to-blue-600 rounded-xl shadow-lg">
            <Settings className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
          </div>
          <h2 className={`text-lg sm:text-2xl font-bold transition-colors duration-300 ${
            isDark ? 'text-dark-100' : 'text-gray-800'
          }`}>Generation Settings</h2>
        </div>

        {/* Cultural Category */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <Globe className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-300 ${
              isDark ? 'text-dark-400' : 'text-gray-600'
            }`} />
            <label className={`text-base sm:text-lg font-semibold transition-colors duration-300 ${
              isDark ? 'text-dark-200' : 'text-gray-700'
            }`}>Cultural/Religious Category</label>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
            {CATEGORIES.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => handleInputChange('category', category.value)}
                className={`p-3 sm:p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                  formData.category === category.value
                    ? 'border-pink-500 bg-gradient-to-br from-pink-50 to-blue-50 text-pink-700 shadow-lg'
                    : isDark
                      ? 'border-dark-600 hover:border-dark-500 text-dark-300 bg-dark-700 hover:bg-dark-600'
                      : 'border-pink-200 hover:border-pink-300 text-gray-600 bg-pink-50 hover:bg-pink-100'
                }`}
              >
                <div className="text-xl sm:text-2xl mb-1 sm:mb-2">{category.icon}</div>
                <div className="text-sm sm:text-base font-medium">{category.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Origin Selection */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <MapPin className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-300 ${
              isDark ? 'text-dark-400' : 'text-gray-600'
            }`} />
            <label className={`text-base sm:text-lg font-semibold transition-colors duration-300 ${
              isDark ? 'text-dark-200' : 'text-gray-700'
            }`}>Geographical/Linguistic Origin</label>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 max-h-64 overflow-y-auto">
            {ORIGINS.map((origin) => (
              <button
                key={origin.value}
                type="button"
                onClick={() => handleInputChange('origin', origin.value)}
                className={`p-2 sm:p-3 rounded-xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                  formData.origin === origin.value
                    ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-pink-50 text-blue-700 shadow-lg'
                    : isDark
                      ? 'border-dark-600 hover:border-dark-500 text-dark-300 bg-dark-700 hover:bg-dark-600'
                      : 'border-blue-200 hover:border-blue-300 text-gray-600 bg-blue-50 hover:bg-blue-100'
                }`}
              >
                <div className="text-base sm:text-lg mb-1">{origin.icon}</div>
                <div className="text-xs sm:text-sm font-medium">{origin.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Gender Selection */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <Baby className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-300 ${
              isDark ? 'text-dark-400' : 'text-gray-600'
            }`} />
            <label className={`text-base sm:text-lg font-semibold transition-colors duration-300 ${
              isDark ? 'text-dark-200' : 'text-gray-700'
            }`}>Gender</label>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {GENDERS.map((gender) => (
              <button
                key={gender.value}
                type="button"
                onClick={() => handleInputChange('gender', gender.value)}
                className={`p-3 sm:p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                  formData.gender === gender.value
                    ? 'border-pink-500 bg-gradient-to-br from-pink-50 to-blue-50 text-pink-700 shadow-lg'
                    : isDark
                      ? 'border-dark-600 hover:border-dark-500 text-dark-300 bg-dark-700 hover:bg-dark-600'
                      : 'border-pink-200 hover:border-pink-300 text-gray-600 bg-pink-50 hover:bg-pink-100'
                }`}
              >
                <div className="text-xl sm:text-2xl mb-1 sm:mb-2">{gender.icon}</div>
                <div className="text-sm sm:text-base font-medium">{gender.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Starting Letter */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <Hash className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-300 ${
              isDark ? 'text-dark-400' : 'text-gray-600'
            }`} />
            <label className={`text-base sm:text-lg font-semibold transition-colors duration-300 ${
              isDark ? 'text-dark-200' : 'text-gray-700'
            }`}>Starting Letter</label>
          </div>
          <div className="grid grid-cols-6 sm:grid-cols-9 lg:grid-cols-13 gap-1 sm:gap-2">
            {ALPHABETS.map((letter) => (
              <button
                key={letter}
                type="button"
                onClick={() => handleInputChange('startingLetter', letter)}
                className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl font-bold transition-all duration-300 hover:scale-110 text-sm sm:text-base ${
                  formData.startingLetter === letter
                    ? 'bg-gradient-to-br from-pink-400 to-blue-500 text-white shadow-lg transform scale-110'
                    : isDark
                      ? 'bg-dark-700 hover:bg-dark-600 text-dark-200 border border-dark-600'
                      : 'bg-pink-100 hover:bg-pink-200 text-pink-700 border border-pink-200'
                }`}
              >
                {letter}
              </button>
            ))}
          </div>
        </div>

        {/* Number of Names */}
        <div className="mb-6 sm:mb-8">
          <label className={`block text-base sm:text-lg font-semibold mb-3 sm:mb-4 transition-colors duration-300 ${
            isDark ? 'text-dark-200' : 'text-gray-700'
          }`}>
            Number of Names to Generate
          </label>
          <div className="flex items-center gap-3 sm:gap-4">
            <input
              type="range"
              min="1"
              max="20"
              value={formData.count}
              onChange={(e) => handleInputChange('count', parseInt(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #EC4899 0%, #EC4899 ${(formData.count - 1) * 5.26}%, ${isDark ? '#374151' : '#E5E7EB'} ${(formData.count - 1) * 5.26}%, ${isDark ? '#374151' : '#E5E7EB'} 100%)`
              }}
            />
            <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-pink-500 to-blue-600 rounded-xl text-white font-bold text-base sm:text-lg shadow-lg">
              {formData.count}
            </div>
          </div>
          <div className={`flex justify-between text-xs sm:text-sm mt-2 transition-colors duration-300 ${
            isDark ? 'text-dark-400' : 'text-gray-500'
          }`}>
            <span>1 name</span>
            <span>20 names</span>
          </div>
        </div>

        {/* Generate Button */}
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 sm:py-4 px-4 sm:px-6 rounded-2xl font-bold text-base sm:text-lg transition-all duration-300 ${
            isLoading
              ? isDark
                ? 'bg-dark-600 text-dark-400 cursor-not-allowed'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-pink-600 to-blue-600 hover:from-pink-700 hover:to-blue-700 text-white shadow-xl hover:shadow-2xl transform hover:scale-105'
          }`}
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-2 sm:gap-3">
              <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm sm:text-base">Generating Names...</span>
            </div>
          ) : (
            <span className="text-sm sm:text-base">Generate Baby Names</span>
          )}
        </button>
      </div>
    </form>
  );
};