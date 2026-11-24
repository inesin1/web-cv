import { renderToString } from 'react-dom/server';
import { CV_EN, CV_RU } from './data';
import { App } from './App';
import { ContactsPage } from './contacts';

export const CV_DATA = { en: CV_EN, ru: CV_RU };
export { renderDocument, PAGE_ROUTES } from './document';

export function renderPage(kind: 'main' | 'contacts', year: number) {
  const content = kind === 'contacts'
    ? renderToString(<ContactsPage year={year} />)
    : renderToString(<App year={year} />);
  return content;
}
