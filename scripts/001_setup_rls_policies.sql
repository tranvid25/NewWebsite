-- Enable RLS on existing tables
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Categories policies (public read, publisher write)
CREATE POLICY "categories_select_all" ON categories FOR SELECT USING (true);
CREATE POLICY "categories_insert_publisher" ON categories FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_publisher = true)
);
CREATE POLICY "categories_update_publisher" ON categories FOR UPDATE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_publisher = true)
);
CREATE POLICY "categories_delete_publisher" ON categories FOR DELETE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_publisher = true)
);

-- Articles policies (public read published, author write own)
CREATE POLICY "articles_select_published" ON articles FOR SELECT USING (is_published = true);
CREATE POLICY "articles_select_own" ON articles FOR SELECT USING (author_id = auth.uid());
CREATE POLICY "articles_insert_own" ON articles FOR INSERT WITH CHECK (author_id = auth.uid());
CREATE POLICY "articles_update_own" ON articles FOR UPDATE USING (author_id = auth.uid());
CREATE POLICY "articles_delete_own" ON articles FOR DELETE USING (author_id = auth.uid());

-- Profiles policies (users manage own profile)
CREATE POLICY "profiles_select_all" ON profiles FOR SELECT USING (true);
CREATE POLICY "profiles_insert_own" ON profiles FOR INSERT WITH CHECK (id = auth.uid());
CREATE POLICY "profiles_update_own" ON profiles FOR UPDATE USING (id = auth.uid());
CREATE POLICY "profiles_delete_own" ON profiles FOR DELETE USING (id = auth.uid());

-- Create trigger to auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, is_publisher)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data ->> 'display_name', 'User'),
    false
  )
  ON CONFLICT (id) DO NOTHING;
  
  RETURN new;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
