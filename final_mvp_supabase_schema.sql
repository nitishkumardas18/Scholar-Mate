-- ==========================================
-- FINAL SCHOLAR-MATE MVP SUPABASE SCHEMA
-- ==========================================
-- This schema represents the strictly minimized Phase 1.5 architecture.
-- It contains ONLY the scholarships table required for the deterministic matching engine.
-- All authentication, user tracking, bookmarks, and application tracking have been removed.

-- 1. Create the scholarships table
CREATE TABLE IF NOT EXISTS public.scholarships (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    scholarship_name TEXT NOT NULL,
    provider TEXT NOT NULL,
    state TEXT,
    category TEXT,
    gender TEXT,
    income_limit_inr BIGINT,
    marks_10 INTEGER,
    marks_12 INTEGER,
    course_eligibility TEXT,
    current_year TEXT,
    minority_requirement BOOLEAN DEFAULT false,
    disability_requirement BOOLEAN DEFAULT false,
    required_documents TEXT,
    benefits TEXT,
    deadline TEXT,
    official_apply_link TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create updated_at trigger function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 3. Attach trigger to scholarships table
DROP TRIGGER IF EXISTS set_scholarships_updated_at ON public.scholarships;
CREATE TRIGGER set_scholarships_updated_at
    BEFORE UPDATE ON public.scholarships
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.scholarships ENABLE ROW LEVEL SECURITY;

-- 5. Create Public Read Policy
-- This allows anyone (including anonymous users via the Next.js frontend) to view scholarships.
-- Insert, Update, and Delete operations remain blocked for public users.
DROP POLICY IF EXISTS "Enable public read access for scholarships" ON public.scholarships;
CREATE POLICY "Enable public read access for scholarships"
    ON public.scholarships
    FOR SELECT
    USING (true);
