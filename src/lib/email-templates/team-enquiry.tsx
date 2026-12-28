import { Body, Container, Head, Heading, Html, Preview, Text } from "@react-email/components";
import { CONTACT } from "@/lib/data";
import type { TemplateEntry } from "./registry";

interface Props {
  email?: string;
  service?: string;
}

const text = { color: "#202630", fontSize: "15px", lineHeight: "24px", margin: "0 0 16px" };
const label = { color: "#697386", fontSize: "13px", margin: "0" };

function TeamEnquiry({ email = "", service = "" }: Props) {
  return (
    <Html lang="en">
      <Head />
      <Preview>A visitor sent an enquiry through the website</Preview>
      <Body style={{ backgroundColor: "#ffffff", fontFamily: "Arial, sans-serif", margin: 0 }}>
        <Container style={{ borderTop: "4px solid #D8BC83", padding: "32px 24px" }}>
          <Heading style={{ color: "#101D32", fontFamily: "Georgia, serif", fontSize: "26px", fontWeight: 600, margin: "0 0 20px" }}>
            New website enquiry
          </Heading>
          <Text style={label}>Service</Text>
          <Text style={text}>{service}</Text>
          <Text style={label}>Visitor’s email</Text>
          <Text style={text}>{email}</Text>
          <Text style={text}>Reply to this email to answer the visitor directly. Their name, phone number and full message are saved with the website’s enquiries.</Text>
        </Container>
      </Body>
    </Html>
  );
}

export const template = {
  component: TeamEnquiry,
  subject: "New website enquiry",
  displayName: "New enquiry for the team",
  to: CONTACT.email,
  previewData: { email: "visitor@example.com", service: "Property Sales" },
} satisfies TemplateEntry;
