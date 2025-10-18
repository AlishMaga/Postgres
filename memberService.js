const { Client } = require("pg");

class MemberService {
  constructor() {
    this.client = new Client({
      host: "localhost",
      user: "postgres",
      port: 5432,
      password: "qwerty123",
      database: "postgres",
    });
  }

  async connect() {
    try {
      await this.client.connect();
    } catch (err) {
      console.error("Connection error:", err.message);
    }
  }

  async disconnect() {
    try {
      await this.client.end();
    } catch (err) {
      console.error("Disconnection error:", err.message);
    }
  }

  async createMember(member_id, name, join_date, phone) {
    const query = `
      INSERT INTO member (member_id, name, join_date, phone)
      VALUES ($1, $2, $3, $4)
    `;
    const values = [member_id, name, join_date, phone];

    try {
      await this.client.query(query, values);
      console.log("Member inserted");
    } catch (err) {
      console.error("Insert failed:", err.message);
    }
  }

  async getAllMembers() {
    try {
      const res = await this.client.query(
        "SELECT * FROM member ORDER BY member_id ASC"
      );
      return res.rows;
    } catch (err) {
      throw new Error("Fetch failed: " + err.message);
    }
  }

  async updateMemberPhone(member_id, newPhone) {
    const query = `
      UPDATE member
      SET phone = $1
      WHERE member_id = $2
    `;
    const values = [newPhone, member_id];

    try {
      await this.client.query(query, values);
      console.log("Phone updated");
    } catch (err) {
      console.error("Update failed:", err.message);
    }
  }

  async deleteMember(member_id) {
    const query = `DELETE FROM member WHERE member_id = $1`;
    const values = [member_id];

    try {
      await this.client.query(query, values);
      console.log("Member deleted");
    } catch (err) {
      console.error("Deletion failed:", err.message);
    }
  }
}

module.exports = MemberService;
