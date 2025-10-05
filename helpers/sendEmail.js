import nodemailer from 'nodemailer';
import 'dotenv/config';

const { MAIL_USERNAME, MAIL_PASSWORD, MAIL_FROM, MAIL_PORT, MAIL_SERVER } = process.env;

const nodemailerConfig = {
  host: MAIL_SERVER,
  port: Number(MAIL_PORT),
  secure: true,
  auth: {
    user: MAIL_USERNAME,
    pass: MAIL_PASSWORD,
  },
};

const transporter = nodemailer.createTransport(nodemailerConfig);

try {
  await transporter.verify();
  console.log('Email server is ready to take messages');
} catch (error) {
  console.error('Error with email server:', error);
}

export const sendEmail = async payload => {
  const mailOptions = {
    ...payload,
    from: MAIL_FROM,
  };
  await transporter.sendMail(mailOptions);
};
