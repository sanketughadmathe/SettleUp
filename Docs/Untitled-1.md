-- =====================================================
-- EXPENSE SPLITTING APP - COMPLETE DATABASE SETUP
-- =====================================================
-- Run these commands in order in Supabase SQL Editor
-- =====================================================

-- =====================================================
-- 1. CREATE TABLES
-- =====================================================

-- Profiles table (linked to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  profile_picture_url TEXT,
  auth_provider TEXT NOT NULL CHECK (auth_provider IN ('email', 'google', 'github')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Groups table
CREATE TABLE IF NOT EXISTS public.groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  created_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Group members table (junction table)
CREATE TABLE IF NOT EXISTS public.group_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID NOT NULL REFERENCES public.groups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(group_id, user_id)
);

-- Expenses table
CREATE TABLE IF NOT EXISTS public.expenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID NOT NULL REFERENCES public.groups(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  amount NUMERIC(10, 2) NOT NULL CHECK (amount > 0),
  category TEXT NOT NULL CHECK (category IN ('Food', 'Transport', 'Entertainment', 'Shopping', 'Bills', 'Other')),
  paid_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  split_type TEXT NOT NULL CHECK (split_type IN ('equal', 'unequal', 'percentage', 'shares')),
  expense_date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Expense splits table
CREATE TABLE IF NOT EXISTS public.expense_splits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  expense_id UUID NOT NULL REFERENCES public.expenses(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  amount NUMERIC(10, 2) NOT NULL CHECK (amount > 0),
  split_value NUMERIC(10, 2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Settlements table
CREATE TABLE IF NOT EXISTS public.settlements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID NOT NULL REFERENCES public.groups(id) ON DELETE CASCADE,
  paid_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  paid_to UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  amount NUMERIC(10, 2) NOT NULL CHECK (amount > 0),
  note TEXT,
  settlement_date DATE NOT NULL,
  created_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CHECK (paid_by != paid_to)
);

-- =====================================================
-- 2. CREATE INDEXES FOR PERFORMANCE
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_group_members_user_id ON public.group_members(user_id);
CREATE INDEX IF NOT EXISTS idx_group_members_group_id ON public.group_members(group_id);
CREATE INDEX IF NOT EXISTS idx_expenses_group_id ON public.expenses(group_id);
CREATE INDEX IF NOT EXISTS idx_expenses_created_by ON public.expenses(created_by);
CREATE INDEX IF NOT EXISTS idx_expense_splits_expense_id ON public.expense_splits(expense_id);
CREATE INDEX IF NOT EXISTS idx_expense_splits_user_id ON public.expense_splits(user_id);
CREATE INDEX IF NOT EXISTS idx_settlements_group_id ON public.settlements(group_id);

-- =====================================================
-- 3. CREATE TRIGGER FOR AUTO-PROFILE CREATION
-- =====================================================

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, profile_picture_url, auth_provider)
  VALUES (
    NEW.id,
    COALESCE(
      NEW.raw_user_meta_data->>'full_name',
      NEW.raw_user_meta_data->>'name',
      split_part(NEW.email, '@', 1)
    ),
    COALESCE(
      NEW.raw_user_meta_data->>'avatar_url',
      NEW.raw_user_meta_data->>'picture'
    ),
    COALESCE(
      NEW.raw_app_meta_data->>'provider',
      'email'
    )
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger on auth.users insert
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- =====================================================
-- 4. CREATE UPDATED_AT TRIGGER FUNCTION
-- =====================================================

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at trigger to tables
DROP TRIGGER IF EXISTS set_updated_at ON public.profiles;
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_updated_at ON public.groups;
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON public.groups
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_updated_at ON public.expenses;
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON public.expenses
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- =====================================================
-- 5. ENABLE ROW LEVEL SECURITY
-- =====================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.group_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expense_splits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settlements ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- 6. CREATE RLS POLICIES - PROFILES
-- =====================================================

-- Users can view all profiles (needed to see group member info)
CREATE POLICY "Users can view all profiles"
ON public.profiles
FOR SELECT
USING (true);

-- Users can insert their own profile
CREATE POLICY "Users can insert own profile"
ON public.profiles
FOR INSERT
WITH CHECK (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
ON public.profiles
FOR UPDATE
USING (auth.uid() = id);

-- =====================================================
-- 7. CREATE RLS POLICIES - GROUPS
-- =====================================================

-- Users can view groups they're members of
CREATE POLICY "Users can view their groups"
ON public.groups
FOR SELECT
USING (
  id IN (
    SELECT group_id
    FROM public.group_members
    WHERE user_id = auth.uid()
  )
);

-- Users can create groups
CREATE POLICY "Users can create groups"
ON public.groups
FOR INSERT
WITH CHECK (auth.uid() = created_by);

-- Users can update groups they created
CREATE POLICY "Users can update groups they created"
ON public.groups
FOR UPDATE
USING (created_by = auth.uid());

-- Users can delete groups they created
CREATE POLICY "Users can delete groups they created"
ON public.groups
FOR DELETE
USING (created_by = auth.uid());

-- =====================================================
-- 8. CREATE RLS POLICIES - GROUP MEMBERS
-- =====================================================

-- Users can view members of their groups
CREATE POLICY "Users can view members of their groups"
ON public.group_members
FOR SELECT
USING (
  group_id IN (
    SELECT group_id
    FROM public.group_members
    WHERE user_id = auth.uid()
  )
);

-- Group creators can add members
CREATE POLICY "Group creators can add members"
ON public.group_members
FOR INSERT
WITH CHECK (
  group_id IN (
    SELECT id
    FROM public.groups
    WHERE created_by = auth.uid()
  )
);

-- Users can remove themselves from groups
CREATE POLICY "Users can remove themselves from groups"
ON public.group_members
FOR DELETE
USING (user_id = auth.uid());

-- =====================================================
-- 9. CREATE RLS POLICIES - EXPENSES
-- =====================================================

-- Users can view expenses in their groups
CREATE POLICY "Users can view group expenses"
ON public.expenses
FOR SELECT
USING (
  group_id IN (
    SELECT group_id
    FROM public.group_members
    WHERE user_id = auth.uid()
  )
);

-- Users can create expenses in their groups
CREATE POLICY "Users can create expenses in their groups"
ON public.expenses
FOR INSERT
WITH CHECK (
  group_id IN (
    SELECT group_id
    FROM public.group_members
    WHERE user_id = auth.uid()
  )
  AND auth.uid() = created_by
);

-- Users can update their own expenses
CREATE POLICY "Users can update own expenses"
ON public.expenses
FOR UPDATE
USING (created_by = auth.uid());

-- Users can delete their own expenses
CREATE POLICY "Users can delete own expenses"
ON public.expenses
FOR DELETE
USING (created_by = auth.uid());

-- =====================================================
-- 10. CREATE RLS POLICIES - EXPENSE SPLITS
-- =====================================================

-- Users can view splits in their groups
CREATE POLICY "Users can view splits in their groups"
ON public.expense_splits
FOR SELECT
USING (
  expense_id IN (
    SELECT id
    FROM public.expenses
    WHERE group_id IN (
      SELECT group_id
      FROM public.group_members
      WHERE user_id = auth.uid()
    )
  )
);

-- Users can create splits for expenses in their groups
CREATE POLICY "Users can create splits for expenses in their groups"
ON public.expense_splits
FOR INSERT
WITH CHECK (
  expense_id IN (
    SELECT id
    FROM public.expenses
    WHERE group_id IN (
      SELECT group_id
      FROM public.group_members
      WHERE user_id = auth.uid()
    )
  )
);

-- Users can update splits for their own expenses
CREATE POLICY "Users can update splits for own expenses"
ON public.expense_splits
FOR UPDATE
USING (
  expense_id IN (
    SELECT id
    FROM public.expenses
    WHERE created_by = auth.uid()
  )
);

-- Users can delete splits for their own expenses
CREATE POLICY "Users can delete splits for own expenses"
ON public.expense_splits
FOR DELETE
USING (
  expense_id IN (
    SELECT id
    FROM public.expenses
    WHERE created_by = auth.uid()
  )
);

-- =====================================================
-- 11. CREATE RLS POLICIES - SETTLEMENTS
-- =====================================================

-- Users can view settlements in their groups
CREATE POLICY "Users can view settlements in their groups"
ON public.settlements
FOR SELECT
USING (
  group_id IN (
    SELECT group_id
    FROM public.group_members
    WHERE user_id = auth.uid()
  )
);

-- Users can create settlements in their groups
CREATE POLICY "Users can create settlements in their groups"
ON public.settlements
FOR INSERT
WITH CHECK (
  group_id IN (
    SELECT group_id
    FROM public.group_members
    WHERE user_id = auth.uid()
  )
  AND auth.uid() = created_by
);

-- =====================================================
-- 12. VERIFY SETUP (Optional - Run to Check)
-- =====================================================

-- Check all tables exist
SELECT tablename
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;

-- Check RLS is enabled
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public';

-- Check triggers exist
SELECT trigger_name, event_manipulation, event_object_table
FROM information_schema.triggers
WHERE trigger_schema = 'public';

-- =====================================================
-- SETUP COMPLETE!
-- =====================================================
-- Next steps:
-- 1. Go to Supabase Dashboard > Authentication > Providers
-- 2. Enable and configure Google OAuth
-- 3. Enable and configure GitHub OAuth
-- 4. Copy your Project URL and anon key to your app
-- =====================================================
