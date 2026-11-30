/* Scripts */
import type { LabelType } from './mtg-types';

export const tokenDefinitions = {
	angel: { title: `Angel`, color: `W`, subTitle: `4/4, Flying` },
	angel2: { title: `Angel`, color: `W`, subTitle: `4/4, Flying, Vigilance` },
	beast: { title: `Beast`, color: `G`, subTitle: `3/3` },
	bird: { title: `Bird`, color: `W`, subTitle: `1/1, Flying` },
	bird2: { title: `Bird`, color: `G`, subTitle: `2/2, Whenever a land you control enters, this token gets +1/+0 until end of turn.` },
	cadet: { title: `Cadet`, subTitle: `2/2` },
	clue: { title: `Clue`, subTitle: `(2), Sacrifice this token: Draw a card.` },
	copy: { title: `Copy`, subTitle: `This token can be used to represent a copy of something else.` },
	humanCitizen: { title: `Human Citizen`, color: `WG`, subTitle: `1/1` },
	jace: { title: `Jace`, color: `U`, subTitle: `-1: Surveil 1, -3: Draw a card.` },
	myr: { title: `Myr`, subTitle: `1/1` },
} satisfies Record<string, LabelType>;
