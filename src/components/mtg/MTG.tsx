/* Styles */
import './styles/mtg.scss';

/* Packages */
import { Fragment } from 'react';

/* Scripts */
import type { LabelsProps, TopLoadersProps, TopLoadersRowProps } from './scripts/mtg-types';
import { useAppContext } from '@/context/scripts/context-hooks';
import { dividerLabels } from './scripts/divider-labels';
import { drawerLabels } from './scripts/drawer-labels';
import { tokenLabels } from './scripts/tokens';
import { topLoaders } from './scripts/top-loaders';

/* Components */
import { Page } from '@/components/page/Page';
import { Image } from '@/components/image/Image';

export const DividerLabels = () => {
	const { utils } = useAppContext();
	const labels = utils.chunk(dividerLabels, 66);

	return labels.map((loader, index) => {
		return (
			<Page key={index}>
				<LabelsWrapper values={loader} />
			</Page>
		);
	});
};

export const DrawerLabels = () => {
	const { utils } = useAppContext();
	const labels = utils.chunk(drawerLabels, 66);

	return labels.map((loader, index) => {
		return (
			<Page key={index}>
				<LabelsWrapper values={loader} />
			</Page>
		);
	});
};

export const LabelsWrapper = (props: LabelsProps) => {
	const { values } = props;
	const { utils } = useAppContext();

	return (
		<div className="mtg-labels row row-auto row-wrap row-justify-content-center">
			{values.map((value, index) => (
				<div className={`mtg-label mtg-label-${utils.handleize(value.title)}-${index} column`} key={`${value.title}-${index}`}>
					<div className="mtg-label-content row row-auto row-nowrap row-justify-content-center row-align-items-center">
						<h6 className="mtg-label-title">{value.title}</h6>
						{value.subTitle ? <span className="mtg-label-subtitle">{value.subTitle}</span> : null}
					</div>
				</div>
			))}
		</div>
	);
};

export const Tokens = () => {
	const { utils } = useAppContext();
	const tokens = utils.chunk(tokenLabels, 66);

	return tokens.map((token, index) => {
		return (
			<Page key={index}>
				<div className="mtg-tokens row row-auto row-wrap row-justify-content-center">
					{token.map((value, tokenIndex) => {
						// Set up two columns if value.right is present
						const columns = value.right ? [value.left, value.right] : [value.left];

						return (
							<div
								className={`mtg-token mtg-token-${utils.handleize(value.left.title)}-${tokenIndex} column`}
								key={`${value.left.title}-${tokenIndex}`}
							>
								<div className="mtg-token-row row row-auto row-nowrap row-justify-content-center">
									{columns.map((column, columnIndex) => (
										<Fragment key={columnIndex}>
											<div className={`mtg-token-column mtg-token-column-${columnIndex == 0 ? 'left' : 'right'}`}>
												<h6 className="mtg-token-title">
													{column.title}
													{column.color ? <span className="mtg-token-color"> ({column.color})</span> : null}
												</h6>
												{column.subTitle ? <span className="mtg-token-subtitle">{column.subTitle}</span> : null}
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
