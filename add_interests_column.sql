-- Add interests column to profiles table to store user product preferences
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS interests TEXT[] DEFAULT '{}';

-- Optional: Update a specific user for testing (replace with actual UUID if known, or handle in app)
-- UPDATE profiles SET interests = ARRAY['Electronics', 'Textbooks'] WHERE id = 'some-uuid';
