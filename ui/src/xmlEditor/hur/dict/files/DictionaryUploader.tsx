import { ChangeEvent, useRef } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { FileLoader } from '../../../../forms/FileLoader';
import { readDict } from './dictionaryFileManager';
import { readEnglishTranslations, englishTranslationsFileName } from
  '../../translations/files/englishTranslationsFileManager';
import { readReferences, referencesFileName } from '../../references/files/referencesFileManager';
import { readNumericIDs, numericIDsFileName } from '../../numericIDs/files/numericIDsFileManager';
import { dictionaryConfigSelector } from '../../../../newStore';

const uploadAdditionalFilesQuestion = 'Upload English translations, references, and stem numbers?';

interface IProps {
  onUpload: () => void;
  onEnglishTranslationsUpload?: () => void;
  onReferencesUpload?: () => void;
  onNumericIDsUpload?: () => void;
}

export function DictionaryUploader({onUpload,
  onEnglishTranslationsUpload,
  onReferencesUpload,
  onNumericIDsUpload,
}: IProps) {
  
  const {t} = useTranslation('common');
  const dictionaryConfig = useSelector(dictionaryConfigSelector);
  const {uploadAdditionalFilesWithTheHurrianDictionary} = dictionaryConfig;
  
  const onLoad = async (f: File) => {
      readDict(f).then(() => {
        if (uploadAdditionalFilesWithTheHurrianDictionary && confirm(uploadAdditionalFilesQuestion)) {
          if (fileInput.current) {
            fileInput.current.click();
          }
        } else {
          onUpload();
        }
      });
  };

  const fileInput = useRef<HTMLInputElement | null>(null);

  async function handleAdditionalFiles(event: ChangeEvent<HTMLInputElement>): Promise<void> {
    if (event.target.files) {
      for (const file of event.target.files) {
        switch(file.name) {
          case englishTranslationsFileName:
            await readEnglishTranslations(file).then(
              () => onEnglishTranslationsUpload?.()
            );
            break;
          case numericIDsFileName:
            await readNumericIDs(file).then(
              () => onNumericIDsUpload?.()
            );
            break;
          case referencesFileName:
            await readReferences(file).then(
              () => onReferencesUpload?.()
            );
            break;
        }
      }
    }
    onUpload();
  }
  
  return (<>
    <FileLoader accept="application/JSON" onLoad={onLoad} text={t('uploadDictionary')}/>

    <input type="file" onChange={handleAdditionalFiles} accept="application/JSON" ref={fileInput} hidden multiple/>
  </>);
}
