import React from 'react';
import { X, Globe, BookOpen, Users, Hash, Heart, Copy, CheckCircle, ChevronDown, ChevronUp, Crown, Scroll } from 'lucide-react';
import { GeneratedName } from '../types';
import { useTheme } from '../hooks/useTheme';

interface DetailedNameModalProps {
  isOpen: boolean;
  onClose: () => void;
  name: GeneratedName | null;
  isLoading: boolean;
  error: string | null;
}

export const DetailedNameModal: React.FC<DetailedNameModalProps> = ({
  isOpen,
  onClose,
  name,
  isLoading,
  error
}) => {
  const [copiedText, setCopiedText] = React.useState<string | null>(null);
  const [expandedSections, setExpandedSections] = React.useState<Set<string>>(new Set(['meaning', 'origin', 'famousHistory']));
  const { isDark } = useTheme();

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(label);
      setTimeout(() => setCopiedText(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const toggleSection = (section: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(section)) {
        newSet.delete(section);
      } else {
        newSet.add(section);
      }
      return newSet;
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className={`rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden transition-colors duration-300 ${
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
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className={`text-2xl font-bold transition-colors duration-300 ${
                isDark ? 'text-dark-100' : 'text-gray-800'
              }`}>
                {name?.name || 'Name Details'}
              </h2>
              <p className={`text-sm transition-colors duration-300 ${
                isDark ? 'text-dark-300' : 'text-gray-600'
              }`}>تفصیلی معلومات • Comprehensive information</p>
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
        <div className="p-4 sm:p-6 overflow-y-auto max-h-[75vh]">
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-12 h-12 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin mb-4"></div>
              <p className={`transition-colors duration-300 ${isDark ? 'text-dark-300' : 'text-gray-600'}`}>
                Loading detailed information...
              </p>
              <p className={`text-sm mt-1 transition-colors duration-300 ${isDark ? 'text-dark-400' : 'text-gray-500'}`}>
                تفصیلی معلومات لوڈ ہو رہی ہیں...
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
              }`}>Unable to load details</h3>
              <p className={`transition-colors duration-300 ${isDark ? 'text-dark-300' : 'text-gray-600'}`}>
                {error}
              </p>
              <p className={`text-sm mt-1 transition-colors duration-300 ${isDark ? 'text-dark-400' : 'text-gray-500'}`}>
                تفصیلات لوڈ نہیں ہو سکیں
              </p>
            </div>
          )}

          {!isLoading && !error && name && (
            <div className="space-y-6">
              {/* Primary Meaning */}
              <div className={`rounded-lg p-4 border transition-colors duration-300 ${
                isDark 
                  ? 'bg-gradient-to-r from-pink-900 to-blue-900 border-pink-700' 
                  : 'bg-gradient-to-r from-pink-50 to-blue-50 border-pink-100'
              }`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Heart className={`w-5 h-5 ${isDark ? 'text-pink-400' : 'text-pink-600'}`} />
                    <h3 className={`text-lg font-semibold transition-colors duration-300 ${
                      isDark ? 'text-dark-100' : 'text-gray-800'
                    }`}>Primary Meaning • بنیادی معنی</h3>
                  </div>
                  <button
                    onClick={() => copyToClipboard(name.meaning, 'meaning')}
                    className={`p-2 rounded-lg transition-colors ${
                      copiedText === 'meaning' 
                        ? 'bg-green-100 text-green-600' 
                        : isDark 
                          ? 'hover:bg-dark-700 text-dark-300' 
                          : 'hover:bg-white text-gray-600'
                    }`}
                  >
                    {copiedText === 'meaning' ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <p className={`text-lg leading-relaxed transition-colors duration-300 ${
                  isDark ? 'text-dark-200' : 'text-gray-700'
                }`} style={{ direction: 'ltr', textAlign: 'left' }}>
                  {name.meaning}
                </p>
              </div>

              {/* Origin */}
              {name.origin && (
                <div className={`rounded-lg p-4 border transition-colors duration-300 ${
                  isDark 
                    ? 'bg-gradient-to-r from-blue-900 to-pink-900 border-blue-700' 
                    : 'bg-gradient-to-r from-blue-50 to-pink-50 border-blue-100'
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Globe className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                    <h3 className={`text-lg font-semibold transition-colors duration-300 ${
                      isDark ? 'text-dark-100' : 'text-gray-800'
                    }`}>Origin • اصل</h3>
                  </div>
                  <span className={`inline-block px-3 py-1 rounded-full font-medium ${
                    isDark ? 'bg-blue-800 text-blue-200' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {name.origin}
                  </span>
                </div>
              )}

              {/* Famous History - New Section */}
              {name.famousHistory && name.famousHistory.length > 0 && (
                <div className={`rounded-lg p-4 border transition-colors duration-300 ${
                  isDark ? 'bg-dark-700 border-dark-600' : 'bg-white border-pink-200'
                }`}>
                  <button
                    onClick={() => toggleSection('famousHistory')}
                    className="flex items-center justify-between w-full mb-3"
                  >
                    <div className="flex items-center gap-2">
                      <Crown className={`w-5 h-5 ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`} />
                      <h3 className={`text-lg font-semibold transition-colors duration-300 ${
                        isDark ? 'text-dark-100' : 'text-gray-800'
                      }`}>Famous History • مشہور واقعات</h3>
                    </div>
                    {expandedSections.has('famousHistory') ? 
                      <ChevronUp className={`w-5 h-5 ${isDark ? 'text-dark-400' : 'text-gray-400'}`} /> : 
                      <ChevronDown className={`w-5 h-5 ${isDark ? 'text-dark-400' : 'text-gray-400'}`} />
                    }
                  </button>
                  {expandedSections.has('famousHistory') && (
                    <div className="space-y-3">
                      {name.famousHistory.map((history, index) => (
                        <div
                          key={index}
                          className={`p-3 rounded-lg border-l-4 transition-colors duration-300 ${
                            isDark 
                              ? 'bg-gradient-to-r from-yellow-900 to-orange-900 border-yellow-500 text-dark-200' 
                              : 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-400 text-gray-700'
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            <Scroll className={`w-4 h-4 mt-1 flex-shrink-0 ${
                              isDark ? 'text-yellow-400' : 'text-yellow-600'
                            }`} />
                            <p className="leading-relaxed" style={{ direction: 'ltr', textAlign: 'left' }}>
                              {history}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Etymology */}
              {name.etymology && (
                <div className={`rounded-lg p-4 border transition-colors duration-300 ${
                  isDark ? 'bg-dark-700 border-dark-600' : 'bg-white border-pink-200'
                }`}>
                  <button
                    onClick={() => toggleSection('etymology')}
                    className="flex items-center justify-between w-full mb-3"
                  >
                    <div className="flex items-center gap-2">
                      <BookOpen className={`w-5 h-5 ${isDark ? 'text-dark-400' : 'text-gray-600'}`} />
                      <h3 className={`text-lg font-semibold transition-colors duration-300 ${
                        isDark ? 'text-dark-100' : 'text-gray-800'
                      }`}>Etymology • اشتقاق</h3>
                    </div>
                    {expandedSections.has('etymology') ? 
                      <ChevronUp className={`w-5 h-5 ${isDark ? 'text-dark-400' : 'text-gray-400'}`} /> : 
                      <ChevronDown className={`w-5 h-5 ${isDark ? 'text-dark-400' : 'text-gray-400'}`} />
                    }
                  </button>
                  {expandedSections.has('etymology') && (
                    <p className={`leading-relaxed transition-colors duration-300 ${
                      isDark ? 'text-dark-300' : 'text-gray-700'
                    }`} style={{ direction: 'ltr', textAlign: 'left' }}>
                      {name.etymology}
                    </p>
                  )}
                </div>
              )}

              {/* Alternative Meanings */}
              {name.alternativeMeanings && name.alternativeMeanings.length > 0 && (
                <div className={`rounded-lg p-4 border transition-colors duration-300 ${
                  isDark ? 'bg-dark-700 border-dark-600' : 'bg-white border-pink-200'
                }`}>
                  <button
                    onClick={() => toggleSection('alternative')}
                    className="flex items-center justify-between w-full mb-3"
                  >
                    <div className="flex items-center gap-2">
                      <Hash className={`w-5 h-5 ${isDark ? 'text-dark-400' : 'text-gray-600'}`} />
                      <h3 className={`text-lg font-semibold transition-colors duration-300 ${
                        isDark ? 'text-dark-100' : 'text-gray-800'
                      }`}>Alternative Meanings • متبادل معانی</h3>
                    </div>
                    {expandedSections.has('alternative') ? 
                      <ChevronUp className={`w-5 h-5 ${isDark ? 'text-dark-400' : 'text-gray-400'}`} /> : 
                      <ChevronDown className={`w-5 h-5 ${isDark ? 'text-dark-400' : 'text-gray-400'}`} />
                    }
                  </button>
                  {expandedSections.has('alternative') && (
                    <div className="space-y-2">
                      {name.alternativeMeanings.map((meaning, index) => (
                        <div
                          key={index}
                          className={`px-3 py-2 rounded-lg transition-colors duration-300 ${
                            isDark ? 'bg-pink-900 text-pink-200' : 'bg-pink-50 text-pink-800'
                          }`}
                          style={{ direction: 'ltr', textAlign: 'left' }}
                        >
                          {meaning}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Historical References */}
              {name.historicalReferences && name.historicalReferences.length > 0 && (
                <div className={`rounded-lg p-4 border transition-colors duration-300 ${
                  isDark ? 'bg-dark-700 border-dark-600' : 'bg-white border-pink-200'
                }`}>
                  <button
                    onClick={() => toggleSection('historical')}
                    className="flex items-center justify-between w-full mb-3"
                  >
                    <div className="flex items-center gap-2">
                      <Users className={`w-5 h-5 ${isDark ? 'text-dark-400' : 'text-gray-600'}`} />
                      <h3 className={`text-lg font-semibold transition-colors duration-300 ${
                        isDark ? 'text-dark-100' : 'text-gray-800'
                      }`}>Historical References • تاریخی حوالے</h3>
                    </div>
                    {expandedSections.has('historical') ? 
                      <ChevronUp className={`w-5 h-5 ${isDark ? 'text-dark-400' : 'text-gray-400'}`} /> : 
                      <ChevronDown className={`w-5 h-5 ${isDark ? 'text-dark-400' : 'text-gray-400'}`} />
                    }
                  </button>
                  {expandedSections.has('historical') && (
                    <ul className="space-y-2">
                      {name.historicalReferences.map((reference, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="w-2 h-2 bg-pink-500 rounded-full mt-2 flex-shrink-0"></span>
                          <span className={`transition-colors duration-300 ${
                            isDark ? 'text-dark-300' : 'text-gray-700'
                          }`} style={{ direction: 'ltr', textAlign: 'left' }}>
                            {reference}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {/* Popular In */}
              {name.popularIn && name.popularIn.length > 0 && (
                <div className={`rounded-lg p-4 border transition-colors duration-300 ${
                  isDark ? 'bg-dark-700 border-dark-600' : 'bg-white border-pink-200'
                }`}>
                  <div className="flex items-center gap-2 mb-3">
                    <Globe className={`w-5 h-5 ${isDark ? 'text-dark-400' : 'text-gray-600'}`} />
                    <h3 className={`text-lg font-semibold transition-colors duration-300 ${
                      isDark ? 'text-dark-100' : 'text-gray-800'
                    }`}>Popular In • مقبول علاقے</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {name.popularIn.map((region, index) => (
                      <span
                        key={index}
                        className={`px-3 py-1 rounded-full text-sm flex items-center gap-1 transition-colors duration-300 ${
                          isDark ? 'bg-blue-800 text-blue-200' : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        <Globe className="w-3 h-3" />
                        {region}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Common Spellings & Nicknames */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {name.commonSpellings && name.commonSpellings.length > 0 && (
                  <div className={`rounded-lg p-4 border transition-colors duration-300 ${
                    isDark ? 'bg-dark-700 border-dark-600' : 'bg-white border-pink-200'
                  }`}>
                    <div className="flex items-center gap-2 mb-3">
                      <Hash className={`w-5 h-5 ${isDark ? 'text-dark-400' : 'text-gray-600'}`} />
                      <h3 className={`text-lg font-semibold transition-colors duration-300 ${
                        isDark ? 'text-dark-100' : 'text-gray-800'
                      }`}>Common Spellings • عام املا</h3>
                    </div>
                    <div className="space-y-2">
                      {name.commonSpellings.map((spelling, index) => (
                        <div key={index} className={`px-3 py-2 rounded-lg transition-colors duration-300 ${
                          isDark ? 'bg-dark-600' : 'bg-pink-50'
                        }`}>
                          {spelling}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {name.nicknames && name.nicknames.length > 0 && (
                  <div className={`rounded-lg p-4 border transition-colors duration-300 ${
                    isDark ? 'bg-dark-700 border-dark-600' : 'bg-white border-pink-200'
                  }`}>
                    <div className="flex items-center gap-2 mb-3">
                      <Heart className={`w-5 h-5 ${isDark ? 'text-dark-400' : 'text-gray-600'}`} />
                      <h3 className={`text-lg font-semibold transition-colors duration-300 ${
                        isDark ? 'text-dark-100' : 'text-gray-800'
                      }`}>Nicknames • پیارے نام</h3>
                    </div>
                    <div className="space-y-2">
                      {name.nicknames.map((nickname, index) => (
                        <div key={index} className={`px-3 py-2 rounded-lg transition-colors duration-300 ${
                          isDark ? 'bg-pink-900 text-pink-200' : 'bg-pink-50 text-pink-800'
                        }`}>
                          {nickname}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* International Variants */}
              {name.internationalVariants && Object.keys(name.internationalVariants).length > 0 && (
                <div className={`rounded-lg p-4 border transition-colors duration-300 ${
                  isDark ? 'bg-dark-700 border-dark-600' : 'bg-white border-pink-200'
                }`}>
                  <button
                    onClick={() => toggleSection('variants')}
                    className="flex items-center justify-between w-full mb-3"
                  >
                    <div className="flex items-center gap-2">
                      <Globe className={`w-5 h-5 ${isDark ? 'text-dark-400' : 'text-gray-600'}`} />
                      <h3 className={`text-lg font-semibold transition-colors duration-300 ${
                        isDark ? 'text-dark-100' : 'text-gray-800'
                      }`}>International Variants • بین الاقوامی شکل</h3>
                    </div>
                    {expandedSections.has('variants') ? 
                      <ChevronUp className={`w-5 h-5 ${isDark ? 'text-dark-400' : 'text-gray-400'}`} /> : 
                      <ChevronDown className={`w-5 h-5 ${isDark ? 'text-dark-400' : 'text-gray-400'}`} />
                    }
                  </button>
                  {expandedSections.has('variants') && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {Object.entries(name.internationalVariants).map(([language, variant]) => (
                        <div key={language} className={`flex justify-between items-center px-3 py-2 rounded-lg transition-colors duration-300 ${
                          isDark ? 'bg-dark-600' : 'bg-pink-50'
                        }`}>
                          <span className={`font-medium transition-colors duration-300 ${
                            isDark ? 'text-dark-300' : 'text-gray-600'
                          }`}>{language}:</span>
                          <span className={`transition-colors duration-300 ${
                            isDark ? 'text-dark-100' : 'text-gray-800'
                          }`}>{variant}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};