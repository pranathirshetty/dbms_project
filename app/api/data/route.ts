import { NextResponse } from "next/server";
import pool from "@/lib/db";
import {
  FoodListing,
  ClaimRecord,
  DonorProfile,
  NGOProfile,
  AuditLog,
  DatabaseMetrics,
  VolunteerDriver,
  FeedbackReview,
  FoodCategoryItem,
  UserAccount,
} from "@/types/db";
import { RowDataPacket } from "mysql2";

export async function GET() {
  try {
    const [donorsRows] = await pool.query<RowDataPacket[]>("SELECT * FROM donors ORDER BY created_at DESC");
    const [sheltersRows] = await pool.query<RowDataPacket[]>("SELECT * FROM ngo_shelters ORDER BY created_at DESC");
    const [listingsRows] = await pool.query<RowDataPacket[]>("SELECT * FROM food_listings ORDER BY created_at DESC");
    const [claimsRows] = await pool.query<RowDataPacket[]>("SELECT * FROM claims ORDER BY claimed_at DESC");
    const [driversRows] = await pool.query<RowDataPacket[]>("SELECT * FROM volunteers_drivers ORDER BY created_at DESC");
    const [reviewsRows] = await pool.query<RowDataPacket[]>("SELECT * FROM feedback_reviews ORDER BY created_at DESC");
    const [categoriesRows] = await pool.query<RowDataPacket[]>("SELECT * FROM food_categories ORDER BY id ASC");
    const [usersRows] = await pool.query<RowDataPacket[]>("SELECT id, username, email, role, associated_entity_id, status, last_login, created_at FROM user_accounts");
    const [logsRows] = await pool.query<RowDataPacket[]>("SELECT * FROM audit_logs ORDER BY timestamp DESC LIMIT 60");

    const donors: DonorProfile[] = donorsRows.map((d) => ({
      id: d.id,
      name: d.name,
      organization: d.organization,
      type: d.type,
      email: d.email,
      phone: d.phone,
      address: d.address,
      city: d.city,
      verified: Boolean(d.verified),
      totalDonationsCount: Number(d.total_donations_count || 0),
      totalMealsServed: Number(d.total_meals_served || 0),
      rating: d.rating ? Number(d.rating) : 4.8,
    }));

    const shelters: NGOProfile[] = sheltersRows.map((s) => ({
      id: s.id,
      name: s.name,
      registrationNumber: s.registration_number,
      shelterType: s.shelter_type,
      capacity: Number(s.capacity || 0),
      dailyDemandMeals: Number(s.daily_demand_meals || 0),
      contactPerson: s.contact_person,
      phone: s.phone,
      email: s.email,
      address: s.address,
      city: s.city,
      verified: Boolean(s.verified),
      verificationStatus: s.verification_status,
      appliedDate: s.applied_date ? new Date(s.applied_date).toISOString().split("T")[0] : undefined,
      activeClaimsCount: Number(s.active_claims_count || 0),
      totalMealsReceived: Number(s.total_meals_received || 0),
    }));

    const drivers: VolunteerDriver[] = driversRows.map((dr) => ({
      id: dr.id,
      name: dr.name,
      phone: dr.phone,
      email: dr.email,
      vehicleType: dr.vehicle_type,
      vehicleNumber: dr.vehicle_number,
      city: dr.city,
      availabilityStatus: dr.availability_status,
      totalDeliveriesCompleted: Number(dr.total_deliveries_completed || 0),
      rating: dr.rating ? Number(dr.rating) : 4.9,
    }));

    const reviews: FeedbackReview[] = reviewsRows.map((r) => ({
      id: r.id,
      claimId: r.claim_id,
      donorId: r.donor_id,
      ngoId: r.ngo_id,
      foodQualityRating: Number(r.food_quality_rating),
      packagingRating: Number(r.packaging_rating),
      hygieneRating: Number(r.hygiene_rating),
      reviewComments: r.review_comments || "",
      isSafeForConsumption: Boolean(r.is_safe_for_consumption),
      createdAt: r.created_at ? new Date(r.created_at).toISOString().replace("T", " ").substring(0, 19) : "",
    }));

    const categories: FoodCategoryItem[] = categoriesRows.map((c) => ({
      id: c.id,
      categoryName: c.category_name,
      requiredTemperature: c.required_temperature,
      maxSafeHours: Number(c.max_safe_hours),
      storageGuidelines: c.storage_guidelines,
    }));

    const userAccounts: UserAccount[] = usersRows.map((u) => ({
      id: u.id,
      username: u.username,
      email: u.email,
      role: u.role,
      associatedEntityId: u.associated_entity_id || undefined,
      status: u.status,
      lastLogin: u.last_login ? new Date(u.last_login).toISOString().replace("T", " ").substring(0, 19) : undefined,
      createdAt: u.created_at ? new Date(u.created_at).toISOString().replace("T", " ").substring(0, 19) : "",
    }));

    const listings: FoodListing[] = listingsRows.map((l) => {
      let dietary: any[] = [];
      try {
        dietary = typeof l.dietary_tags === "string" ? JSON.parse(l.dietary_tags) : l.dietary_tags || [];
      } catch {
        dietary = [];
      }

      return {
        id: l.id,
        donorId: l.donor_id,
        donorName: l.donor_name,
        donorType: l.donor_type,
        categoryId: l.category_id || undefined,
        title: l.title,
        category: l.category,
        servings: Number(l.servings || 0),
        quantityWeight: l.quantity_weight,
        cookedTime: l.cooked_time,
        expiryWindow: l.expiry_window,
        dietary,
        temperature: l.temperature,
        pickupAddress: l.pickup_address,
        city: l.city,
        contactPhone: l.contact_phone,
        specialInstructions: l.special_instructions || "",
        status: l.status,
        createdAt: l.created_at ? new Date(l.created_at).toISOString().replace("T", " ").substring(0, 19) : "",
        claimedByNgoId: l.claimed_by_ngo_id || undefined,
        claimedByNgoName: l.claimed_by_ngo_name || undefined,
        claimedAt: l.claimed_at ? new Date(l.claimed_at).toISOString().replace("T", " ").substring(0, 19) : undefined,
        verificationCode: l.verification_code || undefined,
        completedAt: l.completed_at ? new Date(l.completed_at).toISOString().replace("T", " ").substring(0, 19) : undefined,
      };
    });

    const claims: ClaimRecord[] = claimsRows.map((c) => ({
      id: c.id,
      listingId: c.listing_id,
      foodTitle: c.food_title,
      donorName: c.donor_name,
      donorPhone: c.donor_phone,
      pickupAddress: c.pickup_address,
      ngoId: c.ngo_id,
      ngoName: c.ngo_name,
      ngoContact: c.ngo_contact,
      driverId: c.driver_id || undefined,
      driverName: c.driver_name || undefined,
      driverPhone: c.driver_phone || undefined,
      servings: Number(c.servings || 0),
      claimedAt: c.claimed_at ? new Date(c.claimed_at).toISOString().replace("T", " ").substring(0, 19) : "",
      status: c.status,
      eta: c.eta,
      verificationCode: c.verification_code,
      deliveredAt: c.delivered_at ? new Date(c.delivered_at).toISOString().replace("T", " ").substring(0, 19) : undefined,
    }));

    const auditLogs: AuditLog[] = logsRows.map((a) => ({
      id: a.id,
      timestamp: a.timestamp ? new Date(a.timestamp).toISOString().replace("T", " ").substring(0, 19) : "",
      actor: a.actor,
      action: a.action,
      tableName: a.table_name,
      recordId: a.record_id,
      details: a.details,
      sqlStatement: a.sql_statement || "",
    }));

    const activeAvailable = listings.filter((l) => l.status === "available").length;
    const claimedInTransit = listings.filter((l) => l.status === "claimed" || l.status === "in_transit").length;
    const totalMealsServed = donors.reduce((sum, d) => sum + d.totalMealsServed, 0);

    const metrics: DatabaseMetrics = {
      totalDonors: donors.length,
      totalShelters: shelters.length,
      totalDrivers: drivers.length,
      totalListingsCount: listings.length,
      activeAvailableListings: activeAvailable,
      claimedInTransit: claimedInTransit,
      totalMealsRedistributed: totalMealsServed,
      estimatedCO2KgSaved: Math.round(totalMealsServed * 1.8),
      systemHealth: "Operational",
    };

    return NextResponse.json({
      success: true,
      data: {
        listings,
        claims,
        donors,
        shelters,
        drivers,
        reviews,
        categories,
        userAccounts,
        auditLogs,
        metrics,
      },
    });
  } catch (error: any) {
    console.error("Database fetch error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch database data" },
      { status: 500 }
    );
  }
}
