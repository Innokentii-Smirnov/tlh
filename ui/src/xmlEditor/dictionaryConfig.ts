export const dictionaryConfigKey = 'dictionaryPreferences';

export interface DictionaryConfig {
  fragmInSuffixDict: boolean;
  showUnclearForms: boolean;
  showFragmentaryGrammaticalMorphemes: boolean;
  uploadAdditionalFilesWithTheHurrianDictionary?: boolean;
}

export const defaultDictionaryConfig: DictionaryConfig = {
  fragmInSuffixDict: false,
  showUnclearForms: false,
  showFragmentaryGrammaticalMorphemes: false,
  uploadAdditionalFilesWithTheHurrianDictionary: false,
};

export const dictionaryConfigKeys = Object.keys(defaultDictionaryConfig);
