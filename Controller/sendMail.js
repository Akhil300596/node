const ejs = require("ejs");
const path = require("path");
const mail = require("nodemailer");

exports.sendMail = async (email, name, items) => {
  let transport = mail.createTransport({
    host: "smtp.gmail.com",
    auth: {
      user: "akhil300596@gmail.com",
      pass: "bgxz huyd vsgn yfyv",
    },
  });

  let pathDetails = await path.join(__dirname, "../views/sendMail.ejs");

  let ejsFile = await ejs.renderFile(pathDetails, {
    name,
    items,
  });

  console.log(items)
  await transport.sendMail({
    from: "akhil300596@gmail.com",
    to: email,
    subject: "cart items",
    html: ejsFile,
  });
};
