import { mockHtml } from '$lib/mock';
import { parseHTML } from 'linkedom';
import type { RequestHandler } from './$types';
import { error, json } from '@sveltejs/kit';
import { getHtml } from '$lib/utils';
import type { MirrorItem } from '$lib/types';

export const GET: RequestHandler = async ({ url }) => {
	const urlParams = url.searchParams.get('url');

	if (!urlParams) {
		return json(
			{
				message: 'Missing query parameter: url'
			},
			{
				status: 400
			}
		);
	}

	const html = await getHtml(atob(urlParams));
	const { document } = parseHTML(html);

	const items = document.querySelectorAll<HTMLAnchorElement>('.mirrorstream ul li a');
	const result: MirrorItem[] = [];

	for (const item of Array.from(items)) {
		const name = item.textContent.trim();

		if (!name.includes('ondesu') && !name.includes('odstream')) {
			continue;
		}

		const dataEncrypt = item.dataset.content;
		if (!dataEncrypt) continue;

		const data = { ...JSON.parse(atob(dataEncrypt)), name } as MirrorItem;
		result.push(data);
	}

	return json({
		result
	});
};
