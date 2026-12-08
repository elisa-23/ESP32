import { getRequestURL, proxyRequest } from 'h3';

export default defineEventHandler((event) => {
    const config = useRuntimeConfig(event);
    const requestUrl = getRequestURL(event);
    const upstreamUrl = new URL(`${requestUrl.pathname}${requestUrl.search}`, config.djangoApiBaseUrl);

    return proxyRequest(event, upstreamUrl.toString());
});
