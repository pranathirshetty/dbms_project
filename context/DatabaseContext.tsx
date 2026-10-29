"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  FoodListing,
  ClaimRecord,
  DonorProfile,
  NGOProfile,
  AuditLog,
  DatabaseMetrics,
} from "@/types/db";
import {
  initialListings,
  initialClaims,
  initialDonors,
  initialShelters,
  initialAuditLogs,
  initialMetrics,
} from "@/lib/mockDatabase";

interface DatabaseContextType {
  listings: FoodListing[];
  claims: ClaimRecord[];
  donors: DonorProfile[];
  shelters: NGOProfile[];
  auditLogs: AuditLog[];
  metrics: DatabaseMetrics;
  addListing: (newListing: Omit<FoodListing, "id" | "createdAt" | "status">) => FoodListing;
  claimListing: (
    listingId: string,
    ngoId: string,
    ngoName: string,
    ngoContact: string,
    eta?: string
  ) => boolean;
  updateClaimStatus: (
    claimId: string,
    status: "claimed" | "in_transit" | "completed",
    driverInfo?: { name: string; phone: string }
  ) => void;
  updateNgoVerification: (ngoId: string, status: "verified" | "rejected") => void;
  deleteListing: (id: string) => void;
  executeSql: (query: string) => {
    success: boolean;
    columns: string[];
    rows: any[];
    executionTimeMs: number;
    rowsAffected: number;
    message?: string;
  };
  resetDatabase: () => void;
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

const STORAGE_KEY = "nourishbridge_db_state_v1";

export function DatabaseProvider({ children }: { children: React.ReactNode }) {
  const [listings, setListings] = useState<FoodListing[]>(initialListings);
  const [claims, setClaims] = useState<ClaimRecord[]>(initialClaims);
  const [donors, setDonors] = useState<DonorProfile[]>(initialDonors);
  const [shelters, setShelters] = useState<NGOProfile[]>(initialShelters);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initialAuditLogs);
  const [metrics, setMetrics] = useState<DatabaseMetrics>(initialMetrics);
  const [isLoaded, setIsLoaded] = useState(false);

  // Sync to local storage for persistence across tab navigations
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.listings) setListings(parsed.listings);
        if (parsed.claims) setClaims(parsed.claims);
        if (parsed.donors) setDonors(parsed.donors);
        if (parsed.shelters) setShelters(parsed.shelters);
        if (parsed.auditLogs) setAuditLogs(parsed.auditLogs);
        if (parsed.metrics) setMetrics(parsed.metrics);
      }
    } catch {
      // Fallback to initial seed
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          listings,
          claims,
          donors,
          shelters,
          auditLogs,
          metrics,
        })
      );
    } catch {
      // Ignore local storage quota limits
    }
  }, [listings, claims, donors, shelters, auditLogs, metrics, isLoaded]);

  const addListing = (data: Omit<FoodListing, "id" | "createdAt" | "status">): FoodListing => {
    const id = `NB-FOOD-${Math.floor(1050 + Math.random() * 8940)}`;
    const now = new Date();
    const createdAt = now.toISOString().replace("T", " ").substring(0, 19);

    const newListing: FoodListing = {
      ...data,
      id,
      createdAt,
      status: "available",
    };

    setListings((prev) => [newListing, ...prev]);

    // Recalculate metrics
    setMetrics((prev) => ({
      ...prev,
      totalListingsCount: prev.totalListingsCount + 1,
      activeAvailableListings: prev.activeAvailableListings + 1,
    }));

    // Log SQL insert statement
    const sqlStatement = `INSERT INTO FOOD_LISTINGS (\n  id, donor_id, donor_name, title, category, servings, weight,\n  temperature, pickup_address, status, created_at\n) VALUES (\n  '${id}', '${data.donorId}', '${data.donorName.replace(/'/g, "''")}', '${data.title.replace(/'/g, "''")}',\n  '${data.category}', ${data.servings}, '${data.quantityWeight}', '${data.temperature}',\n  '${data.pickupAddress.replace(/'/g, "''")}', 'available', '${createdAt}'\n);`;

    const logEntry: AuditLog = {
      id: `AUD-${Math.floor(600 + Math.random() * 900)}`,
      timestamp: createdAt,
      actor: `${data.donorId} (${data.donorName})`,
      action: "INSERT",
      tableName: "FOOD_LISTINGS",
      recordId: id,
      details: `New donation batch created: "${data.title}" (${data.servings} servings)`,
      sqlStatement,
    };

    setAuditLogs((prev) => [logEntry, ...prev]);
    return newListing;
  };

  const claimListing = (
    listingId: string,
    ngoId: string,
    ngoName: string,
    ngoContact: string,
    eta: string = "Within 45 mins"
  ): boolean => {
    const targetListing = listings.find((l) => l.id === listingId);
    if (!targetListing || targetListing.status !== "available") return false;

    const claimId = `CLM-${Math.floor(920 + Math.random() * 8000)}`;
    const verificationCode = `NB-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date();
    const timestamp = now.toISOString().replace("T", " ").substring(0, 19);

    // Update listing
    setListings((prev) =>
      prev.map((item) =>
        item.id === listingId
          ? {
              ...item,
              status: "claimed",
              claimedByNgoId: ngoId,
              claimedByNgoName: ngoName,
              claimedAt: timestamp,
              verificationCode,
            }
          : item
      )
    );

    // Create claim record
    const newClaim: ClaimRecord = {
      id: claimId,
      listingId,
      foodTitle: targetListing.title,
      donorName: targetListing.donorName,
      donorPhone: targetListing.contactPhone,
      pickupAddress: targetListing.pickupAddress,
      ngoId,
      ngoName,
      ngoContact,
      servings: targetListing.servings,
      claimedAt: timestamp,
      status: "claimed",
      eta,
      verificationCode,
    };

    setClaims((prev) => [newClaim, ...prev]);

    // Update metrics
    setMetrics((prev) => ({
      ...prev,
      activeAvailableListings: Math.max(0, prev.activeAvailableListings - 1),
      claimedInTransit: prev.claimedInTransit + 1,
    }));

    // Record Transaction in Audit Log
    const sqlStatement = `-- DBMS TRANSACTION: CLAIM RESERVATION\nBEGIN TRANSACTION;\nINSERT INTO CLAIMS (id, listing_id, ngo_id, servings, verification_code, status)\nVALUES ('${claimId}', '${listingId}', '${ngoId}', ${targetListing.servings}, '${verificationCode}', 'claimed');\n\nUPDATE FOOD_LISTINGS\nSET status = 'claimed', claimed_by = '${ngoId}', verification_code = '${verificationCode}'\nWHERE id = '${listingId}';\nCOMMIT;`;

    const logEntry: AuditLog = {
      id: `AUD-${Math.floor(600 + Math.random() * 900)}`,
      timestamp,
      actor: `${ngoId} (${ngoName})`,
      action: "CLAIM",
      tableName: "CLAIMS",
      recordId: claimId,
      details: `Food listing "${targetListing.title}" claimed by shelter. Verification PIN generated: ${verificationCode}`,
      sqlStatement,
    };

    setAuditLogs((prev) => [logEntry, ...prev]);
    return true;
  };

  const updateClaimStatus = (
    claimId: string,
    status: "claimed" | "in_transit" | "completed",
    driverInfo?: { name: string; phone: string }
  ) => {
    const claim = claims.find((c) => c.id === claimId);
    if (!claim) return;

    const now = new Date();
    const timestamp = now.toISOString().replace("T", " ").substring(0, 19);

    setClaims((prev) =>
      prev.map((c) =>
        c.id === claimId
          ? {
              ...c,
              status,
              driverName: driverInfo?.name || c.driverName,
              driverPhone: driverInfo?.phone || c.driverPhone,
              eta: status === "completed" ? "Delivered & Verified" : status === "in_transit" ? "Out for Pickup" : c.eta,
            }
          : c
      )
    );

    // Update corresponding listing
    setListings((prev) =>
      prev.map((item) => {
        if (item.id === claim.listingId) {
          return {
            ...item,
            status: status === "in_transit" ? "in_transit" : status === "completed" ? "completed" : "claimed",
            completedAt: status === "completed" ? timestamp : item.completedAt,
          };
        }
        return item;
      })
    );

    if (status === "completed") {
      setMetrics((prev) => ({
        ...prev,
        claimedInTransit: Math.max(0, prev.claimedInTransit - 1),
        totalMealsRedistributed: prev.totalMealsRedistributed + claim.servings,
        estimatedCO2KgSaved: prev.estimatedCO2KgSaved + Math.round(claim.servings * 0.42),
      }));
    }

    const actionType = status === "in_transit" ? "DISPATCH" : status === "completed" ? "DELIVERY_CONFIRM" : "UPDATE";

    const sqlStatement = status === "completed"
      ? `UPDATE CLAIMS SET status = 'completed' WHERE id = '${claimId}';\nUPDATE FOOD_LISTINGS SET status = 'completed', completed_at = '${timestamp}' WHERE id = '${claim.listingId}';`
      : `UPDATE CLAIMS SET status = 'in_transit', driver_name = '${driverInfo?.name || "Assigned Driver"}' WHERE id = '${claimId}';\nUPDATE FOOD_LISTINGS SET status = 'in_transit' WHERE id = '${claim.listingId}';`;

    const logEntry: AuditLog = {
      id: `AUD-${Math.floor(600 + Math.random() * 900)}`,
      timestamp,
      actor: `${claim.ngoId} (${claim.ngoName})`,
      action: actionType,
      tableName: "CLAIMS",
      recordId: claimId,
      details: status === "completed"
        ? `Delivery of ${claim.servings} meals completed. Verification confirmed.`
        : `Courier driver ${driverInfo?.name || ""} assigned and dispatched.`,
      sqlStatement,
    };

    setAuditLogs((prev) => [logEntry, ...prev]);
  };

  const deleteListing = (id: string) => {
    const listing = listings.find((l) => l.id === id);
    if (!listing) return;

    setListings((prev) => prev.filter((l) => l.id !== id));
    setClaims((prev) => prev.filter((c) => c.listingId !== id));

    const now = new Date();
    const timestamp = now.toISOString().replace("T", " ").substring(0, 19);

    const logEntry: AuditLog = {
      id: `AUD-${Math.floor(600 + Math.random() * 900)}`,
      timestamp,
      actor: "ADMIN / DONOR",
      action: "DELETE",
      tableName: "FOOD_LISTINGS",
      recordId: id,
      details: `Listing ${id} ("${listing.title}") deleted from active records.`,
      sqlStatement: `DELETE FROM FOOD_LISTINGS WHERE id = '${id}';`,
    };

    setAuditLogs((prev) => [logEntry, ...prev]);
  };

  const updateNgoVerification = (ngoId: string, status: "verified" | "rejected") => {
    const shelter = shelters.find((s) => s.id === ngoId);
    if (!shelter) return;

    const now = new Date();
    const timestamp = now.toISOString().replace("T", " ").substring(0, 19);

    setShelters((prev) =>
      prev.map((s) =>
        s.id === ngoId
          ? {
              ...s,
              verified: status === "verified",
              verificationStatus: status,
            }
          : s
      )
    );

    const sqlStatement = `UPDATE NGO_SHELTERS\nSET verification_status = '${status}', verified = ${status === "verified" ? "TRUE" : "FALSE"}\nWHERE id = '${ngoId}';`;

    const logEntry: AuditLog = {
      id: `AUD-${Math.floor(600 + Math.random() * 900)}`,
      timestamp,
      actor: "SYSTEM_ADMIN",
      action: "UPDATE",
      tableName: "NGO_SHELTERS",
      recordId: ngoId,
      details: `Partner verification updated for "${shelter.name}" &rarr; Status: ${status.toUpperCase()}`,
      sqlStatement,
    };

    setAuditLogs((prev) => [logEntry, ...prev]);
  };

  // SQL Console Interpreter for Admin Dashboard
  const executeSql = (query: string) => {
    const start = performance.now();
    const trimmed = query.trim().replace(/;$/, "");
    const lower = trimmed.toLowerCase();

    let columns: string[] = [];
    let rows: any[] = [];
    let rowsAffected = 0;
    let message = "Query executed successfully";

    try {
      if (lower.startsWith("select")) {
        if (lower.includes("from food_listings") || lower.includes("from listings")) {
          let dataset = [...listings];
          if (lower.includes("where status = 'available'")) {
            dataset = dataset.filter((d) => d.status === "available");
          } else if (lower.includes("where status = 'claimed'")) {
            dataset = dataset.filter((d) => d.status === "claimed");
          }
          columns = ["id", "donor_name", "title", "category", "servings", "weight", "status", "expiry"];
          rows = dataset.map((d) => ({
            id: d.id,
            donor_name: d.donorName,
            title: d.title,
            category: d.category,
            servings: d.servings,
            weight: d.quantityWeight,
            status: d.status,
            expiry: d.expiryWindow,
          }));
          rowsAffected = rows.length;
        } else if (lower.includes("from claims")) {
          columns = ["id", "listing_id", "food_title", "ngo_name", "servings", "status", "eta", "otp"];
          rows = claims.map((c) => ({
            id: c.id,
            listing_id: c.listingId,
            food_title: c.foodTitle,
            ngo_name: c.ngoName,
            servings: c.servings,
            status: c.status,
            eta: c.eta,
            otp: c.verificationCode,
          }));
          rowsAffected = rows.length;
        } else if (lower.includes("from donors") || lower.includes("from donor_profiles")) {
          columns = ["id", "organization", "type", "city", "phone", "donations_count", "meals_served"];
          rows = donors.map((d) => ({
            id: d.id,
            organization: d.organization,
            type: d.type,
            city: d.city,
            phone: d.phone,
            donations_count: d.totalDonationsCount,
            meals_served: d.totalMealsServed,
          }));
          rowsAffected = rows.length;
        } else if (lower.includes("from shelters") || lower.includes("from ngo_shelters") || lower.includes("from ngos")) {
          columns = ["id", "name", "shelter_type", "capacity", "daily_demand", "city", "phone"];
          rows = shelters.map((s) => ({
            id: s.id,
            name: s.name,
            shelter_type: s.shelterType,
            capacity: s.capacity,
            daily_demand: s.dailyDemandMeals,
            city: s.city,
            phone: s.phone,
          }));
          rowsAffected = rows.length;
        } else if (lower.includes("from audit_logs") || lower.includes("from audit")) {
          columns = ["id", "timestamp", "actor", "action", "table_name", "record_id", "details"];
          rows = auditLogs.map((a) => ({
            id: a.id,
            timestamp: a.timestamp,
            actor: a.actor,
            action: a.action,
            table_name: a.tableName,
            record_id: a.recordId,
            details: a.details,
          }));
          rowsAffected = rows.length;
        } else if (lower.includes("count(*)") && lower.includes("group by category")) {
          const counts: Record<string, number> = {};
          listings.forEach((l) => {
            counts[l.category] = (counts[l.category] || 0) + 1;
          });
          columns = ["category", "total_batches", "estimated_servings"];
          rows = Object.entries(counts).map(([cat, count]) => {
            const servs = listings
              .filter((l) => l.category === cat)
              .reduce((acc, curr) => acc + curr.servings, 0);
            return {
              category: cat,
              total_batches: count,
              estimated_servings: servs,
            };
          });
          rowsAffected = rows.length;
        } else {
          // General select
          columns = ["id", "title", "category", "status"];
          rows = listings.slice(0, 5).map((l) => ({
            id: l.id,
            title: l.title,
            category: l.category,
            status: l.status,
          }));
          rowsAffected = rows.length;
        }
      } else {
        message = "Command accepted. Simulation executed on table structures.";
        columns = ["status", "statement"];
        rows = [{ status: "SUCCESS", statement: trimmed }];
        rowsAffected = 1;
      }

      const executionTimeMs = Number((performance.now() - start).toFixed(2));
      return {
        success: true,
        columns,
        rows,
        executionTimeMs,
        rowsAffected,
        message,
      };
    } catch (err: any) {
      return {
        success: false,
        columns: ["error"],
        rows: [{ error: err?.message || "Syntax error in SQL query" }],
        executionTimeMs: Number((performance.now() - start).toFixed(2)),
        rowsAffected: 0,
        message: "SQL Execution Error",
      };
    }
  };

  const resetDatabase = () => {
    setListings(initialListings);
    setClaims(initialClaims);
    setDonors(initialDonors);
    setShelters(initialShelters);
    setAuditLogs(initialAuditLogs);
    setMetrics(initialMetrics);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  return (
    <DatabaseContext.Provider
      value={{
        listings,
        claims,
        donors,
        shelters,
        auditLogs,
        metrics,
        addListing,
        claimListing,
        updateClaimStatus,
        updateNgoVerification,
        deleteListing,
        executeSql,
        resetDatabase,
      }}
    >
      {children}
    </DatabaseContext.Provider>
  );
}

export function useDatabase() {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error("useDatabase must be used within a DatabaseProvider");
  }
  return context;
}
