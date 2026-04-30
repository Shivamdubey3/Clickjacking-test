const express =require('express')

let app=express()
const nodemailer = require("nodemailer");

async function testEmail() {
  try {

   const transporter = nodemailer.createTransport({
  host: "smtp.office365.com",
  port: 587,
  secure: false, // STARTTLS automatically use hoga
  auth: {
    user: "Donotreply@cxcloudtech.com",
    pass: "lkjvhkvbppstjbsh"
  },
  tls: {
    ciphers: "SSLv3"
  }
});

    const info = await transporter.sendMail({
      from: "Donotreply@cxcloudtech.com",
      to: "anil.kamble@cxcloudtech.com,sujitfarate@cxcloudtech.com",
      subject: "SMTP Test Email",
      text: "SMTP connection working successfully."
    });

    console.log("Email sent successfully:", info.messageId);

  } catch (error) {
    console.error("SMTP Error:", error.message);
  }
}

testEmail();

app.listen(3000,()=>{
    console.log('server is listening port 3000')
})