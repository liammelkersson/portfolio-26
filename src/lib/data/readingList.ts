export interface Book {
	title: string;
	author: string;
	coverUrl: string;
}

export interface ReadingList {
	/** Books being read now, shown first */
	current: Book[];
	finished: Book[];
}

/** ISO date, YYYY-MM-DD — bump when the list changes */
export const READING_LIST_UPDATED_ON = '2026-12-27';

export const readingList: ReadingList = {
	current: [
		{
			title: 'The Iliad',
			author: 'Homer',
			coverUrl: '/books/the-iliad-wilson-200.webp'
		},
		{
			title: 'The Count of Monte Cristo',
			author: 'Alexandre Dumas',
			coverUrl: '/books/the-count-of-monte-cristo-200.webp'
		}
	],
	finished: [
		{
			title: 'White Nights',
			author: 'Fyodor Dostoyevsky',
			coverUrl: '/books/white-nights-penguin-200.webp'
		},
		{
			title: 'The Bell Jar',
			author: 'Sylvia Plath',
			coverUrl: '/books/the-bell-jar-200.webp'
		},
		{
			title: 'East of Eden',
			author: 'John Steinbeck',
			coverUrl: '/books/east-of-eden-200.webp'
		},
		{
			title: 'Stoner',
			author: 'John Williams',
			coverUrl: '/books/stoner-nyrb-200.webp'
		},
		{
			title: 'The Stranger',
			author: 'Albert Camus',
			coverUrl: '/books/the-stranger-vintage-200.webp'
		},
		{
			title: 'The Metamorphosis',
			author: 'Franz Kafka',
			coverUrl: '/books/the-metamorphosis-200.webp'
		},
		{
			title: 'Frankenstein',
			author: 'Mary Shelley',
			coverUrl: '/books/frankenstein-1818-200.webp'
		},
		{
			title: 'The Creative Act',
			author: 'Rick Rubin',
			coverUrl: '/books/the-creative-act-200.webp'
		},
		{
			title: 'The Practice of Not Thinking',
			author: 'Ryunosuke Koike',
			coverUrl: '/books/the-practice-of-not-thinking-200.webp'
		}
	]
};

/** Books being read now come first, then finished books in listed order. */
export function recentBooks(list: ReadingList): Book[] {
	return [...list.current, ...list.finished];
}
