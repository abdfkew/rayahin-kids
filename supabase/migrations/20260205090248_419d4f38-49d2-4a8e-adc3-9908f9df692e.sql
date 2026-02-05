-- Create purpose enum for content categorization
CREATE TYPE public.content_purpose AS ENUM ('spirit', 'mind', 'heart');

-- Create age group enum
CREATE TYPE public.age_group AS ENUM ('3-5', '6-8', '9+');

-- Create content table to store all available content
CREATE TABLE public.content (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  link TEXT NOT NULL,
  android_link TEXT,
  ios_link TEXT,
  content_type TEXT NOT NULL, -- كرتون, فاصل, برنامج, أناشيد, تطبيقات, القرآن الكريم
  purpose content_purpose NOT NULL, -- spirit, mind, heart
  age_group age_group NOT NULL, -- 3-5, 6-8, 9+
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create daily journey progress table (stores user progress locally, no auth required)
CREATE TABLE public.daily_journey_progress (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL, -- Anonymous session identifier
  age_group age_group NOT NULL,
  spirit_content_id UUID REFERENCES public.content(id),
  mind_content_id UUID REFERENCES public.content(id),
  heart_content_id UUID REFERENCES public.content(id),
  spirit_completed BOOLEAN NOT NULL DEFAULT false,
  mind_completed BOOLEAN NOT NULL DEFAULT false,
  heart_completed BOOLEAN NOT NULL DEFAULT false,
  week_number INTEGER NOT NULL, -- To track weekly spirit content
  journey_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on content table (public read access)
ALTER TABLE public.content ENABLE ROW LEVEL SECURITY;

-- Allow public read access to content
CREATE POLICY "Anyone can view content"
ON public.content FOR SELECT
USING (true);

-- Enable RLS on daily journey progress
ALTER TABLE public.daily_journey_progress ENABLE ROW LEVEL SECURITY;

-- Allow public access for anonymous sessions (no auth required)
CREATE POLICY "Anyone can create journey progress"
ON public.daily_journey_progress FOR INSERT
WITH CHECK (true);

CREATE POLICY "Anyone can view journey progress"
ON public.daily_journey_progress FOR SELECT
USING (true);

CREATE POLICY "Anyone can update their journey progress"
ON public.daily_journey_progress FOR UPDATE
USING (true);

-- Create index for faster lookups
CREATE INDEX idx_content_purpose_age ON public.content(purpose, age_group);
CREATE INDEX idx_journey_session_date ON public.daily_journey_progress(session_id, journey_date);

-- Create function to get random content by purpose and age group
CREATE OR REPLACE FUNCTION public.get_random_content(
  p_purpose content_purpose,
  p_age_group age_group
)
RETURNS UUID
LANGUAGE sql
STABLE
AS $$
  SELECT id FROM public.content 
  WHERE purpose = p_purpose AND age_group = p_age_group
  ORDER BY random() 
  LIMIT 1;
$$;

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_content_updated_at
BEFORE UPDATE ON public.content
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_journey_updated_at
BEFORE UPDATE ON public.daily_journey_progress
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();