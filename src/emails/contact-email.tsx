import {
  Body,
  Container,
  Head,
  Html,
  Preview,
  Text,
} from "@react-email/components";
import * as React from "react";

interface ContactEmailProps {
  name: string;
  whatRepresent: string;
  email: string;
  query: string;
  interestedInService: string;
  consultationTime: string;
}

export const ContactEmail = ({
  name,
  whatRepresent,
  email,
  interestedInService,
  consultationTime,
  query,
}: ContactEmailProps) => (
  <Html>
    <Head />
    <Preview>Upaaye Contact Query</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={paragraph}>Hi, I'm {name},</Text>
        <Text style={paragraph}>
          I represent: {whatRepresent?.toUpperCase()}
        </Text>
        <Text style={paragraph}>Email: {email}</Text>
        <Text style={paragraph}>I'm interested in {interestedInService}</Text>
        <Text style={paragraph}>Constulation Time: {consultationTime}</Text>
        <Text style={paragraph}>Query: {query}</Text>
      </Container>
    </Body>
  </Html>
);

ContactEmail.PreviewProps = {
  name: "Alan",
} as ContactEmailProps;

export default ContactEmail;

const main = {
  backgroundColor: "#ffffff",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
};

const container = {
  margin: "0 auto",
  padding: "20px 0 48px",
};

const logo = {
  margin: "0 auto",
};

const paragraph = {
  fontSize: "16px",
  lineHeight: "26px",
};

const btnContainer = {
  textAlign: "center" as const,
};

const button = {
  backgroundColor: "#5F51E8",
  borderRadius: "3px",
  color: "#fff",
  fontSize: "16px",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "block",
  padding: "12px",
};

const hr = {
  borderColor: "#cccccc",
  margin: "20px 0",
};

const footer = {
  color: "#8898aa",
  fontSize: "12px",
};
