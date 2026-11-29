/* Scripts */
import type { LabelConfigType, LabelType } from './mtg-types';
import { drawerWhite } from './drawers-white';
import { drawerBlue } from './drawers-blue';
import { drawerBlack } from './drawers-black';
import { drawerRed } from './drawers-red';
import { drawerGreen } from './drawers-green';
import { drawerMulticolor } from './drawers-multicolor';
import { drawerColorless } from './drawers-colorless';
import { drawerNonBasicLand } from './drawers-non-basic-land';
import { drawerBasicLand } from './drawers-basic-land';
import { drawerTokens } from './drawers-tokens';

const config: { [key: string]: LabelConfigType } = {
	white: {
		values: drawerWhite,
	},
	blue: {
		values: drawerBlue,
	},
	black: {
		values: drawerBlack,
	},
	red: {
		values: drawerRed,
	},
	green: {
		values: drawerGreen,
	},
	multicolor: {
		values: drawerMulticolor,
	},
	colorless: {
		values: drawerColorless,
	},
	nonBasicLand: {
		values: drawerNonBasicLand,
	},
	basicLand: {
		values: drawerBasicLand,
	},
	tokens: {
		values: drawerTokens,
	},
};

/* Function to push drawer loader values */
const addLabels = (value: LabelConfigType) => {
	value.values.forEach((label: string) => {
		drawerLabels.push({
			title: value?.title ?? label,
			subTitle: value?.title ? label : ``,
		});
	});
};

/* Initialize drawer loaders */
export const drawerLabels: LabelType[] = [];

/* Push drawer loaders */
addLabels(config.white);
addLabels(config.blue);
addLabels(config.black);
addLabels(config.red);
addLabels(config.green);
addLabels(config.multicolor);
addLabels(config.colorless);
addLabels(config.nonBasicLand);
addLabels(config.basicLand);
addLabels(config.tokens);
