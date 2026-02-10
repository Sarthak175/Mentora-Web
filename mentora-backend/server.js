const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

/* ===== middleware ===== */

app.use(cors());
app.use(express.json());

/* ===== health ===== */

app.get("/", (req, res) => {
  res.json({ status: "Mentora API running" });
});

/* ===== debug ===== */

app.get("/debug/users", async (req,res)=>{
  const User = require("./models/User");
  const data = await User.find().select("_id name email");
  res.json(data);
});

/* ===== routes ===== */

app.use("/api/auth", require("./routes/auth"));
app.use("/api/assignments", require("./routes/assignments"));
app.use("/api/game", require("./routes/gamification"));
app.use("/api/activity", require("./routes/activity"));
app.use("/api/groups", require("./routes/groups"));
app.use("/api/reminders", require("./routes/reminders"));

/* ===== mongo ===== */

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => {
  console.error("Mongo error:", err.message);
  process.exit(1);
});

/* ===== scheduler ===== */

require("./services/reminderScheduler")();

/* ===== start ===== */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on", PORT);
});
