-- ============================================
-- CAPSULE WARDROBE DATABASE SCHEMA
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLES
-- ============================================

-- User Profiles Table
CREATE TABLE public.user_profiles (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    avatar_url TEXT,
    style_preferences TEXT[] DEFAULT '{}',
    favorite_colors TEXT[] DEFAULT '{}',
    wardrobe_goals TEXT,
    sustainability_focus BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Clothing Items Table
CREATE TABLE public.clothing_items (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE NOT NULL,
    name TEXT,
    category TEXT NOT NULL CHECK (category IN ('tops', 'bottoms', 'dresses', 'outerwear', 'shoes', 'accessories')),
    color TEXT NOT NULL CHECK (color IN ('white', 'black', 'gray', 'beige', 'brown', 'red', 'pink', 'orange', 'yellow', 'green', 'blue', 'purple', 'multicolor')),
    style TEXT NOT NULL CHECK (style IN ('casual', 'formal', 'sport', 'elegant', 'bohemian', 'minimalist', 'vintage', 'streetwear')),
    material TEXT CHECK (material IN ('cotton', 'wool', 'silk', 'polyester', 'linen', 'denim', 'leather', 'synthetic', 'mixed')),
    season TEXT[] DEFAULT '{}',
    brand TEXT,
    price DECIMAL(10, 2),
    image_url TEXT NOT NULL,
    thumbnail_url TEXT,
    wear_count INTEGER DEFAULT 0,
    last_worn TIMESTAMP WITH TIME ZONE,
    favorite BOOLEAN DEFAULT false,
    tags TEXT[] DEFAULT '{}',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Outfits Table
CREATE TABLE public.outfits (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    items UUID[] NOT NULL, -- Array of clothing_item IDs
    image_url TEXT,
    occasion TEXT[] DEFAULT '{}',
    season TEXT[] DEFAULT '{}',
    favorite BOOLEAN DEFAULT false,
    wear_count INTEGER DEFAULT 0,
    last_worn TIMESTAMP WITH TIME ZONE,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Wear History Table (for analytics)
CREATE TABLE public.wear_history (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE NOT NULL,
    item_id UUID REFERENCES public.clothing_items(id) ON DELETE CASCADE NOT NULL,
    outfit_id UUID REFERENCES public.outfits(id) ON DELETE SET NULL,
    worn_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    notes TEXT
);

-- ============================================
-- INDEXES
-- ============================================

CREATE INDEX idx_clothing_items_user_id ON public.clothing_items(user_id);
CREATE INDEX idx_clothing_items_category ON public.clothing_items(category);
CREATE INDEX idx_clothing_items_color ON public.clothing_items(color);
CREATE INDEX idx_clothing_items_favorite ON public.clothing_items(favorite);
CREATE INDEX idx_outfits_user_id ON public.outfits(user_id);
CREATE INDEX idx_wear_history_user_id ON public.wear_history(user_id);
CREATE INDEX idx_wear_history_item_id ON public.wear_history(item_id);
CREATE INDEX idx_wear_history_worn_at ON public.wear_history(worn_at);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clothing_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.outfits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wear_history ENABLE ROW LEVEL SECURITY;

-- User Profiles Policies
CREATE POLICY "Users can view their own profile"
    ON public.user_profiles FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
    ON public.user_profiles FOR UPDATE
    USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
    ON public.user_profiles FOR INSERT
    WITH CHECK (auth.uid() = id);

-- Clothing Items Policies
CREATE POLICY "Users can view their own clothing items"
    ON public.clothing_items FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own clothing items"
    ON public.clothing_items FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own clothing items"
    ON public.clothing_items FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own clothing items"
    ON public.clothing_items FOR DELETE
    USING (auth.uid() = user_id);

-- Outfits Policies
CREATE POLICY "Users can view their own outfits"
    ON public.outfits FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own outfits"
    ON public.outfits FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own outfits"
    ON public.outfits FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own outfits"
    ON public.outfits FOR DELETE
    USING (auth.uid() = user_id);

-- Wear History Policies
CREATE POLICY "Users can view their own wear history"
    ON public.wear_history FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own wear history"
    ON public.wear_history FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- ============================================
-- FUNCTIONS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_user_profiles_updated_at
    BEFORE UPDATE ON public.user_profiles
    FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

CREATE TRIGGER update_clothing_items_updated_at
    BEFORE UPDATE ON public.clothing_items
    FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

CREATE TRIGGER update_outfits_updated_at
    BEFORE UPDATE ON public.outfits
    FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- Function to increment wear count
CREATE OR REPLACE FUNCTION increment_wear_count(item_id UUID)
RETURNS VOID AS $$
BEGIN
    UPDATE public.clothing_items
    SET 
        wear_count = wear_count + 1,
        last_worn = NOW()
    WHERE id = item_id;
    
    INSERT INTO public.wear_history (user_id, item_id)
    SELECT user_id, id
    FROM public.clothing_items
    WHERE id = item_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get wardrobe analytics
CREATE OR REPLACE FUNCTION get_wardrobe_analytics(user_uuid UUID)
RETURNS TABLE (
    total_items INTEGER,
    total_wears INTEGER,
    average_wears_per_item NUMERIC,
    items_never_worn INTEGER,
    most_worn_category TEXT,
    total_value NUMERIC
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COUNT(*)::INTEGER AS total_items,
        COALESCE(SUM(wear_count), 0)::INTEGER AS total_wears,
        COALESCE(AVG(wear_count), 0) AS average_wears_per_item,
        COUNT(CASE WHEN wear_count = 0 THEN 1 END)::INTEGER AS items_never_worn,
        (
            SELECT category
            FROM public.clothing_items
            WHERE user_id = user_uuid
            GROUP BY category
            ORDER BY SUM(wear_count) DESC
            LIMIT 1
        ) AS most_worn_category,
        COALESCE(SUM(price), 0) AS total_value
    FROM public.clothing_items
    WHERE user_id = user_uuid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- STORAGE BUCKETS
-- ============================================

-- Create storage bucket for clothing images
INSERT INTO storage.buckets (id, name, public)
VALUES ('clothing-images', 'clothing-images', true);

-- Storage policies
CREATE POLICY "Users can upload their own clothing images"
    ON storage.objects FOR INSERT
    WITH CHECK (
        bucket_id = 'clothing-images' AND
        auth.uid()::text = (storage.foldername(name))[1]
    );

CREATE POLICY "Users can update their own clothing images"
    ON storage.objects FOR UPDATE
    USING (
        bucket_id = 'clothing-images' AND
        auth.uid()::text = (storage.foldername(name))[1]
    );

CREATE POLICY "Users can delete their own clothing images"
    ON storage.objects FOR DELETE
    USING (
        bucket_id = 'clothing-images' AND
        auth.uid()::text = (storage.foldername(name))[1]
    );

CREATE POLICY "Anyone can view clothing images"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'clothing-images');
