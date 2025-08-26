import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

// Ganti dengan URL Google Apps Script kamu
const APPSCRIPT_URL = "https://script.google.com/macros/s/AKfycbz3gPW2QDNqRIAd7q5ZveynaPiAYQNmmSbx3nm_0iDw_gpMwyw0ohOuJm-LeaBWMew/exec";

app.get("/", (req, res) => {
  res.send("✅ Absensi Server Online - Powered by Render");
});

app.post("/absen", async (req, res) => {
  try {
    const response = await fetch(APPSCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body)
    });
    const result = await response.json();
    res.json(result);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
