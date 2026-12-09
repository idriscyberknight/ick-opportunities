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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      alert_preferences: {
        Row: {
          categories: Database["public"]["Enums"]["opportunity_category"][]
          deadline_lead_days: number[]
          enabled: boolean
          minimum_match_score: number
          new_matches_enabled: boolean
          saved_deadlines_enabled: boolean
          timezone: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          categories?: Database["public"]["Enums"]["opportunity_category"][]
          deadline_lead_days?: number[]
          enabled?: boolean
          minimum_match_score?: number
          new_matches_enabled?: boolean
          saved_deadlines_enabled?: boolean
          timezone?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          categories?: Database["public"]["Enums"]["opportunity_category"][]
          deadline_lead_days?: number[]
          enabled?: boolean
          minimum_match_score?: number
          new_matches_enabled?: boolean
          saved_deadlines_enabled?: boolean
          timezone?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "alert_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      application_tracking: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          opportunity_id: string
          status: Database["public"]["Enums"]["application_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          opportunity_id: string
          status?: Database["public"]["Enums"]["application_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          opportunity_id?: string
          status?: Database["public"]["Enums"]["application_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "application_tracking_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "application_tracking_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      discovery_run_sources: {
        Row: {
          added: number
          duplicates: number
          duration_ms: number | null
          error: string | null
          found: number
          health: Database["public"]["Enums"]["source_health"]
          id: string
          mode: string
          run_id: string
          source_id: string | null
          source_name: string
          started_at: string
        }
        ComputedFields: never
        Insert: {
          added?: number
          duplicates?: number
          duration_ms?: number | null
          error?: string | null
          found?: number
          health: Database["public"]["Enums"]["source_health"]
          id?: string
          mode?: string
          run_id: string
          source_id?: string | null
          source_name: string
          started_at?: string
        }
        Update: {
          added?: number
          duplicates?: number
          duration_ms?: number | null
          error?: string | null
          found?: number
          health?: Database["public"]["Enums"]["source_health"]
          id?: string
          mode?: string
          run_id?: string
          source_id?: string | null
          source_name?: string
          started_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "discovery_run_sources_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "discovery_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discovery_run_sources_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "opportunity_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      discovery_runs: {
        Row: {
          acknowledged: boolean
          actor_id: string | null
          added: number
          duplicates: number
          duration_ms: number | null
          errors: number
          finished_at: string | null
          found: number
          id: string
          sources_checked: number
          started_at: string
          status: string
          stopped_reason: string | null
          trigger: string
        }
        ComputedFields: never
        Insert: {
          acknowledged?: boolean
          actor_id?: string | null
          added?: number
          duplicates?: number
          duration_ms?: number | null
          errors?: number
          finished_at?: string | null
          found?: number
          id?: string
          sources_checked?: number
          started_at?: string
          status?: string
          stopped_reason?: string | null
          trigger: string
        }
        Update: {
          acknowledged?: boolean
          actor_id?: string | null
          added?: number
          duplicates?: number
          duration_ms?: number | null
          errors?: number
          finished_at?: string | null
          found?: number
          id?: string
          sources_checked?: number
          started_at?: string
          status?: string
          stopped_reason?: string | null
          trigger?: string
        }
        Relationships: []
      }
      discovery_settings: {
        Row: {
          cron_token: string
          id: boolean
          lock_until: string | null
          scheduled_enabled: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cron_token?: string
          id?: boolean
          lock_until?: string | null
          scheduled_enabled?: boolean
          updated_at?: string
        }
        Update: {
          cron_token?: string
          id?: boolean
          lock_until?: string | null
          scheduled_enabled?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      opportunities: {
        Row: {
          africa_score: number | null
          benefits: string | null
          category: Database["public"]["Enums"]["opportunity_category"]
          country: string | null
          created_at: string
          created_by: string | null
          deadline: string | null
          description: string
          discovered_at: string | null
          eligibility: string | null
          global_score: number | null
          id: string
          nigeria_score: number | null
          official_link: string | null
          organization: string
          published_at: string | null
          relevance_score: number | null
          remote_score: number | null
          reviewed_at: string | null
          reviewed_by: string | null
          source_id: string | null
          state: string | null
          status: Database["public"]["Enums"]["opportunity_status"]
          title: string
          updated_at: string
          verified_status: Database["public"]["Enums"]["verified_status"]
        }
        ComputedFields: never
        Insert: {
          africa_score?: number | null
          benefits?: string | null
          category: Database["public"]["Enums"]["opportunity_category"]
          country?: string | null
          created_at?: string
          created_by?: string | null
          deadline?: string | null
          description: string
          discovered_at?: string | null
          eligibility?: string | null
          global_score?: number | null
          id?: string
          nigeria_score?: number | null
          official_link?: string | null
          organization: string
          published_at?: string | null
          relevance_score?: number | null
          remote_score?: number | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_id?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["opportunity_status"]
          title: string
          updated_at?: string
          verified_status?: Database["public"]["Enums"]["verified_status"]
        }
        Update: {
          africa_score?: number | null
          benefits?: string | null
          category?: Database["public"]["Enums"]["opportunity_category"]
          country?: string | null
          created_at?: string
          created_by?: string | null
          deadline?: string | null
          description?: string
          discovered_at?: string | null
          eligibility?: string | null
          global_score?: number | null
          id?: string
          nigeria_score?: number | null
          official_link?: string | null
          organization?: string
          published_at?: string | null
          relevance_score?: number | null
          remote_score?: number | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_id?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["opportunity_status"]
          title?: string
          updated_at?: string
          verified_status?: Database["public"]["Enums"]["verified_status"]
        }
        Relationships: [
          {
            foreignKeyName: "opportunities_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "opportunity_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      opportunity_audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: string | null
          id: string
          opportunity_id: string | null
          opportunity_title: string | null
          source_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: string | null
          id?: string
          opportunity_id?: string | null
          opportunity_title?: string | null
          source_id?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: string | null
          id?: string
          opportunity_id?: string | null
          opportunity_title?: string | null
          source_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "opportunity_audit_logs_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "opportunity_audit_logs_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "opportunity_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      opportunity_sources: {
        Row: {
          active: boolean
          created_at: string
          created_by: string | null
          health: Database["public"]["Enums"]["source_health"]
          id: string
          last_checked_at: string | null
          last_error: string | null
          last_found_count: number
          last_success_at: string | null
          source_name: string
          source_type: Database["public"]["Enums"]["source_type"]
          source_url: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          health?: Database["public"]["Enums"]["source_health"]
          id?: string
          last_checked_at?: string | null
          last_error?: string | null
          last_found_count?: number
          last_success_at?: string | null
          source_name: string
          source_type: Database["public"]["Enums"]["source_type"]
          source_url: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          health?: Database["public"]["Enums"]["source_health"]
          id?: string
          last_checked_at?: string | null
          last_error?: string | null
          last_found_count?: number
          last_success_at?: string | null
          source_name?: string
          source_type?: Database["public"]["Enums"]["source_type"]
          source_url?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          career_field: string | null
          city: string | null
          country: string | null
          created_at: string
          education_level: string | null
          experience_level: string | null
          field_of_study: string | null
          full_name: string | null
          id: string
          onboarding_completed: boolean
          remote_preference: string | null
          state: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          career_field?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          education_level?: string | null
          experience_level?: string | null
          field_of_study?: string | null
          full_name?: string | null
          id: string
          onboarding_completed?: boolean
          remote_preference?: string | null
          state?: string | null
          updated_at?: string
        }
        Update: {
          career_field?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          education_level?: string | null
          experience_level?: string | null
          field_of_study?: string | null
          full_name?: string | null
          id?: string
          onboarding_completed?: boolean
          remote_preference?: string | null
          state?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      saved_opportunities: {
        Row: {
          created_at: string
          id: string
          opportunity_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          opportunity_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          opportunity_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_opportunities_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_opportunities_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      skills: {
        Row: {
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      universities: {
        Row: {
          city: string | null
          country_code: string
          created_at: string
          created_by: string | null
          id: string
          official_name: string
          official_website: string | null
          publication_status: string
          published_at: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          ror_id: string | null
          slug: string
          summary: string | null
          updated_at: string
          verification_status: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          country_code: string
          created_at?: string
          created_by?: string | null
          id?: string
          official_name: string
          official_website?: string | null
          publication_status?: string
          published_at?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          ror_id?: string | null
          slug: string
          summary?: string | null
          updated_at?: string
          verification_status?: string
        }
        Update: {
          city?: string | null
          country_code?: string
          created_at?: string
          created_by?: string | null
          id?: string
          official_name?: string
          official_website?: string | null
          publication_status?: string
          published_at?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          ror_id?: string | null
          slug?: string
          summary?: string | null
          updated_at?: string
          verification_status?: string
        }
        Relationships: []
      }
      university_aliases: {
        Row: {
          alias: string
          created_at: string
          id: string
          language_code: string | null
          script_code: string | null
          university_id: string
        }
        ComputedFields: never
        Insert: {
          alias: string
          created_at?: string
          id?: string
          language_code?: string | null
          script_code?: string | null
          university_id: string
        }
        Update: {
          alias?: string
          created_at?: string
          id?: string
          language_code?: string | null
          script_code?: string | null
          university_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "university_aliases_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      university_classifications: {
        Row: {
          classification_key: string
          created_at: string
          evidence_id: string
          id: string
          review_status: string
          university_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          classification_key: string
          created_at?: string
          evidence_id: string
          id?: string
          review_status?: string
          university_id: string
          updated_at?: string
        }
        Update: {
          classification_key?: string
          created_at?: string
          evidence_id?: string
          id?: string
          review_status?: string
          university_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "university_classifications_same_university_evidence"
            columns: ["evidence_id", "university_id"]
            isOneToOne: false
            referencedRelation: "university_evidence"
            referencedColumns: ["id", "university_id"]
          },
          {
            foreignKeyName: "university_classifications_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      university_evidence: {
        Row: {
          checked_at: string | null
          checked_by: string | null
          claim_type: string
          created_at: string
          id: string
          review_status: string
          source_title: string | null
          source_url: string
          university_id: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          checked_at?: string | null
          checked_by?: string | null
          claim_type: string
          created_at?: string
          id?: string
          review_status?: string
          source_title?: string | null
          source_url: string
          university_id: string
          visibility?: string
        }
        Update: {
          checked_at?: string | null
          checked_by?: string | null
          claim_type?: string
          created_at?: string
          id?: string
          review_status?: string
          source_title?: string | null
          source_url?: string
          university_id?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "university_evidence_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      university_review_events: {
        Row: {
          claim_type_at_review: string
          decision: string
          evidence_id: string
          id: string
          new_state: string
          previous_state: string
          review_reason: string
          reviewed_at: string
          reviewed_by: string
          source_url_at_review: string
          university_id: string
        }
        ComputedFields: never
        Insert: {
          claim_type_at_review: string
          decision: string
          evidence_id: string
          id?: string
          new_state: string
          previous_state: string
          review_reason: string
          reviewed_at?: string
          reviewed_by: string
          source_url_at_review: string
          university_id: string
        }
        Update: {
          claim_type_at_review?: string
          decision?: string
          evidence_id?: string
          id?: string
          new_state?: string
          previous_state?: string
          review_reason?: string
          reviewed_at?: string
          reviewed_by?: string
          source_url_at_review?: string
          university_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "university_review_events_evidence_id_fkey"
            columns: ["evidence_id"]
            isOneToOne: false
            referencedRelation: "university_evidence"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "university_review_events_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      user_interests: {
        Row: {
          created_at: string
          id: string
          interest: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          interest: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          interest?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_interests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_notifications: {
        Row: {
          created_at: string
          dismissed_at: string | null
          event_key: string
          id: string
          kind: string
          opportunity_id: string
          read_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dismissed_at?: string | null
          event_key: string
          id?: string
          kind: string
          opportunity_id: string
          read_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          dismissed_at?: string | null
          event_key?: string
          id?: string
          kind?: string
          opportunity_id?: string
          read_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_notifications_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_opportunity_preferences: {
        Row: {
          created_at: string
          id: string
          opportunity_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          opportunity_type: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          opportunity_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_opportunity_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_skills: {
        Row: {
          created_at: string
          id: string
          skill_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          skill_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          skill_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_skills_skill_id_fkey"
            columns: ["skill_id"]
            isOneToOne: false
            referencedRelation: "skills"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_skills_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      a18_insert_notifications_guarded: {
        Args: { _rows: Json }
        Returns: number
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      ick_a16_review_evidence: {
        Args: {
          p_decision: string
          p_evidence_id: string
          p_expected_state?: string
          p_reason: string
        }
        Returns: string
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      application_status:
        | "interested"
        | "applied"
        | "interview"
        | "accepted"
        | "rejected"
      opportunity_category: "scholarship" | "job" | "internship" | "grant"
      opportunity_status: "active" | "draft" | "expired" | "rejected"
      source_health: "unknown" | "healthy" | "partial" | "blocked" | "error"
      source_type:
        | "scholarship"
        | "grant"
        | "fellowship"
        | "career_page"
        | "internship"
      verified_status: "verified" | "pending_review"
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
      app_role: ["admin", "moderator", "user"],
      application_status: [
        "interested",
        "applied",
        "interview",
        "accepted",
        "rejected",
      ],
      opportunity_category: ["scholarship", "job", "internship", "grant"],
      opportunity_status: ["active", "draft", "expired", "rejected"],
      source_health: ["unknown", "healthy", "partial", "blocked", "error"],
      source_type: [
        "scholarship",
        "grant",
        "fellowship",
        "career_page",
        "internship",
      ],
      verified_status: ["verified", "pending_review"],
    },
  },
} as const
