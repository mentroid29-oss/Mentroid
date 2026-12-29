
import path from "node:path";

export type ContactData = {
  name: string;
  email: string;
  company?: string;
  website?: string;
  projectArea: string;
  projectStage: string;
  projectDetails: string;
};

export const mentoroidLogoAttachment = {
  filename: "mentoroid-logo.png",
  path: path.join(
    process.cwd(),
    "public",
    "assets",
    "mentoroid-logo.png"
  ),
  cid: "mentoroid-brand-logo",
  contentType: "image/png",}

const escapeHtml = (value = "") =>
  value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });

const valueOrFallback = (value?: string) =>
  value?.trim() ? escapeHtml(value.trim()) : "Not provided";

const emailShell = (content: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light" />
  <title>Mentoroid | AI, ML & Software Services</title>
</head>

<body style="
  margin:0;
  padding:0;
  background-color:#f3f6fa;
  font-family:Arial, Helvetica, sans-serif;
  color:#172b45;
">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
    border="0" style="background:#f3f6fa;padding:36px 14px;">
    <tr>
      <td align="center">

        <table role="presentation" width="100%" cellspacing="0"
          cellpadding="0" border="0"
          style="max-width:640px;background:#ffffff;border:1px solid #e5eaf1;border-radius:14px;overflow:hidden;">

          <tr>
            <td style="padding:26px 34px;border-bottom:1px solid #eaf0f6;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td width="76" valign="middle">
                    <img
                      src="cid:mentoroid-brand-logo"
                      width="68"
                      height="71"
                      alt="Mentoroid logo"
                      style="display:block;width:68px;height:auto;border:0;"
                    />
                  </td>
                  <td valign="middle" style="padding-left:14px;">
                    <div style="
                      font-size:20px;
                      line-height:26px;
                      font-weight:700;
                      letter-spacing:1.8px;
                      color:#102b4e;
                    ">MENTOROID</div>

                    <div style="
                      margin-top:5px;
                      font-size:10px;
                      line-height:16px;
                      font-weight:700;
                      letter-spacing:1.5px;
                      color:#079dad;
                    ">AI · ML SERVICES</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          ${content}

          <tr>
            <td style="
              padding:24px 34px;
              background:#f8fafd;
              border-top:1px solid #eaf0f6;
            ">
              <p style="
                margin:0;
                color:#19385c;
                font-size:13px;
                line-height:20px;
                font-weight:700;
              ">Mentoroid</p>

              <p style="
                margin:5px 0 0;
                color:#079dad;
                font-size:10px;
                line-height:19px;
              ">
                AI · ML Services
              </p>

              <p style="
                margin:14px 0 0;
                color:#9aa6b5;
                font-size:11px;
                line-height:17px;
              ">
                This is an automated email from Mentoroid.
                Please do not share confidential information by replying
                unless you are comfortable doing so.
              </p>
            </td>
          </tr>

        </table>

        <p style="
          margin:18px 0 0;
          color:#9aa6b5;
          font-size:11px;
          line-height:17px;
          text-align:center;
        ">
          © ${new Date().getFullYear()} Mentoroid. All rights reserved.
        </p>

      </td>
    </tr>
  </table>
</body>
</html>
`;

const detailRow = (label: string, value: string) => `
  <tr>
    <td width="34%" valign="top" style="
      padding:13px 14px;
      border-bottom:1px solid #eaf0f6;
      color:#718096;
      font-size:12px;
      line-height:18px;
      font-weight:700;
    ">${label}</td>

    <td valign="top" style="
      padding:13px 14px;
      border-bottom:1px solid #eaf0f6;
      color:#203752;
      font-size:13px;
      line-height:20px;
      word-break:break-word;
    ">${value}</td>
  </tr>
`;

export function adminEnquiryEmail(contact: ContactData) {
  const content = `
    <tr>
      <td style="padding:34px 34px 12px;">
        <div style="
          display:inline-block;
          padding:6px 10px;
          border-radius:4px;
          
          color:#1767b1;
          font-size:10px;
          line-height:14px;
          font-weight:700;
          letter-spacing:1px;
        ">NEW WEBSITE ENQUIRY</div>

        <h1 style="
          margin:18px 0 8px;
          color:#102b4e;
          font-size:25px;
          line-height:33px;
          font-weight:700;
        ">A new project enquiry has arrived.</h1>

        <p style="
          margin:0;
          color:#718096;
          font-size:14px;
          line-height:23px;
        ">
          A prospective client has submitted the contact form on your
          Mentoroid website. The details are provided below.
        </p>
      </td>
    </tr>

    <tr>
      <td style="padding:18px 34px 30px;">
        <h2 style="
          margin:0 0 12px;
          color:#183858;
          font-size:14px;
          line-height:20px;
        ">CONTACT INFORMATION</h2>

        <table role="presentation" width="100%" cellspacing="0"
          cellpadding="0" border="0"
          style="border:1px solid #e6edf5;border-radius:8px;">

          ${detailRow("Full name", escapeHtml(contact.name))}
          ${detailRow("Email address", escapeHtml(contact.email))}
          ${detailRow("Company", valueOrFallback(contact.company))}
          ${detailRow("Website", valueOrFallback(contact.website))}
        </table>

        <h2 style="
          margin:26px 0 12px;
          color:#183858;
          font-size:14px;
          line-height:20px;
        ">PROJECT OVERVIEW</h2>

        <table role="presentation" width="100%" cellspacing="0"
          cellpadding="0" border="0"
          style="border:1px solid #e6edf5;border-radius:8px;">

          ${detailRow("Area of interest", escapeHtml(contact.projectArea))}
          ${detailRow("Project stage", escapeHtml(contact.projectStage))}
        </table>

        <h2 style="
          margin:26px 0 12px;
          color:#183858;
          font-size:14px;
          line-height:20px;
        ">PROJECT DETAILS</h2>

        <div style="
          padding:18px;
          border:1px solid #e6edf5;
          border-left:3px solid #2485d5;
          border-radius:7px;
          background:#f8fafd;
          color:#40536b;
          font-size:13px;
          line-height:22px;
          white-space:pre-wrap;
          word-break:break-word;
        ">${escapeHtml(contact.projectDetails)}</div>

        <table role="presentation" cellspacing="0" cellpadding="0"
          border="0" style="margin-top:26px;">
          <tr>
            <td style="border-radius:6px;background:#176fc1;">
              <a href="mailto:${encodeURIComponent(contact.email)}"
                style="
                  display:inline-block;
                  padding:13px 20px;
                  color:#ffffff;
                  font-size:13px;
                  line-height:18px;
                  font-weight:700;
                  text-decoration:none;
                ">Reply to ${escapeHtml(contact.name)}</a>
            </td>
          </tr>
        </table>

      </td>
    </tr>
  `;

  return emailShell(content);
}

export function customerConfirmationEmail(contact: ContactData) {
  const content = `
    <tr>
      <td style="padding:38px 34px 12px;">
        <div style="
          display:inline-block;
          padding:6px 10px;
          border-radius:4px;
          
          color:#1767b1;
          font-size:10px;
          line-height:14px;
          font-weight:700;
          letter-spacing:1px;
        ">ENQUIRY CONFIRMATION</div>

        <h1 style="
          margin:20px 0 12px;
          color:#102b4e;
          font-size:27px;
          line-height:35px;
          font-weight:700;
        ">Thank you, ${escapeHtml(contact.name)}.</h1>

        <p style="
          margin:0;
          color:#53677f;
          font-size:14px;
          line-height:24px;
        ">
          We've successfully received your enquiry. Thank you for
          considering Mentoroid for your project.
        </p>
      </td>
    </tr>

    <tr>
      <td style="padding:18px 34px 34px;">
        <div style="
          padding:20px;
          border:1px solid #dceaf8;
          border-radius:8px;
          background:#f5f9fe;
        ">
          <p style="
            margin:0 0 8px;
            color:#176fc1;
            font-size:11px;
            line-height:16px;
            font-weight:700;
            letter-spacing:1px;
          ">WHAT HAPPENS NEXT?</p>

          <p style="
            margin:0;
            color:#40536b;
            font-size:13px;
            line-height:22px;
          ">
            Our team will review the information you've shared and
            assess how we can help. If your requirements need further
            discussion, we'll get in touch using the contact details
            you provided.
          </p>
        </div>

        <h2 style="
          margin:28px 0 10px;
          color:#183858;
          font-size:14px;
          line-height:20px;
        ">YOUR ENQUIRY SUMMARY</h2>

        <table role="presentation" width="100%" cellspacing="0"
          cellpadding="0" border="0"
          style="border:1px solid #e6edf5;border-radius:8px;">

          ${detailRow("Area of interest", escapeHtml(contact.projectArea))}
          ${detailRow("Project stage", escapeHtml(contact.projectStage))}
        </table>

        <p style="
          margin:25px 0 0;
          color:#53677f;
          font-size:13px;
          line-height:22px;
        ">
          We appreciate the opportunity to learn about your goals.
          Thank you for reaching out to Mentoroid.
        </p>

        <p style="
          margin:20px 0 0;
          color:#19385c;
          font-size:13px;
          line-height:21px;
          font-weight:700;
        ">
          Best regards,<br />
          Team Mentoroid
        </p>
      </td>
    </tr>
  `;

  return emailShell(content);
}
