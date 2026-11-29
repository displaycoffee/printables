/* Packages */
import { createLazyFileRoute } from '@tanstack/react-router';

/* Components */
import { Drawers } from '@/components/mtg/MTG';

export const Route = createLazyFileRoute('/mtg-drawers/')({
	component: RouteComponent,
});

function RouteComponent() {
	return <Drawers />;
}
