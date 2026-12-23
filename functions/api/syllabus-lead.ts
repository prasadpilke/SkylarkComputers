import { handleSyllabusLead } from "../../server/handlers";
import { send } from "../../server/smtp";

export const onRequestPost: PagesFunction = ({ request, env }) => handleSyllabusLead(request as unknown as Request, env, send) as never;
