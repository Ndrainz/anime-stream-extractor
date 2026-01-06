import { mockHtml } from '$lib/mock';
import { parseHTML } from 'linkedom';
import type { RequestHandler } from './$types';
import { json } from '@sveltejs/kit';

export const GET: RequestHandler = async () => {
	const html = mockHtml;
	const { document } = parseHTML(html);

	const items = document.querySelectorAll<HTMLAnchorElement>('.mirrorstream ul li a');
	const result = Array.from(items).map((item) => {
		const dataEncrypt = item.dataset.content;
		if (!dataEncrypt) {
			return null;
		}

		const data = JSON.parse(atob(dataEncrypt)) as {
			id: number;
			i: number;
			q: string;
		};

        return data
	});

    return json({
        result
    })
};
