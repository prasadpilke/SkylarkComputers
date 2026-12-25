import { handleOtpSend } from "../../../server/handlers";
import { withRetry } from "../../../server/mail";
import { deliver } from "../../../server/smtp";

export const onRequest: PagesFunction = ({ request, env }) => handleOtpSend(request as unknown as Request, env, withRetry(deliver)) as never;
