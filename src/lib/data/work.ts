export interface WorkTile {
	src: string;
	srcDark: string;
	alt: string;
}

export interface WorkItem {
	slug: string;
	title: string;
	/** Year range or category, shown in grey under the title. */
	meta: string;
	/** One line for the card and the page intro. */
	summary: string;
	/** Longer text on the project page, one string per paragraph. */
	body: string[];
	role: string;
	/** App icon, shown above the title on the project page. */
	icon: string;
	link?: { label: string; href: string };
	/** First tile is the cover on the home page. */
	tiles: WorkTile[];
}

const tiles = (slug: string, alts: string[]): WorkTile[] =>
	alts.map((alt, i) => {
		const n = String(i + 1).padStart(2, '0');
		return { src: `/work/${slug}/${n}.webp`, srcDark: `/work/${slug}/${n}-dark.webp`, alt };
	});

export const work: WorkItem[] = [
	{
		slug: 'awaio',
		icon: '/work/awaio/icon.webp',
		title: 'Awaio',
		meta: 'UX/UI Design, Marketing, Branding, Web',
		summary: 'Workplace app for booking rooms, desks, lockers and parking.',
		body: [
			'Awaio brings the office, your colleagues and the workday into one app. People book rooms, desks, lockers and parking from their phone, Outlook or the web, and admins run it all from a manager portal.',
			'I own the website, awaio.com, from structure and design to the roadmap. I also design the admin portal with the dev team and work on marketing, from SEO to campaigns.'
		],
		role: 'Website, product design, marketing',
		link: { label: 'awaio.com', href: 'https://awaio.com' },
		tiles: tiles('awaio', [
			'Awaio mobile app on two phones: today view and an office map',
			'awaio.com hero in a browser window',
			'Awaio admin portal shortcuts: book on behalf, service booking, deliveries and invites',
			'Awaio brand: logo, Figtree type and the colour palette',
			'Awaio app icon',
			'Awaio admin portal list of things that need attention, like devices and no-shows',
			'Awaio web app dashboard on a laptop',
			'Awaio admin portal with bookings on a floor map',
			'Awaio admin portal occupancy cards for desks, meeting rooms and parking'
		])
	},
	{
		slug: 'tally',
		icon: '/work/tally/icon.webp',
		title: 'Tally',
		meta: 'Web app, 2026',
		summary: 'Fast, local issue tracker for my own work and life.',
		body: [
			'Tally is the issue tracker I use every day. It runs locally, keeps work and personal stuff apart, and is quick to use from the keyboard and on a phone.',
			'I designed and built it to replace Linear for my own work. The screenshots use demo data.'
		],
		role: 'Design and development',
		tiles: tiles('tally', [
			'Tally home dashboard with repos, health checks and a to-do list',
			'Tally repo card with a running dev server and health checks',
			'Tally issue list grouped by status',
			'Tally home widget with issues in progress',
			'A Tally issue with its goal, activity and comments',
			'Tally issue properties: status, priority, labels and category',
			'Tally categories for issues outside a repo'
		])
	},
	{
		slug: 'postmark',
		icon: '/work/postmark/icon.webp',
		title: 'Postmark',
		meta: 'macOS app, 2026',
		summary: 'Native Mac mail app with one private inbox for all accounts.',
		body: [
			'Postmark is a mail app for the Mac. It puts all your accounts in one inbox and keeps your mail on your own machine.',
			'A side project I designed and built myself, from the app icon to the onboarding.'
		],
		role: 'Design and development',
		link: {
			label: 'Download',
			href: 'https://github.com/liammelkersson/postmark-releases/releases/latest'
		},
		tiles: tiles('postmark', [
			'Postmark unified inbox window',
			'Postmark message list with category tags and attachments',
			'Postmark subscriptions view: unsubscribe from senders you never open',
			'Postmark in the macOS Dock next to Finder, Safari and Messages',
			'Postmark Spam Shield flagging phishing and spoofed senders',
			'Postmark sidebar with all accounts, compose and mailboxes',
			'Postmark assistant panel next to an open message',
			'Postmark app icon: a red stamp',
			'Postmark settings: a passport with all connected accounts',
			'Postmark tracker blocking: 132 trackers blocked this week',
			'Postmark reply composer with quoted message',
			'Postmark onboarding: all your mail, one private inbox'
		])
	},
	{
		slug: 'boulder-tracker',
		icon: '/work/boulder-tracker/icon.webp',
		title: 'Boulder Tracker',
		meta: 'iOS & watchOS, 2026',
		summary: 'Climbing log for iPhone and Apple Watch.',
		body: [
			'Boulder Tracker logs bouldering sessions. Track sends and flashes by colour grade, follow your projects, and see your progress in a calendar, stats and a grade pyramid.',
			'It has an Apple Watch app, and a Live Activity keeps the session timer and quick-log buttons on the lock screen.'
		],
		role: 'Design and development',
		tiles: tiles('boulder-tracker', [
			'Boulder Tracker live session on iPhone next to the Apple Watch app with timer and heart rate',
			'Boulder Tracker problem card with flash, fall and send counters',
			'Boulder Tracker on two phones: home with time on the wall and recent activity, and the session calendar',
			'Boulder Tracker on three Apple Watches: start a session, grade picker and session summary',
			'Boulder Tracker quick log buttons for each colour grade',
			'Boulder Tracker profile with session stats and grade progression chart',
			'Boulder Tracker grade progression chart',
			'Boulder Tracker Live Activity: session timer with send, flash and attempt buttons',
			'Boulder Tracker app icon: a climbing shoe on a green tile',
			'Boulder Tracker session timer in the Dynamic Island'
		])
	},
	{
		slug: 'stammy',
		icon: '/work/stammy/icon.webp',
		title: 'Stammy',
		meta: 'Website, 2024',
		summary: 'Loyalty app for local businesses, website and brand.',
		body: [
			'Stammy is a loyalty app: regulars collect points at the places they already go to, and businesses get a simple way to reward them.',
			'I designed and built the website and the visual identity around the app.'
		],
		role: 'Website, brand',
		link: { label: 'stammy.se', href: 'https://stammy.se' },
		tiles: tiles('stammy', [
			'stammy.se on a laptop',
			'Stammy app balance card with pay and top-up buttons',
			'stammy.se hero in a browser window',
			'Stammy app icon next to the app on a phone'
		])
	}
];
