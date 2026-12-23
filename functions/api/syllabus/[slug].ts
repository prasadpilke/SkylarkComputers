import { handleSyllabus } from "../../../server/handlers";

type Env = { ASSETS: Fetcher };

export const onRequestGet: PagesFunction<Env> = ({ request, env, params }) =>
  handleSyllabus(request as unknown as Request, env, String(params.slug), (url) => env.ASSETS.fetch(url.toString()) as unknown as Promise<Response>) as never;
