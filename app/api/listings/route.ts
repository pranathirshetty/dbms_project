import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { ResultSetHeader, RowDataPacket } from "mysql2";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const id = `FOOD-${Math.floor(820 + Math.random() * 8000)}`;

    const {
      donorId,
      donorName,
      donorType,
      title,
      category,
      servings,
      quantityWeight,
      cookedTime,
      expiryWindow,
      dietary,
      temperature,
      pickupAddress,
      city,
      contactPhone,
      specialInstructions,
    } = body;

    const dietaryJson = JSON.stringify(dietary || []);

    const query = `
      INSERT INTO food_listings (
        id, donor_id, donor_name, donor_type, title, category, servings,
        quantity_weight, cooked_time, expiry_window, dietary_tags, temperature,
        pickup_address, city, contact_phone, special_instructions, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'available')
    `;

    await pool.query<ResultSetHeader>(query, [
      id,
      donorId,
      donorName,
      donorType,
      title,
      category,
      servings,
      quantityWeight,
      cookedTime,
      expiryWindow,
      dietaryJson,
      temperature,
      pickupAddress,
      city,
      contactPhone,
      specialInstructions || "",
    ]);

    // Fetch the newly inserted record
    const [rows] = await pool.query<RowDataPacket[]>("SELECT * FROM food_listings WHERE id = ?", [id]);
    const created = rows[0];

    return NextResponse.json({
      success: true,
      listing: {
        id: created.id,
        donorId: created.donor_id,
        donorName: created.donor_name,
        donorType: created.donor_type,
        title: created.title,
        category: created.category,
        servings: Number(created.servings),
        quantityWeight: created.quantity_weight,
        cookedTime: created.cooked_time,
        expiryWindow: created.expiry_window,
        dietary: dietary || [],
        temperature: created.temperature,
        pickupAddress: created.pickup_address,
        city: created.city,
        contactPhone: created.contact_phone,
        specialInstructions: created.special_instructions || "",
        status: created.status,
        createdAt: new Date().toISOString().replace("T", " ").substring(0, 19),
      },
    });
  } catch (error: any) {
    console.error("Create listing error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create listing" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "Missing ID" }, { status: 400 });
    }

    // Get info for audit log
    const [rows] = await pool.query<RowDataPacket[]>("SELECT title FROM food_listings WHERE id = ?", [id]);
    const title = rows[0]?.title || "Unknown listing";

    // Delete
    await pool.query("DELETE FROM food_listings WHERE id = ?", [id]);

    // Insert audit log
    const auditId = `AUD-${Math.floor(1000 + Math.random() * 9000)}`;
    const sqlStatement = `DELETE FROM food_listings WHERE id = '${id}';`;
    await pool.query(
      "INSERT INTO audit_logs (id, actor, action, table_name, record_id, details, sql_statement) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [
        auditId,
        "ADMIN / DONOR",
        "DELETE",
        "FOOD_LISTINGS",
        id,
        `Listing ${id} ("${title}") deleted from active records.`,
        sqlStatement,
      ]
    );

    return NextResponse.json({ success: true, message: "Listing deleted successfully" });
  } catch (error: any) {
    console.error("Delete listing error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to delete listing" },
      { status: 500 }
    );
  }
}

