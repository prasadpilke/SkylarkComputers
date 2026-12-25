import { handleOtpSend } from "../../../server/handlers";
import { sendMail } from "../../../server/mail";

export const onRequest: PagesFunction = ({ request, env }) => handleOtpSend(request as unknown as Request, env, sendMail) as never;
