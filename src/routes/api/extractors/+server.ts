import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import type { MirrorItem } from '$lib/types';
import { getIframeUrl, getNonce, parseIframe } from '$lib/utils';
import { ACTION_KEY, API_URL, NONCE_KEY } from '$lib/constants';
import { desustream } from '$lib/extractors';

export const GET: RequestHandler = async () => {
	const data: MirrorItem[] = [
		{ id: 174606, i: 0, q: '360p' },
		{ id: 174606, i: 1, q: '360p' },
		{ id: 174606, i: 2, q: '360p' },
		{ id: 174606, i: 3, q: '360p' },
		{ id: 174606, i: 0, q: '480p' },
		{ id: 174606, i: 1, q: '480p' },
		{ id: 174606, i: 2, q: '480p' },
		{ id: 174606, i: 3, q: '480p' },
		{ id: 174606, i: 4, q: '480p' },
		{ id: 174606, i: 0, q: '720p' },
		{ id: 174606, i: 1, q: '720p' },
		{ id: 174606, i: 2, q: '720p' },
		{ id: 174606, i: 3, q: '720p' },
		{ id: 174606, i: 4, q: '720p' }
	];

	const selected = data[10]
	const nonce = await getNonce(API_URL, NONCE_KEY);
	const iframe = await getIframeUrl(API_URL, nonce, ACTION_KEY, selected);
	const url = parseIframe(iframe);

	console.log(url)

	const result = await desustream(url)
	console.log(result)

	return json({
		url
	});
};
