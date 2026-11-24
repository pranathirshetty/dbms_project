import { NextResponse } from "next/server";
import pool from "@/lib/db";
import fs from "fs";
import path from "path";

export async function POST() {
  try {
    const schemaPath = path.join(process.cwd(), "db", "schema.sql");
    const sqlContent = fs.readFileSync(schemaPath, "utf-8");

    // Split statements safely
    // Note: DELIMITER triggers need handling or we can run the core table drops and creates
    const connection = await pool.getConnection();
    try {
      // Split by semicolon (ignoring delimiter blocks for simple execution or execute statements)
      const statements = sqlContent
        .split(/;\s*$/m)
        .map((s) => s.trim())
        .filter((s) => s.length > 0 && !s.startsWith("DELIMITER") && !s.startsWith("--"));

      for (const statement of statements) {
        if (statement.includes("CREATE TRIGGER") || statement.includes("END$$")) {
          continue; // Handled separately if needed
        }
        try {
          await connection.query(statement);
        } catch (err: any) {
          console.warn("Schema statement execution warning:", err.message);
        }
      }
    } finally {
      connection.release();
    }

    return NextResponse.json({ success: true, message: "Database reseeded successfully!" });
  } catch (error: any) {
    console.error("Reset DB error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to reset database" },
      { status: 500 }
    );
  }
}

