import { parseHTML } from 'linkedom';
import { getHtml } from './utils';
import { USER_AGENT } from './constants';

export const desustream = async (url: string) => {
	const html = await getHtml(url, {
		headers: {
			'User-Agent': USER_AGENT
		}
	});

	const onedesu = (html: string) => {
		const { document } = parseHTML(html);
		const video = document.querySelector<HTMLSourceElement>('video source');

		if (!video?.src) {
			throw new Error('Source video is not found');
		}

		return video.src;
	};

	const arcg = (html: string) => {
		const regex = /var\s+vs\s*=\s*(\{[\s\S]*?\})/;
		const match = html.match(regex)?.[1];

		if (!match) {
			throw new Error('Source video is not found');
		}

		const fileMatch = html.match(/file\s*:\s*"([^"]+)"/);
		if (!fileMatch) {
			throw new Error('Video file not found');
		}

		return fileMatch[1];
	};

	if (url.includes('onedesu')) {
		return onedesu(html);
	}

	return arcg(html);
};
