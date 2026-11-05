import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import './shared.css';
import { ContactsPage } from './contacts';
import type { Lang } from './data';

document.documentElement.classList.add('js');
const root = document.getElementById('root');
if (!root) throw new Error('root element not found');
const lang: Lang = document.documentElement.lang === 'ru' ? 'ru' : 'en';
hydrateRoot(root, <StrictMode><ContactsPage initialLang={lang} year={Number(root.dataset.year)} /></StrictMode>);
