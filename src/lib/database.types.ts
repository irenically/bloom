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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      appointment_events: {
        Row: {
          appointment_id: string
          created_at: string
          id: string
          new_data: Json | null
          previous_data: Json | null
          reason: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          appointment_id: string
          created_at?: string
          id?: string
          new_data?: Json | null
          previous_data?: Json | null
          reason?: string | null
          user_id: string
        }
        Update: {
          appointment_id?: string
          created_at?: string
          id?: string
          new_data?: Json | null
          previous_data?: Json | null
          reason?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointment_events_appointment_id_user_id_fkey"
            columns: ["appointment_id", "user_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      appointments: {
        Row: {
          actual_cost: number | null
          created_at: string
          estimated_cost: number | null
          follow_up_date: string | null
          id: string
          location_id: string | null
          location_name_snapshot: string | null
          notes: string | null
          outcome: string | null
          preparation: string | null
          scheduled_end: string | null
          scheduled_start: string | null
          service: string
          specialist_id: string | null
          specialist_name_snapshot: string | null
          status: string
          time_zone: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actual_cost?: number | null
          created_at?: string
          estimated_cost?: number | null
          follow_up_date?: string | null
          id?: string
          location_id?: string | null
          location_name_snapshot?: string | null
          notes?: string | null
          outcome?: string | null
          preparation?: string | null
          scheduled_end?: string | null
          scheduled_start?: string | null
          service: string
          specialist_id?: string | null
          specialist_name_snapshot?: string | null
          status?: string
          time_zone?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          actual_cost?: number | null
          created_at?: string
          estimated_cost?: number | null
          follow_up_date?: string | null
          id?: string
          location_id?: string | null
          location_name_snapshot?: string | null
          notes?: string | null
          outcome?: string | null
          preparation?: string | null
          scheduled_end?: string | null
          scheduled_start?: string | null
          service?: string
          specialist_id?: string | null
          specialist_name_snapshot?: string | null
          status?: string
          time_zone?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_location_id_user_id_fkey"
            columns: ["location_id", "user_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "appointments_specialist_id_user_id_fkey"
            columns: ["specialist_id", "user_id"]
            isOneToOne: false
            referencedRelation: "specialists"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      audit_events: {
        Row: {
          action: string
          actor_id: string | null
          actor_type: string
          changed_fields: string[]
          correlation_id: string | null
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          integration_source: string | null
          new_values: Json | null
          previous_values: Json | null
          reason: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          actor_type?: string
          changed_fields?: string[]
          correlation_id?: string | null
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          integration_source?: string | null
          new_values?: Json | null
          previous_values?: Json | null
          reason?: string | null
          user_id: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_type?: string
          changed_fields?: string[]
          correlation_id?: string | null
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          integration_source?: string | null
          new_values?: Json | null
          previous_values?: Json | null
          reason?: string | null
          user_id?: string
        }
        Relationships: []
      }
      budgets: {
        Row: {
          amount: number
          category_id: string | null
          created_at: string
          currency: string
          id: string
          month: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category_id?: string | null
          created_at?: string
          currency?: string
          id?: string
          month: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          category_id?: string | null
          created_at?: string
          currency?: string
          id?: string
          month?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "budgets_category_id_user_id_fkey"
            columns: ["category_id", "user_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      care_routine_steps: {
        Row: {
          created_at: string
          id: string
          instruction: string
          position: number
          product_id: string | null
          routine_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          instruction: string
          position: number
          product_id?: string | null
          routine_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          instruction?: string
          position?: number
          product_id?: string | null
          routine_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "care_routine_steps_product_id_user_id_fkey"
            columns: ["product_id", "user_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "care_routine_steps_routine_id_user_id_fkey"
            columns: ["routine_id", "user_id"]
            isOneToOne: false
            referencedRelation: "care_routines"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      care_routines: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          schedule: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          schedule?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          schedule?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      categories: {
        Row: {
          color: string | null
          created_at: string
          id: string
          name: string
          program_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          id?: string
          name: string
          program_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          color?: string | null
          created_at?: string
          id?: string
          name?: string
          program_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "categories_program_id_user_id_fkey"
            columns: ["program_id", "user_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      expenses: {
        Row: {
          amount: number
          appointment_id: string | null
          category_id: string | null
          created_at: string
          currency: string
          id: string
          kind: string
          notes: string | null
          payment_date: string | null
          recurring: boolean
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          appointment_id?: string | null
          category_id?: string | null
          created_at?: string
          currency?: string
          id?: string
          kind?: string
          notes?: string | null
          payment_date?: string | null
          recurring?: boolean
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          appointment_id?: string | null
          category_id?: string | null
          created_at?: string
          currency?: string
          id?: string
          kind?: string
          notes?: string | null
          payment_date?: string | null
          recurring?: boolean
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "expenses_appointment_id_user_id_fkey"
            columns: ["appointment_id", "user_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "expenses_category_id_user_id_fkey"
            columns: ["category_id", "user_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      goal_revisions: {
        Row: {
          created_at: string
          goal_id: string
          id: string
          new_data: NonNullable<Json>
          previous_data: NonNullable<Json>
          reason: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          goal_id: string
          id?: string
          new_data: NonNullable<Json>
          previous_data: NonNullable<Json>
          reason?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          goal_id?: string
          id?: string
          new_data?: NonNullable<Json>
          previous_data?: NonNullable<Json>
          reason?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "goal_revisions_goal_id_user_id_fkey"
            columns: ["goal_id", "user_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      goals: {
        Row: {
          category_id: string | null
          created_at: string
          description: string | null
          id: string
          manual_progress: number | null
          motivation: string | null
          notes: string | null
          parent_goal_id: string | null
          priority: number
          program_id: string | null
          progress_strategy: string
          review_frequency: string | null
          start_date: string | null
          status: string
          target_date: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          manual_progress?: number | null
          motivation?: string | null
          notes?: string | null
          parent_goal_id?: string | null
          priority?: number
          program_id?: string | null
          progress_strategy?: string
          review_frequency?: string | null
          start_date?: string | null
          status?: string
          target_date?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          manual_progress?: number | null
          motivation?: string | null
          notes?: string | null
          parent_goal_id?: string | null
          priority?: number
          program_id?: string | null
          progress_strategy?: string
          review_frequency?: string | null
          start_date?: string | null
          status?: string
          target_date?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "goals_category_id_user_id_fkey"
            columns: ["category_id", "user_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "goals_parent_goal_id_user_id_fkey"
            columns: ["parent_goal_id", "user_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "goals_program_id_user_id_fkey"
            columns: ["program_id", "user_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      habit_logs: {
        Row: {
          created_at: string
          habit_id: string
          id: string
          logged_on: string
          notes: string | null
          quantity: number | null
          reason: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          habit_id: string
          id?: string
          logged_on: string
          notes?: string | null
          quantity?: number | null
          reason?: string | null
          status: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          habit_id?: string
          id?: string
          logged_on?: string
          notes?: string | null
          quantity?: number | null
          reason?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "habit_logs_habit_id_user_id_fkey"
            columns: ["habit_id", "user_id"]
            isOneToOne: false
            referencedRelation: "habits"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      habits: {
        Row: {
          category_id: string | null
          created_at: string
          description: string | null
          end_date: string | null
          goal_id: string | null
          id: string
          interval_days: number | null
          quantity_target: number | null
          recurrence: string
          start_date: string
          status: string
          title: string
          unit: string | null
          updated_at: string
          user_id: string
          weekdays: number[]
          weekly_target: number | null
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          goal_id?: string | null
          id?: string
          interval_days?: number | null
          quantity_target?: number | null
          recurrence?: string
          start_date?: string
          status?: string
          title: string
          unit?: string | null
          updated_at?: string
          user_id: string
          weekdays?: number[]
          weekly_target?: number | null
        }
        Update: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          goal_id?: string | null
          id?: string
          interval_days?: number | null
          quantity_target?: number | null
          recurrence?: string
          start_date?: string
          status?: string
          title?: string
          unit?: string | null
          updated_at?: string
          user_id?: string
          weekdays?: number[]
          weekly_target?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "habits_category_id_user_id_fkey"
            columns: ["category_id", "user_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "habits_goal_id_user_id_fkey"
            columns: ["goal_id", "user_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      integration_clients: {
        Row: {
          created_at: string
          enabled: boolean
          id: string
          name: string
          updated_at: string
          user_id: string
          verified_actor: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          id?: string
          name: string
          updated_at?: string
          user_id: string
          verified_actor?: string | null
        }
        Update: {
          created_at?: string
          enabled?: boolean
          id?: string
          name?: string
          updated_at?: string
          user_id?: string
          verified_actor?: string | null
        }
        Relationships: []
      }
      locations: {
        Row: {
          address: string | null
          booking_url: string | null
          city: string | null
          country: string | null
          created_at: string
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
          type: string | null
          updated_at: string
          user_id: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          booking_url?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          type?: string | null
          updated_at?: string
          user_id: string
          website?: string | null
        }
        Update: {
          address?: string | null
          booking_url?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          type?: string | null
          updated_at?: string
          user_id?: string
          website?: string | null
        }
        Relationships: []
      }
      metric_definitions: {
        Row: {
          created_at: string
          id: string
          kind: string
          name: string
          target_value: number | null
          unit: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind?: string
          name: string
          target_value?: number | null
          unit: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          name?: string
          target_value?: number | null
          unit?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      metric_entries: {
        Row: {
          created_at: string
          id: string
          measured_on: string
          metric_id: string
          notes: string | null
          source: string | null
          unit: string
          updated_at: string
          user_id: string
          value: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          measured_on: string
          metric_id: string
          notes?: string | null
          source?: string | null
          unit: string
          updated_at?: string
          user_id: string
          value: number
        }
        Update: {
          created_at?: string
          id?: string
          measured_on?: string
          metric_id?: string
          notes?: string | null
          source?: string | null
          unit?: string
          updated_at?: string
          user_id?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "metric_entries_metric_id_user_id_fkey"
            columns: ["metric_id", "user_id"]
            isOneToOne: false
            referencedRelation: "metric_definitions"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      milestones: {
        Row: {
          completed_at: string | null
          created_at: string
          due_date: string | null
          goal_id: string
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          due_date?: string | null
          goal_id: string
          id?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          due_date?: string | null
          goal_id?: string
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "milestones_goal_id_user_id_fkey"
            columns: ["goal_id", "user_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      notification_events: {
        Row: {
          created_at: string
          delivered_at: string | null
          id: string
          rule_id: string
          scheduled_for: string
          snoozed_until: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivered_at?: string | null
          id?: string
          rule_id: string
          scheduled_for: string
          snoozed_until?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          delivered_at?: string | null
          id?: string
          rule_id?: string
          scheduled_for?: string
          snoozed_until?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_events_rule_id_user_id_fkey"
            columns: ["rule_id", "user_id"]
            isOneToOne: false
            referencedRelation: "reminder_rules"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      plan_adjustment_suggestions: {
        Row: {
          created_at: string
          entity_id: string | null
          entity_type: string | null
          id: string
          proposed_change: string
          reason: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          proposed_change: string
          reason: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          proposed_change?: string
          reason?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          brand: string | null
          category: string | null
          created_at: string
          expires_on: string | null
          id: string
          name: string
          notes: string | null
          opened_on: string | null
          price: number | null
          purchase_date: string | null
          rating: number | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brand?: string | null
          category?: string | null
          created_at?: string
          expires_on?: string | null
          id?: string
          name: string
          notes?: string | null
          opened_on?: string | null
          price?: number | null
          purchase_date?: string | null
          rating?: number | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          brand?: string | null
          category?: string | null
          created_at?: string
          expires_on?: string | null
          id?: string
          name?: string
          notes?: string | null
          opened_on?: string | null
          price?: number | null
          purchase_date?: string | null
          rating?: number | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      programs: {
        Row: {
          created_at: string
          description: string | null
          id: string
          start_date: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          start_date?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          start_date?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      progress_photos: {
        Row: {
          created_at: string
          id: string
          label: string | null
          notes: string | null
          storage_path: string
          taken_on: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          label?: string | null
          notes?: string | null
          storage_path: string
          taken_on: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          label?: string | null
          notes?: string | null
          storage_path?: string
          taken_on?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      recommendations: {
        Row: {
          created_at: string
          id: string
          text: string
          updated_at: string
          user_id: string
          visit_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          text: string
          updated_at?: string
          user_id: string
          visit_id: string
        }
        Update: {
          created_at?: string
          id?: string
          text?: string
          updated_at?: string
          user_id?: string
          visit_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recommendations_visit_id_user_id_fkey"
            columns: ["visit_id", "user_id"]
            isOneToOne: false
            referencedRelation: "visit_records"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      reminder_rules: {
        Row: {
          created_at: string
          enabled: boolean
          id: string
          kind: string
          local_time: string | null
          quiet_end: string | null
          quiet_start: string | null
          time_zone: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          id?: string
          kind: string
          local_time?: string | null
          quiet_end?: string | null
          quiet_start?: string | null
          time_zone?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          id?: string
          kind?: string
          local_time?: string | null
          quiet_end?: string | null
          quiet_start?: string | null
          time_zone?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          author_type: string
          created_at: string
          feedback: string | null
          id: string
          period: string
          period_end: string | null
          period_start: string | null
          summary: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          author_type?: string
          created_at?: string
          feedback?: string | null
          id?: string
          period: string
          period_end?: string | null
          period_start?: string | null
          summary: string
          updated_at?: string
          user_id: string
        }
        Update: {
          author_type?: string
          created_at?: string
          feedback?: string | null
          id?: string
          period?: string
          period_end?: string | null
          period_start?: string | null
          summary?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      specialist_locations: {
        Row: {
          active: boolean
          created_at: string
          id: string
          location_id: string
          specialist_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          location_id: string
          specialist_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          location_id?: string
          specialist_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "specialist_locations_location_id_user_id_fkey"
            columns: ["location_id", "user_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "specialist_locations_specialist_id_user_id_fkey"
            columns: ["specialist_id", "user_id"]
            isOneToOne: false
            referencedRelation: "specialists"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      specialists: {
        Row: {
          archived_at: string | null
          booking_url: string | null
          created_at: string
          email: string | null
          favorite: boolean
          full_name: string
          id: string
          notes: string | null
          phone: string | null
          profession: string | null
          rating: number | null
          specialization: string | null
          updated_at: string
          user_id: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          booking_url?: string | null
          created_at?: string
          email?: string | null
          favorite?: boolean
          full_name: string
          id?: string
          notes?: string | null
          phone?: string | null
          profession?: string | null
          rating?: number | null
          specialization?: string | null
          updated_at?: string
          user_id: string
          website?: string | null
        }
        Update: {
          archived_at?: string | null
          booking_url?: string | null
          created_at?: string
          email?: string | null
          favorite?: boolean
          full_name?: string
          id?: string
          notes?: string | null
          phone?: string | null
          profession?: string | null
          rating?: number | null
          specialization?: string | null
          updated_at?: string
          user_id?: string
          website?: string | null
        }
        Relationships: []
      }
      task_dependencies: {
        Row: {
          created_at: string
          depends_on_id: string
          id: string
          task_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          depends_on_id: string
          id?: string
          task_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          depends_on_id?: string
          id?: string
          task_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_dependencies_depends_on_id_user_id_fkey"
            columns: ["depends_on_id", "user_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "task_dependencies_task_id_user_id_fkey"
            columns: ["task_id", "user_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      task_events: {
        Row: {
          created_at: string
          id: string
          new_data: Json | null
          previous_data: Json | null
          reason: string | null
          task_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          new_data?: Json | null
          previous_data?: Json | null
          reason?: string | null
          task_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          new_data?: Json | null
          previous_data?: Json | null
          reason?: string | null
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_events_task_id_user_id_fkey"
            columns: ["task_id", "user_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      tasks: {
        Row: {
          appointment_id: string | null
          category_id: string | null
          completed_at: string | null
          created_at: string
          description: string | null
          due_date: string | null
          estimated_minutes: number | null
          goal_id: string | null
          id: string
          notes: string | null
          planned_date: string | null
          priority: number
          program_id: string | null
          recurrence: string | null
          reschedule_reason: string | null
          skip_reason: string | null
          specialist_id: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          appointment_id?: string | null
          category_id?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          estimated_minutes?: number | null
          goal_id?: string | null
          id?: string
          notes?: string | null
          planned_date?: string | null
          priority?: number
          program_id?: string | null
          recurrence?: string | null
          reschedule_reason?: string | null
          skip_reason?: string | null
          specialist_id?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          appointment_id?: string | null
          category_id?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          estimated_minutes?: number | null
          goal_id?: string | null
          id?: string
          notes?: string | null
          planned_date?: string | null
          priority?: number
          program_id?: string | null
          recurrence?: string | null
          reschedule_reason?: string | null
          skip_reason?: string | null
          specialist_id?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_appointment_id_user_id_fkey"
            columns: ["appointment_id", "user_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "tasks_category_id_user_id_fkey"
            columns: ["category_id", "user_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "tasks_goal_id_user_id_fkey"
            columns: ["goal_id", "user_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "tasks_program_id_user_id_fkey"
            columns: ["program_id", "user_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "tasks_specialist_id_user_id_fkey"
            columns: ["specialist_id", "user_id"]
            isOneToOne: false
            referencedRelation: "specialists"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      user_preferences: {
        Row: {
          created_at: string
          currency: string
          id: string
          locale: string
          measurement_unit: string
          time_zone: string
          updated_at: string
          user_id: string
          week_start: number
          weight_unit: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          id?: string
          locale?: string
          measurement_unit?: string
          time_zone?: string
          updated_at?: string
          user_id: string
          week_start?: number
          weight_unit?: string
        }
        Update: {
          created_at?: string
          currency?: string
          id?: string
          locale?: string
          measurement_unit?: string
          time_zone?: string
          updated_at?: string
          user_id?: string
          week_start?: number
          weight_unit?: string
        }
        Relationships: []
      }
      visit_records: {
        Row: {
          appointment_id: string
          created_at: string
          id: string
          impressions: string | null
          next_visit_on: string | null
          outcome: string | null
          recommendations: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          appointment_id: string
          created_at?: string
          id?: string
          impressions?: string | null
          next_visit_on?: string | null
          outcome?: string | null
          recommendations?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          appointment_id?: string
          created_at?: string
          id?: string
          impressions?: string | null
          next_visit_on?: string | null
          outcome?: string | null
          recommendations?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "visit_records_appointment_id_user_id_fkey"
            columns: ["appointment_id", "user_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const

