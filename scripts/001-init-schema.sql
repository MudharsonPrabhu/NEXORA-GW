-- DEVTrails Insurance Platform Database Schema
-- Supports combined food/e-commerce/grocery delivery platforms

-- Users table (workers, admins, insurers)
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'worker',
  full_name VARCHAR(255),
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Workers detailed profile
CREATE TABLE IF NOT EXISTS worker_profiles (
  id SERIAL PRIMARY KEY,
  user_id INTEGER UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  aadhar_number VARCHAR(20),
  bank_account VARCHAR(50),
  ifsc_code VARCHAR(20),
  location_city VARCHAR(100),
  location_state VARCHAR(100),
  delivery_platforms TEXT, -- JSON: ["zomato", "swiggy", "blinkit", "amazon"]
  average_weekly_earnings DECIMAL(10, 2) DEFAULT 0,
  risk_score DECIMAL(5, 2) DEFAULT 50,
  account_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Premium calculation history
CREATE TABLE IF NOT EXISTS premiums (
  id SERIAL PRIMARY KEY,
  worker_id INTEGER NOT NULL REFERENCES worker_profiles(id) ON DELETE CASCADE,
  week_start_date DATE NOT NULL,
  base_premium DECIMAL(10, 2) NOT NULL,
  location_risk_factor DECIMAL(5, 3) DEFAULT 1.0,
  weather_risk_factor DECIMAL(5, 3) DEFAULT 1.0,
  platform_risk_factor DECIMAL(5, 3) DEFAULT 1.0,
  individual_risk_factor DECIMAL(5, 3) DEFAULT 1.0,
  seasonality_factor DECIMAL(5, 3) DEFAULT 1.0,
  final_premium DECIMAL(10, 2) NOT NULL,
  is_paid BOOLEAN DEFAULT FALSE,
  paid_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(worker_id, week_start_date)
);

-- Parametric triggers (weather, traffic, zone closures, app downtime)
CREATE TABLE IF NOT EXISTS parametric_events (
  id SERIAL PRIMARY KEY,
  event_type VARCHAR(50) NOT NULL, -- 'weather', 'traffic', 'zone_closure', 'app_downtime'
  location_city VARCHAR(100),
  event_date DATE NOT NULL,
  severity VARCHAR(20) DEFAULT 'medium', -- 'low', 'medium', 'high', 'critical'
  payout_trigger_met BOOLEAN DEFAULT FALSE,
  affected_worker_count INTEGER DEFAULT 0,
  data JSON, -- Store detailed event data
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Claims table
CREATE TABLE IF NOT EXISTS claims (
  id SERIAL PRIMARY KEY,
  worker_id INTEGER NOT NULL REFERENCES worker_profiles(id) ON DELETE CASCADE,
  claim_week DATE NOT NULL,
  claim_type VARCHAR(50) NOT NULL, -- 'auto_parametric', 'manual'
  status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'fraud_review', 'approved', 'rejected', 'paid'
  loss_amount DECIMAL(10, 2),
  payout_amount DECIMAL(10, 2),
  fraud_risk_score DECIMAL(5, 2),
  fraud_flags TEXT, -- JSON array of detected fraud flags
  rejection_reason VARCHAR(500),
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  approved_at TIMESTAMP,
  paid_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(worker_id, claim_week, claim_type)
);

-- Fraud detection logs
CREATE TABLE IF NOT EXISTS fraud_detections (
  id SERIAL PRIMARY KEY,
  claim_id INTEGER NOT NULL REFERENCES claims(id) ON DELETE CASCADE,
  detection_type VARCHAR(100), -- 'duplicate_claim', 'location_anomaly', 'unusual_pattern', etc.
  anomaly_score DECIMAL(5, 2),
  flags TEXT, -- JSON: detailed flags
  flagged_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Weather data cache
CREATE TABLE IF NOT EXISTS weather_data (
  id SERIAL PRIMARY KEY,
  location_city VARCHAR(100),
  measurement_date DATE,
  temperature DECIMAL(5, 2),
  rainfall DECIMAL(5, 2),
  wind_speed DECIMAL(5, 2),
  condition VARCHAR(100),
  risk_level VARCHAR(20), -- 'low', 'medium', 'high', 'critical'
  fetched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(location_city, measurement_date)
);

-- Admin/Insurer analytics
CREATE TABLE IF NOT EXISTS admin_metrics (
  id SERIAL PRIMARY KEY,
  metric_date DATE,
  total_workers INTEGER,
  total_premiums_collected DECIMAL(15, 2),
  total_claims_paid DECIMAL(15, 2),
  loss_ratio DECIMAL(5, 2),
  fraud_detection_rate DECIMAL(5, 2),
  average_claim_processing_days DECIMAL(5, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(metric_date)
);

-- Payment transactions
CREATE TABLE IF NOT EXISTS transactions (
  id SERIAL PRIMARY KEY,
  worker_id INTEGER NOT NULL REFERENCES worker_profiles(id) ON DELETE CASCADE,
  transaction_type VARCHAR(20) NOT NULL, -- 'premium', 'claim_payout'
  amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'completed', 'failed'
  payment_method VARCHAR(50), -- 'upi', 'bank_transfer', 'razorpay'
  transaction_id VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP
);

-- Audit logs
CREATE TABLE IF NOT EXISTS audit_logs (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  action VARCHAR(255),
  resource_type VARCHAR(100),
  resource_id INTEGER,
  changes JSON,
  ip_address VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_worker_profiles_user_id ON worker_profiles(user_id);
CREATE INDEX idx_premiums_worker_id ON premiums(worker_id);
CREATE INDEX idx_premiums_week_start ON premiums(week_start_date);
CREATE INDEX idx_claims_worker_id ON claims(worker_id);
CREATE INDEX idx_claims_status ON claims(status);
CREATE INDEX idx_claims_week ON claims(claim_week);
CREATE INDEX idx_parametric_events_date ON parametric_events(event_date);
CREATE INDEX idx_parametric_events_location ON parametric_events(location_city);
CREATE INDEX idx_fraud_detections_claim_id ON fraud_detections(claim_id);
CREATE INDEX idx_weather_data_location_date ON weather_data(location_city, measurement_date);
CREATE INDEX idx_transactions_worker_id ON transactions(worker_id);
CREATE INDEX idx_transactions_status ON transactions(status);
