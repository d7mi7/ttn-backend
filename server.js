// server.js
import express from "express";
import fs from "fs";
import path from "path";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// المسار لحفظ بيانات الأعضاء
const DATA_DIR = path.join(process.cwd(), "data");
const MEMBERS_PATH = path.join(DATA_DIR, "members.json");

// تأكد من وجود مجلد وملف البيانات
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
if (!fs.existsSync(MEMBERS_PATH)) fs.writeFileSync(MEMBERS_PATH, "[]", "utf8");

// ✅ صفحة التجربة (نفس القديمة)
app.get("/", (req, res) => {
  res.send("TTN Backend is alive!");
});

// ✅ عرض كل الأعضاء (للموقع)
app.get("/api/members", (req, res) => {
  const members = JSON.parse(fs.readFileSync(MEMBERS_PATH, "utf8"));
  res.json(members);
});

// ✅ إضافة عضو جديد (من البوت)
app.post("/api/members", (req, res) => {
  const { name, level, currentRank, personalBest, legendarySeasons, uid } = req.body;

  if (!name || !level || !currentRank || !personalBest) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const members = JSON.parse(fs.readFileSync(MEMBERS_PATH, "utf8"));

  const newMember = {
    id: Date.now().toString(),
    name,
    level,
    currentRank,
    personalBest,
    legendarySeasons: legendarySeasons || 0,
    uid: uid || "",
    createdAt: new Date().toISOString()
  };

  members.push(newMember);
  fs.writeFileSync(MEMBERS_PATH, JSON.stringify(members, null, 2), "utf8");

  res.json({ success: true, member: newMember });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));