export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      pilots: {
        Row: {
          id: string;
          email: string;
          callsign: string;
          orbital_preference: 'dawn' | 'noon' | 'dusk' | 'night' | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          callsign: string;
          orbital_preference?: 'dawn' | 'noon' | 'dusk' | 'night' | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          callsign?: string;
          orbital_preference?: 'dawn' | 'noon' | 'dusk' | 'night' | null;
          created_at?: string;
        };
      };
      missions: {
        Row: {
          id: string;
          pilot_id: string;
          launch_time: string;
          planned_duration: number;
          actual_duration: number | null;
          gravity_depth: number;
          mission_type: string;
          completed: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          pilot_id: string;
          launch_time?: string;
          planned_duration: number;
          actual_duration?: number | null;
          gravity_depth: number;
          mission_type: string;
          completed?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          pilot_id?: string;
          launch_time?: string;
          planned_duration?: number;
          actual_duration?: number | null;
          gravity_depth?: number;
          mission_type?: string;
          completed?: boolean;
          created_at?: string;
        };
      };
      launch_windows: {
        Row: {
          id: string;
          pilot_id: string;
          start_time: string;
          end_time: string;
          gravity_potential: number;
          mission_type: string;
          recommended: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          pilot_id: string;
          start_time: string;
          end_time: string;
          gravity_potential: number;
          mission_type: string;
          recommended?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          pilot_id?: string;
          start_time?: string;
          end_time?: string;
          gravity_potential?: number;
          mission_type?: string;
          recommended?: boolean;
          created_at?: string;
        };
      };
      orbital_patterns: {
        Row: {
          pilot_id: string;
          hour: number;
          average_gravity: number;
          successful_launches: number;
          abort_rate: number;
          updated_at: string;
        };
        Insert: {
          pilot_id: string;
          hour: number;
          average_gravity?: number;
          successful_launches?: number;
          abort_rate?: number;
          updated_at?: string;
        };
        Update: {
          pilot_id?: string;
          hour?: number;
          average_gravity?: number;
          successful_launches?: number;
          abort_rate?: number;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      orbital_period: 'dawn' | 'noon' | 'dusk' | 'night';
    };
  };
}

