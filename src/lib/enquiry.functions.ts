import { createServerFn } from "@tanstack/react-start";
import { enquirySchema } from "./enquiry";

export const sendEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    const { saveEnquiry } = await import("./enquiry.server");
    return saveEnquiry(data);
  });
