/* Scripts */
import type { NavigationMapType } from './navigation-types';
import { navigationUtils } from './navigation-utils';

const { create } = navigationUtils;

export const navigationHeader: NavigationMapType = {
	...create({ key: 'index', label: 'Home', url: '/' }),
	...create({ key: 'mtg-dividers', label: 'MTG Dividers' }),
	...create({ key: 'mtg-tokens', label: 'MTG Tokens' }),
	...create({ key: 'mtg-drawers', label: 'MTG Drawers' }),
	...create({ key: 'mtg-top-loaders', label: 'Top Loaders' }),
};
