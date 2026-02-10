const cron = require("node-cron");
const Reminder = require("../models/Reminder");

function startReminderJob() {

  cron.schedule("* * * * *", async () => {

    const now = new Date();

    const due = await Reminder.find({
      remindAt: { $lte: now },
      sent: false
    });

    for (let r of due) {
      console.log("🔔 Reminder due:", r.text);
      r.sent = true;
      await r.save();
    }

  });

}

module.exports = startReminderJob;
