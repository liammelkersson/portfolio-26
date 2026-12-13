export interface CvEntry {
	period: string;
	title: string;
	org: string;
	/** Empty string = org renders without link */
	url: string;
	/** Self-hosted logo, 16px square */
	icon: string;
	description?: string;
}

export interface CvSection {
	title: string;
	entries: CvEntry[];
}

export const cv: CvSection[] = [
	{
		title: 'Experience',
		entries: [
			{
				period: 'now',
				title: 'Designer',
				org: 'Awaio',
				url: 'https://awaio.com',
				icon: '/timeline/awaio.webp',
				description: 'Websites, apps and brand for a workplace experience platform.'
			},
			{
				period: '2024',
				title: 'Design intern',
				org: 'Papaja',
				url: 'https://papaja.se',
				icon: '/timeline/papaja.webp',
				description: 'Worked on projects for Awaio, Mitigater and Stammy.'
			},
			{
				period: '2023',
				title: 'Teaching assistant',
				org: 'Jönköping University',
				url: 'https://ju.se',
				icon: '/timeline/ju.webp',
				description: 'Web & User Interface Design.'
			},
			{
				period: '2022',
				title: 'Media designer',
				org: 'Liberalerna',
				url: 'https://liberalerna.se',
				icon: '/timeline/liberalerna.webp',
				description: 'Digital design for a political campaign.'
			},
			{
				period: '2021',
				title: 'Freelance designer',
				org: '@westhamlatest',
				url: 'https://www.instagram.com/westhamlatest',
				icon: '/icons/instagram.svg',
				description: 'Design for the West Ham news account on Instagram.'
			}
		]
	},
	{
		title: 'Education',
		entries: [
			{
				period: '2022–2025',
				title: 'New Media Design',
				org: 'Jönköping University',
				url: 'https://ju.se',
				icon: '/timeline/ju.webp'
			}
		]
	},
	{
		title: 'Awards & scholarships',
		entries: [
			{
				period: '2024',
				title: 'Scholarship',
				org: 'Jönköpings Borgarekassa & Bjuggska Fonden',
				url: '',
				icon: '/timeline/ju.webp',
				description: 'For studies in craft and trade in Jönköping.'
			},
			{
				period: '2018–2024',
				title: 'Bengt Claessons Minne scholarship',
				org: 'Tranemo Kommun',
				url: 'https://www.tranemo.se/kommun-och-politik/stipendierochpriser/',
				icon: '/timeline/tranemo.webp',
				description: 'Awarded 2018, 2021 and 2024.'
			},
			{
				period: '2022',
				title: '3rd place, Graphical Profile of the Year',
				org: 'UF Älvsborg & Borås Tidning',
				url: '',
				icon: '/timeline/lapid.webp',
				description: 'For Lapid UF.'
			},
			{
				period: '2022',
				title: 'Scholarship for math tutoring',
				org: 'Tranemo Gymnasieskola',
				url: '',
				icon: '/timeline/tranemo.webp',
				description: 'Helped fellow students with upper secondary math.'
			}
		]
	}
];
