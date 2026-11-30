import { error } from '@sveltejs/kit';
import { work } from '$lib/data/work';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => work.map(({ slug }) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const item = work.find((entry) => entry.slug === params.slug);
	if (!item) error(404, 'Project not found');
	return { item };
};
