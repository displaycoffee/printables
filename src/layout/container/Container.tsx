/* Styles */
import './styles/container.scss';

/* Packages */
import { Link, Outlet } from '@tanstack/react-router';

/* Scripts */
import { useBodyClass } from '@displaycoffee/scripts/hooks-tanstack';
import { navigationHeader } from '@/components/navigation/scripts/navigation';

/* Components */
import { ErrorBoundary } from '@/components/error-boundary/ErrorBoundary';
import { Navigation } from '@/components/navigation/Navigation';

export const Container = () => {
	// Set body class using custom hook
	useBodyClass('index');

	return (
		<ErrorBoundary message={<ContainerError />}>
			<Navigation data={navigationHeader} direction={'vertical'} label={'Header Navigation'} />

			<Outlet />
		</ErrorBoundary>
	);
};

const ContainerError = () => {
	return (
		<p>
			Something went wrong. <Link to={'/'}>Go back</Link>.
		</p>
	);
};
