/* Type definitions */
type Label = {
	color?: string;
	subTitle?: string;
	title: string;
};

type LabelConfig = {
	title?: string;
	values: string[];
};

type LabelValue = {
	limit?: number;
	value: Label;
};

type Labels = {
	type?: 'divider' | 'drawer';
	values: Label[];
};

type Token = {
	left: Label;
	right?: Label;
};

type TopLoader = {
	image: string;
	subTitle?: string;
	title: string;
};

type TopLoaderConfig = {
	files: string[];
	path: string;
	subTitle?: string;
	title: string;
};

type TopLoaders = {
	values: TopLoader[];
};

type TopLoadersRow = {
	index: number;
	value: TopLoader;
};

/* Export types */
export type LabelType = Label;

export type LabelConfigType = LabelConfig;

export type TokenType = Token;

export type TopLoaderType = TopLoader;

export type TopLoaderConfigType = TopLoaderConfig;

/* Export prop types */
export type LabelsProps = Labels;

export type LabelValueProps = LabelValue;

export type TopLoadersProps = TopLoaders;

export type TopLoadersRowProps = TopLoadersRow;
