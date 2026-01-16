import { sendEmail } from "../utils/email.js";
import { subscribeToQueue } from "./rabbit.js";

function startListener() {
  subscribeToQueue("user_created", async (msg) => {
    const {
      email,
      role,
      fullname: { firstName, lastName },
    } = msg;
    const template = `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>Welcome to Spotify</title>
  </head>
  <body style="margin:0; padding:0; background-color:#f4f4f4; font-family: Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td align="center" style="padding: 30px 0;">
          <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:8px; overflow:hidden;">
            
            <!-- Header -->
            <tr>
              <td style="background:#1DB954; padding:20px; text-align:center;">
                <h1 style="color:#ffffff; margin:0;">Spotify</h1>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:30px; color:#333333;">
                <h2 style="margin-top:0;">Welcome, ${firstName} ${lastName} 🎧</h2>

                <p style="font-size:15px; line-height:1.6;">
                  We're excited to have you on board as a <strong>${role}</strong>.
                </p>

                <p style="font-size:15px; line-height:1.6;">
                  You can now explore music, create playlists, and enjoy personalized recommendations.
                </p>

                <!-- CTA -->
                <div style="text-align:center; margin:30px 0;">
                  <a href="https://spotify.com"
                     style="
                       background:#1DB954;
                       color:#ffffff;
                       padding:12px 24px;
                       text-decoration:none;
                       border-radius:25px;
                       display:inline-block;
                       font-weight:bold;
                     ">
                    Start Listening
                  </a>
                </div>

                <p style="font-size:14px; color:#777;">
                  If you didn’t create this account, you can safely ignore this email.
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background:#f0f0f0; padding:15px; text-align:center; font-size:12px; color:#666;">
                © ${new Date().getFullYear()} Spotify. All rights reserved.
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;

    await sendEmail(
      email,
      "Welcome to Spotify 🎧",
      "Thank you for registering with Spotify",
      template
    );
  });
}
export default startListener;