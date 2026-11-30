/* Scripts */
import type { TokenType } from './mtg-types';
import { tokenDefinitions as definition } from './token-definitions';

/* Initialize token labels (one entry per label, with a left and right column) */
export const tokenLabels: TokenType[] = [
	{
		left: definition.angel,
	},
	{
		left: definition.angel2,
	},
	{
		left: { title: `Angel`, color: `W`, subTitle: `3/3, Flying` },
		right: definition.angel,
	},
	{
		left: definition.angel,
		right: definition.clue,
	},
	{
		left: definition.angel,
		right: { title: `Demon`, color: `B`, subTitle: `5/5, Flying` },
	},
	{
		left: definition.angel,
		right: definition.myr,
	},
	{
		left: definition.angel,
		right: { title: `Spirit`, color: `W`, subTitle: `1/1, Flying` },
	},
	{
		left: definition.angel,
		right: {
			title: `The Monarch`,
			subTitle: `At the beginning of your end step, draw a card. Whenever a creature deals combat damage to you, its controller becomes the monarch.`,
		},
	},
	{
		left: definition.angel2,
		right: { title: `Zombie`, color: `B`, subTitle: `2/2` },
	},
	{
		left: { title: `Angelo`, color: `WG`, subTitle: `1/1` },
		right: { title: `Darkstar`, color: `WB`, subTitle: `2/2` },
	},
	{
		left: { title: `Ape`, color: `G`, subTitle: `3/3` },
		right: { title: `Zombie`, color: `U`, subTitle: `*/*` },
	},
	{
		left: { title: `Assassin`, color: `B`, subTitle: `1/1, Whenever this creature deals combat damage to a player, that player loses the game.` },
	},
	{
		left: {
			title: `Assassin`,
			color: `B`,
			subTitle: `1/1, Deathtouch, Whenever this creature deals damage to a planeswalker, destroy that planeswalker.`,
		},
	},
	{
		left: { title: `Avatar`, color: `W`, subTitle: `*/*, This creature's power and toughness are each equal to your life total.` },
	},
	{
		left: { title: `Azorius Senate`, color: `WU` },
	},
	{
		left: { title: `Bat`, color: `B`, subTitle: `1/1, Flying` },
	},
	{
		left: { title: `Bear`, color: `G`, subTitle: `4/4` },
	},
	{
		left: { title: `Bear`, color: `G`, subTitle: `2/2` },
	},
	{
		left: { title: `Beast`, color: `G`, subTitle: `4/4` },
	},
	{
		left: definition.beast,
	},
	{
		left: { title: `Beast`, color: `B`, subTitle: `3/3, Deathtouch` },
	},
	{
		left: definition.beast,
		right: { title: `Insect`, color: `B`, subTitle: `1/1, Flying` },
	},
	{
		left: definition.beast,
		right: { title: `Phyrexian Beast`, color: `G`, subTitle: `4/4` },
	},
	{
		left: definition.beast,
		right: { title: `Spider`, color: `G`, subTitle: `1/2, Reach` },
	},
	{
		left: definition.bird2,
	},
	{
		left: definition.bird,
	},
	{
		left: { title: `Bird`, color: `W`, subTitle: `3/3, Flying` },
	},
	{
		left: { title: `Bird`, color: `U`, subTitle: `2/2, Flying` },
	},
	{
		left: { title: `Bird`, color: `U`, subTitle: `2/2, Flying, Enchantment Creature` },
	},
	{
		left: { title: `Bird`, color: `W`, subTitle: `3/4, Flying` },
	},
	{
		left: definition.bird,
		right: { title: `Elephant`, color: `G`, subTitle: `3/3` },
	},
	{
		left: definition.bird,
		right: { title: `Monk`, color: `W`, subTitle: `1/1, Prowess` },
	},
	{
		left: definition.bird,
		right: definition.myr,
	},
	{
		left: definition.bird2,
		right: { title: `Wizard`, color: `B`, subTitle: `0/1, Whenever you cast a noncreature spell, this token deals 1 damage to each opponent.` },
	},
	{
		left: { title: `Bird Illusion`, color: `U`, subTitle: `1/1, Flying` },
	},
	{
		left: { title: `Bird Soldier`, color: `W`, subTitle: `4/4, Flying` },
		right: { title: `Axe`, subTitle: `Equipped creature gets +1/+0. Equip (2).` },
	},
	{
		left: { title: `Blood`, subTitle: `(1), ↷, Discard a card, Sacrifice this token: Draw a card.` },
		right: definition.clue,
	},
	{
		left: { title: `Boar`, color: `G`, subTitle: `2/2` },
	},
	{
		left: { title: `Borg`, subTitle: `1/1` },
		right: definition.clue,
	},
	{
		left: { title: `Brainiac`, color: `R`, subTitle: `1/1` },
	},
	{
		left: definition.cadet,
		right: { title: `Beast`, color: `G`, subTitle: `4/4, Trample` },
	},
	{
		left: definition.cadet,
		right: definition.jace,
	},
	{
		left: { title: `Cat`, color: `W`, subTitle: `2/2` },
	},
	{
		left: { title: `Cat Soldier`, color: `W`, subTitle: `1/1, Vigilance` },
	},
	{
		left: { title: `Centaur`, color: `G`, subTitle: `3/3` },
	},
	{
		left: { title: `Centaur`, color: `G`, subTitle: `3/3, Enchantment Creature` },
	},
	{
		left: {
			title: `City's Blessing`,
			subTitle: `Once you have ascended to the highest temple of Orazca, the power of the Immortal Sun is yours to wield forever.`,
		},
	},
	{
		left: {
			title: `Cleric`,
			color: `WB`,
			subTitle: `1/1, (3)WBB, ↷, Sacrifice this creature: Return a card named Deathpact Angel from your graveyard to the battlefield.`,
		},
	},
	{
		left: { title: `Cleric`, color: `W`, subTitle: `2/1, Enchantment Creature` },
	},
	{
		left: { title: `Clown Robot`, subTitle: `1/1` },
	},
	{
		left: definition.clue,
	},
	{
		left: { title: `Construct`, subTitle: `6/12, Trample` },
	},
	{
		left: { title: `Construct`, subTitle: `1/1, Defender` },
	},
	{
		left: { title: `Construct`, subTitle: `*/*` },
	},
	{
		left: { title: `Construct`, subTitle: `0/0, This crreature gets +1/+1 for each artifact you control.` },
	},
	{
		left: definition.copy,
		right: { title: `Golem`, subTitle: `3/3` },
	},
	{
		left: definition.copy,
		right: definition.humanCitizen,
	},
	{
		left: definition.copy,
		right: { title: `Spirit`, color: `WR`, subTitle: `2/2` },
	},
	{
		left: { title: `Crab`, color: `U`, subTitle: `0/3` },
	},
	{
		left: { title: `Cult of Rakdos`, color: `BR` },
	},
];
