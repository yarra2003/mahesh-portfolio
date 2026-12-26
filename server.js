
require("dotenv").config();

const express = require("express");
const nodemailer = require("nodemailer");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// =====================================
// 1. MIDDLEWARE
// =====================================

app.use(express.json({ limit: "30kb" }));
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

// =====================================
// 2. HEALTH CHECK
// =====================================

app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Portfolio backend is running."
  });
});

// =====================================
// 3. BREVO EMAIL CONFIGURATION
// =====================================

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.MY_BREVO_LOGIN,
    pass: process.env.MY_GMAIL_PASSWORD
  }
});

// =====================================
// 4. HTML SECURITY
// =====================================

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

// =====================================
// 5. CONTACT FORM
// =====================================

app.post("/send", async (req, res) => {

  try {

    const {
      name,
      email,
      phone = "Not provided",
      message
    } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: "Name, email and message are required."
      });
    }

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string"
    ) {
      return res.status(400).json({
        success: false,
        error: "Invalid form information."
      });
    }

    if (!process.env.MY_GMAIL ||
        !process.env.MY_BREVO_LOGIN ||
        !process.env.MY_GMAIL_PASSWORD) {

      return res.status(500).json({
        success: false,
        error: "Email service is not configured."
      });
    }

    const info = await transporter.sendMail({

      from: `Portfolio Contact <${process.env.MY_GMAIL}>`,

      to: process.env.MY_GMAIL,

      replyTo: email,

      subject: "New Portfolio Contact Message",

      html: `
        <h2>New Portfolio Contact</h2>

        <p><b>Name:</b> ${escapeHtml(name)}</p>

        <p><b>Email:</b> ${escapeHtml(email)}</p>

        <p><b>Phone:</b> ${escapeHtml(phone)}</p>

        <p><b>Message:</b></p>

        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `
    });

    console.log("Contact email sent:", info.messageId);

    return res.status(200).json({
      success: true,
      message: "Email sent successfully."
    });

  } catch (error) {

    console.error("Contact email error:", error);

    return res.status(500).json({
      success: false,
      error: "Email could not be sent. Please try again later."
    });

  }

});

// =====================================
// 6. VISITOR WELCOME FORM
// =====================================

app.post("/api/visitor", async (req, res) => {

  try {

    const {
      name,
      email,
      role,
      consent
    } = req.body || {};

    // Validate visitor information.
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof role !== "string" ||
      consent !== true
    ) {

      return res.status(400).json({
        success: false,
        error: "Please provide valid visitor information and consent."
      });

    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanRole = role.trim();

    if (
      !cleanName ||
      cleanName.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) ||
      cleanEmail.length > 254 ||
      !cleanRole ||
      cleanRole.length > 100
    ) {

      return res.status(400).json({
        success: false,
        error: "Please check your name, email and role."
      });

    }

    // Google Sheets configuration.
    const endpoint = process.env.GOOGLE_SHEETS_WEB_APP_URL;
    const secret = process.env.GOOGLE_SHEETS_SECRET;

    if (!endpoint || !secret) {

      console.error("Google Sheets configuration missing.");

      return res.status(500).json({
        success: false,
        error: "Visitor storage is not configured."
      });

    }

    // Send all visitor information to Google Sheets.
    const visitorData = {

      name: cleanName,

      email: cleanEmail,

      role: cleanRole,

      consent: true,

      visitedAt: new Date().toISOString(),

      secret: secret

    };

    const sheetResponse = await fetch(endpoint, {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(visitorData)

    });

    const responseText = await sheetResponse.text();

    let result;

    try {

      result = JSON.parse(responseText);

    } catch {

      result = {
        success: sheetResponse.ok
      };

    }

    if (!sheetResponse.ok || result.success === false) {

      console.error("Google Sheets response:", responseText);

      return res.status(502).json({
        success: false,
        error: "Google Sheets could not save visitor information."
      });

    }

    console.log("New portfolio visitor:", {
      name: cleanName,
      email: cleanEmail,
      role: cleanRole
    });

    return res.status(200).json({

      success: true,

      message: "Visitor information saved successfully."

    });

  } catch (error) {

    console.error("Visitor save error:", error);

    return res.status(500).json({

      success: false,

      error: "Could not save visitor information."

    });

  }

});

// =====================================
// 7. START SERVER
// =====================================

if (require.main === module) {

  app.listen(PORT, () => {

    console.log(
      `Portfolio server running at http://localhost:${PORT}`
    );

  });

}

module.exports = app;
