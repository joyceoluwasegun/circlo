export function createWelcomeEmailTemplate(name, clientURL) {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to Circlo</title>
  </head>

  <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">

    <div style="background: linear-gradient(to right, #6558E8, #36BFC8); padding: 35px 25px; text-align: center; border-radius: 12px 12px 0 0;">

      <div style="width: 70px; height: 70px; line-height: 70px; margin: 0 auto 18px; border-radius: 50%; background-color: white; color: #6558E8; font-size: 34px; font-weight: bold;">
        C
      </div>

      <h1 style="color: white; margin: 0; font-size: 30px; font-weight: 600;">
        Welcome to Circlo!
      </h1>

      <p style="color: white; margin: 10px 0 0; font-size: 16px;">
        Connect. Learn. Collaborate. Grow.
      </p>
    </div>

    <div style="background-color: #ffffff; padding: 35px; border-radius: 0 0 12px 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">

      <p style="font-size: 18px; color: #6558E8;">
        <strong>Hello ${name},</strong>
      </p>

      <p>
        We're excited to have you join Circlo — a community where people across different career paths come together to learn from one another, share ideas, and create opportunities for growth.
      </p>

      <p>
        Whether you're a mentee looking for guidance, a professional ready to share your experience, or someone looking to collaborate on exciting ideas, there's a place for you here.
      </p>

      <div style="background-color: #f8f8ff; padding: 25px; border-radius: 10px; margin: 25px 0; border-left: 4px solid #6558E8;">

        <h2 style="font-size: 18px; color: #333; margin: 0 0 18px;">
          What can you do on Circlo?
        </h2>

        <p style="margin: 0 0 15px;">
          <strong style="color: #6558E8;">Learn Through Mentorship</strong><br>
          Connect with experienced people who can share knowledge, offer guidance, and support your career journey.
        </p>

        <p style="margin: 0 0 15px;">
          <strong style="color: #6558E8;">Collaborate on Ideas</strong><br>
          Meet people with shared interests, exchange perspectives, and explore opportunities to build projects together.
        </p>

        <p style="margin: 0;">
          <strong style="color: #6558E8;">Find Your Community</strong><br>
          Be part of a network where people encourage one another, share experiences, and grow together across different fields.
        </p>

      </div>

      <p>
        Your journey starts with a simple step. Set up your profile, introduce yourself, and begin discovering the people and opportunities that can help you move forward.
      </p>

      <div style="text-align: center; margin: 30px 0;">
        <a href=${clientURL} style="background: linear-gradient(to right, #6558E8, #36BFC8); color: white; text-decoration: none; padding: 14px 32px; border-radius: 50px; font-weight: 600; display: inline-block;">
          Explore Circlo
        </a>
      </div>

      <p>
        Every meaningful connection starts somewhere. We're glad yours is starting here.
      </p>

      <p style="margin-bottom: 5px;">Welcome to the community!</p>

      <p style="margin-top: 20px; margin-bottom: 0;">
        Best regards,<br>
        <strong>The Circlo Team</strong>
      </p>

    </div>

    <div style="text-align: center; padding: 20px; color: #999; font-size: 12px;">
      <p>© ${new Date().getFullYear()} Circlo. All rights reserved.</p>
      <p>
        Building connections. Creating opportunities. Growing together.
      </p>
    </div>

  </body>
  </html>
  `;
}