/* Styles */
import './styles/page.scss';

/* Scripts */
import type { PageProps } from './scripts/page-types';

export const Page = (props: PageProps) => {
	const { children, size = 'x1' } = props;
	const showBoundary = false;

	return (
		<div className={`page page-${size}`}>
			<div className={`page-content${showBoundary ? ' page-content-boundary' : ''} margin-trim`}>{children}</div>
		</div>
	);
};
