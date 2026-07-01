const express = require("express");
const crypto = require("crypto");
const yachts = require("./data/yachts");

const app = express();
const PORT = process.env.PORT || 3000;

const inquiries = [];

app.use(express.json());

// Allow a simple front-end app to call this API from another origin.
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

app.get("/", (req, res) => {
  res.json({
    message: "Yacht showroom API is running",
    endpoints: [
      "/health",
      "/api/yachts",
      "/api/yachts/:id",
      "/api/inquiries",
      "/superhelp",
    ],
  });
});

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

app.get("/superhelp", (req, res) => {
  res.json({
    title: "Yacht Showroom API Guide",
    summary:
      "Use this API to load yacht data, fetch a single yacht by ID, and submit inquiry forms from the front-end.",
    endpoints: [
      {
        method: "GET",
        path: "/health",
        description: "Check whether the server is running.",
      },
      {
        method: "GET",
        path: "/api/yachts",
        description: "Get all yachts.",
      },
      {
        method: "GET",
        path: "/api/yachts/:id",
        description: "Get one yacht by ID.",
      },
      {
        method: "GET",
        path: "/api/yachts/id/:id",
        description: "Get one yacht by ID using an explicit id path.",
      },
      {
        method: "POST",
        path: "/api/inquiries",
        description: "Save inquiry data from the front-end in memory.",
      },
    ],
    sampleInquiryBody: {
      name: "Somchai",
      email: "somchai@example.com",
      yachtId: "koru",
      message: "I want more details about this yacht.",
    },
    notes: [
      "No database is used yet.",
      "Inquiry data will be lost when the server stops.",
      "Front-end can call this API from another origin because CORS is enabled.",
    ],
  });
});

app.get("/api/yachts", (req, res) => {
  const { minPriceUsd, builder, search } = req.query;

  let result = [...yachts];

  if (minPriceUsd) {
    const min = Number(minPriceUsd);
    if (!Number.isNaN(min)) {
      result = result.filter((yacht) => yacht.price.amount >= min);
    }
  }

  if (builder) {
    const text = String(builder).toLowerCase();
    result = result.filter((yacht) =>
      yacht.builder.toLowerCase().includes(text)
    );
  }

  if (search) {
    const text = String(search).toLowerCase();
    result = result.filter((yacht) =>
      [yacht.name, yacht.builder].some((field) =>
        field.toLowerCase().includes(text)
      )
    );
  }

  res.json({
    total: result.length,
    items: result,
  });
});

app.get("/api/yachts/:id", (req, res) => {
  const yacht = yachts.find((item) => item.id === req.params.id);

  if (!yacht) {
    return res.status(404).json({ message: "ไม่พบข้อมูลเรือลำนี้" });
  }

  res.json(yacht);
});

app.get("/api/yachts/id/:id", (req, res) => {
  const yacht = yachts.find((item) => item.id === req.params.id);

  if (!yacht) {
    return res.status(404).json({ message: "ไม่พบข้อมูลเรือลำนี้" });
  }

  res.json(yacht);
});

app.get("/api/inquiries", (req, res) => {
  res.json({
    total: inquiries.length,
    items: inquiries,
  });
});

app.post("/api/inquiries", (req, res) => {
  const { name, email, yachtId, message } = req.body || {};

  if (!name || !email || !yachtId) {
    return res.status(400).json({
      message: "กรุณาส่ง name, email และ yachtId ให้ครบ",
    });
  }

  const yacht = yachts.find((item) => item.id === yachtId);
  if (!yacht) {
    return res.status(400).json({
      message: "yachtId ไม่ถูกต้อง",
    });
  }

  const inquiry = {
    id: crypto.randomUUID(),
    name,
    email,
    yachtId,
    yachtName: yacht.name,
    message: message || "",
    createdAt: new Date().toISOString(),
  };

  inquiries.push(inquiry);

  res.status(201).json({
    message: "บันทึกข้อมูลเรียบร้อย",
    data: inquiry,
  });
});

const server = app.listen(PORT, () => {
  console.log(`Yacht showroom API is running on http://localhost:${PORT}`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(
      `Port ${PORT} is already in use. Stop the old server or set PORT to another value.`
    );
    process.exit(1);
  }

  throw error;
});
