-- Add has_onboarded column to profiles if not exists
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS has_onboarded BOOLEAN DEFAULT FALSE;

-- Ensure interests column exists (redundant if previous step ran, but safe)
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS interests TEXT[] DEFAULT '{}';
