/* Scripts */
import type { LabelType } from './mtg-types';

export const tokenDefinitions = {
	angel: { title: `Angel`, color: `W`, subTitle: `4/4, Flying` },
	angel2: { title: `Angel`, color: `W`, subTitle: `4/4, Flying, Vigilance` },
	beast: { title: `Beast`, color: `G`, subTitle: `3/3` },
	bird: { title: `Bird`, color: `W`, subTitle: `1/1, Flying` },
	bird2: { title: `Bird`, color: `G`, subTitle: `2/2, Whenever a land you control enters, this token gets +1/+0 until end of turn.` },
	cadet: { title: `Cadet`, subTitle: `2/2` },
	clue: { title: `Clue`, subTitle: `{2}, Sacrifice this token: Draw a card.` },
	copy: { title: `Copy`, subTitle: `This token can be used to represent a copy of something else.` },
	demon: { title: `Demon`, color: `B`, subTitle: `5/5, Flying` },
	dragon: { title: `Dragon`, color: `R`, subTitle: `4/4, Flying` },
	dragon2: { title: `Dragon`, color: `R`, subTitle: `5/5, Flying` },
	dragon3: { title: `Dragon`, color: `R`, subTitle: `6/6, Flying` },
	dwarf: { title: `Dwarf`, color: `R`, subTitle: `2/2` },
	elemental: { title: `Elemental`, color: `R`, subTitle: `1/1` },
	elemental2: { title: `Elemental`, color: `UR`, subTitle: `3/3, Flying` },
	elephant: { title: `Elephant`, color: `G`, subTitle: `3/3` },
	humanCitizen: { title: `Human Citizen`, color: `WG`, subTitle: `1/1` },
	jace: { title: `Jace`, color: `U`, subTitle: `-1: Surveil 1, -3: Draw a card.` },
	myr: { title: `Myr`, subTitle: `1/1` },
	treasure: { title: `Treasure`, subTitle: `↷, Sacrifice this token: Add one mana of any color.` },
} satisfies Record<string, LabelType>;
