import type { MirrorItem } from './types';

export const getHtml = async (url: string, options: RequestInit = {}): Promise<string> => {
	const res = await fetch(url, options);
	if (!res.ok) {
		throw new Error(`Failed to fetch html: ${url}, ${res.statusText}`);
	}
	return res.text();
};

export const getNonce = async (url: string, nonceKey: string) => {
	const formData = new FormData();
	formData.set('action', nonceKey);

	const req = await fetch(url, {
		method: 'POST',
		body: formData
	});

	const nonce = await req.json();
	return nonce.data;
};

export const getIframeUrl = async (
	url: string,
	nonce: string,
	actionKey: string,
	data: MirrorItem
) => {
	const bodyData = new URLSearchParams();
	bodyData.set('id', data.id.toString());
	bodyData.set('i', data.i.toString());
	bodyData.set('q', data.q);
	bodyData.set('nonce', nonce);
	bodyData.set('action', actionKey);

	const req = await fetch(url, {
		method: 'POST',
		headers: {
			accept: '*/*',
			'accept-language': 'en-US,en;q=0.5',
			'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
			'x-requested-with': 'XMLHttpRequest',
			'User-Agent':
				'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
			Referer: 'https://otakudesu.best/episode/hykno-s2-episode-1-sub-indo/'
		},

		body: bodyData.toString()
	});

	const res = await req.json();
	return res.data;
};

export const parseIframe = (data: string) => {
	const html = atob(data);
	const match = html.match(/<iframe[^>]*\s+src=["']([^"']+)["']/i)?.[1];
	if (!match) throw new Error('Iframe url not found');

	return match;
};
