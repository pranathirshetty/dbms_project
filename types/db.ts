export type UserRole = "donor" | "ngo" | "admin" | "volunteer";

export type FoodCategory =
  | "Cooked Meals"
  | "Bakery & Pastries"
  | "Fresh Produce"
  | "Packaged Groceries"
  | "Dairy & Eggs";

export type DietaryTag =
  | "Vegetarian"
  | "Non-Vegetarian"
  | "Vegan"
  | "Gluten-Free"
  | "Halal";

export type ListingStatus =
  | "available"
  | "claimed"
  | "in_transit"
  | "completed"
  | "expired";

export interface FoodCategoryItem {
  id: string;
  categoryName: string;
  requiredTemperature: string;
  maxSafeHours: number;
  storageGuidelines: string;
}

export interface VolunteerDriver {
  id: string;
  name: string;
  phone: string;
  email: string;
  vehicleType: string;
  vehicleNumber: string;
  city: string;
  availabilityStatus: "available" | "on_delivery" | "offline";
  totalDeliveriesCompleted: number;
  rating: number;
}

export interface FeedbackReview {
  id: string;
  claimId: string;
  donorId: string;
  ngoId: string;
  foodQualityRating: number;
  packagingRating: number;
  hygieneRating: number;
  reviewComments: string;
  isSafeForConsumption: boolean;
  createdAt: string;
}

export interface UserAccount {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  associatedEntityId?: string;
  status: "active" | "inactive" | "suspended";
  lastLogin?: string;
  createdAt: string;
}

export interface DonorProfile {
  id: string;
  name: string;
  organization: string;
  type: "Restaurant" | "Hotel" | "Catering" | "Supermarket" | "Corporate Cafeteria" | "Individual";
  email: string;
  phone: string;
  address: string;
  city: string;
  verified: boolean;
  totalDonationsCount: number;
  totalMealsServed: number;
  rating?: number;
}

export interface NGOProfile {
  id: string;
  name: string;
  registrationNumber: string;
  shelterType: "Homeless Shelter" | "Community Kitchen" | "Orphanage" | "Elderly Care" | "Food Bank";
  capacity: number;
  dailyDemandMeals: number;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  verified: boolean;
  verificationStatus: "verified" | "pending" | "rejected";
  appliedDate?: string;
  activeClaimsCount: number;
  totalMealsReceived: number;
}

export interface FoodListing {
  id: string;
  donorId: string;
  donorName: string;
  donorType: string;
  categoryId?: string;
  title: string;
  category: FoodCategory;
  servings: number;
  quantityWeight: string;
  cookedTime: string;
  expiryWindow: string;
  dietary: DietaryTag[];
  temperature: "Hot (>60°C)" | "Refrigerated (<4°C)" | "Ambient / Room Temp";
  pickupAddress: string;
  city: string;
  contactPhone: string;
  specialInstructions: string;
  status: ListingStatus;
  createdAt: string;
  claimedByNgoId?: string;
  claimedByNgoName?: string;
  claimedAt?: string;
  verificationCode?: string;
  completedAt?: string;
}

export interface ClaimRecord {
  id: string;
  listingId: string;
  foodTitle: string;
  donorName: string;
  donorPhone: string;
  pickupAddress: string;
  ngoId: string;
  ngoName: string;
  ngoContact: string;
  driverId?: string;
  driverName?: string;
  driverPhone?: string;
  servings: number;
  claimedAt: string;
  status: "claimed" | "in_transit" | "completed";
  eta: string;
  verificationCode: string;
  deliveredAt?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: "INSERT" | "UPDATE" | "DELETE" | "CLAIM" | "DISPATCH" | "DELIVERY_CONFIRM";
  tableName: "FOOD_LISTINGS" | "CLAIMS" | "DONOR_PROFILES" | "NGO_SHELTERS" | "SYSTEM_CONFIG" | "VOLUNTEERS_DRIVERS" | "FEEDBACK_REVIEWS" | "FOOD_CATEGORIES";
  recordId: string;
  details: string;
  sqlStatement: string;
}

export interface DatabaseMetrics {
  totalDonors: number;
  totalShelters: number;
  totalDrivers: number;
  totalListingsCount: number;
  activeAvailableListings: number;
  claimedInTransit: number;
  totalMealsRedistributed: number;
  estimatedCO2KgSaved: number;
  systemHealth: "Operational" | "Degraded" | "Maintenance";
}
