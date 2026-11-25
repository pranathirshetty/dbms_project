import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { RowDataPacket, ResultSetHeader } from "mysql2";

export async function GET() {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, username, email, role, associated_entity_id, status, last_login, created_at FROM user_accounts ORDER BY created_at DESC"
    );
    return NextResponse.json({ success: true, users: rows });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { username, password, email, role, associatedEntityId } = body;

    if (!username || !password || !role) {
      return NextResponse.json({ success: false, error: "Username, password, and role are required." }, { status: 400 });
    }

    const cleanUser = username.trim().toLowerCase();
    const cleanEmail = email ? email.trim().toLowerCase() : `${cleanUser}@nourishbridge.org`;
    const userId = `USR-${Math.floor(1000 + Math.random() * 9000)}`;

    await pool.query<ResultSetHeader>(
      "INSERT INTO user_accounts (id, username, email, password_hash, role, associated_entity_id, status) VALUES (?, ?, ?, ?, ?, ?, 'active')",
      [userId, cleanUser, cleanEmail, password, role, associatedEntityId || null]
    );

    // Audit log
    await pool.query(
      "INSERT INTO audit_logs (id, timestamp, actor, action, table_name, record_id, details, sql_statement) VALUES (?, NOW(), 'admin', 'CREATE_USER', 'user_accounts', ?, ?, ?)",
      [`LOG-${Date.now()}`, userId, `Admin created user ${cleanUser} with role ${role}`, `INSERT INTO user_accounts (id, username, role) VALUES ('${userId}', '${cleanUser}', '${role}')`]
    );

    return NextResponse.json({ success: true, message: `User ${cleanUser} created successfully.` });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "User ID is required" }, { status: 400 });
    }

    if (id === "USR-DEMO-ADMIN" || id === "USR-ADMIN-01") {
      return NextResponse.json({ success: false, error: "Cannot delete the primary admin account." }, { status: 403 });
    }

    await pool.query("DELETE FROM user_accounts WHERE id = ?", [id]);

    // Audit log
    await pool.query(
      "INSERT INTO audit_logs (id, timestamp, actor, action, table_name, record_id, details, sql_statement) VALUES (?, NOW(), 'admin', 'DELETE_USER', 'user_accounts', ?, ?, ?)",
      [`LOG-${Date.now()}`, id, `Admin deleted user ${id}`, `DELETE FROM user_accounts WHERE id = '${id}'`]
    );

    return NextResponse.json({ success: true, message: "User deleted successfully." });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
