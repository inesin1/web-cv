import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import './shared.css';
import { App } from './App';

document.documentElement.classList.add('js');
const root = document.getElementById('root');
if (!root) throw new Error('root element not found');
hydrateRoot(root, <StrictMode><App year={Number(root.dataset.year)} /></StrictMode>);
