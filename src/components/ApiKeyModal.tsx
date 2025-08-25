import React, { useState, useEffect } from 'react';
import { X, Settings, Key, Eye, EyeOff, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({
  isOpen,
  onClose
}) => {
  const [apiKey, setApiKey] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);
  const [isValid, setIsValid] = useState<boolean | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const { isDark } = useTheme();

  // Load saved API key on mount
  useEffect(() => {
    if (isOpen) {
      const savedKey = localStorage.getItem('user-gemini-api-key');
      if (savedKey) {
        setApiKey(savedKey);
        setIsValid(true);
        setIsSaved(true);
      } else {
        setApiKey('');
        setIsValid(null);
        setIsSaved(false);
      }
    }
  }, [isOpen]);

  const validateApiKey = async (key: string): Promise<boolean> => {
    if (!key || key.length < 20) return false;
    
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: 'Test'
            }]
          }],
          generationConfig: {
            maxOutputTokens: 10,
          }
        })
      });

      return response.ok || response.status === 400; // 400 is also valid (means API key works but request format issue)
    } catch (error) {
      return false;
    }
  };

  const handleApiKeyChange = (value: string) => {
    setApiKey(value);
    setIsValid(null);
    setIsSaved(false);
  };

  const handleValidateAndSave = async () => {
    if (!apiKey.trim()) {
      setIsValid(false);
      return;
    }

    setIsValidating(true);
    const valid = await validateApiKey(apiKey.trim());
    setIsValid(valid);
    setIsValidating(false);

    if (valid) {
      localStorage.setItem('user-gemini-api-key', apiKey.trim());
      setIsSaved(true);
      setTimeout(() => {
        onClose();
      }, 1500);
    }
  };

  const handleRemoveApiKey = () => {
    localStorage.removeItem('user-gemini-api-key');
    setApiKey('');
    setIsValid(null);
    setIsSaved(false);
  };

  const handleUseDefault = () => {
    handleRemoveApiKey();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className={`rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden transition-colors duration-300 ${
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
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className={`text-2xl font-bold transition-colors duration-300 ${
                isDark ? 'text-dark-100' : 'text-gray-800'
              }`}>
                API Settings
              </h2>
              <p className={`text-sm transition-colors duration-300 ${
                isDark ? 'text-dark-300' : 'text-gray-600'
              }`}>Configure your own Gemini API key (optional)</p>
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
          <div className="space-y-6">
            {/* Info Section */}
            <div className={`rounded-lg p-4 border transition-colors duration-300 ${
              isDark 
                ? 'bg-gradient-to-r from-pink-900 to-blue-900 border-pink-700' 
                : 'bg-gradient-to-r from-pink-50 to-blue-50 border-pink-100'
            }`}>
              <div className="flex items-start gap-3">
                <Key className={`w-5 h-5 mt-1 flex-shrink-0 ${isDark ? 'text-pink-400' : 'text-pink-600'}`} />
                <div>
                  <h3 className={`font-semibold mb-2 transition-colors duration-300 ${
                    isDark ? 'text-dark-100' : 'text-gray-800'
                  }`}>Why use your own API key?</h3>
                  <ul className={`text-sm space-y-1 transition-colors duration-300 ${
                    isDark ? 'text-dark-300' : 'text-gray-600'
                  }`}>
                    <li>• Higher rate limits and better performance</li>
                    <li>• No dependency on shared resources</li>
                    <li>• Direct billing to your Google Cloud account</li>
                    <li>• Complete control over your usage</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* API Key Input */}
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                  isDark ? 'text-dark-200' : 'text-gray-700'
                }`}>
                  Gemini API Key
                </label>
                <div className="relative">
                  <input
                    type={showApiKey ? 'text' : 'password'}
                    value={apiKey}
                    onChange={(e) => handleApiKeyChange(e.target.value)}
                    placeholder="Enter your Gemini API key..."
                    className={`w-full px-4 py-3 pr-12 border rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all duration-300 ${
                      isDark 
                        ? 'border-dark-600 bg-dark-700 text-dark-100 placeholder-dark-400' 
                        : 'border-pink-300 bg-white text-gray-900 placeholder-gray-500'
                    } ${
                      isValid === true ? 'border-green-500' : 
                      isValid === false ? 'border-red-500' : ''
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowApiKey(!showApiKey)}
                    className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded transition-colors ${
                      isDark ? 'text-dark-400 hover:text-dark-200' : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    {showApiKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                
                {/* Validation Status */}
                {isValid === true && (
                  <div className="flex items-center gap-2 mt-2 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm">API key is valid and saved!</span>
                  </div>
                )}
                {isValid === false && (
                  <div className="flex items-center gap-2 mt-2 text-red-600">
                    <AlertCircle className="w-4 h-4" />
                    <span className="text-sm">Invalid API key. Please check and try again.</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleValidateAndSave}
                  disabled={!apiKey.trim() || isValidating || isSaved}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                    isSaved
                      ? 'bg-green-100 text-green-700 border border-green-200'
                      : isValidating
                        ? isDark
                          ? 'bg-dark-600 text-dark-400 cursor-not-allowed'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-pink-600 to-blue-600 hover:from-pink-700 hover:to-blue-700 text-white shadow-lg hover:scale-105'
                  }`}
                >
                  {isValidating ? (
                    <>
                      <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                      Validating...
                    </>
                  ) : isSaved ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Saved Successfully!
                    </>
                  ) : (
                    <>
                      <Key className="w-4 h-4" />
                      Validate & Save
                    </>
                  )}
                </button>

                {apiKey && (
                  <button
                    onClick={handleRemoveApiKey}
                    className={`px-4 py-3 rounded-xl font-medium transition-all duration-300 border ${
                      isDark 
                        ? 'bg-dark-700 hover:bg-dark-600 text-dark-200 border-dark-600' 
                        : 'bg-pink-100 hover:bg-pink-200 text-pink-700 border-pink-200'
                    }`}
                  >
                    Remove Key
                  </button>
                )}

                <button
                  onClick={handleUseDefault}
                  className={`px-4 py-3 rounded-xl font-medium transition-all duration-300 border ${
                    isDark 
                      ? 'bg-dark-700 hover:bg-dark-600 text-dark-200 border-dark-600' 
                      : 'bg-blue-100 hover:bg-blue-200 text-blue-700 border-blue-200'
                  }`}
                >
                  Use Default
                </button>
              </div>
            </div>

            {/* How to get API key */}
            <div className={`rounded-lg p-4 border transition-colors duration-300 ${
              isDark 
                ? 'bg-gradient-to-r from-blue-900 to-pink-900 border-blue-700' 
                : 'bg-gradient-to-r from-blue-50 to-pink-50 border-blue-100'
            }`}>
              <h3 className={`font-semibold mb-2 transition-colors duration-300 ${
                isDark ? 'text-dark-100' : 'text-gray-800'
              }`}>How to get your Gemini API key:</h3>
              <ol className={`text-sm space-y-1 transition-colors duration-300 ${
                isDark ? 'text-dark-300' : 'text-gray-600'
              }`}>
                <li>1. Visit Google AI Studio</li>
                <li>2. Sign in with your Google account</li>
                <li>3. Click "Get API key" in the left sidebar</li>
                <li>4. Create a new API key or use an existing one</li>
                <li>5. Copy the key and paste it above</li>
              </ol>
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 mt-3 text-sm font-medium transition-colors duration-300 hover:underline ${
                  isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                }`}
              >
                Get API Key <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Security Note */}
            <div className={`rounded-lg p-4 border transition-colors duration-300 ${
              isDark 
                ? 'bg-gradient-to-r from-yellow-900 to-orange-900 border-yellow-700' 
                : 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200'
            }`}>
              <div className="flex items-start gap-3">
                <AlertCircle className={`w-5 h-5 mt-1 flex-shrink-0 ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`} />
                <div>
                  <h3 className={`font-semibold mb-1 transition-colors duration-300 ${
                    isDark ? 'text-dark-100' : 'text-gray-800'
                  }`}>Security Note</h3>
                  <p className={`text-sm transition-colors duration-300 ${
                    isDark ? 'text-dark-300' : 'text-gray-600'
                  }`}>
                    Your API key is stored locally in your browser and never sent to our servers. 
                    It's used only for direct communication with Google's Gemini API.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};