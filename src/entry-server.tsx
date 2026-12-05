import { renderToString } from 'react-dom/server';
import { Landing } from './Landing';

export { FAQ_ITEMS } from './faq';

export function render(): string {
  return renderToString(<Landing />);
}
