-- Add stock column to products table
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS stock INTEGER DEFAULT 1;

-- Update existing rows to have default stock of 1 if null (optional, depending on DB constraints)
UPDATE products SET stock = 1 WHERE stock IS NULL;
