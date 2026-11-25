import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { RowDataPacket } from "mysql2";

export async function GET() {
  try {
    // 1. Check database connection
    const [dbResult] = await pool.query<RowDataPacket[]>("SELECT DATABASE() AS current_db, NOW() AS server_time");
    
    // 2. Query available food listings with donor details (Relational JOIN query)
    const [listings] = await pool.query<RowDataPacket[]>(`
      SELECT 
        f.id,
        f.title,
        f.category,
        f.servings,
        f.quantity_weight,
        f.cooked_time,
        f.expiry_window,
        f.status,
        d.organization AS donor_organization,
        d.city,
        d.phone AS donor_phone
      FROM food_listings f
      JOIN donors d ON f.donor_id = d.id
      ORDER BY f.created_at DESC
      LIMIT 10
    `);

    // 3. Count metrics
    const [counts] = await pool.query<RowDataPacket[]>(`
      SELECT 
        (SELECT COUNT(*) FROM donors) AS total_donors,
        (SELECT COUNT(*) FROM shelters) AS total_ngos,
        (SELECT COUNT(*) FROM food_listings) AS total_listings,
        (SELECT COUNT(*) FROM claims) AS total_claims
    `);

    return NextResponse.json({
      success: true,
      message: "MySQL Database Connected Successfully!",
      database: dbResult[0],
      stats: counts[0],
      sampleListings: listings,
    });
  } catch (error: unknown) {
    const err = error as { message?: string; code?: string };
    return NextResponse.json(
      {
        success: false,
        message: "Failed to connect to MySQL database",
        error: err.message,
        code: err.code,
        hint: "Make sure MySQL server is running, nourishbridge_db exists, and DB_PASSWORD in .env.local matches your MySQL root password.",
      },
      { status: 500 }
    );
  }
}
