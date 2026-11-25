"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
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
import {
  initialListings,
  initialClaims,
  initialDonors,
  initialShelters,
  initialAuditLogs,
  initialMetrics,
} from "@/lib/mockDatabase";

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  role: "donor" | "ngo" | "admin";
  associatedEntityId?: string;
}

interface DatabaseContextType {
  currentUser: AuthUser | null;
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string; user?: AuthUser }>;
  signup: (data: { username: string; password: string; role: "donor" | "ngo"; email?: string; organizationName?: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  listings: FoodListing[];
  claims: ClaimRecord[];
  donors: DonorProfile[];
  shelters: NGOProfile[];
  drivers: VolunteerDriver[];
  reviews: FeedbackReview[];
  categories: FoodCategoryItem[];
  userAccounts: UserAccount[];
  auditLogs: AuditLog[];
  metrics: DatabaseMetrics;
  addListing: (newListing: Omit<FoodListing, "id" | "createdAt" | "status">) => FoodListing;
  claimListing: (
    listingId: string,
    ngoId: string,
    ngoName: string,
    ngoContact: string,
    eta?: string,
    driverId?: string
  ) => Promise<{ success: boolean; error?: string; verificationCode?: string }>;
  updateClaimStatus: (
    claimId: string,
    status: "claimed" | "in_transit" | "completed",
    driverInfo?: { name: string; phone: string; driverId?: string }
  ) => void;
  addReview: (review: {
    claimId: string;
    donorId?: string;
    ngoId: string;
    foodQualityRating: number;
    packagingRating: number;
    hygieneRating: number;
    reviewComments: string;
    isSafeForConsumption: boolean;
  }) => Promise<{ success: boolean; error?: string }>;
  updateNgoVerification: (ngoId: string, status: "verified" | "rejected") => void;
  deleteListing: (id: string) => void;
  createUserAccount: (account: { username: string; password: string; email?: string; role: string }) => Promise<{ success: boolean; error?: string }>;
  deleteUserAccount: (id: string) => Promise<{ success: boolean; error?: string }>;
  executeSql: (query: string) => Promise<{
    success: boolean;
    columns: string[];
    rows: any[];
    executionTimeMs: number;
    rowsAffected: number;
    message?: string;
  }>;
  resetDatabase: () => void;
  refreshData: () => Promise<void>;
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

export function DatabaseProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [listings, setListings] = useState<FoodListing[]>(initialListings);
  const [claims, setClaims] = useState<ClaimRecord[]>(initialClaims);
  const [donors, setDonors] = useState<DonorProfile[]>(initialDonors);
  const [shelters, setShelters] = useState<NGOProfile[]>(initialShelters);
  const [drivers, setDrivers] = useState<VolunteerDriver[]>([]);
  const [reviews, setReviews] = useState<FeedbackReview[]>([]);
  const [categories, setCategories] = useState<FoodCategoryItem[]>([]);
  const [userAccounts, setUserAccounts] = useState<UserAccount[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initialAuditLogs);
  const [metrics, setMetrics] = useState<DatabaseMetrics>({
    ...initialMetrics,
    totalDrivers: 5,
  });

  const refreshData = useCallback(async () => {
    try {
      const res = await fetch("/api/data");
      const json = await res.json();
      if (json.success && json.data) {
        setListings(json.data.listings || []);
        setClaims(json.data.claims || []);
        setDonors(json.data.donors || []);
        setShelters(json.data.shelters || []);
        setDrivers(json.data.drivers || []);
        setReviews(json.data.reviews || []);
        setCategories(json.data.categories || []);
        setUserAccounts(json.data.userAccounts || []);
        setAuditLogs(json.data.auditLogs || []);
        setMetrics(json.data.metrics || initialMetrics);
      }
    } catch (err) {
      console.warn("Failed to fetch fresh MySQL data, using cached state:", err);
    }
  }, []);

  useEffect(() => {
    refreshData();
    if (typeof window !== "undefined") {
      const isLoggedOut = localStorage.getItem("nourishbridge_auth_logged_out");
      const saved = localStorage.getItem("nourishbridge_auth_user");
      if (saved) {
        try {
          setCurrentUser(JSON.parse(saved));
        } catch {}
      } else if (!isLoggedOut) {
        // Default demo role is donor
        const defaultUser: AuthUser = {
          id: "USR-DEMO-DONOR",
          username: "donor",
          email: "donor@nourishbridge.org",
          role: "donor",
          associatedEntityId: "DONOR-001",
        };
        setCurrentUser(defaultUser);
        localStorage.setItem("nourishbridge_auth_user", JSON.stringify(defaultUser));
      } else {
        setCurrentUser(null);
      }
    }
  }, [refreshData]);

  const login = async (username: string, password: string) => {
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "login", username, password }),
      });
      const data = await res.json();
      if (data.success && data.user) {
        setCurrentUser(data.user);
        if (typeof window !== "undefined") {
          localStorage.removeItem("nourishbridge_auth_logged_out");
          localStorage.setItem("nourishbridge_auth_user", JSON.stringify(data.user));
        }
        refreshData();
        return { success: true, user: data.user };
      }
      return { success: false, error: data.error || "Authentication failed" };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  };

  const signup = async (regData: { username: string; password: string; role: "donor" | "ngo"; email?: string; organizationName?: string }) => {
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "signup", ...regData }),
      });
      const data = await res.json();
      if (data.success && data.user) {
        setCurrentUser(data.user);
        if (typeof window !== "undefined") {
          localStorage.removeItem("nourishbridge_auth_logged_out");
          localStorage.setItem("nourishbridge_auth_user", JSON.stringify(data.user));
        }
        refreshData();
        return { success: true };
      }
      return { success: false, error: data.error || "Registration failed" };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  };

  const logout = () => {
    setCurrentUser(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("nourishbridge_auth_user");
      localStorage.setItem("nourishbridge_auth_logged_out", "true");
    }
  };

  const createUserAccount = async (account: { username: string; password: string; email?: string; role: string }) => {
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(account),
      });
      const data = await res.json();
      if (data.success) {
        refreshData();
        return { success: true };
      }
      return { success: false, error: data.error };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  };

  const deleteUserAccount = async (id: string) => {
    try {
      const res = await fetch(`/api/users?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        refreshData();
        return { success: true };
      }
      return { success: false, error: data.error };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  };

  const addListing = (data: Omit<FoodListing, "id" | "createdAt" | "status">): FoodListing => {
    const tempId = `FOOD-${Math.floor(820 + Math.random() * 8000)}`;
    const now = new Date();
    const createdAt = now.toISOString().replace("T", " ").substring(0, 19);

    const optimisticListing: FoodListing = {
      ...data,
      id: tempId,
      createdAt,
      status: "available",
    };

    setListings((prev) => [optimisticListing, ...prev]);

    fetch("/api/listings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((res) => {
        if (res.success && res.listing) {
          setListings((prev) =>
            prev.map((l) => (l.id === tempId ? res.listing : l))
          );
        }
        refreshData();
      })
      .catch((err) => {
        console.error("Failed to insert listing into MySQL:", err);
        refreshData();
      });

    return optimisticListing;
  };

  const claimListing = async (
    listingId: string,
    ngoId: string,
    ngoName: string,
    ngoContact: string,
    eta: string = "Within 45 mins",
    driverId?: string
  ): Promise<{ success: boolean; error?: string; verificationCode?: string }> => {
    const targetListing = listings.find((l) => l.id === listingId);
    if (!targetListing) {
      return { success: false, error: "Food listing not found." };
    }
    if (targetListing.status !== "available") {
      return { success: false, error: `This food batch is already ${targetListing.status}.` };
    }

    try {
      const res = await fetch("/api/claims", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ listingId, ngoId, ngoName, ngoContact, eta, driverId }),
      });
      const data = await res.json();
      if (!data.success) {
        return { success: false, error: data.error || "Failed to claim listing in database." };
      }

      await refreshData();
      return {
        success: true,
        verificationCode: data.verificationCode,
      };
    } catch (err: any) {
      console.error("Failed to claim listing in MySQL:", err);
      return { success: false, error: err.message || "Network error while claiming batch." };
    }
  };

  const updateClaimStatus = (
    claimId: string,
    status: "claimed" | "in_transit" | "completed",
    driverInfo?: { name: string; phone: string; driverId?: string }
  ) => {
    setClaims((prev) =>
      prev.map((c) =>
        c.id === claimId
          ? {
              ...c,
              status,
              driverId: driverInfo?.driverId || c.driverId,
              driverName: driverInfo?.name || c.driverName,
              driverPhone: driverInfo?.phone || c.driverPhone,
              eta: status === "completed" ? "Delivered & Verified" : status === "in_transit" ? "Out for Pickup" : c.eta,
            }
          : c
      )
    );

    fetch("/api/claims", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ claimId, status, driverInfo }),
    })
      .then(() => refreshData())
      .catch((err) => {
        console.error("Failed to update claim status in MySQL:", err);
        refreshData();
      });
  };

  const deleteListing = (id: string) => {
    setListings((prev) => prev.filter((l) => l.id !== id));
    setClaims((prev) => prev.filter((c) => c.listingId !== id));

    fetch(`/api/listings?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    })
      .then(() => refreshData())
      .catch((err) => {
        console.error("Failed to delete listing in MySQL:", err);
        refreshData();
      });
  };

  const updateNgoVerification = (ngoId: string, status: "verified" | "rejected") => {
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

    fetch("/api/shelters", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ngoId, status }),
    })
      .then(() => refreshData())
      .catch((err) => {
        console.error("Failed to update NGO verification in MySQL:", err);
        refreshData();
      });
  };

  const addReview = async (review: {
    claimId: string;
    donorId?: string;
    ngoId: string;
    foodQualityRating: number;
    packagingRating: number;
    hygieneRating: number;
    reviewComments: string;
    isSafeForConsumption: boolean;
  }) => {
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(review),
      });
      const data = await res.json();
      if (!data.success) {
        return { success: false, error: data.error || "Failed to record review" };
      }
      await refreshData();
      return { success: true };
    } catch (err: any) {
      console.error("Failed to submit review:", err);
      return { success: false, error: err.message || "Network error submitting review" };
    }
  };

  const executeSql = async (query: string) => {
    try {
      const res = await fetch("/api/sql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();

      const lower = query.trim().toLowerCase();
      if (
        lower.startsWith("insert") ||
        lower.startsWith("update") ||
        lower.startsWith("delete") ||
        lower.startsWith("drop") ||
        lower.startsWith("alter")
      ) {
        refreshData();
      }

      return data;
    } catch (err: any) {
      return {
        success: false,
        columns: [],
        rows: [],
        executionTimeMs: 0,
        rowsAffected: 0,
        message: `Network/Server Error: ${err.message}`,
      };
    }
  };

  const resetDatabase = () => {
    fetch("/api/reset-db", { method: "POST" })
      .then(() => refreshData())
      .catch((err) => console.error("Reset DB error:", err));
  };

  return (
    <DatabaseContext.Provider
      value={{
        currentUser,
        login,
        signup,
        logout,
        createUserAccount,
        deleteUserAccount,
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
        addListing,
        claimListing,
        updateClaimStatus,
        addReview,
        updateNgoVerification,
        deleteListing,
        executeSql,
        resetDatabase,
        refreshData,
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
