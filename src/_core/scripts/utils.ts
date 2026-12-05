/* Packages */
import { utils as utilsShared, utilsBrowser as utilsBrowserShared } from '@displaycoffee/burmecia/utils';

/* Utils from @displaycoffee/burmecia (common), plus any custom scripts for this project */
export const utils: UtilsType = {
	...utilsShared,
	chunk: <T>(array: T[], chunkSize: number) => {
		const chunks: T[][] = [];

		// Create chunks of arrays
		for (let i = 0; i < array.length; i += chunkSize) {
			const chunk = array.slice(i, i + chunkSize);
			chunks.push(chunk);
		}

		return chunks;
	},
};

export const utilsBrowser: UtilsBrowserType = {
	...utilsBrowserShared,
};
