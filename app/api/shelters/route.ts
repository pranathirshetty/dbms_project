import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { RowDataPacket } from "mysql2";

export async function PATCH(req: Request) {
  try {
    const { ngoId, status } = await req.json();

    const [shelterRows] = await pool.query<RowDataPacket[]>(
      "SELECT name FROM ngo_shelters WHERE id = ?",
      [ngoId]
    );

    if (shelterRows.length === 0) {
      return NextResponse.json({ success: false, error: "NGO shelter not found" }, { status: 404 });
    }

    const shelterName = shelterRows[0].name;
    const isVerified = status === "verified";

    await pool.query(
      "UPDATE ngo_shelters SET verification_status = ?, verified = ? WHERE id = ?",
      [status, isVerified, ngoId]
    );

    const auditId = `AUD-${Math.floor(1000 + Math.random() * 9000)}`;
    const sqlStatement = `UPDATE ngo_shelters\nSET verification_status = '${status}', verified = ${isVerified ? "TRUE" : "FALSE"}\nWHERE id = '${ngoId}';`;

    await pool.query(
      "INSERT INTO audit_logs (id, actor, action, table_name, record_id, details, sql_statement) VALUES (?, ?, 'UPDATE', 'NGO_SHELTERS', ?, ?, ?)",
      [
        auditId,
        "SYSTEM_ADMIN",
        ngoId,
        `Partner verification updated for "${shelterName}" -> Status: ${status.toUpperCase()}`,
        sqlStatement,
      ]
    );

    return NextResponse.json({ success: true, message: `NGO ${status}` });
  } catch (error: any) {
    console.error("Update NGO error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update NGO" },
      { status: 500 }
    );
  }
}

