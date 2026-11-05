import { renderToString } from 'react-dom/server';
import { CV_DATA } from './data';
import { App } from './App';
import { ContactsPage } from './contacts';

export { CV_DATA };
export { renderDocument, PAGE_ROUTES } from './document';

export function renderPage(kind: 'main' | 'contacts', lang: 'en' | 'ru', year: number) {
  const content = kind === 'contacts'
    ? renderToString(<ContactsPage initialLang={lang} year={year} />)
    : renderToString(<App initialLang={lang} year={year} />);
  return content;
}
