export interface ProfileLink {
	label: string;
	href: string;
	icon: string;
}

export const profileLinks: ProfileLink[] = [
	{
		label: 'liam@awaio.com',
		href: 'mailto:liam@awaio.com',
		icon: '/icons/awaio.webp'
	},
	{
		label: 'liammelkersson@live.se',
		href: 'mailto:liammelkersson@live.se',
		icon: '/icons/email.svg'
	},
	{
		label: 'LinkedIn',
		href: 'https://www.linkedin.com/in/liammelkersson',
		icon: '/icons/linkedin.svg'
	},
	{
		label: 'Dribbble',
		href: 'https://dribbble.com/liammelkersson',
		icon: '/icons/dribbble.svg'
	},
	{
		label: 'GitHub',
		href: 'https://github.com/liammelkersson',
		icon: '/icons/github.svg'
	},
	{
		label: 'Instagram',
		href: 'https://www.instagram.com/liammelkersson',
		icon: '/icons/instagram.svg'
	},
	{
		label: 'Pinterest',
		href: 'https://www.pinterest.com/liammelkersson',
		icon: '/icons/pinterest.svg'
	},
	{
		label: 'Spotify',
		href: 'https://open.spotify.com/user/liammelkersson',
		icon: '/icons/spotify.svg'
	},
	{
		label: 'Margins',
		href: 'https://margins.app/u/89b2e8838d1248fdacf0d1ebb7b1db1d',
		icon: '/icons/margins.webp'
	},
	{
		label: 'IMDb',
		href: 'https://www.imdb.com/user/p.m5offwgsw6skfk2i24rwgspupi',
		icon: '/icons/imdb.svg'
	},
	{
		label: 'MyAnimeList',
		href: 'https://myanimelist.net/animelist/altgirlsimp?status=7',
		icon: '/icons/myanimelist.svg'
	},
	{
		label: 'Discogs',
		href: 'https://www.discogs.com/user/altgirlsimp',
		icon: '/icons/discogs.svg'
	},
	{
		label: 'Strava',
		href: 'https://www.strava.com/athletes/40641208',
		icon: '/icons/strava.svg'
	},
	{
		label: 'Setlist.fm',
		href: 'https://www.setlist.fm/user/liammelkersson',
		icon: '/icons/setlist.png'
	}
];

const byLabel = (labels: string[]) =>
	labels.map((label) => profileLinks.find((link) => link.label === label)!);

/** Professional profiles, shown under "Work" in the contact block. */
export const workLinks = byLabel(['LinkedIn', 'GitHub', 'Dribbble']);

/** Personal profiles, shown under "Personal" in the contact block. */
export const personalLinks = byLabel([
	'Instagram',
	'Pinterest',
	'Spotify',
	'Margins',
	'IMDb',
	'MyAnimeList',
	'Discogs',
	'Strava',
	'Setlist.fm'
]);
