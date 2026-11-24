import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { RowDataPacket } from "mysql2";

export async function POST(req: Request) {
  const connection = await pool.getConnection();
  try {
    const {
      claimId,
      donorId: inputDonorId,
      ngoId,
      foodQualityRating,
      packagingRating,
      hygieneRating,
      reviewComments,
      isSafeForConsumption,
    } = await req.json();

    if (!claimId || !ngoId) {
      return NextResponse.json(
        { success: false, error: "Missing required claim or shelter ID" },
        { status: 400 }
      );
    }

    // Resolve donor_id if not provided directly
    let donorId = inputDonorId;
    if (!donorId) {
      const [claimRows] = await connection.query<RowDataPacket[]>(
        "SELECT c.listing_id, f.donor_id FROM claims c LEFT JOIN food_listings f ON c.listing_id = f.id WHERE c.id = ?",
        [claimId]
      );
      if (claimRows.length > 0 && claimRows[0].donor_id) {
        donorId = claimRows[0].donor_id;
      } else {
        donorId = "DONOR-001";
      }
    }

    const reviewId = `REV-${Math.floor(100 + Math.random() * 900)}`;
    const now = new Date();
    const timestamp = now.toISOString().replace("T", " ").substring(0, 19);

    await connection.beginTransaction();

    await connection.query(
      `INSERT INTO feedback_reviews (
        id, claim_id, donor_id, ngo_id,
        food_quality_rating, packaging_rating, hygiene_rating,
        review_comments, is_safe_for_consumption, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        reviewId,
        claimId,
        donorId,
        ngoId,
        Number(foodQualityRating) || 5,
        Number(packagingRating) || 5,
        Number(hygieneRating) || 5,
        reviewComments || "Food received in excellent condition.",
        isSafeForConsumption !== false,
        timestamp,
      ]
    );

    // Record audit log
    const auditId = `AUD-${Math.floor(1000 + Math.random() * 9000)}`;
    const sqlStatement = `INSERT INTO feedback_reviews (id, claim_id, donor_id, ngo_id, food_quality_rating, review_comments)\nVALUES ('${reviewId}', '${claimId}', '${donorId}', '${ngoId}', ${foodQualityRating || 5}, '${(reviewComments || "").replace(/'/g, "''")}');`;

    await connection.query(
      `INSERT INTO audit_logs (id, actor, action, table_name, record_id, details, sql_statement)
       VALUES (?, ?, 'INSERT', 'FEEDBACK_REVIEWS', ?, ?, ?)`,
      [
        auditId,
        ngoId,
        reviewId,
        `Post-delivery quality rating submitted for claim ${claimId}: ${foodQualityRating || 5}/5 stars`,
        sqlStatement,
      ]
    );

    await connection.commit();

    return NextResponse.json({
      success: true,
      reviewId,
      message: "Feedback review successfully recorded in MySQL",
    });
  } catch (error: any) {
    await connection.rollback();
    console.error("Submit review error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to record review" },
      { status: 500 }
    );
  } finally {
    connection.release();
  }
}

