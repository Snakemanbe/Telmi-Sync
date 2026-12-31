import { useCallback, useEffect, useState } from 'react'
import { useLocale } from '../../../Components/Locale/LocaleHooks.js'
import { useElectronListener } from '../../../Components/Electron/Hooks/UseElectronEvent.js'
import ModalLayoutPadded from '../../../Components/Modal/ModalLayoutPadded.js'
import ModalTitle from '../../../Components/Modal/ModalTitle.js'
import ModalContent from '../../../Components/Modal/ModalContent.js'
import ButtonsContainer from '../../../Components/Buttons/ButtonsContainer.js'
import ButtonIconTextCheck from '../../../Components/Buttons/IconsTexts/ButtonIconTextCheck.js'
import ButtonIconTextImage from '../../../Components/Buttons/IconsTexts/ButtonIconTextImage.js'
import ButtonIconTextMicrophone from '../../../Components/Buttons/IconsTexts/ButtonIconTextMicrophone.js'

import styles from './ModalTelmiOSCategories.module.scss'

const {ipcRenderer} = window.require('electron')

function ModalTelmiOSCategories ({telmiOS, onClose}) {
  const
    {getLocale} = useLocale(),
    [categories, setCategories] = useState([])

  useEffect(
    () => {
      if (telmiOS && telmiOS.drive) {
        ipcRenderer.send('telmios-categories-get', telmiOS)
      }
    },
    [telmiOS]
  )

  useElectronListener(
    'telmios-categories-data',
    (data) => {
      if (Array.isArray(data)) {
        setCategories(data)
      }
    },
    [setCategories]
  )

  const onToggleGrouped = useCallback(
    (name) => {
      setCategories((prev) => prev.map((c) => c.name === name ? {...c, grouped: !c.grouped} : c))
    },
    [setCategories]
  )

  const onSetImage = useCallback(
    (cat) => ipcRenderer.send('telmios-category-set-image', telmiOS, cat),
    [telmiOS]
  )

  const onGenerateAudio = useCallback(
    (cat) => ipcRenderer.send('telmios-category-generate-audio', telmiOS, cat),
    [telmiOS]
  )

  const onSave = useCallback(
    () => {
      ipcRenderer.send('telmios-categories-save', telmiOS, categories)
      onClose()
    },
    [telmiOS, categories, onClose]
  )

  return <ModalLayoutPadded isClosable={true}
                            onClose={onClose}>
    <ModalTitle>{getLocale('telmios-categories')} :</ModalTitle>
    <ModalContent>
      <p className={styles.meta}>{getLocale('telmios-categories-help')}</p>
      {
        categories.length === 0 ?
          <p className={styles.empty}>{getLocale('telmios-categories-empty')}</p> :
          <ul className={styles.list}>
            {
              categories.map((cat) => <li key={cat.name} className={styles.row}>
                {
                  cat.hasImage && cat.image ?
                    <img className={styles.thumb} src={cat.image} alt=""/> :
                    <div className={styles.thumbPlaceholder}>640×480</div>
                }
                <div className={styles.info}>
                  <span className={styles.name}>{cat.name}</span>
                  <span className={styles.meta}>
                    {cat.count} {getLocale('stories').toLowerCase()} · {cat.hasAudio ? 'MP3 ✓' : getLocale('telmios-category-no-audio')}
                  </span>
                </div>
                <label className={styles.toggleLabel}>
                  <input type="checkbox"
                         checked={cat.grouped}
                         onChange={() => onToggleGrouped(cat.name)}/>
                  <span>{getLocale('telmios-category-grouped')}</span>
                </label>
                <div className={styles.actions}>
                  <ButtonIconTextImage text="PNG"
                                       rounded={true}
                                       onClick={() => onSetImage(cat)}/>
                  <ButtonIconTextMicrophone text="TTS"
                                            rounded={true}
                                            onClick={() => onGenerateAudio(cat)}/>
                </div>
              </li>)
            }
          </ul>
      }
    </ModalContent>
    <ButtonsContainer>
      <ButtonIconTextCheck text={getLocale('save')}
                           rounded={true}
                           onClick={onSave}/>
    </ButtonsContainer>
  </ModalLayoutPadded>
}

export default ModalTelmiOSCategories
