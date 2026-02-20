import { useTranslation } from 'react-i18next';
import './LanguageSwitcher.css';

const LanguageSwitcher = () => {
    const { i18n } = useTranslation();
    const currentLang = i18n.language;

    return (
        <div className="language-switcher">
            <button
                onClick={() => i18n.changeLanguage('en')}
                className={currentLang === 'en' ? 'active' : ''}
                disabled={currentLang === 'en'}
            >
                EN
            </button>
            <span>|</span>
            <button
                onClick={() => i18n.changeLanguage('pt')}
                className={currentLang === 'pt' ? 'active' : ''}
                disabled={currentLang === 'pt'}
            >
                PT
            </button>
        </div>
    );
};

export default LanguageSwitcher;
