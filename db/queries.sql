-- ====================================================================
-- NourishBridge Essential SQL Queries for DBMS Project
-- ====================================================================
USE nourishbridge_db;

-- --------------------------------------------------------------------
-- 1. BASIC SELECTION & FILTERING
-- --------------------------------------------------------------------
-- Query 1.1: Fetch all currently available food listings in a specific city
SELECT 
    id, title, category, servings, quantity_weight, cooked_time, expiry_window, temperature, pickup_address, city
FROM food_listings
WHERE status = 'available' AND city = 'Bengaluru'
ORDER BY created_at DESC;

-- Query 1.2: Find verified NGOs with capacity greater than 100
SELECT id, name, shelter_type, capacity, daily_demand_meals, contact_person, phone
FROM ngos
WHERE verified = TRUE AND capacity >= 100
ORDER BY capacity DESC;


-- --------------------------------------------------------------------
-- 2. JOINS (Relational Queries)
-- --------------------------------------------------------------------
-- Query 2.1: INNER JOIN - List available food items with their donor organization details
SELECT 
    f.id AS listing_id,
    f.title AS food_title,
    f.category,
    f.servings,
    f.expiry_window,
    d.organization AS donor_organization,
    d.name AS donor_contact_name,
    d.phone AS donor_phone,
    d.address AS donor_address
FROM food_listings f
JOIN donors d ON f.donor_id = d.id
WHERE f.status = 'available';

-- Query 2.2: MULTI-TABLE JOIN - View claimed listings with both Donor & Claiming NGO details
SELECT 
    c.id AS claim_id,
    c.verification_code,
    c.status AS claim_status,
    c.eta,
    f.title AS food_title,
    f.servings,
    d.organization AS donor_name,
    d.phone AS donor_phone,
    n.name AS ngo_name,
    n.contact_person AS ngo_contact,
    n.phone AS ngo_phone
FROM claims c
JOIN food_listings f ON c.listing_id = f.id
JOIN donors d ON f.donor_id = d.id
JOIN ngos n ON c.ngo_id = n.id;


-- --------------------------------------------------------------------
-- 3. AGGREGATE FUNCTIONS & GROUP BY
-- --------------------------------------------------------------------
-- Query 3.1: Total meals served and total listings count per donor
SELECT 
    d.organization,
    d.city,
    COUNT(f.id) AS total_listings_created,
    SUM(f.servings) AS total_servings_offered,
    AVG(f.servings) AS avg_servings_per_listing
FROM donors d
LEFT JOIN food_listings f ON d.id = f.donor_id
GROUP BY d.id, d.organization, d.city
ORDER BY total_servings_offered DESC;

-- Query 3.2: Food count grouped by category
SELECT 
    category,
    COUNT(*) AS total_listings,
    SUM(servings) AS total_meals
FROM food_listings
GROUP BY category;


-- --------------------------------------------------------------------
-- 4. INSERT & UPDATE TRANSACTIONS (CRUD Operations)
-- --------------------------------------------------------------------
-- Query 4.1: Insert a new food listing
INSERT INTO food_listings (
    id, donor_id, title, category, servings, quantity_weight, cooked_time, expiry_window, temperature, pickup_address, city, contact_phone, status
) VALUES (
    'LIST-005', 'DONOR-001', 'Fresh Veg Pulao & Raita', 'Cooked Meals', 50, '20 kg', '30 mins ago', '5 hours remaining', 'Hot (>60°C)', 'Plot 42, Outer Ring Road', 'Bengaluru', '+91 98765 43210', 'available'
);

-- Query 4.2: Claim food listing transaction (Update listing & Insert Claim)
START TRANSACTION;

UPDATE food_listings 
SET status = 'claimed', 
    claimed_by_ngo_id = 'NGO-002', 
    claimed_at = NOW(), 
    verification_code = 'NB-9901'
WHERE id = 'LIST-001' AND status = 'available';

INSERT INTO claims (
    id, listing_id, ngo_id, servings, status, eta, driver_name, driver_phone, verification_code
) VALUES (
    'CLAIM-002', 'LIST-001', 'NGO-002', 60, 'claimed', '45 mins', 'Ramesh Pilot', '+91 98888 77777', 'NB-9901'
);

COMMIT;

-- Query 4.3: Verify handover with verification code and mark completed
UPDATE food_listings 
SET status = 'completed', completed_at = NOW()
WHERE id = 'LIST-001' AND verification_code = 'NB-9901';

UPDATE claims 
SET status = 'completed', completed_at = NOW()
WHERE listing_id = 'LIST-001' AND verification_code = 'NB-9901';
