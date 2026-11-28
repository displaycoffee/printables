/* Packages */
import { createLazyFileRoute } from '@tanstack/react-router';

/* Components */
import { Tokens } from '@/components/mtg/MTG';

export const Route = createLazyFileRoute('/mtg-tokens/')({
	component: RouteComponent,
});

function RouteComponent() {
	return <Tokens />;
}
