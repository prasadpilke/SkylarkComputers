import { handleSyllabus } from "../../../server/handlers";

type Env = { ASSETS: Fetcher };

export const onRequest: PagesFunction<Env> = ({ request, env, params, waitUntil }) =>
  handleSyllabus(request as unknown as Request, env, String(params.slug), (url) => env.ASSETS.fetch(url.toString()) as unknown as Promise<Response>, waitUntil) as never;
