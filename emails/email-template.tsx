import {
  // Button,
  Html,
  Body,
  Text,
  Head,
  Font,
  Preview,
  Section,
  Row,
  Heading,
} from "@react-email/components";

interface EmailTemplateProps {
  username: string;
  url?: string;
  otp: string;
}

export function EmailTemplate({ username, otp }: EmailTemplateProps) {
  return (
    <Html lang="en">
      <Head>
        <title>Verification Code</title>

        <Font
          fontFamily="Roboto"
          fallbackFontFamily="Verdana"
          webFont={{
            url: "https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap",
            format: "woff2",
          }}
          fontWeight={400}
          fontStyle="normal"
        />
      </Head>

      <Body>
        <Preview>Here&apos;s your verification code: {otp}</Preview>

        <Section>
          <Row>
            <Heading as="h2">Dear {username},</Heading>
          </Row>

          <Row>
            <Text>
              Please use the following verification code to complete your
              sign-in process: <strong>{otp}</strong>. If you did not request
              this code, you can safely ignore this email.
            </Text>
          </Row>

          <Row className="text-center">
            <Text className="text-3xl font-bold tracking-wider">{otp}</Text>
          </Row>

          {/* <Row>
            <Button href={`http://localhost:3000/api/send/${username}`}>
              Click me
            </Button>
          </Row> */}
        </Section>
      </Body>
    </Html>
  );
}
