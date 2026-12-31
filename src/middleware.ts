import { defineMiddleware } from "astro:middleware";
import { listedRedirect } from "./listed-redirects";

export const onRequest = defineMiddleware((context, next) => {
	// Read the Host header directly; context.url can be rewritten behind a proxy.
	const target = listedRedirect(context.request.headers.get("host"), context.url.pathname);
	return target ? context.redirect(target, 301) : next();
});
