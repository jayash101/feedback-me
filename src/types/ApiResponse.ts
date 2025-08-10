import { Message } from "@/model/user.model";
import { CreateEmailResponseSuccess } from "resend";

export interface ApiResponse {
  success: boolean;
  message: string;
  data?:
    | Record<string, string | number | undefined>
    | CreateEmailResponseSuccess
    | null;
  isAcceptingMessages?: boolean;
  messages?: Array<Message>;
}
