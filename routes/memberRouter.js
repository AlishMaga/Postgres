// routes/memberRoutes.js
const express = require("express");
const router = express.Router();
const MemberService = require("../memberService");

const svc = new MemberService();
svc.connect();

// CREATE member
router.post("/", async (req, res) => {
  const { member_id, name, join_date, phone } = req.body;
  try {
    await svc.createMember(member_id, name, join_date, phone);
    res.status(201).json({ message: "Member created" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET all members
router.get("/", async (req, res) => {
  try {
    const members = await svc.getAllMembers(); // returns from service
    res.json(members); // ✅ send it to the frontend
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE member phone
router.put("/:id", async (req, res) => {
  const { phone } = req.body;
  try {
    await svc.updateMemberPhone(req.params.id, phone);
    res.json({ message: "Member updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE member
router.delete("/:id", async (req, res) => {
  try {
    await svc.deleteMember(req.params.id);
    res.json({ message: "Member deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
