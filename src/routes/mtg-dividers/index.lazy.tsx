/* Packages */
import { createLazyFileRoute } from '@tanstack/react-router';

/* Components */
import { Dividers } from '@/components/mtg/MTG';

export const Route = createLazyFileRoute('/mtg-dividers/')({
	component: RouteComponent,
});

function RouteComponent() {
	return <Dividers />;
}
