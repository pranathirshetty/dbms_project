USE nourishbridge_db;

-- 1. INSERT ADDITIONAL DONORS (4 New Donors)
INSERT INTO donors (id, name, organization, type, email, phone, address, city, verified, total_donations_count, total_meals_served, rating)
VALUES
('DONOR-007', 'Chef Ronald D\'Souza', 'Truffles All-Day Cafe & Grills', 'Restaurant', 'donations@trufflesblr.com', '+91 98450 77112', '93/A, 4th Block, 80ft Road, Koramangala', 'Bengaluru', TRUE, 22, 1420, 4.90),
('DONOR-008', 'Manoj Kulkarni', 'Infosys Food Court 3 - Sodexo Kitchens', 'Corporate Cafeteria', 'sodexo.ecity@infosys.com', '+91 97411 33220', 'Hosur Road, Electronics City Phase 1', 'Bengaluru', TRUE, 45, 4100, 4.95),
('DONOR-009', 'Nandita Sen', 'Nature\'s Basket Artisanal Superstore', 'Supermarket', 'csr@naturesbasketblr.in', '+91 98801 88992', 'Sankey Road, Sadashivanagar', 'Bengaluru', TRUE, 16, 1250, 4.88),
('DONOR-010', 'Prof. Arvind Nambiar', 'IISc Campus Central Dining Hall', 'Catering', 'dining@admin.iisc.ac.in', '+91 99002 66778', 'CV Raman Road, Malleshwaram', 'Bengaluru', TRUE, 33, 2890, 4.92)
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 2. INSERT ADDITIONAL NGO SHELTERS (4 New Accredited Shelters)
INSERT INTO ngo_shelters (id, name, registration_number, shelter_type, capacity, daily_demand_meals, contact_person, phone, email, address, city, verified, verification_status, applied_date, active_claims_count, total_meals_received, created_at)
VALUES
('NGO-007', 'Karunashraya Palliative Hospice & Care', 'NGO-BLR-2018-1102', 'Elderly Care', 100, 90, 'Dr. Sunita Rao', '+91 94480 22331', 'care@karunashraya.org', 'Varthur Main Road, Kundalahalli', 'Bengaluru', TRUE, 'verified', '2024-01-10', 0, 1850, '2024-01-10 10:00:00'),
('NGO-008', 'Mitra Jyothi Trust for Destitute Youth', 'NGO-BLR-2021-4490', 'Homeless Shelter', 180, 160, 'Madhu Singhal', '+91 98451 99002', 'support@mitrajyothi.org', 'CA Site 21, 18th Cross, HSR Sector 1', 'Bengaluru', TRUE, 'verified', '2024-03-05', 0, 2400, '2024-03-05 11:30:00'),
('NGO-009', 'Ananya Seva Orphanage & Girl Child Home', 'NGO-BLR-2022-7711', 'Orphanage', 95, 85, 'Sister Mary Joseph', '+91 97312 44550', 'intake@ananyaseva.org', '12th Main, Rajajinagar 2nd Block', 'Bengaluru', TRUE, 'verified', '2024-05-12', 0, 1320, '2024-05-12 09:15:00'),
('NGO-010', 'Akshaya Patra Community Feed Center', 'NGO-BLR-2017-0099', 'Community Kitchen', 400, 350, 'Naveen Sharma', '+91 99120 77881', 'bengaluru@akshayapatra.org', 'Hare Krishna Hill, West of Chord Road, Rajajinagar', 'Bengaluru', TRUE, 'verified', '2024-02-20', 0, 5800, '2024-02-20 08:00:00')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 3. INSERT ADDITIONAL VOLUNTEER DRIVERS (5 New Fleet Couriers)
INSERT INTO volunteers_drivers (id, name, phone, email, vehicle_type, vehicle_number, city, availability_status, total_deliveries_completed, rating, created_at)
VALUES
('DRV-006', 'Suresh Patil', '+91 98861 99220', 'suresh.patil@foodrescue.in', 'Light Van (Maruti Eeco)', 'KA-02-B-8833', 'Bengaluru', 'available', 54, 4.93, '2024-02-15 08:30:00'),
('DRV-007', 'Farhan Akhtar', '+91 97412 11009', 'farhan.akhtar@foodrescue.in', 'Two Wheeler (Bike/Scooter)', 'KA-03-EX-1204', 'Bengaluru', 'available', 31, 4.91, '2024-03-01 10:00:00'),
('DRV-008', 'Lakshmi Narayanan', '+91 98452 77884', 'lakshmi.n@foodrescue.in', 'Three Wheeler (Auto Cargo)', 'KA-41-C-6729', 'Bengaluru', 'available', 48, 4.89, '2024-01-20 09:45:00'),
('DRV-009', 'Manjunath Gowda', '+91 99003 44556', 'manju.gowda@foodrescue.in', 'Refrigerated Truck', 'KA-05-MN-9901', 'Bengaluru', 'available', 72, 4.97, '2024-01-10 07:15:00'),
('DRV-010', 'Ritu Verma', '+91 96111 88334', 'ritu.verma@foodrescue.in', 'Two Wheeler (Bike/Scooter)', 'KA-04-HG-5512', 'Bengaluru', 'available', 26, 4.94, '2024-04-05 11:15:00')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 4. INSERT ADDITIONAL FOOD LISTINGS (8 New Surplus Batches across categories)
INSERT INTO food_listings (id, donor_id, donor_name, donor_type, category_id, title, category, servings, quantity_weight, cooked_time, expiry_window, dietary_tags, temperature, pickup_address, city, contact_phone, special_instructions, status, claimed_by_ngo_id, claimed_by_ngo_name, claimed_at, verification_code, completed_at, created_at)
VALUES
('FOOD-809', 'DONOR-007', 'Truffles All-Day Cafe & Grills', 'Restaurant', 'CAT-01', 'Gourmet Grilled Veggie Burgers & Herbed Potato Wedges', 'Cooked Meals', 40, '~16 kg (40 burger boxes)', 'Today, 4:00 PM', 'Safe till 10:00 PM (6 hrs)', '["Vegetarian"]', 'Hot (>60°C)', 'Rear Kitchen Dock, 80ft Road, Koramangala 4th Block', 'Bengaluru', '+91 98450 77112', 'Kept in thermal food warmers. Individual biodegradable packaging.', 'available', NULL, NULL, NULL, NULL, NULL, '2024-11-24 16:30:00'),

('FOOD-810', 'DONOR-009', 'Nature\'s Basket Artisanal Superstore', 'Supermarket', 'CAT-02', 'Artisanal Multigrain Loaves, Butter Brioche & Danishes', 'Bakery & Pastries', 35, '48 freshly baked units', 'Baked 8:00 AM today', 'Safe till Tomorrow 2:00 PM', '["Vegetarian"]', 'Ambient / Room Temp', 'Bakery Counter Loading Bay, Sankey Road, Sadashivanagar', 'Bengaluru', '+91 98801 88992', 'Hygienically sealed in paper bags. High nutritional fiber content.', 'available', NULL, NULL, NULL, NULL, NULL, '2024-11-24 17:00:00'),

('FOOD-811', 'DONOR-004', 'Metro Wholesale Hub & Grocers', 'Supermarket', 'CAT-03', 'Organic Farm Spinach, Carrots & Bell Peppers Crates', 'Fresh Produce', 50, '~28 kg assorted farm produce crates', 'Harvested Today Morning', 'Safe for next 48 hrs', '["Vegetarian", "Vegan"]', 'Ambient / Room Temp', 'Wholesale Bay 11, Koramangala 4th Block', 'Bengaluru', '+91 98711 00234', 'Direct from organic farmers. Cleaned and pre-sorted in breathable crates.', 'available', NULL, NULL, NULL, NULL, NULL, '2024-11-24 17:15:00'),

('FOOD-812', 'DONOR-010', 'IISc Campus Central Dining Hall', 'Catering', 'CAT-01', 'Campus Feast Jeera Rice, Rajma Masala & Boondi Raita', 'Cooked Meals', 90, '~38 kg total buffet weight', 'Prepared 1:30 PM today', 'Safe till 9:00 PM (7 hrs)', '["Vegetarian"]', 'Hot (>60°C)', 'Central Dining Mess Gate 2, CV Raman Road, Malleshwaram', 'Bengaluru', '+91 99002 66778', 'Heavy duty insulated stainless steel canisters. Vans can park right at loading ramp.', 'available', NULL, NULL, NULL, NULL, NULL, '2024-11-24 17:30:00'),

('FOOD-813', 'DONOR-008', 'Infosys Food Court 3 - Sodexo Kitchens', 'Corporate Cafeteria', 'CAT-01', 'Wholesome Dal Tadka, Gobi Manchurian & Phulkas', 'Cooked Meals', 65, '~26 kg with 130 phulkas', 'Prepared 2:00 PM today', 'Safe till 8:30 PM', '["Vegetarian"]', 'Hot (>60°C)', 'Food Court 3 Service Gate, Hosur Road, Electronics City', 'Bengaluru', '+91 97411 33220', 'Steam packed trays. Ideal for immediate shelter dinner distribution.', 'available', NULL, NULL, NULL, NULL, NULL, '2024-11-24 17:45:00'),

('FOOD-814', 'DONOR-005', 'GreenLeaf Corporate Cafeteria', 'Corporate Cafeteria', 'CAT-05', 'Pasteurized Whole Milk Cartons, Paneer Tubs & Yogurt Cups', 'Dairy & Eggs', 45, '60 individual portions', 'Chilled 11:30 AM', 'Safe till Tomorrow 6:00 PM', '["Vegetarian"]', 'Refrigerated (<4°C)', 'Tech Park Cafeteria Basement Gate 2, Marathahalli', 'Bengaluru', '+91 98801 22334', 'Kept in deep refrigeration units. Bring cool boxes or refrigerated van.', 'available', NULL, NULL, NULL, NULL, NULL, '2024-11-24 18:00:00'),

('FOOD-815', 'DONOR-002', 'FreshBake Artisanal Patisserie', 'Bakery & Pastries', 'CAT-02', 'Whole Wheat Sliced Bread, Focaccia & Garlic Baguettes', 'Bakery & Pastries', 55, '70 bakery packets', 'Baked 9:30 AM today', 'Safe till Tomorrow 12:00 PM', '["Vegetarian"]', 'Ambient / Room Temp', 'Store Front, 7th Cross 100ft Rd, Indiranagar', 'Bengaluru', '+91 98450 11223', 'Ready to eat breakfast or evening snack for child care centers.', 'available', NULL, NULL, NULL, NULL, NULL, '2024-11-24 18:15:00'),

('FOOD-816', 'DONOR-009', 'Nature\'s Basket Artisanal Superstore', 'Supermarket', 'CAT-04', 'Fortified Rolled Oats, Granola Pouches & Energy Bars', 'Packaged Goods', 70, '85 packaged retail boxes', 'Factory Sealed', 'Best Before 3 Months', '["Vegetarian", "Vegan"]', 'Ambient / Room Temp', 'Sankey Road Loading Bay, Sadashivanagar', 'Bengaluru', '+91 98801 88992', 'Surplus inventory near rotation window. Shelf-stable dry goods.', 'available', NULL, NULL, NULL, NULL, NULL, '2024-11-24 18:30:00')
ON DUPLICATE KEY UPDATE title=VALUES(title);

-- 5. INSERT COMPLETED CLAIMS & POST-DELIVERY QUALITY REVIEWS
INSERT INTO claims (id, listing_id, food_title, donor_name, donor_phone, pickup_address, ngo_id, ngo_name, ngo_contact, driver_id, driver_name, driver_phone, servings, claimed_at, status, eta, verification_code, delivered_at)
VALUES
('CLM-930', 'FOOD-801', 'Royal Dum Biryani & Mirchi Ka Salan', 'The Grand Regal Banquet & Suites', '+91 98765 43210', 'Banquet Loading Dock 2, Outer Ring Rd, Mahadevapura', 'NGO-001', 'Asha Kiran Homeless Relief Shelter', '+91 91234 56789', 'DRV-001', 'Santosh Gowda', '+91 98860 55443', 45, '2024-11-23 15:00:00', 'completed', 'Delivered & Verified', 'NB-3319', '2024-11-23 16:15:00'),
('CLM-931', 'FOOD-802', 'Sourdough Loaves, Croissants & Brioche', 'FreshBake Artisanal Patisserie', '+91 98450 11223', 'Store Front, 7th Cross 100ft Rd, Indiranagar', 'NGO-005', 'Sparsha Trust Child Rehabilitation Center', '+91 98860 33221', 'DRV-002', 'Priya Sharma', '+91 98451 22334', 30, '2024-11-23 16:00:00', 'completed', 'Delivered & Verified', 'NB-7742', '2024-11-23 17:10:00'),
('CLM-932', 'FOOD-804', 'Fresh Organic Apples, Bananas & Seasonal Melons', 'Metro Wholesale Hub & Grocers', '+91 98711 00234', 'Wholesale Bay 11, Koramangala 4th Block', 'NGO-008', 'Mitra Jyothi Trust for Destitute Youth', '+91 98451 99002', 'DRV-003', 'Mohammed Rafiq', '+91 97312 88776', 80, '2024-11-23 16:30:00', 'completed', 'Delivered & Verified', 'NB-8821', '2024-11-23 17:45:00')
ON DUPLICATE KEY UPDATE status=VALUES(status);

-- 6. INSERT FEEDBACK REVIEWS FOR THE COMPLETED CLAIMS
INSERT INTO feedback_reviews (id, claim_id, donor_id, ngo_id, food_quality_rating, packaging_rating, hygiene_rating, review_comments, is_safe_for_consumption, created_at)
VALUES
('REV-103', 'CLM-930', 'DONOR-001', 'NGO-001', 5, 5, 5, 'The Dum Biryani was piping hot and cleanly portioned into insulated pans. Distributed to 45 shelter residents with zero wastage.', TRUE, '2024-11-23 16:30:00'),
('REV-104', 'CLM-931', 'DONOR-002', 'NGO-005', 5, 4, 5, 'Fresh, soft bakery loaves and pastries. The children were delighted and all items were in fresh hygienic packaging.', TRUE, '2024-11-23 17:25:00'),
('REV-105', 'CLM-932', 'DONOR-004', 'NGO-008', 4, 5, 5, 'Ripe, crisp apples and bananas in breathable wooden crates. Very well organized and immediate delivery by courier Rafiq.', TRUE, '2024-11-23 18:00:00')
ON DUPLICATE KEY UPDATE food_quality_rating=VALUES(food_quality_rating);

-- 7. INSERT TRANSACTION AUDIT LOGS
INSERT INTO audit_logs (id, timestamp, actor, action, table_name, record_id, details, sql_statement)
VALUES
('AUD-510', '2024-11-24 17:00:00', 'DONOR-007 (Truffles)', 'INSERT', 'FOOD_LISTINGS', 'FOOD-809', 'New surplus donation: 40 servings Gourmet Veggie Burgers', 'INSERT INTO food_listings (id, title, servings) VALUES (''FOOD-809'', ''Gourmet Veggie Burgers'', 40);'),
('AUD-511', '2024-11-24 17:30:00', 'DONOR-010 (IISc Dining)', 'INSERT', 'FOOD_LISTINGS', 'FOOD-812', 'Campus surplus: 90 servings Jeera Rice & Rajma Masala', 'INSERT INTO food_listings (id, title, servings) VALUES (''FOOD-812'', ''Campus Feast Jeera Rice'', 90);'),
('AUD-512', '2024-11-24 17:45:00', 'DONOR-008 (Infosys Sodexo)', 'INSERT', 'FOOD_LISTINGS', 'FOOD-813', 'Cafeteria surplus: 65 servings Dal Tadka & Phulkas', 'INSERT INTO food_listings (id, title, servings) VALUES (''FOOD-813'', ''Dal Tadka & Phulkas'', 65);'),
('AUD-513', '2024-11-23 16:30:00', 'NGO-001 (Asha Kiran)', 'INSERT', 'FEEDBACK_REVIEWS', 'REV-103', '5-star food safety quality audit submitted for Grand Regal Dum Biryani', 'INSERT INTO feedback_reviews (id, claim_id, food_quality_rating) VALUES (''REV-103'', ''CLM-930'', 5);'),
('AUD-514', '2024-11-23 17:25:00', 'NGO-005 (Sparsha Trust)', 'INSERT', 'FEEDBACK_REVIEWS', 'REV-104', '5-star hygiene review recorded for FreshBake Artisanal Patisserie', 'INSERT INTO feedback_reviews (id, claim_id, food_quality_rating) VALUES (''REV-104'', ''CLM-931'', 5);');
