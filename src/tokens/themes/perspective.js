import { baseTheme } from '../base.js';
import { extendTheme } from '../extendTheme.js';

export default extendTheme(baseTheme, {
  name: 'perspective',
  label: 'Perspective grid',
  background: { type: 'perspectiveGrid' },
});
