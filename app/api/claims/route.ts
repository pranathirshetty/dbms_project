import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { RowDataPacket } from "mysql2";

export async function POST(req: Request) {
  const connection = await pool.getConnection();
  try {
    const { listingId, ngoId, ngoName, ngoContact, eta } = await req.json();

    await connection.beginTransaction();

    const [listingRows] = await connection.query<RowDataPacket[]>(
      "SELECT * FROM food_listings WHERE id = ? FOR UPDATE",
      [listingId]
    );

    if (listingRows.length === 0 || listingRows[0].status !== "available") {
      await connection.rollback();
      return NextResponse.json(
        { success: false, error: "Listing is no longer available" },
        { status: 400 }
      );
    }

    const listing = listingRows[0];
    const claimId = `CLM-${Math.floor(920 + Math.random() * 8000)}`;
    const verificationCode = `NB-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date();
    const timestamp = now.toISOString().replace("T", " ").substring(0, 19);

    // 1. Insert Claim
    await connection.query(
      `INSERT INTO claims (
        id, listing_id, food_title, donor_name, donor_phone, pickup_address,
        ngo_id, ngo_name, ngo_contact, servings, status, eta, verification_code
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'claimed', ?, ?)`,
      [
        claimId,
        listingId,
        listing.title,
        listing.donor_name,
        listing.contact_phone,
        listing.pickup_address,
        ngoId,
        ngoName,
        ngoContact,
        listing.servings,
        eta || "ETA 30 mins",
        verificationCode,
      ]
    );

    // 2. Update Listing
    await connection.query(
      `UPDATE food_listings 
       SET status = 'claimed', claimed_by_ngo_id = ?, claimed_by_ngo_name = ?, claimed_at = ?, verification_code = ?
       WHERE id = ?`,
      [ngoId, ngoName, timestamp, verificationCode, listingId]
    );

    // 3. Update Shelter Active Claims Count
    await connection.query(
      "UPDATE ngo_shelters SET active_claims_count = active_claims_count + 1 WHERE id = ?",
      [ngoId]
    );

    // 4. Record Transaction in Audit Log
    const auditId = `AUD-${Math.floor(1000 + Math.random() * 9000)}`;
    const sqlStatement = `-- DBMS TRANSACTION: CLAIM RESERVATION\nBEGIN TRANSACTION;\nINSERT INTO claims (id, listing_id, ngo_id, servings, verification_code, status)\nVALUES ('${claimId}', '${listingId}', '${ngoId}', ${listing.servings}, '${verificationCode}', 'claimed');\n\nUPDATE food_listings\nSET status = 'claimed', claimed_by_ngo_id = '${ngoId}', verification_code = '${verificationCode}'\nWHERE id = '${listingId}';\nCOMMIT;`;

    await connection.query(
      `INSERT INTO audit_logs (id, actor, action, table_name, record_id, details, sql_statement)
       VALUES (?, ?, 'CLAIM', 'CLAIMS', ?, ?, ?)`,
      [
        auditId,
        `${ngoId} (${ngoName})`,
        claimId,
        `Food listing "${listing.title}" claimed by shelter. Verification PIN generated: ${verificationCode}`,
        sqlStatement,
      ]
    );

    await connection.commit();

    return NextResponse.json({
      success: true,
      claimId,
      verificationCode,
    });
  } catch (error: any) {
    await connection.rollback();
    console.error("Claim listing error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to claim listing" },
      { status: 500 }
    );
  } finally {
    connection.release();
  }
}

export async function PATCH(req: Request) {
  const connection = await pool.getConnection();
  try {
    const { claimId, status, driverInfo } = await req.json();

    await connection.beginTransaction();

    const [claimRows] = await connection.query<RowDataPacket[]>(
      "SELECT * FROM claims WHERE id = ? FOR UPDATE",
      [claimId]
    );

    if (claimRows.length === 0) {
      await connection.rollback();
      return NextResponse.json({ success: false, error: "Claim not found" }, { status: 404 });
    }

    const claim = claimRows[0];
    const now = new Date();
    const timestamp = now.toISOString().replace("T", " ").substring(0, 19);

    const etaText =
      status === "completed"
        ? "Delivered & Verified"
        : status === "in_transit"
        ? "Out for Pickup"
        : claim.eta;

    // 1. Update Claim
    await connection.query(
      `UPDATE claims 
       SET status = ?, eta = ?, driver_name = COALESCE(?, driver_name), driver_phone = COALESCE(?, driver_phone), driver_id = COALESCE(?, driver_id)
       WHERE id = ?`,
      [status, etaText, driverInfo?.name || null, driverInfo?.phone || null, driverInfo?.driverId || null, claimId]
    );

    // 2. Update Food Listing
    if (status === "completed") {
      await connection.query(
        "UPDATE food_listings SET status = 'completed', completed_at = ? WHERE id = ?",
        [timestamp, claim.listing_id]
      );

      // Increment total meals served on donor and shelter
      await connection.query(
        `UPDATE donors d
         JOIN food_listings f ON d.id = f.donor_id
         SET d.total_meals_served = d.total_meals_served + ?
         WHERE f.id = ?`,
        [claim.servings, claim.listing_id]
      );

      await connection.query(
        `UPDATE ngo_shelters 
         SET total_meals_received = total_meals_received + ?,
             active_claims_count = GREATEST(0, active_claims_count - 1)
         WHERE id = ?`,
        [claim.servings, claim.ngo_id]
      );
    } else {
      await connection.query(
        "UPDATE food_listings SET status = ? WHERE id = ?",
        [status, claim.listing_id]
      );
    }

    // 3. Insert Audit Log
    const auditId = `AUD-${Math.floor(1000 + Math.random() * 9000)}`;
    const actionType = status === "completed" ? "DELIVERY_CONFIRM" : "DISPATCH";
    const sqlStatement =
      status === "completed"
        ? `UPDATE claims SET status = 'completed' WHERE id = '${claimId}';\nUPDATE food_listings SET status = 'completed', completed_at = '${timestamp}' WHERE id = '${claim.listing_id}';`
        : `UPDATE claims SET status = 'in_transit', driver_name = '${driverInfo?.name || "Assigned Driver"}' WHERE id = '${claimId}';\nUPDATE food_listings SET status = 'in_transit' WHERE id = '${claim.listing_id}';`;

    const details =
      status === "completed"
        ? `Delivery of ${claim.servings} meals completed. Verification confirmed.`
        : `Courier driver ${driverInfo?.name || ""} assigned and dispatched.`;

    await connection.query(
      `INSERT INTO audit_logs (id, actor, action, table_name, record_id, details, sql_statement)
       VALUES (?, ?, ?, 'CLAIMS', ?, ?, ?)`,
      [auditId, `${claim.ngo_id} (${claim.ngo_name})`, actionType, claimId, details, sqlStatement]
    );

    await connection.commit();

    return NextResponse.json({ success: true, message: `Status updated to ${status}` });
  } catch (error: any) {
    await connection.rollback();
    console.error("Update claim status error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update claim" },
      { status: 500 }
    );
  } finally {
    connection.release();
  }
}

