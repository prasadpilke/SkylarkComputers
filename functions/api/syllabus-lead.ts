import { handleSyllabusLead } from "../../server/handlers";

export const onRequest: PagesFunction = ({ request, env }) => handleSyllabusLead(request as unknown as Request, env) as never;
