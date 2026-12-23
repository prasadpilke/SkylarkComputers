import { handleOtpSend } from "../../../server/handlers";
import { send } from "../../../server/smtp";

export const onRequestPost: PagesFunction = ({ request, env }) => handleOtpSend(request as unknown as Request, env, send) as never;
