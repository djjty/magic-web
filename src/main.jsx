import { render } from 'solid-js/web';
import '@fontsource-variable/syne';
import '@fontsource-variable/manrope';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import 'lenis/dist/lenis.css';
import './styles/global.css';
import App from './App';

document.documentElement.classList.add('js');
render(() => <App />, document.getElementById('root'));
