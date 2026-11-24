-- =====================================================================
-- DATABASE SCHEMA: NourishBridge Food Rescue & Logistics Management System
-- Course: Database Management Systems (DBMS) Mini-Project
-- Architecture: 3rd Normal Form (3NF) Relational Database
-- =====================================================================

DROP DATABASE IF EXISTS nourishbridge_db;
CREATE DATABASE nourishbridge_db;
USE nourishbridge_db;

-- ---------------------------------------------------------------------
-- 1. TABLE: FOOD_CATEGORIES (Master Lookup Table)
-- Normalizes category storage parameters, safety guidelines & shelf-life
-- ---------------------------------------------------------------------
CREATE TABLE food_categories (
    id VARCHAR(50) PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL UNIQUE,
    required_temperature VARCHAR(100) NOT NULL,
    max_safe_hours INT NOT NULL,
    storage_guidelines TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------------
-- 2. TABLE: DONORS
-- Stores verified food donors (Hotels, Restaurants, Bakeries, Supermarkets)
-- ---------------------------------------------------------------------
CREATE TABLE donors (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    organization VARCHAR(200) NOT NULL,
    type VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    phone VARCHAR(30) NOT NULL,
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    verified BOOLEAN DEFAULT TRUE,
    total_donations_count INT DEFAULT 0,
    total_meals_served INT DEFAULT 0,
    rating DECIMAL(3,2) DEFAULT 4.80,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------------
-- 3. TABLE: NGO_SHELTERS
-- Stores verified NGOs, orphanages, and community food banks
-- ---------------------------------------------------------------------
CREATE TABLE ngo_shelters (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    registration_number VARCHAR(100) NOT NULL UNIQUE,
    shelter_type VARCHAR(100) NOT NULL,
    capacity INT NOT NULL,
    daily_demand_meals INT NOT NULL,
    contact_person VARCHAR(150) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    verified BOOLEAN DEFAULT FALSE,
    verification_status ENUM('pending', 'verified', 'rejected') DEFAULT 'pending',
    applied_date DATE DEFAULT (CURRENT_DATE),
    active_claims_count INT DEFAULT 0,
    total_meals_received INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------------
-- 4. TABLE: VOLUNTEERS_DRIVERS (Normalized Logistics Entity - 3NF)
-- Manages delivery drivers, volunteer couriers, and assigned vehicles
-- ---------------------------------------------------------------------
CREATE TABLE volunteers_drivers (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    phone VARCHAR(30) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    vehicle_type ENUM('Two Wheeler (Bike/Scooter)', 'Three Wheeler (Auto Cargo)', 'Light Van (Maruti Eeco)', 'Heavy Van (Tata Ace)', 'Refrigerated Truck') NOT NULL,
    vehicle_number VARCHAR(50) NOT NULL UNIQUE,
    city VARCHAR(100) NOT NULL,
    availability_status ENUM('available', 'on_delivery', 'offline') DEFAULT 'available',
    total_deliveries_completed INT DEFAULT 0,
    rating DECIMAL(3,2) DEFAULT 4.90,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------------
-- 5. TABLE: FOOD_LISTINGS
-- Surplus food batches posted by donors
-- ---------------------------------------------------------------------
CREATE TABLE food_listings (
    id VARCHAR(50) PRIMARY KEY,
    donor_id VARCHAR(50) NOT NULL,
    donor_name VARCHAR(200) NOT NULL,
    donor_type VARCHAR(100) NOT NULL,
    category_id VARCHAR(50) NULL,
    title VARCHAR(200) NOT NULL,
    category VARCHAR(100) NOT NULL,
    servings INT NOT NULL,
    quantity_weight VARCHAR(50) NOT NULL,
    cooked_time VARCHAR(100) NOT NULL,
    expiry_window VARCHAR(100) NOT NULL,
    dietary_tags JSON NULL,
    temperature VARCHAR(100) NOT NULL,
    pickup_address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    contact_phone VARCHAR(30) NOT NULL,
    special_instructions TEXT NULL,
    status ENUM('available', 'claimed', 'in_transit', 'completed', 'expired') DEFAULT 'available',
    claimed_by_ngo_id VARCHAR(50) NULL,
    claimed_by_ngo_name VARCHAR(200) NULL,
    claimed_at TIMESTAMP NULL,
    verification_code VARCHAR(50) NULL,
    completed_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_food_donor FOREIGN KEY (donor_id) REFERENCES donors(id) ON DELETE CASCADE,
    CONSTRAINT fk_food_category FOREIGN KEY (category_id) REFERENCES food_categories(id) ON DELETE SET NULL,
    CONSTRAINT fk_food_ngo FOREIGN KEY (claimed_by_ngo_id) REFERENCES ngo_shelters(id) ON DELETE SET NULL
);

-- ---------------------------------------------------------------------
-- 6. TABLE: CLAIMS
-- Food pickup reservations claimed by verified shelters
-- ---------------------------------------------------------------------
CREATE TABLE claims (
    id VARCHAR(50) PRIMARY KEY,
    listing_id VARCHAR(50) NOT NULL,
    food_title VARCHAR(200) NOT NULL,
    donor_name VARCHAR(200) NOT NULL,
    donor_phone VARCHAR(30) NOT NULL,
    pickup_address TEXT NOT NULL,
    ngo_id VARCHAR(50) NOT NULL,
    ngo_name VARCHAR(200) NOT NULL,
    ngo_contact VARCHAR(150) NOT NULL,
    driver_id VARCHAR(50) NULL,
    driver_name VARCHAR(150) NULL,
    driver_phone VARCHAR(30) NULL,
    servings INT NOT NULL,
    claimed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('claimed', 'in_transit', 'completed') DEFAULT 'claimed',
    eta VARCHAR(100) NOT NULL,
    verification_code VARCHAR(50) NOT NULL,
    delivered_at TIMESTAMP NULL,
    CONSTRAINT fk_claim_listing FOREIGN KEY (listing_id) REFERENCES food_listings(id) ON DELETE CASCADE,
    CONSTRAINT fk_claim_ngo FOREIGN KEY (ngo_id) REFERENCES ngo_shelters(id) ON DELETE CASCADE,
    CONSTRAINT fk_claim_driver FOREIGN KEY (driver_id) REFERENCES volunteers_drivers(id) ON DELETE SET NULL
);

-- ---------------------------------------------------------------------
-- 7. TABLE: FEEDBACK_REVIEWS (Quality & Inspection Reviews)
-- Post-distribution audit and rating by receiving shelters
-- ---------------------------------------------------------------------
CREATE TABLE feedback_reviews (
    id VARCHAR(50) PRIMARY KEY,
    claim_id VARCHAR(50) NOT NULL,
    donor_id VARCHAR(50) NOT NULL,
    ngo_id VARCHAR(50) NOT NULL,
    food_quality_rating INT NOT NULL CHECK (food_quality_rating BETWEEN 1 AND 5),
    packaging_rating INT NOT NULL CHECK (packaging_rating BETWEEN 1 AND 5),
    hygiene_rating INT NOT NULL CHECK (hygiene_rating BETWEEN 1 AND 5),
    review_comments TEXT NULL,
    is_safe_for_consumption BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_feedback_claim FOREIGN KEY (claim_id) REFERENCES claims(id) ON DELETE CASCADE,
    CONSTRAINT fk_feedback_donor FOREIGN KEY (donor_id) REFERENCES donors(id) ON DELETE CASCADE,
    CONSTRAINT fk_feedback_ngo FOREIGN KEY (ngo_id) REFERENCES ngo_shelters(id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------------
-- 8. TABLE: USER_ACCOUNTS (Centralized Authentication & Role Access)
-- ---------------------------------------------------------------------
CREATE TABLE user_accounts (
    id VARCHAR(50) PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'donor', 'ngo', 'volunteer') NOT NULL,
    associated_entity_id VARCHAR(50) NULL,
    status ENUM('active', 'inactive', 'suspended') DEFAULT 'active',
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------------
-- 9. TABLE: AUDIT_LOGS
-- Comprehensive DBMS transaction logging
-- ---------------------------------------------------------------------
CREATE TABLE audit_logs (
    id VARCHAR(50) PRIMARY KEY,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actor VARCHAR(150) NOT NULL,
    action VARCHAR(50) NOT NULL,
    table_name VARCHAR(100) NOT NULL,
    record_id VARCHAR(50) NOT NULL,
    details TEXT NOT NULL,
    sql_statement TEXT NULL
);

-- =====================================================================
-- DATABASE VIEWS (For reporting, complex JOINs & presentations)
-- =====================================================================

CREATE OR REPLACE VIEW vw_available_donations AS
SELECT 
    f.id,
    f.title,
    f.category,
    f.servings,
    f.quantity_weight,
    f.expiry_window,
    f.temperature,
    f.city,
    f.donor_name,
    d.organization AS donor_org,
    d.phone AS donor_phone
FROM food_listings f
JOIN donors d ON f.donor_id = d.id
WHERE f.status = 'available';

CREATE OR REPLACE VIEW vw_shelter_impact AS
SELECT 
    s.id,
    s.name,
    s.shelter_type,
    s.capacity,
    s.daily_demand_meals,
    s.active_claims_count,
    s.total_meals_received,
    s.verification_status
FROM ngo_shelters s;

CREATE OR REPLACE VIEW vw_driver_deliveries AS
SELECT 
    v.id AS driver_id,
    v.name AS driver_name,
    v.vehicle_type,
    v.vehicle_number,
    v.availability_status,
    v.total_deliveries_completed,
    COUNT(c.id) AS active_assignments
FROM volunteers_drivers v
LEFT JOIN claims c ON v.id = c.driver_id AND c.status = 'in_transit'
GROUP BY v.id, v.name, v.vehicle_type, v.vehicle_number, v.availability_status, v.total_deliveries_completed;

-- Compatibility alias views
CREATE OR REPLACE VIEW shelters AS SELECT * FROM ngo_shelters;
CREATE OR REPLACE VIEW donors_view AS SELECT * FROM donors;

-- =====================================================================
-- DATABASE TRIGGERS
-- =====================================================================

DELIMITER $$

-- Trigger 1: Automatically log audit entry and increment donor metrics on new donation batch
CREATE TRIGGER trg_after_food_listing_insert
AFTER INSERT ON food_listings
FOR EACH ROW
BEGIN
    UPDATE donors 
    SET total_donations_count = total_donations_count + 1
    WHERE id = NEW.donor_id;

    INSERT INTO audit_logs (id, actor, action, table_name, record_id, details, sql_statement)
    VALUES (
        CONCAT('AUD-', FLOOR(1000 + (RAND() * 9000))),
        NEW.donor_name,
        'INSERT',
        'FOOD_LISTINGS',
        NEW.id,
        CONCAT('New surplus food batch posted: "', NEW.title, '" (', NEW.servings, ' servings)'),
        CONCAT('INSERT INTO food_listings (id, title, servings) VALUES (''', NEW.id, ''', ''', NEW.title, ''', ', NEW.servings, ');')
    );
END$$

-- Trigger 2: Update driver availability and delivery count on claim completion
CREATE TRIGGER trg_after_claim_update
AFTER UPDATE ON claims
FOR EACH ROW
BEGIN
    IF NEW.status = 'completed' AND OLD.status != 'completed' AND NEW.driver_id IS NOT NULL THEN
        UPDATE volunteers_drivers
        SET total_deliveries_completed = total_deliveries_completed + 1,
            availability_status = 'available'
        WHERE id = NEW.driver_id;
    ELSEIF NEW.status = 'in_transit' AND NEW.driver_id IS NOT NULL THEN
        UPDATE volunteers_drivers
        SET availability_status = 'on_delivery'
        WHERE id = NEW.driver_id;
    END IF;
END$$

DELIMITER ;

-- =====================================================================
-- COMPREHENSIVE SEED DATA
-- =====================================================================

-- 1. Food Categories
INSERT INTO food_categories (id, category_name, required_temperature, max_safe_hours, storage_guidelines) VALUES
('CAT-01', 'Cooked Meals', 'Hot (>60°C)', 6, 'Keep in thermally insulated containers. Must be distributed within 6 hours of cooking.'),
('CAT-02', 'Bakery & Pastries', 'Ambient / Room Temp', 36, 'Store in breathable dry packaging away from direct moisture and humidity.'),
('CAT-03', 'Fresh Produce', 'Ambient / Refrigerated', 48, 'Keep ventilated in food-grade crates. Inspect visually for freshness before intake.'),
('CAT-04', 'Packaged Groceries', 'Ambient / Dry Storage', 720, 'Verify factory packaging seal and shelf expiry label before distribution.'),
('CAT-05', 'Dairy & Eggs', 'Refrigerated (<4°C)', 24, 'Strict cold chain adherence required throughout storage and transit.');

-- 2. Donors (6 verified donors)
INSERT INTO donors (id, name, organization, type, email, phone, address, city, verified, total_donations_count, total_meals_served, rating, created_at) VALUES
('DONOR-001', 'Chef Rajesh Verma', 'The Grand Regal Banquet & Suites', 'Hotel', 'culinary@grandregal.org', '+91 98765 43210', 'Plot 42, Outer Ring Road, Mahadevapura', 'Bengaluru', TRUE, 38, 2450, 4.95, '2024-01-10 10:00:00'),
('DONOR-002', 'Ananya Iyer', 'FreshBake Artisanal Patisserie', 'Bakery & Pastries', 'donations@freshbake.in', '+91 98450 11223', '7th Cross, Indiranagar 100ft Road', 'Bengaluru', TRUE, 19, 620, 4.88, '2024-02-14 11:30:00'),
('DONOR-003', 'Vikram Malhotra', 'Spice Symphony Fine Dine', 'Restaurant', 'kitchen@spicesymphony.com', '+91 99123 77889', 'Forum Shantiniketan Mall, Whitefield', 'Bengaluru', TRUE, 27, 1890, 4.82, '2024-03-01 14:15:00'),
('DONOR-004', 'Pooja Hegde', 'Metro Wholesale Hub & Grocers', 'Supermarket', 'sustainability@metrogrocers.in', '+91 98711 00234', 'Koramangala 4th Block Industrial Area', 'Bengaluru', TRUE, 14, 3100, 4.78, '2024-04-12 09:45:00'),
('DONOR-005', 'Siddharth Rao', 'GreenLeaf Corporate Cafeteria', 'Corporate Cafeteria', 'admin@greenleafcafeteria.com', '+91 98801 22334', 'Prestige Tech Park, Marathahalli', 'Bengaluru', TRUE, 22, 1680, 4.90, '2024-05-20 16:00:00'),
('DONOR-006', 'Meenakshi Sundaram', 'Udupi Krishna Catering Services', 'Catering', 'events@udupikrishnacater.org', '+91 97411 99887', '15th Main, Jayanagar 4th Block', 'Bengaluru', TRUE, 31, 2800, 4.92, '2024-06-05 12:20:00');

-- 3. NGO Shelters (6 partner shelters)
INSERT INTO ngo_shelters (id, name, registration_number, shelter_type, capacity, daily_demand_meals, contact_person, phone, email, address, city, verified, verification_status, applied_date, active_claims_count, total_meals_received, created_at) VALUES
('NGO-001', 'Asha Kiran Homeless Relief Shelter', 'NGO-BLR-2021-9844', 'Homeless Shelter', 180, 150, 'Sister Philomena', '+91 91234 56789', 'intake@ashakiranrelief.org', '12/A, Kalasipalyam Main Road', 'Bengaluru', TRUE, 'verified', '2024-03-15', 1, 4200, '2024-03-15 08:30:00'),
('NGO-002', 'Sneha Deepa Children''s Care & Orphanage', 'NGO-BLR-2018-4421', 'Orphanage', 90, 85, 'Ramesh Narayan', '+91 94488 12345', 'care@snehadeepa.org', 'HBR Layout 3rd Stage, Near Water Tank', 'Bengaluru', TRUE, 'verified', '2024-01-20', 1, 3150, '2024-01-20 09:15:00'),
('NGO-003', 'Karuna Vridhashram Elderly Care', 'NGO-BLR-2023-1102', 'Elderly Care', 65, 60, 'Dr. Malini Sen', '+91 93412 88990', 'admin@karunavridh.org', 'Sector 2, HSR Layout', 'Bengaluru', TRUE, 'verified', '2024-06-10', 0, 1420, '2024-06-10 11:00:00'),
('NGO-004', 'Janata Anna Seva Community Kitchen', 'NGO-BLR-2024-0019', 'Community Kitchen', 300, 250, 'Imran Qureshi', '+91 97400 33445', 'meals@janataseva.org', 'Shivajinagar Bus Depot Road', 'Bengaluru', FALSE, 'pending', '2024-11-20', 0, 0, '2024-11-20 14:00:00'),
('NGO-005', 'Sparsha Trust Child Rehabilitation Center', 'NGO-BLR-2020-5561', 'Orphanage', 120, 110, 'Gopinath Reddy', '+91 98860 33221', 'support@sparshatrust.org', 'Near Sahakarnagar Flyover, Hebbal', 'Bengaluru', TRUE, 'verified', '2024-02-18', 0, 2180, '2024-02-18 10:20:00'),
('NGO-006', 'Samarpan Leprosy & Destitute Mission', 'NGO-BLR-2019-3310', 'Food Bank', 150, 140, 'Father Anthony', '+91 94490 88776', 'mission@samarpancare.in', 'Sarjapur Road, Kaikondrahalli', 'Bengaluru', TRUE, 'verified', '2024-04-05', 0, 1950, '2024-04-05 13:45:00');

-- 4. Volunteers & Drivers (5 logistics couriers)
INSERT INTO volunteers_drivers (id, name, phone, email, vehicle_type, vehicle_number, city, availability_status, total_deliveries_completed, rating, created_at) VALUES
('DRV-001', 'Santosh Gowda', '+91 98860 55443', 'santosh.gowda@foodrescue.in', 'Light Van (Maruti Eeco)', 'KA-03-MK-7821', 'Bengaluru', 'on_delivery', 42, 4.95, '2024-02-01 09:00:00'),
('DRV-002', 'Priya Sharma', '+91 98451 22334', 'priya.volunteer@foodrescue.in', 'Two Wheeler (Bike/Scooter)', 'KA-05-EJ-4419', 'Bengaluru', 'available', 28, 4.92, '2024-03-12 10:30:00'),
('DRV-003', 'Mohammed Rafiq', '+91 97312 88776', 'rafiq.logistics@foodrescue.in', 'Heavy Van (Tata Ace)', 'KA-01-AF-9920', 'Bengaluru', 'available', 65, 4.88, '2024-01-15 08:45:00'),
('DRV-004', 'Karthik Nair', '+91 99002 11445', 'karthik.nair@foodrescue.in', 'Three Wheeler (Auto Cargo)', 'KA-04-D-3211', 'Bengaluru', 'available', 34, 4.85, '2024-04-22 11:00:00'),
('DRV-005', 'Deepa Rajan', '+91 96110 44556', 'deepa.rajan@foodrescue.in', 'Light Van (Maruti Eeco)', 'KA-51-Z-6603', 'Bengaluru', 'available', 19, 4.98, '2024-05-18 14:20:00');

-- 5. Food Listings (8 batches across multiple states)
INSERT INTO food_listings (id, donor_id, donor_name, donor_type, category_id, title, category, servings, quantity_weight, cooked_time, expiry_window, dietary_tags, temperature, pickup_address, city, contact_phone, special_instructions, status, claimed_by_ngo_id, claimed_by_ngo_name, claimed_at, verification_code, completed_at, created_at) VALUES
('FOOD-801', 'DONOR-001', 'The Grand Regal Banquet & Suites', 'Hotel', 'CAT-01', 'Royal Dum Biryani & Mirchi Ka Salan', 'Cooked Meals', 45, '~18 kg (3 large gastronorm pans)', 'Today, 2:30 PM', 'Safe till 8:30 PM (6 hrs)', '["Non-Vegetarian", "Halal"]', 'Hot (>60°C)', 'Banquet Loading Dock 2, Outer Ring Rd, Mahadevapura', 'Bengaluru', '+91 98765 43210', 'Hot insulated carrier boxes ready. Dock has parking for cargo vans.', 'available', NULL, NULL, NULL, NULL, NULL, '2024-11-24 14:45:00'),
('FOOD-802', 'DONOR-002', 'FreshBake Artisanal Patisserie', 'Bakery & Pastries', 'CAT-02', 'Sourdough Loaves, Croissants & Brioche', 'Bakery & Pastries', 30, '42 assorted bakery units', 'Baked 7:00 AM today', 'Safe till Tomorrow 12:00 PM', '["Vegetarian"]', 'Ambient / Room Temp', 'Store Front, 7th Cross 100ft Rd, Indiranagar', 'Bengaluru', '+91 98450 11223', 'Individually bagged in kraft paper. Can be distributed immediately.', 'available', NULL, NULL, NULL, NULL, NULL, '2024-11-24 15:10:00'),
('FOOD-803', 'DONOR-003', 'Spice Symphony Fine Dine', 'Restaurant', 'CAT-01', 'Paneer Butter Masala & Dal Makhani with Tawa Roti', 'Cooked Meals', 60, '~22 kg with 120 rotis', 'Today, 3:00 PM', 'Safe till 9:00 PM (6 hrs)', '["Vegetarian"]', 'Hot (>60°C)', 'Mall Service Gate 4, Whitefield', 'Bengaluru', '+91 99123 77889', 'Steam-sealed containers. Best suited for immediate dinner distribution.', 'claimed', 'NGO-001', 'Asha Kiran Homeless Relief Shelter', '2024-11-24 16:20:00', 'NB-4819', NULL, '2024-11-24 15:30:00'),
('FOOD-804', 'DONOR-004', 'Metro Wholesale Hub & Grocers', 'Supermarket', 'CAT-03', 'Fresh Organic Apples, Bananas & Seasonal Melons', 'Fresh Produce', 80, '~35 kg assorted fruit crates', 'Harvested Yesterday', 'Safe for next 48 hrs', '["Vegetarian", "Vegan"]', 'Ambient / Room Temp', 'Wholesale Bay 11, Koramangala 4th Block', 'Bengaluru', '+91 98711 00234', 'Packed in standard wooden crates. Requires transport van.', 'available', NULL, NULL, NULL, NULL, NULL, '2024-11-24 16:00:00'),
('FOOD-805', 'DONOR-005', 'GreenLeaf Corporate Cafeteria', 'Corporate Cafeteria', 'CAT-01', 'South Indian Lunch Buffet (Sambar, Rice, Poriyal, Curd)', 'Cooked Meals', 75, '~28 kg surplus buffet', 'Prepared 12:30 PM today', 'Safe till 7:00 PM', '["Vegetarian"]', 'Hot (>60°C)', 'Tech Park Cafeteria Basement Gate 2, Marathahalli', 'Bengaluru', '+91 98801 22334', 'High quality stainless steel vessels. Must transfer into shelter buckets.', 'available', NULL, NULL, NULL, NULL, NULL, '2024-11-24 16:30:00'),
('FOOD-806', 'DONOR-006', 'Udupi Krishna Catering Services', 'Catering', 'CAT-01', 'Wedding Feast Veg Pulao & Mix Veg Kurma', 'Cooked Meals', 110, '~45 kg total cooked weight', 'Cooked 1:00 PM today', 'Safe till 8:00 PM', '["Vegetarian"]', 'Hot (>60°C)', 'Kalyana Mantapa Gate 1, Jayanagar', 'Bengaluru', '+91 97411 99887', 'Urgent dinner distribution needed. Excellent hygienic packaging.', 'claimed', 'NGO-002', 'Sneha Deepa Children''s Care & Orphanage', '2024-11-24 16:45:00', 'NB-9932', NULL, '2024-11-24 16:15:00'),
('FOOD-807', 'DONOR-001', 'The Grand Regal Banquet & Suites', 'Hotel', 'CAT-05', 'Assorted Dairy Desserts, Gulab Jamun & Rasmalai', 'Dairy & Eggs', 50, '120 individual cup portions', 'Chilled 11:00 AM', 'Safe till Tomorrow 10:00 AM', '["Vegetarian"]', 'Refrigerated (<4°C)', 'Banquet Loading Dock 2, Mahadevapura', 'Bengaluru', '+91 98765 43210', 'Kept in deep chiller boxes. Great treat for children shelters.', 'completed', 'NGO-002', 'Sneha Deepa Children''s Care & Orphanage', '2024-11-23 18:00:00', 'NB-1120', '2024-11-23 19:30:00', '2024-11-23 16:00:00'),
('FOOD-808', 'DONOR-003', 'Spice Symphony Fine Dine', 'Restaurant', 'CAT-01', 'Butter Naan, Kadai Vegetable & Jeera Pulao', 'Cooked Meals', 40, '~15 kg dinner prep', 'Prepared 4:00 PM yesterday', 'Delivered yesterday', '["Vegetarian"]', 'Hot (>60°C)', 'Mall Service Gate 4, Whitefield', 'Bengaluru', '+91 99123 77889', 'Successfully delivered and verified.', 'completed', 'NGO-001', 'Asha Kiran Homeless Relief Shelter', '2024-11-23 19:00:00', 'NB-7781', '2024-11-23 20:15:00', '2024-11-23 17:30:00');

-- 6. Claims (Active & Completed pickup records)
INSERT INTO claims (id, listing_id, food_title, donor_name, donor_phone, pickup_address, ngo_id, ngo_name, ngo_contact, driver_id, driver_name, driver_phone, servings, claimed_at, status, eta, verification_code, delivered_at) VALUES
('CLM-921', 'FOOD-803', 'Paneer Butter Masala & Dal Makhani with Tawa Roti', 'Spice Symphony Fine Dine', '+91 99123 77889', 'Mall Service Gate 4, Whitefield', 'NGO-001', 'Asha Kiran Homeless Relief Shelter', '+91 91234 56789', 'DRV-001', 'Santosh Gowda', '+91 98860 55443', 60, '2024-11-24 16:20:00', 'in_transit', 'ETA 20 mins', 'NB-4819', NULL),
('CLM-922', 'FOOD-806', 'Wedding Feast Veg Pulao & Mix Veg Kurma', 'Udupi Krishna Catering Services', '+91 97411 99887', 'Kalyana Mantapa Gate 1, Jayanagar', 'NGO-002', 'Sneha Deepa Children''s Care & Orphanage', '+91 94488 12345', 'DRV-003', 'Mohammed Rafiq', '+91 97312 88776', 110, '2024-11-24 16:45:00', 'claimed', 'ETA 35 mins', 'NB-9932', NULL),
('CLM-919', 'FOOD-807', 'Assorted Dairy Desserts, Gulab Jamun & Rasmalai', 'The Grand Regal Banquet & Suites', '+91 98765 43210', 'Banquet Loading Dock 2, Mahadevapura', 'NGO-002', 'Sneha Deepa Children''s Care & Orphanage', '+91 94488 12345', 'DRV-002', 'Priya Sharma', '+91 98451 22334', 50, '2024-11-23 18:00:00', 'completed', 'Delivered & Verified', 'NB-1120', '2024-11-23 19:30:00'),
('CLM-918', 'FOOD-808', 'Butter Naan, Kadai Vegetable & Jeera Pulao', 'Spice Symphony Fine Dine', '+91 99123 77889', 'Mall Service Gate 4, Whitefield', 'NGO-001', 'Asha Kiran Homeless Relief Shelter', '+91 91234 56789', 'DRV-001', 'Santosh Gowda', '+91 98860 55443', 40, '2024-11-23 19:00:00', 'completed', 'Delivered & Verified', 'NB-7781', '2024-11-23 20:15:00');

-- 7. Feedback Reviews
INSERT INTO feedback_reviews (id, claim_id, donor_id, ngo_id, food_quality_rating, packaging_rating, hygiene_rating, review_comments, is_safe_for_consumption, created_at) VALUES
('REV-101', 'CLM-919', 'DONOR-001', 'NGO-002', 5, 5, 5, 'The desserts were delicious and impeccably chilled. The children at the care home were overjoyed!', TRUE, '2024-11-23 20:00:00'),
('REV-102', 'CLM-918', 'DONOR-003', 'NGO-001', 5, 4, 5, 'Food was piping hot and cleanly packed in gastronorm trays. Served 40 dinner meals cleanly.', TRUE, '2024-11-23 20:45:00');

-- 8. User Accounts (System logins for each role)
INSERT INTO user_accounts (id, username, email, password_hash, role, associated_entity_id, status, last_login, created_at) VALUES
('USR-ADMIN-01', 'admin_sys', 'admin@nourishbridge.org', '$2b$10$e8X56FjT91lTqwS84P80y.adminhashmock', 'admin', NULL, 'active', '2024-11-24 18:30:00', '2024-01-01 00:00:00'),
('USR-DONOR-01', 'chef_rajesh', 'culinary@grandregal.org', '$2b$10$w821xLop0921kLm98341.donorhashmock', 'donor', 'DONOR-001', 'active', '2024-11-24 14:40:00', '2024-01-10 10:00:00'),
('USR-NGO-01', 'sister_philomena', 'intake@ashakiranrelief.org', '$2b$10$y8472mLa9821aBb99112.ngohashmock', 'ngo', 'NGO-001', 'active', '2024-11-24 16:15:00', '2024-03-15 08:30:00'),
('USR-VOL-01', 'santosh_driver', 'santosh.gowda@foodrescue.in', '$2b$10$z1049mLx8812pPp88231.driverhashmock', 'volunteer', 'DRV-001', 'active', '2024-11-24 16:25:00', '2024-02-01 09:00:00');

-- 9. Audit Logs
INSERT INTO audit_logs (id, timestamp, actor, action, table_name, record_id, details, sql_statement) VALUES
('AUD-501', '2024-11-24 14:45:00', 'DONOR-001 (The Grand Regal)', 'INSERT', 'FOOD_LISTINGS', 'FOOD-801', 'Surplus banquet dinner posted: 45 servings Dum Biryani', 'INSERT INTO food_listings (id, title, servings) VALUES (''FOOD-801'', ''Royal Dum Biryani'', 45);'),
('AUD-502', '2024-11-24 15:10:00', 'DONOR-002 (FreshBake)', 'INSERT', 'FOOD_LISTINGS', 'FOOD-802', 'Artisanal bakery units posted: 30 servings', 'INSERT INTO food_listings (id, title, servings) VALUES (''FOOD-802'', ''Sourdough Loaves'', 30);'),
('AUD-503', '2024-11-24 16:20:00', 'NGO-001 (Asha Kiran Relief)', 'CLAIM', 'CLAIMS', 'CLM-921', 'Food listing FOOD-803 claimed. Courier Santosh Gowda dispatched.', 'BEGIN TRANSACTION; INSERT INTO claims... UPDATE food_listings SET status = ''claimed''... COMMIT;'),
('AUD-504', '2024-11-24 16:45:00', 'NGO-002 (Sneha Deepa)', 'CLAIM', 'CLAIMS', 'CLM-922', 'Food listing FOOD-806 claimed. Driver Mohammed Rafiq assigned.', 'BEGIN TRANSACTION; INSERT INTO claims... COMMIT;'),
('AUD-505', '2024-11-23 19:30:00', 'NGO-002 (Sneha Deepa)', 'DELIVERY_CONFIRM', 'CLAIMS', 'CLM-919', 'Delivery of 50 desserts completed & verified with PIN NB-1120.', 'UPDATE claims SET status = ''completed'' WHERE id = ''CLM-919'';'),
('AUD-506', '2024-11-23 20:00:00', 'NGO-002 (Sneha Deepa)', 'INSERT', 'FEEDBACK_REVIEWS', 'REV-101', '5-star quality review recorded for Grand Regal.', 'INSERT INTO feedback_reviews (id, claim_id, food_quality_rating) VALUES (''REV-101'', ''CLM-919'', 5);');
