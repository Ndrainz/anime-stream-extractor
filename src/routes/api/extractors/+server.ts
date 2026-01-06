import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import type { DataContent } from '$lib/types';
import { getIframeUrl, getNonce, parseIframe } from '$lib/utils';
import { ACTION_KEY, API_URL, NONCE_KEY } from '$lib/constants';

export const GET: RequestHandler = async () => {
	const data: DataContent[] = [
		{ id: 174965, i: 0, q: '360p' },
		{ id: 174965, i: 1, q: '360p' },
		{ id: 174965, i: 2, q: '360p' },
		{ id: 174965, i: 3, q: '360p' },
		{ id: 174965, i: 0, q: '480p' },
		{ id: 174965, i: 1, q: '480p' },
		{ id: 174965, i: 2, q: '480p' },
		{ id: 174965, i: 3, q: '480p' },
		{ id: 174965, i: 4, q: '480p' },
		{ id: 174965, i: 0, q: '720p' },
		{ id: 174965, i: 1, q: '720p' },
		{ id: 174965, i: 2, q: '720p' },
		{ id: 174965, i: 3, q: '720p' }
	];

	const selected = data[10];
	const nonce = await getNonce(API_URL, NONCE_KEY);
	const iframe = await getIframeUrl(API_URL, nonce, ACTION_KEY, selected);
	const url = parseIframe(iframe);

	return json({
		url
	});
};
