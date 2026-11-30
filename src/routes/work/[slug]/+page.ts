import { error } from '@sveltejs/kit';
import { work } from '$lib/data/work';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => work.map(({ slug }) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const index = work.findIndex((item) => item.slug === params.slug);
	if (index === -1) error(404, 'Project not found');
	return {
		item: work[index],
		next: work[(index + 1) % work.length]
	};
};
