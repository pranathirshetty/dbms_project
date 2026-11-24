import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { FieldPacket } from "mysql2";

export async function POST(req: Request) {
  const start = performance.now();
  try {
    const { query } = await req.json();

    if (!query || typeof query !== "string") {
      return NextResponse.json(
        { success: false, error: "SQL query is required" },
        { status: 400 }
      );
    }

    const trimmed = query.trim();
    const [result, fields] = await pool.query(trimmed);
    const executionTimeMs = Number((performance.now() - start).toFixed(2));

    if (Array.isArray(result)) {
      // SELECT query
      const columns = (fields as FieldPacket[])?.map((f) => f.name) || (result.length > 0 ? Object.keys(result[0]) : []);
      return NextResponse.json({
        success: true,
        columns,
        rows: result,
        executionTimeMs,
        rowsAffected: result.length,
        message: `Query OK, ${result.length} row(s) returned (${executionTimeMs} ms)`,
      });
    } else {
      // DML / DDL statement (INSERT, UPDATE, DELETE, etc.)
      const header = result as any;
      const rowsAffected = header.affectedRows || 0;
      return NextResponse.json({
        success: true,
        columns: [],
        rows: [],
        executionTimeMs,
        rowsAffected,
        message: `Query OK, ${rowsAffected} row(s) affected (${executionTimeMs} ms)`,
      });
    }
  } catch (error: any) {
    const executionTimeMs = Number((performance.now() - start).toFixed(2));
    return NextResponse.json({
      success: false,
      columns: [],
      rows: [],
      executionTimeMs,
      rowsAffected: 0,
      message: `Error: ${error.message || "Failed to execute SQL"}`,
    });
  }
}

