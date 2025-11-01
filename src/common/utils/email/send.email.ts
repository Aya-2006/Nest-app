import { BadRequestException } from "@nestjs/common";
import { createTransport } from "nodemailer"
import type Mail from "nodemailer/lib/mailer";

export const sendEmail = async (data: Mail.Options): Promise<void> => {
  if (!data.html&& !data.attachments?.length&& !data.text) {
    throw new BadRequestException("Missing email content")
  }
    const transporter = createTransport({
  service:"gmail",
  auth: {
    user: process.env.EMAIL ,
    pass: process.env.EMAIL_PASSORD ,
  },
    });
    
    const info = await transporter.sendMail({
      ...data,
    from: `'${process.env.APPLICATION_NAME}' <${process.env.EMAIL }>`,
   
  });

  console.log("Message sent:", info.messageId);

}