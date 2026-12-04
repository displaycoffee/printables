/* Styles */
import './styles/mtg.scss';

/* Packages */
import { Fragment } from 'react';

/* Scripts */
import type { LabelsProps, LabelValueProps, TopLoadersProps, TopLoadersRowProps } from './scripts/mtg-types';
import { useAppContext } from '@/context/scripts/context-hooks';
import { dividerLabels } from './scripts/dividers';
import { drawerLabels } from './scripts/drawers';
import { tokenLabels } from './scripts/tokens';
import { topLoaders } from './scripts/top-loaders';

/* Components */
import { Page } from '@/components/page/Page';
import { Image } from '@/components/image/Image';

export const Dividers = () => {
	const { utils } = useAppContext();
	const labels = utils.chunk(dividerLabels, 78);

	return labels.map((loader, index) => {
		return (
			<Page key={index} size={'x05'}>
				<LabelsWrapper values={loader} />
			</Page>
		);
	});
};

export const Drawers = () => {
	const { utils } = useAppContext();
	const labels = utils.chunk(drawerLabels, 66);

	return labels.map((loader, index) => {
		return (
			<Page key={index}>
				<LabelsWrapper type={'drawer'} values={loader} />
			</Page>
		);
	});
};

export const LabelsWrapper = (props: LabelsProps) => {
	const { type = 'divider', values } = props;
	const { utils } = useAppContext();

	return (
		<div className={`mtg-${type}s mtg-labels row row-auto row-wrap row-justify-content-center`}>
			{values.map((value, index) => {
				const valueHandle = value.subTitle ? `${value.title} ${value.subTitle}` : value.title;

				return (
					<div className={`mtg-${type} mtg-${type}-${utils.handleize(valueHandle)} mtg-label column`} key={`${valueHandle}-${index}`}>
						<div className="mtg-label-content row row-auto row-nowrap row-justify-content-center row-align-items-center">
							<LabelValue value={value} />
						</div>
					</div>
				);
			})}
		</div>
	);
};

export const LabelValue = (props: LabelValueProps) => {
	const { limit = 62, value } = props;
	const { utils } = useAppContext();

	return (
		<>
			<h6 className="mtg-label-title">
				{value.title}
				{value.color ? <span className="mtg-label-color"> &#123;{value.color}&#125;</span> : null}
			</h6>
			{value.subTitle ? <div className="mtg-label-subtitle">{utils.truncate(value.subTitle, limit)}</div> : null}
		</>
	);
};

export const Tokens = () => {
	const { utils } = useAppContext();
	const tokens = utils.chunk(tokenLabels, 51);

	return tokens.map((token, index) => {
		return (
			<Page key={index} size={'x05'}>
				<div className="mtg-tokens mtg-labels row row-auto row-wrap row-justify-content-center">
					{token.map((value, tokenIndex) => {
						const valueHandle = value.right ? `${value.left.title} ${value.right.title}` : value.left.title;
						const columns = value.right ? [value.left, value.right] : [value.left];
						const subTitleLimit = value.right ? 36 : 82;

						return (
							<div
								className={`mtg-token mtg-token-${utils.handleize(valueHandle)} mtg-label column`}
								key={`${valueHandle}-${tokenIndex}`}
							>
								<div className="mtg-token-row row row-auto row-nowrap row-justify-content-center">
									{columns.map((column, columnIndex) => (
										<Fragment key={columnIndex}>
											<div className={`mtg-token-column mtg-token-column-${columnIndex == 0 ? 'left' : 'right'}`}>
												<LabelValue limit={subTitleLimit} value={column} />
											</div>
											{value.right && columnIndex == 0 ? (
												<div className="mtg-token-column mtg-token-column-separator"></div>
											) : null}
										</Fragment>
									))}
								</div>
							</div>
						);
					})}
				</div>
			</Page>
		);
	});
};

export const TopLoaders = () => {
	const { utils } = useAppContext();
	const loaders = utils.chunk(topLoaders, 4);

	return loaders.map((loader, index) => {
		return (
			<Page key={index}>
				<TopLoadersWrapper values={loader} />
			</Page>
		);
	});
};

export const TopLoadersWrapper = (props: TopLoadersProps) => {
	const { values } = props;

	return (
		<div className="mtg-top-loaders row row-auto row-wrap row-spacing-20 row-justify-content-center">
			{values.map((value, index) => (
				<TopLoadersRow index={index} value={value} key={`${value.title}-${index}`} />
			))}
		</div>
	);
};

export const TopLoadersRow = (props: TopLoadersRowProps) => {
	const { index, value } = props;
	const { utils } = useAppContext();

	return (
		<div className={`mtg-top-loader mtg-top-loader-${utils.handleize(value.title)}-${index} column`}>
			<Image alt={value.title} hasLazy={false} image={value.image} wrapperClasses={['fit']} />
			<div className="mtg-top-loader-overlay">
				<h2 className="mtg-top-loader-title h1">{value.title}</h2>
				{value?.subTitle ? <h3 className="mtg-top-loader-subtitle h4">{value.subTitle}</h3> : null}
			</div>
		</div>
	);
};
