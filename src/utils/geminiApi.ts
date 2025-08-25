import { NameGenerationRequest, NameGenerationResponse, NameMeaningRequest, NameMeaningResponse, SimilarNamesRequest, SimilarNamesResponse, DetailedNameRequest, DetailedNameResponse, GeneratedName } from '../types';

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

// Function to get API key (user's key takes priority over default)
const getApiKey = (): string => {
  const userApiKey = localStorage.getItem('user-gemini-api-key');
  if (userApiKey) {
    return userApiKey;
  }
  
  const defaultApiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!defaultApiKey) {
    throw new Error('No API key available. Please configure your Gemini API key in settings.');
  }
  
  return defaultApiKey;
};

export class GeminiApiService {
  private constructPrompt(request: NameGenerationRequest): string {
    const { category, gender, startingLetter, count, origin } = request;
    
    const categoryText = category === 'general' ? '' : `${category} `;
    const genderText = gender === 'unisex' ? 'unisex ' : `${gender} `;
    const originText = origin && origin !== 'any' ? ` with ${origin} origin` : '';
    
    return `Generate ${count} ${categoryText}${genderText}baby names starting with the letter "${startingLetter}"${originText}. 
    
    Provide the response in the following exact format, with each name on a new line:
    [Name] - [English meaning] (اردو میں: [Urdu translation]) | Origin: [Geographical/Linguistic Origin]
    
    Requirements:
    - Names should be authentic and culturally appropriate
    - Provide accurate English meanings and their Urdu translations
    - Include the geographical or linguistic origin of each name
    - Each line should follow the exact format: "Name - English meaning (اردو میں: Urdu translation) | Origin: [Origin]"
    - Write Urdu text in proper Urdu script
    - Do not include any additional text or explanations
    - Separate each name-meaning pair with a new line
    ${origin && origin !== 'any' ? `- Focus specifically on names from ${origin} origin` : ''}
    
    Example format:
    Ahmad - Praised one (اردو میں: تعریف شدہ) | Origin: Arabic
    Ali - Noble, elevated (اردو میں: بلند مرتبہ، شریف) | Origin: Arabic
    Fatima - Captivating (اردو میں: دلکش، موہنی) | Origin: Arabic`;
  }

  private constructMeaningPrompt(request: NameMeaningRequest): string {
    const namesList = request.names.join(', ');
    
    return `Provide the meanings for the following baby names: ${namesList}
    
    Provide the response in the following exact format, with each name on a new line:
    [Name] - [English meaning] (اردو میں: [Urdu translation]) | Origin: [Geographical/Linguistic Origin]
    
    Requirements:
    - Provide accurate English meanings and their Urdu translations for each name
    - Include the geographical or linguistic origin of each name
    - Each line should follow the exact format: "Name - English meaning (اردو میں: Urdu translation) | Origin: [Origin]"
    - Write Urdu text in proper Urdu script
    - If a name has multiple possible meanings, provide the most common one
    - If you're unsure about a name's meaning, indicate it clearly
    - Do not include any additional text or explanations
    - Separate each name-meaning pair with a new line
    
    Example format:
    Ahmad - Praised one (اردو میں: تعریف شدہ) | Origin: Arabic
    Ali - Noble, elevated (اردو میں: بلند مرتبہ، شریف) | Origin: Arabic
    Fatima - Captivating (اردو میں: دلکش، موہنی) | Origin: Arabic`;
  }

  private constructSimilarNamesPrompt(request: SimilarNamesRequest): string {
    const { name, type, gender, count = 8 } = request;
    
    const genderText = gender ? ` for ${gender}s` : '';
    const typeDescription = type === 'similar' 
      ? `names that are similar in style, origin, sound, or meaning to "${name}"`
      : `names that would make perfect sibling names to complement "${name}"`;
    
    return `Suggest ${count} ${typeDescription}${genderText}.
    
    Provide the response in the following exact format, with each name on a new line:
    [Name] - [English meaning] (اردو میں: [Urdu translation]) | Origin: [Geographical/Linguistic Origin]
    
    Requirements:
    - Names should be authentic and culturally appropriate
    - Provide accurate English meanings and their Urdu translations
    - Include the geographical or linguistic origin of each name
    - Each line should follow the exact format: "Name - English meaning (اردو میں: Urdu translation) | Origin: [Origin]"
    - Write Urdu text in proper Urdu script
    ${type === 'similar' ? 
      `- Focus on names that share similar characteristics with "${name}" such as origin, sound patterns, meaning themes, or cultural background` :
      `- Focus on names that would complement "${name}" as sibling names, considering harmony in sound, origin, and cultural appropriateness`
    }
    - Do not include the original name "${name}" in the suggestions
    - Do not include any additional text or explanations
    - Separate each name-meaning pair with a new line
    
    Example format:
    Ahmad - Praised one (اردو میں: تعریف شدہ) | Origin: Arabic
    Ali - Noble, elevated (اردو میں: بلند مرتبہ، شریف) | Origin: Arabic
    Fatima - Captivating (اردو میں: دلکش، موہنی) | Origin: Arabic`;
  }

  private constructDetailedNamePrompt(request: DetailedNameRequest): string {
    const { name } = request;
    
    return `Provide comprehensive details about the baby name "${name}" in both English and Urdu, including famous historical events, stories, and personalities.

    Provide the response in the following exact JSON format:
    {
      "name": "${name}",
      "meaning": "[Primary English meaning] (اردو میں: [Urdu translation])",
      "origin": "[Primary geographical/linguistic origin]",
      "etymology": "[Detailed etymology and linguistic roots in English] (اردو میں: [Urdu translation of etymology])",
      "alternativeMeanings": [
        "[Alternative meaning 1 in English] (اردو میں: [Urdu translation])",
        "[Alternative meaning 2 in English] (اردو میں: [Urdu translation])"
      ],
      "historicalReferences": [
        "[Historical reference 1 in English] (اردو میں: [Urdu translation])",
        "[Historical reference 2 in English] (اردو میں: [Urdu translation])"
      ],
      "famousHistory": [
        "[Famous historical event/story/personality 1 in English] (اردو میں: [Urdu translation])",
        "[Famous historical event/story/personality 2 in English] (اردو میں: [Urdu translation])",
        "[Famous historical event/story/personality 3 in English] (اردو میں: [Urdu translation])"
      ],
      "popularIn": ["[Region 1]", "[Region 2]", "[Region 3]"],
      "commonSpellings": ["[Spelling 1]", "[Spelling 2]"],
      "nicknames": ["[Nickname 1]", "[Nickname 2]"],
      "internationalVariants": {
        "[Language 1]": "[Variant 1]",
        "[Language 2]": "[Variant 2]"
      }
    }

    Requirements:
    - Provide accurate and comprehensive information in both English and Urdu
    - Include Urdu translations in proper Urdu script for meanings, etymology, historical references, and famous history
    - Focus on authentic cultural and historical context
    - For famousHistory, include famous personalities, historical events, religious stories, or cultural significance associated with the name
    - Include 2-3 items for each array field where applicable
    - Use proper JSON formatting
    - Write all Urdu text in proper Urdu script
    - Do not include any additional text outside the JSON
    - Make sure famousHistory contains meaningful historical context, famous people with this name, or significant events/stories related to the name`;
  }

  private parseResponse(responseText: string): GeneratedName[] {
    const names: GeneratedName[] = [];
    const lines = responseText.split('\n').filter(line => line.trim());
    
    for (const line of lines) {
      const trimmedLine = line.trim();
      if (trimmedLine && trimmedLine.includes(' - ')) {
        // Split by ' - ' first to get name and the rest
        const [name, rest] = trimmedLine.split(' - ', 2);
        
        if (name && rest) {
          // Check if there's origin information
          let meaning = rest;
          let origin = undefined;
          
          if (rest.includes(' | Origin: ')) {
            const [meaningPart, originPart] = rest.split(' | Origin: ', 2);
            meaning = meaningPart;
            origin = originPart;
          }
          
          names.push({
            name: name.trim(),
            meaning: meaning.trim(),
            origin: origin?.trim()
          });
        }
      }
    }
    
    return names;
  }

  private parseDetailedResponse(responseText: string): GeneratedName {
    try {
      // Clean the response text to extract JSON
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No JSON found in response');
      }
      
      const jsonData = JSON.parse(jsonMatch[0]);
      return jsonData as GeneratedName;
    } catch (error) {
      throw new Error('Failed to parse detailed name response');
    }
  }

  private async makeApiCall(prompt: string): Promise<any> {
    const apiKey = getApiKey();

    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.9,
          topK: 1,
          topP: 1,
          maxOutputTokens: 2048,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      })
    });

    if (!response.ok) {
      if (response.status === 403) {
        throw new Error('API key is invalid or has insufficient permissions. Please check your API key in settings.');
      } else if (response.status === 429) {
        throw new Error('API rate limit exceeded. Please try again later or use your own API key for higher limits.');
      }
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content || !data.candidates[0].content.parts) {
      throw new Error('Invalid response format from Gemini API');
    }

    return data.candidates[0].content.parts[0].text;
  }

  async generateNames(request: NameGenerationRequest): Promise<NameGenerationResponse> {
    try {
      const prompt = this.constructPrompt(request);
      const generatedText = await this.makeApiCall(prompt);
      const names = this.parseResponse(generatedText);
      
      if (names.length === 0) {
        throw new Error('No valid names could be parsed from the response');
      }

      return {
        names,
        success: true
      };
    } catch (error) {
      console.error('Gemini API Error:', error);
      return {
        names: [],
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred'
      };
    }
  }

  async findNameMeanings(request: NameMeaningRequest): Promise<NameMeaningResponse> {
    try {
      const prompt = this.constructMeaningPrompt(request);
      const generatedText = await this.makeApiCall(prompt);
      const names = this.parseResponse(generatedText);
      
      if (names.length === 0) {
        throw new Error('No valid name meanings could be parsed from the response');
      }

      return {
        names,
        success: true
      };
    } catch (error) {
      console.error('Gemini API Error:', error);
      return {
        names: [],
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred'
      };
    }
  }

  async findSimilarNames(request: SimilarNamesRequest): Promise<SimilarNamesResponse> {
    try {
      const prompt = this.constructSimilarNamesPrompt(request);
      const generatedText = await this.makeApiCall(prompt);
      const names = this.parseResponse(generatedText);
      
      if (names.length === 0) {
        throw new Error('No valid similar names could be parsed from the response');
      }

      return {
        names,
        success: true
      };
    } catch (error) {
      console.error('Gemini API Error:', error);
      return {
        names: [],
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred'
      };
    }
  }

  async getDetailedNameInfo(request: DetailedNameRequest): Promise<DetailedNameResponse> {
    try {
      const prompt = this.constructDetailedNamePrompt(request);
      const generatedText = await this.makeApiCall(prompt);
      const name = this.parseDetailedResponse(generatedText);
      
      return {
        name,
        success: true
      };
    } catch (error) {
      console.error('Gemini API Error:', error);
      return {
        name: { name: request.name, meaning: 'Unable to fetch details' },
        success: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred'
      };
    }
  }
}

export const geminiApiService = new GeminiApiService();