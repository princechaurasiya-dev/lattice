import { betterAuth } from "better-auth";
import { prismaAdapter } from "@better-auth/prisma-adapter";
import prisma from "../config/database.config";
import { sendEmail } from "../lib/email.lib";

const secret = process.env.BETTER_AUTH_SECRET;
const baseURL = process.env.BETTER_AUTH_URL;

if (!secret) {
  throw new Error("BETTER_AUTH_SECRET is not configured");
}

if (!baseURL) {
  throw new Error("BETTER_AUTH_URL is not configured");
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });

const emailLayout = (content: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Lattice</title>
</head>

<body style="
  margin: 0;
  padding: 40px 16px;
  background-color: #08090b;
  font-family: Arial, Helvetica, sans-serif;
  color: #f5f5f5;
">
  <div style="
    max-width: 520px;
    margin: 0 auto;
    background-color: #101114;
    border: 1px solid #25262b;
    border-radius: 12px;
    overflow: hidden;
  ">

    <div style="
      padding: 28px 32px;
      border-bottom: 1px solid #25262b;
    ">
      <span style="
        font-size: 21px;
        font-weight: 700;
        letter-spacing: -0.8px;
        color: #ffffff;
      ">
        lattice<span style="color: #9ca3af;">.</span>
      </span>
    </div>

    <div style="padding: 36px 32px;">
      ${content}
    </div>

    <div style="
      padding: 22px 32px;
      border-top: 1px solid #25262b;
      color: #777b85;
      font-size: 12px;
      line-height: 1.7;
    ">
      <p style="margin: 0 0 8px;">
        Lattice — AI infrastructure, unified.
      </p>

      <p style="margin: 0;">
        This is an automated message. Please do not reply to this email.
      </p>
    </div>

  </div>
</body>
</html>
`;

const emailButton = (url: string, label: string) => `
  <a
    href="${escapeHtml(url)}"
    style="
      display: inline-block;
      padding: 13px 22px;
      background-color: #ffffff;
      color: #09090b;
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      border-radius: 6px;
    "
  >
    ${label}
  </a>
`;
export const auth = betterAuth({
  appName: "Lattice",
  baseURL,
  basePath: "/api/v2/authentication",
  secret,
  trustedOrigins: ["http://localhost:3000", "https://latticeai.com"],

  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,

    sendResetPassword: async ({ user, url }) => {
      const name = escapeHtml(user.name);

      await sendEmail({
        to: user.email,
        subject: "Reset your Lattice password",
        html: emailLayout(`
          <h1 style="
            font-size: 25px;
            line-height: 1.3;
            letter-spacing: -0.8px;
            margin: 0 0 18px;
            color: #ffffff;
          ">
            Reset your password
          </h1>

          <p style="
            font-size: 14px;
            line-height: 1.8;
            color: #b4b5bd;
          ">
            Hello ${name},
          </p>

          <p style="
            font-size: 14px;
            line-height: 1.8;
            color: #b4b5bd;
          ">
            We received a request to reset the password associated
            with your Lattice account. Use the button below to
            choose a new password.
          </p>

          <div style="margin: 28px 0;">
            ${emailButton(url, "Reset password")}
          </div>

          <p style="
            font-size: 12px;
            line-height: 1.7;
            color: #858791;
          ">
            If the button doesn't work, copy and paste this link
            into your browser:
            <br />
            <a
              href="${escapeHtml(url)}"
              style="color: #d1d1d6; word-break: break-all;"
            >
              ${escapeHtml(url)}
            </a>
          </p>

          <div style="
            margin-top: 24px;
            padding: 15px;
            background: #18191d;
            border: 1px solid #292a30;
            border-radius: 7px;
          ">
            <p style="
              font-size: 12px;
              line-height: 1.7;
              color: #b4b5bd;
              margin: 0;
            ">
              <strong style="color: #ffffff;">
                Didn't request this?
              </strong>
              Your password will remain unchanged.
              You can safely ignore this email.
            </p>
          </div>
        `),
      });
    },
  },

  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      const name = escapeHtml(user.name);
      console.log("[VERIFY] Callback triggered");
      console.log("[VERIFY] Email:", user.email);
      await sendEmail({
        to: user.email,
        subject: "Verify your email address — Lattice",
        html: emailLayout(`
          <h1 style="
            font-size: 25px;
            line-height: 1.3;
            letter-spacing: -0.8px;
            margin: 0 0 18px;
            color: #ffffff;
          ">
            Verify your email address
          </h1>

          <p style="
            font-size: 14px;
            line-height: 1.8;
            color: #b4b5bd;
          ">
            Hello ${name},
          </p>

          <p style="
            font-size: 14px;
            line-height: 1.8;
            color: #b4b5bd;
          ">
            Welcome to Lattice. One last step before you get started.
            Please verify your email address to confirm your account
            and access the platform.
          </p>

          <div style="margin: 28px 0;">
            ${emailButton(url, "Verify email address")}
          </div>

          <p style="
            font-size: 12px;
            line-height: 1.7;
            color: #858791;
          ">
            If the button doesn't work, copy and paste this link
            into your browser:
            <br />
            <a
              href="${escapeHtml(url)}"
              style="color: #d1d1d6; word-break: break-all;"
            >
              ${escapeHtml(url)}
            </a>
          </p>

          <p style="
            font-size: 12px;
            line-height: 1.7;
            color: #858791;
          ">
            If you didn't create a Lattice account,
            you can safely ignore this email.
          </p>
        `),
      });
    },

    sendOnSignUp: true,
    autoSignInAfterVerification: true,
  },
});

console.log({
  basePath: auth.options.basePath,
  emailVerification: {
    sendVerificationEmail:
      typeof auth.options.emailVerification?.sendVerificationEmail,
    sendOnSignUp: auth.options.emailVerification?.sendOnSignUp,
  },
});
