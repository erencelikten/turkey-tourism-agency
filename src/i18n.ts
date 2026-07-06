import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      brand: "Nujel'm",
      nav: {
        about: "About",
        privateTours: "Private Tours",
        guaranteedDeparture: "Guaranteed Departure",
        specialInterest: "Special Interest",
        sustainability: "Sustainability",
        contact: "Contact Us"
      },
      hero: {
        subtitle: "EXCLUSIVE TRAVEL EXPERIENCES",
        text1: "Welcome to Nujel'm",
        text2: "Feel the magic of Cappadocia",
        text3: "Discover with tailor-made journeys",
        explore: "EXPLORE TOURS",
        view: "VIEW DOSSIER",
        scroll: "SCROLL TO DISCOVER"
      }
    }
  },
  tr: {
    translation: {
      brand: "Nujel'm",
      nav: {
        about: "Hakkımızda",
        privateTours: "Özel Turlar",
        guaranteedDeparture: "Garantili Turlar",
        specialInterest: "Özel İlgi Turları",
        sustainability: "Sürdürülebilirlik",
        contact: "İletişim"
      },
      hero: {
        subtitle: "SEÇKİN SEYAHAT DENEYİMLERİ",
        text1: "Nujel'm'e Hoş Geldiniz",
        text2: "Kapadokya'nın büyüsünü hissedin",
        text3: "Özel turlarla keşfetmeye başlayın",
        explore: "TURLARI İNCELE",
        view: "DOSYAYI GÖR",
        scroll: "KEŞFETMEK İÇİN KAYDIRIN"
      }
    }
  },
  es: {
    translation: {
      brand: "Nujel'm",
      nav: {
        about: "Sobre nosotros",
        privateTours: "Tours Privados",
        guaranteedDeparture: "Salidas Garantizadas",
        specialInterest: "Interés Especial",
        sustainability: "Sostenibilidad",
        contact: "Contacto"
      },
      hero: {
        subtitle: "EXPERIENCIAS DE VIAJE EXCLUSIVAS",
        text1: "Bienvenidos a Nujel'm",
        text2: "Siente la magia de Capadocia",
        text3: "Descubre con viajes a medida",
        explore: "EXPLORAR TOURS",
        view: "VER DOSIER",
        scroll: "DESPLÁZATE PARA DESCUBRIR"
      }
    }
  },
  ru: {
    translation: {
      brand: "Nujel'm",
      nav: {
        about: "О нас",
        privateTours: "Частные Туры",
        guaranteedDeparture: "Гарантированные туры",
        specialInterest: "Особый интерес",
        sustainability: "Устойчивость",
        contact: "Контакт"
      },
      hero: {
        subtitle: "ЭКСКЛЮЗИВНЫЕ ВПЕЧАТЛЕНИЯ",
        text1: "Добро пожаловать в Nujel'm",
        text2: "Почувствуйте магию Каппадокии",
        text3: "Откройте для себя индивидуальные путешествия",
        explore: "ИССЛЕДОВАТЬ ТУРЫ",
        view: "СМОТРЕТЬ ДОСЬЕ",
        scroll: "ПРОКРУТИТЕ ДЛЯ ОТКРЫТИЯ"
      }
    }
  },
  de: {
    translation: {
      brand: "Nujel'm",
      nav: {
        about: "Über uns",
        privateTours: "Privattouren",
        guaranteedDeparture: "Garantierte Abreise",
        specialInterest: "Besonderes Interesse",
        sustainability: "Nachhaltigkeit",
        contact: "Kontakt"
      },
      hero: {
        subtitle: "EXKLUSIVE REISEERLEBNISSE",
        text1: "Willkommen bei Nujel'm",
        text2: "Spüren Sie die Magie Kappadokiens",
        text3: "Entdecken Sie maßgeschneiderte Reisen",
        explore: "TOUREN ENTDECKEN",
        view: "DOSSIER ANSEHEN",
        scroll: "SCROLLEN ZUM ENTDECKEN"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "tr", // Default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
