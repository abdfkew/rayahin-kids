export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      clicks_tracking: {
        Row: {
          age_group: string
          clicked_at: string
          id: string
          visitor_id: string
          work_description: string | null
          work_link: string
          work_name: string
          work_type: string | null
        }
        Insert: {
          age_group: string
          clicked_at?: string
          id?: string
          visitor_id: string
          work_description?: string | null
          work_link: string
          work_name: string
          work_type?: string | null
        }
        Update: {
          age_group?: string
          clicked_at?: string
          id?: string
          visitor_id?: string
          work_description?: string | null
          work_link?: string
          work_name?: string
          work_type?: string | null
        }
        Relationships: []
      }
      content: {
        Row: {
          age_group: Database["public"]["Enums"]["age_group"]
          android_link: string | null
          content_type: string
          created_at: string
          description: string | null
          id: string
          ios_link: string | null
          link: string
          name: string
          purpose: Database["public"]["Enums"]["content_purpose"]
          updated_at: string
        }
        Insert: {
          age_group: Database["public"]["Enums"]["age_group"]
          android_link?: string | null
          content_type: string
          created_at?: string
          description?: string | null
          id?: string
          ios_link?: string | null
          link: string
          name: string
          purpose: Database["public"]["Enums"]["content_purpose"]
          updated_at?: string
        }
        Update: {
          age_group?: Database["public"]["Enums"]["age_group"]
          android_link?: string | null
          content_type?: string
          created_at?: string
          description?: string | null
          id?: string
          ios_link?: string | null
          link?: string
          name?: string
          purpose?: Database["public"]["Enums"]["content_purpose"]
          updated_at?: string
        }
        Relationships: []
      }
      daily_journey_progress: {
        Row: {
          age_group: Database["public"]["Enums"]["age_group"]
          created_at: string
          heart_completed: boolean
          heart_content_id: string | null
          id: string
          journey_date: string
          mind_completed: boolean
          mind_content_id: string | null
          session_id: string
          spirit_completed: boolean
          spirit_content_id: string | null
          updated_at: string
          week_number: number
        }
        Insert: {
          age_group: Database["public"]["Enums"]["age_group"]
          created_at?: string
          heart_completed?: boolean
          heart_content_id?: string | null
          id?: string
          journey_date?: string
          mind_completed?: boolean
          mind_content_id?: string | null
          session_id: string
          spirit_completed?: boolean
          spirit_content_id?: string | null
          updated_at?: string
          week_number: number
        }
        Update: {
          age_group?: Database["public"]["Enums"]["age_group"]
          created_at?: string
          heart_completed?: boolean
          heart_content_id?: string | null
          id?: string
          journey_date?: string
          mind_completed?: boolean
          mind_content_id?: string | null
          session_id?: string
          spirit_completed?: boolean
          spirit_content_id?: string | null
          updated_at?: string
          week_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "daily_journey_progress_heart_content_id_fkey"
            columns: ["heart_content_id"]
            isOneToOne: false
            referencedRelation: "content"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_journey_progress_mind_content_id_fkey"
            columns: ["mind_content_id"]
            isOneToOne: false
            referencedRelation: "content"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_journey_progress_spirit_content_id_fkey"
            columns: ["spirit_content_id"]
            isOneToOne: false
            referencedRelation: "content"
            referencedColumns: ["id"]
          },
        ]
      }
      favorites_tracking: {
        Row: {
          age_group: string
          created_at: string
          id: string
          updated_at: string
          visitor_id: string
          work_description: string | null
          work_link: string
          work_name: string
          work_type: string | null
        }
        Insert: {
          age_group: string
          created_at?: string
          id?: string
          updated_at?: string
          visitor_id: string
          work_description?: string | null
          work_link: string
          work_name: string
          work_type?: string | null
        }
        Update: {
          age_group?: string
          created_at?: string
          id?: string
          updated_at?: string
          visitor_id?: string
          work_description?: string | null
          work_link?: string
          work_name?: string
          work_type?: string | null
        }
        Relationships: []
      }
      works_catalog: {
        Row: {
          age_group: string
          android_link: string | null
          category: string
          classification: string | null
          content_type: string | null
          created_at: string
          description: string | null
          id: string
          ios_link: string | null
          link: string
          name: string
          review_status: string
          sort_order: number
          thumbnail_url: string | null
          updated_at: string
        }
        Insert: {
          age_group: string
          android_link?: string | null
          category: string
          classification?: string | null
          content_type?: string | null
          created_at?: string
          description?: string | null
          id?: string
          ios_link?: string | null
          link: string
          name: string
          review_status?: string
          sort_order?: number
          thumbnail_url?: string | null
          updated_at?: string
        }
        Update: {
          age_group?: string
          android_link?: string | null
          category?: string
          classification?: string | null
          content_type?: string | null
          created_at?: string
          description?: string | null
          id?: string
          ios_link?: string | null
          link?: string
          name?: string
          review_status?: string
          sort_order?: number
          thumbnail_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      works_catalog_simple: {
        Row: {
          age_group: string
          category: string
          classification: string | null
          description: string | null
          link: string
          name: string
        }
        Insert: {
          age_group: string
          category: string
          classification?: string | null
          description?: string | null
          link: string
          name: string
        }
        Update: {
          age_group?: string
          category?: string
          classification?: string | null
          description?: string | null
          link?: string
          name?: string
        }
        Relationships: []
      }
      youtube_review_config: {
        Row: {
          callback_token: string
          endpoint: string
          id: boolean
        }
        Insert: {
          callback_token?: string
          endpoint: string
          id?: boolean
        }
        Update: {
          callback_token?: string
          endpoint?: string
          id?: boolean
        }
        Relationships: []
      }
      youtube_review_results: {
        Row: {
          changes: Json | null
          checked_at: string
          id: string
          is_complete: boolean
          items: Json | null
          run_id: string
          source_link: string
          status: string
          target_kind: string
          total_count: number | null
          warning: string | null
        }
        Insert: {
          changes?: Json | null
          checked_at?: string
          id?: string
          is_complete?: boolean
          items?: Json | null
          run_id: string
          source_link: string
          status: string
          target_kind: string
          total_count?: number | null
          warning?: string | null
        }
        Update: {
          changes?: Json | null
          checked_at?: string
          id?: string
          is_complete?: boolean
          items?: Json | null
          run_id?: string
          source_link?: string
          status?: string
          target_kind?: string
          total_count?: number | null
          warning?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      enqueue_youtube_reviews: {
        Args: { p_links: Json; p_run_id: string }
        Returns: number
      }
      get_random_content: {
        Args: {
          p_age_group: Database["public"]["Enums"]["age_group"]
          p_purpose: Database["public"]["Enums"]["content_purpose"]
        }
        Returns: string
      }
      start_monthly_youtube_review: { Args: never; Returns: number }
    }
    Enums: {
      age_group: "3-5" | "6-8" | "9+"
      content_purpose: "spirit" | "mind" | "heart"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      age_group: ["3-5", "6-8", "9+"],
      content_purpose: ["spirit", "mind", "heart"],
    },
  },
} as const
