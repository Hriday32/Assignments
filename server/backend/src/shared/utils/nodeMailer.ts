import nodemailer from "nodemailer";

// Use environment variables
const email = process.env.EMAIL_USER || "";
const password = process.env.EMAIL_PASSWORD || "";

// Define transporter with Gmail service
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: email,
    pass: password,
  },
});

// -------------------- Types --------------------

interface UserData {
  email: string;
  fullName: string;
  password: string;
  organizationNam: string;
}

interface DriverData {
  name: string;
  email: string;
}

// -------------------- Templates --------------------

const getAcceptedTemplate = (name: string): string => `
  <p>Dear ${name},</p>
  <p>Congratulations! Your driver registration has been approved. You can now log in and begin accepting rides.</p>
  <p>Thank you for joining us.</p>
  <p>Best regards,<br />The Support Team</p>
`;

const getRejectedTemplate = (name: string, reason: string): string => `
  <p>Dear ${name},</p>
  <p>Thank you for your interest in becoming a driver. Unfortunately, your application has been declined.</p>
  <p><strong>Reason:</strong> ${reason}</p>
  <p>If you have any questions or wish to reapply, please contact support.</p>
  <p>Best regards,<br />The Support Team</p>
`;
// -------------------- Email Functions --------------------

export const sendUserCreationEmail = async (userData: UserData): Promise<void> => {
  const mailOptions = {
    from: email,
    to: userData.email,
    subject: "Welcome! Your Account Credentials",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #ddd; border-radius: 10px; padding: 20px; background-color: #f9f9f9;">
        <div style="text-align: center; padding-bottom: 10px; border-bottom: 1px solid #ddd;">
          <h2 style="color: #333;">Welcome to ${userData.organizationNam}</h2>
        </div>
        <div style="padding: 20px; background-color: #fff; border-radius: 10px; margin-top: 20px;">
          <p style="font-size: 16px; color: #555;">Dear ${userData.fullName},</p>
          <p style="font-size: 16px; color: #555;">Your account has been created. Here are your credentials:</p>
          <div style="background-color: #f3f3f3; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p style="font-size: 16px;"><strong>Username:</strong> ${userData.email}</p>
            <p style="font-size: 16px;"><strong>Password:</strong> ${userData.password}</p>
          </div>
          <p style="font-size: 16px;">Please change your password upon first login.</p>
          <div style="text-align: center; margin-top: 20px;">
            <a href="https://hospital.webstudiomatrix.com/" style="padding: 10px 20px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px;">Login Now</a>
          </div>
        </div>
        <div style="text-align: center; margin-top: 20px; font-size: 14px; color: #777;">
          <p>&copy; ${new Date().getFullYear()} ${userData.organizationNam}</p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Error sending user creation email:", error);
    throw error;
  }
};

export const sendVerificationEmailVerification = async (
  recipientEmail: string,
  verificationToken: string
): Promise<void> => {
  const mailOptions = {
    from: email,
    to: recipientEmail,
    subject: "Email Verification Code",
    text: `Your verification code is: ${verificationToken}. It will expire in 24 hours.`,
    html: `<p>Your verification code is: <strong>${verificationToken}</strong>. It will expire in 24 hours.</p>`,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Verification email sent successfully");
  } catch (error) {
    console.error("Error sending verification email:", error);
    throw error;
  }
};

export const sendDriverRegistrationEmail = async (
  driver: DriverData,
  status: "accepted" | "rejected",
  rejectionReason?: string
): Promise<boolean> => {
  const subject =
    status === "accepted"
      ? "Congratulations! Your Driver Registration is Approved"
      : "Update on Your Driver Registration Application";

  const htmlContent =
    status === "accepted"
      ? getAcceptedTemplate(driver.name)
      : getRejectedTemplate(driver.name, rejectionReason || "Your application did not meet our current requirements.");

  const textContent =
    status === "accepted"
      ? `Dear ${driver.name},\n\nCongratulations! Your driver registration has been approved.\n\nBest regards,\nThe Support Team`
      : `Dear ${driver.name},\n\nThank you for applying. Unfortunately, your application was declined.\nReason: ${
          rejectionReason || "Your application did not meet our current requirements."
        }\n\nBest regards,\nThe Support Team`;

  const mailOptions = {
    from: email,
    to: driver.email,
    subject,
    text: textContent,
    html: htmlContent,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Driver registration ${status} email sent to ${driver.email}`);
    return true;
  } catch (error) {
    console.error(`Error sending driver registration email:`, error);
    throw error;
  }
};

export const sendVerificationEmail = async (email: string, verificationToken: string) => {
    // Current year for footer copyright
    const currentYear = new Date().getFullYear()

    const mailOptions = {
        from: `"Hospital Management System" <${email}>`, // Sender name and address
        to: email, // Recipient address
        subject: "Password Reset Verification Code -Hospital Management System", // Email subject
        text: `Your verification code for password reset is: ${verificationToken}. This code will expire in 24 hours.`,
        html: `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Password Reset - Hospital Management System</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Poppins:wght@300;400;500;600&display=swap');
        
        body {
          font-family: 'Poppins', Arial, sans-serif;
          line-height: 1.6;
          color: #333333;
          margin: 0;
          padding: 0;
          background-color: #f9f9f9;
        }
        
        .email-container {
          max-width: 600px;
          margin: 0 auto;
          background-color: #ffffff;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
        }
        
        .email-header {
          background-color: #1a365d;
          color: #ffffff;
          padding: 30px 20px;
          text-align: center;
        }
        
        .hotel-name {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          margin: 0;
          letter-spacing: 1px;
        }
        
        .email-body {
          padding: 30px 40px;
        }
        
        .greeting {
          font-size: 20px;
          font-weight: 500;
          margin-bottom: 20px;
          color: #1a365d;
        }
        
        .message {
          margin-bottom: 30px;
          font-size: 16px;
        }
        
        .verification-code {
          background-color: #f8f9fa;
          border: 1px solid #e9ecef;
          border-radius: 6px;
          padding: 20px;
          text-align: center;
          margin: 25px 0;
        }
        
        .code {
          font-family: 'Courier New', monospace;
          font-size: 32px;
          font-weight: 700;
          letter-spacing: 5px;
          color: #1a365d;
          margin: 10px 0;
        }
        
        .expiry {
          font-size: 14px;
          color: #6c757d;
          margin-top: 10px;
        }
        
        .note {
          font-size: 14px;
          color: #6c757d;
          margin-top: 30px;
          font-style: italic;
        }
        
        .email-footer {
          background-color: #f8f9fa;
          padding: 20px;
          text-align: center;
          font-size: 12px;
          color: #6c757d;
          border-top: 1px solid #e9ecef;
        }
        
        .social-links {
          margin: 15px 0;
        }
        
        .social-link {
          display: inline-block;
          margin: 0 10px;
          color: #1a365d;
          text-decoration: none;
        }
        
        @media only screen and (max-width: 480px) {
          .email-body {
            padding: 20px;
          }
          
          .hotel-name {
            font-size: 24px;
          }
          
          .code {
            font-size: 24px;
            letter-spacing: 3px;
          }
        }
      </style>
    </head>
    <body>
      <div class="email-container">
        <div class="email-header">
          <h1 class="hotel-name">HOSPITAL MANAGEMENT SYSTEM</h1>
        </div>
        
        <div class="email-body">
          <p class="greeting">Hello,</p>
          
          <p class="message">We received a request to reset your password for your account. Please use the verification code below to complete the password reset process:</p>
          
          <div class="verification-code">
            <p>Your Verification Code</p>
            <p class="code">${verificationToken}</p>
            <p class="expiry">This code will expire in 24 hours</p>
          </div>
          
          <p class="message">If you did not request a password reset, please ignore this email or contact our support team if you have concerns about your account security.</p>
          
          
          <p class="note">This is an automated email. Please do not reply to this message.</p>
        </div>
        
        <div class="email-footer">
          <div class="social-links">
            <a href="#" class="social-link">Facebook</a>
            <a href="#" class="social-link">Instagram</a>
            <a href="#" class="social-link">Twitter</a>
          </div>
          <p>&copy; ${currentYear} Hospital Management System. All rights reserved.</p>
          <p>123 Gyaneshar, Kathmandu, Nepal</p>
        </div>
      </div>
    </body>
    </html>
    `,
    }

    try {
        await transporter.sendMail(mailOptions)
        console.log("Verification email sent successfully")
    } catch (error) {
        console.error("Error sending verification email:", error)
        throw error
    }
}

export const sendContactEmail = async (
      data: any
) => {
  const currentYear = new Date().getFullYear()

  const mailOptions = {
    from: `"Esikxa.com" <${data.email}>`,
    to: process.env.EMAIL_USER,
    subject: `New Contact Inquiry from ${data.name}`,
    text: `
New contact inquiry received from the Esikxa.com:

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || "N/A"}

Message:
${data.message}
    `,
    html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Contact Inquiry</title>
  <style>
    body {
      font-family: 'Poppins', sans-serif;
      background-color: #f5f7fa;
      color: #333;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 600px;
      background-color: #fff;
      margin: 30px auto;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      overflow: hidden;
    }
    .header {
      background-color: #1a365d;
      color: #fff;
      padding: 20px;
      text-align: center;
    }
    .header h1 {
      margin: 0;
      font-size: 24px;
    }
    .body {
      padding: 30px 25px;
    }
    .body p {
      margin: 10px 0;
      font-size: 16px;
    }
    .footer {
      background-color: #f1f1f1;
      color: #777;
      font-size: 13px;
      text-align: center;
      padding: 20px;
    }
    .contact-info {
      margin: 20px 0;
      padding: 15px;
      background-color: #f9f9f9;
      border-left: 4px solid #1a365d;
    }
    .contact-info p {
      margin: 8px 0;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>E-Sikxa.com</h1>
      <p>New Contact Inquiry</p>
    </div>
    <div class="body">
      <p>You've received a new message from the contact form:</p>
      <div class="contact-info">
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone || "N/A"}</p>
      </div>
      <p><strong>Message:</strong></p>
      <p style="margin-top: 10px; font-style: italic;">"${data.message}"</p>
    </div>
    <div class="footer">
      &copy; ${currentYear} Esikxa.com. All rights reserved.<br/>
      123 Gyaneshwar, Kathmandu, Nepal
    </div>
  </div>
</body>
</html>
    `,
  }

  try {
    await transporter.sendMail(mailOptions)
    console.log("Contact inquiry email sent successfully")
  } catch (error) {
    console.error("Error sending contact inquiry email:", error)
    throw error
  }
}
