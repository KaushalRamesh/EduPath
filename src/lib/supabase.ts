import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Please check your .env.local file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database Types
export interface Database {
  public: {
    Tables: {
      colleges: {
        Row: College;
        Insert: Omit<College, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<College, 'id' | 'created_at' | 'updated_at'>>;
      };
      aptitude_questions: {
        Row: AptitudeQuestion;
        Insert: Omit<AptitudeQuestion, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<AptitudeQuestion, 'id' | 'created_at' | 'updated_at'>>;
      };
      career_paths: {
        Row: CareerPath;
        Insert: Omit<CareerPath, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<CareerPath, 'id' | 'created_at' | 'updated_at'>>;
      };
    };
  };
}

export interface College {
  id: number;
  name: string;
  location: string;
  city: string;
  state: string;
  distance: string;
  rating: number;
  courses: string[];
  fees: string;
  cutoff: string;
  facilities: string[];
  phone: string;
  website: string;
  type: 'Government' | 'Aided' | 'Private';
  for_class: '10th' | '12th' | 'both';
  stream?: 'Science' | 'Commerce' | 'Arts' | 'All';
  category?: string;
  established: string;
  accreditation: string;
  placement: string;
  hostel: boolean;
  scholarships: string[];
  created_at?: string;
  updated_at?: string;
}

export interface AptitudeQuestion {
  id: number;
  class_level: '10th' | '12th';
  question: string;
  options: string[];
  stream_map: string[];
  order_index: number;
  created_at?: string;
  updated_at?: string;
}

export interface CareerPath {
  id: number;
  stream: string;
  title: string;
  description: string;
  key_subjects: string[];
  career_options: string[];
  top_colleges: string[];
  created_at?: string;
  updated_at?: string;
}

export interface TimelineEvent {
  id: number;
  title: string;
  description: string;
  category: 'Engineering' | 'Medical' | 'Law' | 'Design' | 'Board Exams' | 'University';
  registration_date: string;
  exam_date: string;
  link: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  created_at?: string;
  updated_at?: string;
}
