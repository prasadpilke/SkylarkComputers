import { handleEnquiry } from "../../server/handlers";

export const onRequest: PagesFunction = ({ request, env }) => handleEnquiry(request as unknown as Request, env) as never;
