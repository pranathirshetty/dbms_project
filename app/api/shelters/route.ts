import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { RowDataPacket } from "mysql2";

export async function POST(req: Request) {
  try {
    const {
      name,
      registrationNumber,
      shelterType,
      capacity,
      dailyDemandMeals,
      contactPerson,
      phone,
      email,
      address,
      city,
    } = await req.json();

    if (!name || !registrationNumber || !contactPerson || !phone) {
      return NextResponse.json({ success: false, error: "Organization name, registration number, contact person, and phone are required" }, { status: 400 });
    }

    const shelterId = `NGO-${Math.floor(100 + Math.random() * 900)}`;
    const cleanEmail = email && email.trim() ? email.trim() : `contact@${name.toLowerCase().replace(/[^a-z0-9]/g, '')}.org`;

    await pool.query(
      `INSERT INTO ngo_shelters (id, name, registration_number, shelter_type, capacity, daily_demand_meals, contact_person, phone, email, address, city, verified, verification_status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, FALSE, 'pending')`,
      [
        shelterId,
        name.trim(),
        registrationNumber.trim(),
        shelterType || "Community Kitchen",
        Number(capacity) || 100,
        Number(dailyDemandMeals) || 80,
        contactPerson.trim(),
        phone.trim(),
        cleanEmail,
        address ? address.trim() : "Bengaluru Area",
        city ? city.trim() : "Bengaluru",
      ]
    );

    const auditId = `AUD-${Math.floor(1000 + Math.random() * 9000)}`;
    const sqlStatement = `INSERT INTO ngo_shelters (id, name, registration_number, shelter_type, capacity, daily_demand_meals, contact_person, phone, email, address, city, verified, verification_status)\nVALUES ('${shelterId}', '${name}', '${registrationNumber}', '${shelterType}', ${capacity || 100}, ${dailyDemandMeals || 80}, '${contactPerson}', '${phone}', '${cleanEmail}', '${address || "Bengaluru"}', '${city || "Bengaluru"}', FALSE, 'pending');`;

    await pool.query(
      "INSERT INTO audit_logs (id, actor, action, table_name, record_id, details, sql_statement) VALUES (?, 'NEW_SHELTER_APPLICANT', 'INSERT', 'NGO_SHELTERS', ?, ?, ?)",
      [
        auditId,
        shelterId,
        `New partner shelter application submitted: "${name}" (${registrationNumber})`,
        sqlStatement,
      ]
    );

    return NextResponse.json({
      success: true,
      shelterId,
      message: "Shelter application submitted for admin review",
    });
  } catch (error: any) {
    console.error("Create shelter error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create shelter" },
      { status: 500 }
    );
  }
}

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

