export interface WorkItem {
	title: string;
	/** Year range or category, shown in grey under the title. */
	meta: string;
	href?: string;
	cover: string;
	coverAlt: string;
}

export const work: WorkItem[] = [
	{
		title: 'Awaio',
		meta: '2024–now',
		href: 'https://awaio.com',
		cover: '/work/awaio.webp',
		coverAlt: 'Awaio website hero: your office, colleagues and workday in one workplace app'
	},
	{
		title: 'Stammy',
		meta: '2024',
		href: 'https://stammy.se',
		cover: '/work/stammy.webp',
		coverAlt: 'Stammy website on a laptop with the Stammy app on a phone'
	},
	{
		title: 'Postmark',
		meta: 'Mac app, 2026',
		href: 'https://github.com/liammelkersson/postmark-releases/releases/latest',
		cover: '/work/postmark.webp',
		coverAlt: 'Postmark, a native Mac mail app, showing a unified inbox'
	},
	{
		title: 'Tally',
		meta: 'Web app, 2026',
		cover: '/work/tally.webp',
		coverAlt: 'Tally app icon'
	},
	{
		title: 'Boulder Tracker',
		meta: 'iOS & watchOS, 2026',
		cover: '/work/boulder-tracker.webp',
		coverAlt: 'Boulder Tracker app icon: a climbing shoe on a green tile'
	}
];
