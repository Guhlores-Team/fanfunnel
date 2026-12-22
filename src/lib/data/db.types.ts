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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      actor_request_cancellations: {
        Row: {
          actor_id: string
          created_at: string
          id: string
          kind: string
        }
        ComputedFields: never
        Insert: {
          actor_id: string
          created_at?: string
          id: string
          kind: string
        }
        Update: {
          actor_id?: string
          created_at?: string
          id?: string
          kind?: string
        }
        Relationships: [
          {
            foreignKeyName: "actor_request_cancellations_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_audit_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: NonNullable<Json>
          id: string
          target_id: string | null
          target_type: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          target_id?: string | null
          target_type?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          target_id?: string | null
          target_type?: string | null
        }
        Relationships: []
      }
      app_error_alerts: {
        Row: {
          errors: number
          id: string
          kind: string
          requeue: string[]
          sent_at: string
        }
        ComputedFields: never
        Insert: {
          errors?: number
          id?: string
          kind: string
          requeue?: string[]
          sent_at?: string
        }
        Update: {
          errors?: number
          id?: string
          kind?: string
          requeue?: string[]
          sent_at?: string
        }
        Relationships: []
      }
      app_errors: {
        Row: {
          alert_pending: boolean
          count: number
          environment: string
          fingerprint: string
          first_seen: string
          id: string
          last_seen: string
          message: string
          resolved: boolean
          resolved_at: string | null
          route: string | null
          source: string
          stack: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          alert_pending?: boolean
          count?: number
          environment: string
          fingerprint: string
          first_seen?: string
          id?: string
          last_seen?: string
          message: string
          resolved?: boolean
          resolved_at?: string | null
          route?: string | null
          source: string
          stack?: string | null
          user_agent?: string | null
        }
        Update: {
          alert_pending?: boolean
          count?: number
          environment?: string
          fingerprint?: string
          first_seen?: string
          id?: string
          last_seen?: string
          message?: string
          resolved?: boolean
          resolved_at?: string | null
          route?: string | null
          source?: string
          stack?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      autopilot_dismissals: {
        Row: {
          created_at: string
          creator_id: string
          dedupe_key: string
          snooze_until: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          creator_id: string
          dedupe_key: string
          snooze_until?: string | null
        }
        Update: {
          created_at?: string
          creator_id?: string
          dedupe_key?: string
          snooze_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "autopilot_dismissals_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      bingo_cards: {
        Row: {
          awarded_lines_mask: number
          cells: NonNullable<Json>
          completed_at: string | null
          created_at: string
          creator_id: string
          fan_id: string
          id: string
          marked_mask: number
          status: string
          version: number
          wheel_id: string
        }
        ComputedFields: never
        Insert: {
          awarded_lines_mask?: number
          cells: NonNullable<Json>
          completed_at?: string | null
          created_at?: string
          creator_id: string
          fan_id: string
          id?: string
          marked_mask?: number
          status?: string
          version?: number
          wheel_id: string
        }
        Update: {
          awarded_lines_mask?: number
          cells?: NonNullable<Json>
          completed_at?: string | null
          created_at?: string
          creator_id?: string
          fan_id?: string
          id?: string
          marked_mask?: number
          status?: string
          version?: number
          wheel_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bingo_cards_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bingo_cards_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bingo_cards_wheel_id_fkey"
            columns: ["wheel_id"]
            isOneToOne: false
            referencedRelation: "wheels"
            referencedColumns: ["id"]
          },
        ]
      }
      bingo_line_awards: {
        Row: {
          bonus_spin_id: string
          card_id: string
          created_at: string
          creator_id: string
          fan_id: string
          line_index: number
          primary_spin_id: string
          wheel_id: string
        }
        ComputedFields: never
        Insert: {
          bonus_spin_id: string
          card_id: string
          created_at?: string
          creator_id: string
          fan_id: string
          line_index: number
          primary_spin_id: string
          wheel_id: string
        }
        Update: {
          bonus_spin_id?: string
          card_id?: string
          created_at?: string
          creator_id?: string
          fan_id?: string
          line_index?: number
          primary_spin_id?: string
          wheel_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bingo_line_awards_bonus_spin_id_fkey"
            columns: ["bonus_spin_id"]
            isOneToOne: true
            referencedRelation: "spins"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bingo_line_awards_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "bingo_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bingo_line_awards_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bingo_line_awards_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bingo_line_awards_primary_spin_id_fkey"
            columns: ["primary_spin_id"]
            isOneToOne: false
            referencedRelation: "spins"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bingo_line_awards_wheel_id_fkey"
            columns: ["wheel_id"]
            isOneToOne: false
            referencedRelation: "wheels"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_packs: {
        Row: {
          amount_cents: number
          bonus_spins: number
          campaign_id: string | null
          chase_within: number
          created_at: string
          creator_id: string
          focus_multiplier: number
          focus_spins: number
          id: string
          label: string
          pack_kind: string
          sort_order: number
          spins: number
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number
          bonus_spins?: number
          campaign_id?: string | null
          chase_within?: number
          created_at?: string
          creator_id: string
          focus_multiplier?: number
          focus_spins?: number
          id?: string
          label: string
          pack_kind?: string
          sort_order?: number
          spins?: number
        }
        Update: {
          amount_cents?: number
          bonus_spins?: number
          campaign_id?: string | null
          chase_within?: number
          created_at?: string
          creator_id?: string
          focus_multiplier?: number
          focus_spins?: number
          id?: string
          label?: string
          pack_kind?: string
          sort_order?: number
          spins?: number
        }
        Relationships: [
          {
            foreignKeyName: "campaign_packs_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_packs_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      campaigns: {
        Row: {
          created_at: string
          creator_id: string
          id: string
          is_active: boolean
          name: string
          pinned_wheel_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          creator_id: string
          id?: string
          is_active?: boolean
          name: string
          pinned_wheel_id?: string | null
        }
        Update: {
          created_at?: string
          creator_id?: string
          id?: string
          is_active?: boolean
          name?: string
          pinned_wheel_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaigns_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaigns_pinned_wheel_id_fkey"
            columns: ["pinned_wheel_id"]
            isOneToOne: false
            referencedRelation: "wheels"
            referencedColumns: ["id"]
          },
        ]
      }
      chase_reservations: {
        Row: {
          code_id: string | null
          consumed_spin_id: string | null
          created_at: string
          creator_id: string
          ended_at: string | null
          focus_id: string
          id: string
          kind: string
          prize_id: string | null
          state: string
        }
        ComputedFields: never
        Insert: {
          code_id?: string | null
          consumed_spin_id?: string | null
          created_at?: string
          creator_id: string
          ended_at?: string | null
          focus_id: string
          id?: string
          kind: string
          prize_id?: string | null
          state?: string
        }
        Update: {
          code_id?: string | null
          consumed_spin_id?: string | null
          created_at?: string
          creator_id?: string
          ended_at?: string | null
          focus_id?: string
          id?: string
          kind?: string
          prize_id?: string | null
          state?: string
        }
        Relationships: [
          {
            foreignKeyName: "chase_reservations_code_id_fkey"
            columns: ["code_id"]
            isOneToOne: false
            referencedRelation: "prize_reward_codes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chase_reservations_consumed_spin_id_fkey"
            columns: ["consumed_spin_id"]
            isOneToOne: true
            referencedRelation: "spins"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chase_reservations_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chase_reservations_focus_id_fkey"
            columns: ["focus_id"]
            isOneToOne: true
            referencedRelation: "fan_focus"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chase_reservations_prize_id_fkey"
            columns: ["prize_id"]
            isOneToOne: false
            referencedRelation: "prizes"
            referencedColumns: ["id"]
          },
        ]
      }
      chase_stock_evidence: {
        Row: {
          created_at: string
          creator_id: string
          origin_transaction: string
          prize_id: string
          reservation_id: string
          units_taken: number
          witnessed_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          creator_id: string
          origin_transaction?: string
          prize_id: string
          reservation_id: string
          units_taken?: number
          witnessed_at?: string | null
        }
        Update: {
          created_at?: string
          creator_id?: string
          origin_transaction?: string
          prize_id?: string
          reservation_id?: string
          units_taken?: number
          witnessed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chase_stock_evidence_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chase_stock_evidence_prize_id_fkey"
            columns: ["prize_id"]
            isOneToOne: false
            referencedRelation: "prizes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chase_stock_evidence_reservation_id_fkey"
            columns: ["reservation_id"]
            isOneToOne: true
            referencedRelation: "chase_reservations"
            referencedColumns: ["id"]
          },
        ]
      }
      creator_actor_contexts: {
        Row: {
          aal: string
          actor_id: string
          created_at: string
          creator_id: string | null
          expires_at: string
          id: string
          permission: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          aal: string
          actor_id: string
          created_at?: string
          creator_id?: string | null
          expires_at: string
          id?: string
          permission: string
          session_id: string
        }
        Update: {
          aal?: string
          actor_id?: string
          created_at?: string
          creator_id?: string | null
          expires_at?: string
          id?: string
          permission?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "creator_actor_contexts_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "creator_actor_contexts_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      creator_applications: {
        Row: {
          audience_size: string | null
          created_at: string
          decided_at: string | null
          decision_reason: string | null
          display_name: string | null
          email: string | null
          id: string
          note: string | null
          profile_id: string
          socials: string | null
          status: Database["public"]["Enums"]["creator_approval"]
        }
        ComputedFields: never
        Insert: {
          audience_size?: string | null
          created_at?: string
          decided_at?: string | null
          decision_reason?: string | null
          display_name?: string | null
          email?: string | null
          id?: string
          note?: string | null
          profile_id: string
          socials?: string | null
          status?: Database["public"]["Enums"]["creator_approval"]
        }
        Update: {
          audience_size?: string | null
          created_at?: string
          decided_at?: string | null
          decision_reason?: string | null
          display_name?: string | null
          email?: string | null
          id?: string
          note?: string | null
          profile_id?: string
          socials?: string | null
          status?: Database["public"]["Enums"]["creator_approval"]
        }
        Relationships: [
          {
            foreignKeyName: "creator_applications_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      creator_media: {
        Row: {
          caption: string | null
          created_at: string
          creator_id: string
          height: number
          id: string
          path: string
          sfw_attested_at: string
          sort_order: number
          width: number
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          creator_id: string
          height: number
          id?: string
          path: string
          sfw_attested_at: string
          sort_order?: number
          width: number
        }
        Update: {
          caption?: string | null
          created_at?: string
          creator_id?: string
          height?: number
          id?: string
          path?: string
          sfw_attested_at?: string
          sort_order?: number
          width?: number
        }
        Relationships: [
          {
            foreignKeyName: "creator_media_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      creator_notices: {
        Row: {
          created_at: string
          creator_id: string
          details: NonNullable<Json>
          id: string
          kind: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          creator_id: string
          details?: NonNullable<Json>
          id?: string
          kind: string
        }
        Update: {
          created_at?: string
          creator_id?: string
          details?: NonNullable<Json>
          id?: string
          kind?: string
        }
        Relationships: [
          {
            foreignKeyName: "creator_notices_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      creator_reports: {
        Row: {
          created_at: string
          creator_id: string | null
          creator_snapshot: Json | null
          detail: string | null
          fan_id: string | null
          id: string
          reason: string
          resolution_note: string | null
          resolved_at: string | null
          resolved_by: string | null
          status: string
          token: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          creator_id?: string | null
          creator_snapshot?: Json | null
          detail?: string | null
          fan_id?: string | null
          id?: string
          reason: string
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          token?: string | null
        }
        Update: {
          created_at?: string
          creator_id?: string | null
          creator_snapshot?: Json | null
          detail?: string | null
          fan_id?: string | null
          id?: string
          reason?: string
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          token?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "creator_reports_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "creator_reports_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "creator_reports_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      creator_request_journal: {
        Row: {
          actor_id: string | null
          batch_id: string | null
          created_at: string
          creator_id: string
          error: string | null
          finished_at: string | null
          grant_id: string | null
          id: string
          kind: string
          request_hash: string | null
          state: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          batch_id?: string | null
          created_at?: string
          creator_id: string
          error?: string | null
          finished_at?: string | null
          grant_id?: string | null
          id: string
          kind: string
          request_hash?: string | null
          state: string
        }
        Update: {
          actor_id?: string | null
          batch_id?: string | null
          created_at?: string
          creator_id?: string
          error?: string | null
          finished_at?: string | null
          grant_id?: string | null
          id?: string
          kind?: string
          request_hash?: string | null
          state?: string
        }
        Relationships: [
          {
            foreignKeyName: "creator_request_journal_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "creator_request_journal_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "fan_import_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "creator_request_journal_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "creator_request_journal_grant_id_fkey"
            columns: ["grant_id"]
            isOneToOne: false
            referencedRelation: "grants"
            referencedColumns: ["id"]
          },
        ]
      }
      creator_storage_deletions: {
        Row: {
          action: string
          actor_id: string | null
          attempt_id: string
          attempts: number
          completed_at: string | null
          created_at: string
          id: string
          last_error: string | null
          lease_id: string | null
          lease_until: string | null
          link_hashes: NonNullable<Json>
          owner_id: string
          restore_allowed: boolean
          state: string
          updated_at: string
          was_active: boolean
          was_role: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          attempt_id?: string
          attempts?: number
          completed_at?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          lease_id?: string | null
          lease_until?: string | null
          link_hashes?: NonNullable<Json>
          owner_id: string
          restore_allowed?: boolean
          state: string
          updated_at?: string
          was_active: boolean
          was_role: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          attempt_id?: string
          attempts?: number
          completed_at?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          lease_id?: string | null
          lease_until?: string | null
          link_hashes?: NonNullable<Json>
          owner_id?: string
          restore_allowed?: boolean
          state?: string
          updated_at?: string
          was_active?: boolean
          was_role?: string
        }
        Relationships: []
      }
      creator_storage_dispatches: {
        Row: {
          attempt_id: string | null
          bucket: string | null
          created_at: string
          id: string
          kind: string
          object_id: string | null
          owner_id: string
          path: string | null
          settled_at: string | null
          state: string
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_id?: string | null
          bucket?: string | null
          created_at?: string
          id: string
          kind: string
          object_id?: string | null
          owner_id: string
          path?: string | null
          settled_at?: string | null
          state?: string
          worker_id?: string | null
        }
        Update: {
          attempt_id?: string | null
          bucket?: string | null
          created_at?: string
          id?: string
          kind?: string
          object_id?: string | null
          owner_id?: string
          path?: string | null
          settled_at?: string | null
          state?: string
          worker_id?: string | null
        }
        Relationships: []
      }
      creator_storage_objects: {
        Row: {
          attempts: number
          audit_actor: string | null
          bucket: string
          cleanup_kind: string
          created_at: string
          deletion_attempt: string | null
          expires_at: string
          id: string
          last_attempt_at: string | null
          last_error: string | null
          media_id: string | null
          next_attempt_at: string
          owner_id: string
          path: string
          published_at: string | null
          removed_at: string | null
          settled_at: string | null
          updated_at: string
          upload_registered: boolean
          upload_state: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          audit_actor?: string | null
          bucket: string
          cleanup_kind?: string
          created_at?: string
          deletion_attempt?: string | null
          expires_at?: string
          id?: string
          last_attempt_at?: string | null
          last_error?: string | null
          media_id?: string | null
          next_attempt_at?: string
          owner_id: string
          path: string
          published_at?: string | null
          removed_at?: string | null
          settled_at?: string | null
          updated_at?: string
          upload_registered?: boolean
          upload_state: string
        }
        Update: {
          attempts?: number
          audit_actor?: string | null
          bucket?: string
          cleanup_kind?: string
          created_at?: string
          deletion_attempt?: string | null
          expires_at?: string
          id?: string
          last_attempt_at?: string | null
          last_error?: string | null
          media_id?: string | null
          next_attempt_at?: string
          owner_id?: string
          path?: string
          published_at?: string | null
          removed_at?: string | null
          settled_at?: string | null
          updated_at?: string
          upload_registered?: boolean
          upload_state?: string
        }
        Relationships: []
      }
      dm_templates: {
        Row: {
          body: string
          created_at: string
          creator_id: string
          id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          creator_id: string
          id?: string
          title: string
        }
        Update: {
          body?: string
          created_at?: string
          creator_id?: string
          id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "dm_templates_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      fan_checkins: {
        Row: {
          created_at: string
          creator_id: string
          day: string
          fan_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          creator_id: string
          day: string
          fan_id: string
        }
        Update: {
          created_at?: string
          creator_id?: string
          day?: string
          fan_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fan_checkins_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fan_checkins_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
        ]
      }
      fan_consent_evidence: {
        Row: {
          ack_count: number
          acked_at: string
          creator_id: string
          fan_id: string
          ip_hash: string | null
          terms_version: string
          ua_hash: string | null
        }
        ComputedFields: never
        Insert: {
          ack_count?: number
          acked_at?: string
          creator_id: string
          fan_id: string
          ip_hash?: string | null
          terms_version: string
          ua_hash?: string | null
        }
        Update: {
          ack_count?: number
          acked_at?: string
          creator_id?: string
          fan_id?: string
          ip_hash?: string | null
          terms_version?: string
          ua_hash?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fan_consent_evidence_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fan_consent_evidence_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: true
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
        ]
      }
      fan_focus: {
        Row: {
          chase_counter: number
          created_at: string
          creator_id: string
          ended_at: string | null
          fan_id: string
          fan_pass_id: string | null
          grant_id: string | null
          id: string
          kind: string
          multiplier: number
          prize_id: string | null
          prize_label: string
          spins_left: number
          status: string
          total_spins: number
          version: number
          wheel_id: string | null
        }
        ComputedFields: never
        Insert: {
          chase_counter?: number
          created_at?: string
          creator_id: string
          ended_at?: string | null
          fan_id: string
          fan_pass_id?: string | null
          grant_id?: string | null
          id?: string
          kind: string
          multiplier: number
          prize_id?: string | null
          prize_label: string
          spins_left: number
          status?: string
          total_spins: number
          version?: number
          wheel_id?: string | null
        }
        Update: {
          chase_counter?: number
          created_at?: string
          creator_id?: string
          ended_at?: string | null
          fan_id?: string
          fan_pass_id?: string | null
          grant_id?: string | null
          id?: string
          kind?: string
          multiplier?: number
          prize_id?: string | null
          prize_label?: string
          spins_left?: number
          status?: string
          total_spins?: number
          version?: number
          wheel_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fan_focus_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fan_focus_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fan_focus_fan_pass_id_fkey"
            columns: ["fan_pass_id"]
            isOneToOne: false
            referencedRelation: "fan_passes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fan_focus_grant_id_fkey"
            columns: ["grant_id"]
            isOneToOne: false
            referencedRelation: "grants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fan_focus_prize_id_fkey"
            columns: ["prize_id"]
            isOneToOne: false
            referencedRelation: "prizes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fan_focus_wheel_id_fkey"
            columns: ["wheel_id"]
            isOneToOne: false
            referencedRelation: "wheels"
            referencedColumns: ["id"]
          },
        ]
      }
      fan_import_batches: {
        Row: {
          created_at: string
          creator_id: string
          id: string
          request_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          creator_id: string
          id: string
          request_hash: string
        }
        Update: {
          created_at?: string
          creator_id?: string
          id?: string
          request_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "fan_import_batches_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      fan_import_items: {
        Row: {
          batch_id: string
          created_at: string
          creator_id: string
          error: string | null
          grant_id: string | null
          ordinal: number
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          created_at?: string
          creator_id: string
          error?: string | null
          grant_id?: string | null
          ordinal: number
        }
        Update: {
          batch_id?: string
          created_at?: string
          creator_id?: string
          error?: string | null
          grant_id?: string | null
          ordinal?: number
        }
        Relationships: [
          {
            foreignKeyName: "fan_import_items_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "fan_import_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fan_import_items_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fan_import_items_grant_id_fkey"
            columns: ["grant_id"]
            isOneToOne: true
            referencedRelation: "grants"
            referencedColumns: ["id"]
          },
        ]
      }
      fan_outreach: {
        Row: {
          contacted_at: string | null
          created_at: string
          creator_id: string
          fan_id: string
          id: string
          kind: string
          snoozed_until: string | null
          template_id: string | null
        }
        ComputedFields: never
        Insert: {
          contacted_at?: string | null
          created_at?: string
          creator_id: string
          fan_id: string
          id?: string
          kind?: string
          snoozed_until?: string | null
          template_id?: string | null
        }
        Update: {
          contacted_at?: string | null
          created_at?: string
          creator_id?: string
          fan_id?: string
          id?: string
          kind?: string
          snoozed_until?: string | null
          template_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fan_outreach_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fan_outreach_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fan_outreach_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "dm_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      fan_passes: {
        Row: {
          campaign_id: string | null
          created_at: string
          creator_id: string
          expires_at: string | null
          fan_id: string
          id: string
          is_active: boolean
          last_spin_at: string | null
          next_server_seed: string | null
          next_server_seed_hash: string | null
          next_spin_nonce: number
          pinned_wheel_id: string | null
          self_excluded_at: string | null
          spins_granted_total: number
          spins_remaining: number
          token: string
          wheel_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id?: string | null
          created_at?: string
          creator_id: string
          expires_at?: string | null
          fan_id: string
          id?: string
          is_active?: boolean
          last_spin_at?: string | null
          next_server_seed?: string | null
          next_server_seed_hash?: string | null
          next_spin_nonce?: number
          pinned_wheel_id?: string | null
          self_excluded_at?: string | null
          spins_granted_total?: number
          spins_remaining?: number
          token: string
          wheel_id: string
        }
        Update: {
          campaign_id?: string | null
          created_at?: string
          creator_id?: string
          expires_at?: string | null
          fan_id?: string
          id?: string
          is_active?: boolean
          last_spin_at?: string | null
          next_server_seed?: string | null
          next_server_seed_hash?: string | null
          next_spin_nonce?: number
          pinned_wheel_id?: string | null
          self_excluded_at?: string | null
          spins_granted_total?: number
          spins_remaining?: number
          token?: string
          wheel_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fan_passes_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fan_passes_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fan_passes_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fan_passes_pinned_wheel_id_fkey"
            columns: ["pinned_wheel_id"]
            isOneToOne: false
            referencedRelation: "wheels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fan_passes_wheel_id_fkey"
            columns: ["wheel_id"]
            isOneToOne: false
            referencedRelation: "wheels"
            referencedColumns: ["id"]
          },
        ]
      }
      fan_play_reminders: {
        Row: {
          daily: number
          fan_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          daily: number
          fan_id: string
          updated_at?: string
        }
        Update: {
          daily?: number
          fan_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fan_play_reminders_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: true
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
        ]
      }
      fans: {
        Row: {
          acked_at: string | null
          acked_terms_version: string | null
          blocked_at: string | null
          break_until: string | null
          chat_muted_at: string | null
          created_at: string
          creator_id: string
          display_name: string | null
          handle: string | null
          id: string
          last_spin_at: string | null
          leaderboard_opt_in: boolean
          notes: string | null
          pity_counter: number
          referral_code: string | null
          referral_credited: boolean
          referred_by_fan_id: string | null
          rl_count: number
          rl_window_start: string | null
          spins_granted_total: number
          spins_remaining: number
          tags: string[]
        }
        ComputedFields: never
        Insert: {
          acked_at?: string | null
          acked_terms_version?: string | null
          blocked_at?: string | null
          break_until?: string | null
          chat_muted_at?: string | null
          created_at?: string
          creator_id: string
          display_name?: string | null
          handle?: string | null
          id?: string
          last_spin_at?: string | null
          leaderboard_opt_in?: boolean
          notes?: string | null
          pity_counter?: number
          referral_code?: string | null
          referral_credited?: boolean
          referred_by_fan_id?: string | null
          rl_count?: number
          rl_window_start?: string | null
          spins_granted_total?: number
          spins_remaining?: number
          tags?: string[]
        }
        Update: {
          acked_at?: string | null
          acked_terms_version?: string | null
          blocked_at?: string | null
          break_until?: string | null
          chat_muted_at?: string | null
          created_at?: string
          creator_id?: string
          display_name?: string | null
          handle?: string | null
          id?: string
          last_spin_at?: string | null
          leaderboard_opt_in?: boolean
          notes?: string | null
          pity_counter?: number
          referral_code?: string | null
          referral_credited?: boolean
          referred_by_fan_id?: string | null
          rl_count?: number
          rl_window_start?: string | null
          spins_granted_total?: number
          spins_remaining?: number
          tags?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "fans_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fans_referred_by_fan_id_fkey"
            columns: ["referred_by_fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
        ]
      }
      focus_creator_config: {
        Row: {
          chase_enabled: boolean
          creator_id: string
          focus_enabled: boolean
        }
        ComputedFields: never
        Insert: {
          chase_enabled?: boolean
          creator_id: string
          focus_enabled?: boolean
        }
        Update: {
          chase_enabled?: boolean
          creator_id?: string
          focus_enabled?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "focus_creator_config_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      grants: {
        Row: {
          amount_cents: number
          bonus_spins: number
          campaign_id: string | null
          created_at: string
          creator_id: string
          fan_id: string
          fan_pass_id: string | null
          id: string
          request_hash: string | null
          spins: number
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number
          bonus_spins?: number
          campaign_id?: string | null
          created_at?: string
          creator_id: string
          fan_id: string
          fan_pass_id?: string | null
          id?: string
          request_hash?: string | null
          spins?: number
        }
        Update: {
          amount_cents?: number
          bonus_spins?: number
          campaign_id?: string | null
          created_at?: string
          creator_id?: string
          fan_id?: string
          fan_pass_id?: string | null
          id?: string
          request_hash?: string | null
          spins?: number
        }
        Relationships: [
          {
            foreignKeyName: "grants_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grants_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grants_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grants_fan_pass_id_fkey"
            columns: ["fan_pass_id"]
            isOneToOne: false
            referencedRelation: "fan_passes"
            referencedColumns: ["id"]
          },
        ]
      }
      happy_hours: {
        Row: {
          created_at: string
          creator_id: string
          ends_at: string
          id: string
          multiplier: number
          starts_at: string
          wheel_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          creator_id: string
          ends_at: string
          id?: string
          multiplier?: number
          starts_at: string
          wheel_id: string
        }
        Update: {
          created_at?: string
          creator_id?: string
          ends_at?: string
          id?: string
          multiplier?: number
          starts_at?: string
          wheel_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "happy_hours_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "happy_hours_wheel_id_fkey"
            columns: ["wheel_id"]
            isOneToOne: false
            referencedRelation: "wheels"
            referencedColumns: ["id"]
          },
        ]
      }
      legal_terms_notice: {
        Row: {
          announced_at: string | null
          announced_by: string | null
          effective_at: string | null
          singleton: boolean
          upcoming_version: string | null
        }
        ComputedFields: never
        Insert: {
          announced_at?: string | null
          announced_by?: string | null
          effective_at?: string | null
          singleton?: boolean
          upcoming_version?: string | null
        }
        Update: {
          announced_at?: string | null
          announced_by?: string | null
          effective_at?: string | null
          singleton?: boolean
          upcoming_version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "legal_terms_notice_announced_by_fkey"
            columns: ["announced_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      link_tombstones: {
        Row: {
          created_at: string
          reason: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          reason: string
          token_hash: string
        }
        Update: {
          created_at?: string
          reason?: string
          token_hash?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          actor_id: string | null
          body: string
          created_at: string
          creator_id: string
          fan_id: string
          id: string
          read_at: string | null
          sender: Database["public"]["Enums"]["message_sender"]
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          body: string
          created_at?: string
          creator_id: string
          fan_id: string
          id?: string
          read_at?: string | null
          sender: Database["public"]["Enums"]["message_sender"]
        }
        Update: {
          actor_id?: string | null
          body?: string
          created_at?: string
          creator_id?: string
          fan_id?: string
          id?: string
          read_at?: string | null
          sender?: Database["public"]["Enums"]["message_sender"]
        }
        Relationships: [
          {
            foreignKeyName: "messages_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
        ]
      }
      org_briefs: {
        Row: {
          name: string
          org_id: string
          owner_active: boolean
        }
        ComputedFields: never
        Insert: {
          name: string
          org_id: string
          owner_active?: boolean
        }
        Update: {
          name?: string
          org_id?: string
          owner_active?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "org_briefs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "orgs"
            referencedColumns: ["id"]
          },
        ]
      }
      org_invites: {
        Row: {
          created_at: string
          email: string
          expires_at: string
          id: string
          org_id: string
          role: Database["public"]["Enums"]["org_role"] | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          org_id: string
          role?: Database["public"]["Enums"]["org_role"] | null
          status?: string
        }
        Update: {
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          org_id?: string
          role?: Database["public"]["Enums"]["org_role"] | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_invites_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "orgs"
            referencedColumns: ["id"]
          },
        ]
      }
      org_member_creators: {
        Row: {
          creator_id: string
          member_id: string
        }
        ComputedFields: never
        Insert: {
          creator_id: string
          member_id: string
        }
        Update: {
          creator_id?: string
          member_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_member_creators_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_member_creators_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "org_members"
            referencedColumns: ["id"]
          },
        ]
      }
      org_members: {
        Row: {
          created_at: string
          id: string
          org_id: string
          profile_id: string
          role: Database["public"]["Enums"]["org_role"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          org_id: string
          profile_id: string
          role?: Database["public"]["Enums"]["org_role"]
        }
        Update: {
          created_at?: string
          id?: string
          org_id?: string
          profile_id?: string
          role?: Database["public"]["Enums"]["org_role"]
        }
        Relationships: [
          {
            foreignKeyName: "org_members_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "orgs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_members_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      orgs: {
        Row: {
          billing_model: string
          created_at: string
          id: string
          name: string
          owner_active: boolean
          owner_id: string
        }
        ComputedFields: never
        Insert: {
          billing_model?: string
          created_at?: string
          id?: string
          name: string
          owner_active?: boolean
          owner_id: string
        }
        Update: {
          billing_model?: string
          created_at?: string
          id?: string
          name?: string
          owner_active?: boolean
          owner_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "orgs_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      prize_reward_codes: {
        Row: {
          assigned_at: string | null
          cipher: string | null
          created_at: string
          creator_id: string
          erased_at: string | null
          fingerprint: string
          hint: string | null
          id: string
          iv: string | null
          key_version: number
          prize_id: string
          reserved_focus_id: string | null
          spin_id: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string | null
          cipher?: string | null
          created_at?: string
          creator_id: string
          erased_at?: string | null
          fingerprint: string
          hint?: string | null
          id?: string
          iv?: string | null
          key_version?: number
          prize_id: string
          reserved_focus_id?: string | null
          spin_id?: string | null
        }
        Update: {
          assigned_at?: string | null
          cipher?: string | null
          created_at?: string
          creator_id?: string
          erased_at?: string | null
          fingerprint?: string
          hint?: string | null
          id?: string
          iv?: string | null
          key_version?: number
          prize_id?: string
          reserved_focus_id?: string | null
          spin_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "prize_reward_codes_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prize_reward_codes_prize_id_fkey"
            columns: ["prize_id"]
            isOneToOne: false
            referencedRelation: "prizes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prize_reward_codes_reserved_focus_id_fkey"
            columns: ["reserved_focus_id"]
            isOneToOne: false
            referencedRelation: "fan_focus"
            referencedColumns: ["id"]
          },
        ]
      }
      prize_rewards: {
        Row: {
          cipher: string
          creator_id: string
          iv: string
          key_version: number
          kind: string
          prize_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cipher: string
          creator_id: string
          iv: string
          key_version?: number
          kind: string
          prize_id: string
          updated_at?: string
        }
        Update: {
          cipher?: string
          creator_id?: string
          iv?: string
          key_version?: number
          kind?: string
          prize_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "prize_rewards_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prize_rewards_prize_id_fkey"
            columns: ["prize_id"]
            isOneToOne: true
            referencedRelation: "prizes"
            referencedColumns: ["id"]
          },
        ]
      }
      prize_templates: {
        Row: {
          color: string | null
          created_at: string
          creator_id: string
          description: string | null
          emoji: string | null
          id: string
          label: string
          rarity: Database["public"]["Enums"]["prize_rarity"]
          weight: number
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          creator_id: string
          description?: string | null
          emoji?: string | null
          id?: string
          label: string
          rarity?: Database["public"]["Enums"]["prize_rarity"]
          weight?: number
        }
        Update: {
          color?: string | null
          created_at?: string
          creator_id?: string
          description?: string | null
          emoji?: string | null
          id?: string
          label?: string
          rarity?: Database["public"]["Enums"]["prize_rarity"]
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "prize_templates_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      prizes: {
        Row: {
          boostable: boolean
          color: string | null
          cost_cents: number | null
          created_at: string
          delivery: string
          description: string | null
          emoji: string | null
          id: string
          image_url: string | null
          label: string
          rarity: Database["public"]["Enums"]["prize_rarity"]
          sort_order: number
          stock: number | null
          weight: number
          wheel_id: string
        }
        ComputedFields: never
        Insert: {
          boostable?: boolean
          color?: string | null
          cost_cents?: number | null
          created_at?: string
          delivery?: string
          description?: string | null
          emoji?: string | null
          id?: string
          image_url?: string | null
          label: string
          rarity?: Database["public"]["Enums"]["prize_rarity"]
          sort_order?: number
          stock?: number | null
          weight?: number
          wheel_id: string
        }
        Update: {
          boostable?: boolean
          color?: string | null
          cost_cents?: number | null
          created_at?: string
          delivery?: string
          description?: string | null
          emoji?: string | null
          id?: string
          image_url?: string | null
          label?: string
          rarity?: Database["public"]["Enums"]["prize_rarity"]
          sort_order?: number
          stock?: number | null
          weight?: number
          wheel_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prizes_wheel_id_fkey"
            columns: ["wheel_id"]
            isOneToOne: false
            referencedRelation: "wheels"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          approval_status: Database["public"]["Enums"]["creator_approval"]
          avatar_url: string | null
          chat_intro: string | null
          chat_outro: string | null
          created_at: string
          creator_note: string | null
          delivery_days: number | null
          display_name: string | null
          email: string | null
          features: NonNullable<Json>
          id: string
          is_active: boolean
          leaderboard_enabled: boolean
          notifications_seen_at: string | null
          notify_low_balance: boolean
          notify_messages: boolean
          notify_new_spin: boolean
          onboarding_dismissed: boolean
          org_id: string | null
          public_slug: string | null
          public_tagline: string | null
          pwa_icon_mode: string
          role: Database["public"]["Enums"]["app_role"]
          terms_accepted_at: string | null
          terms_version: string | null
          theme: NonNullable<Json>
          tip_url: string | null
        }
        ComputedFields: never
        Insert: {
          approval_status?: Database["public"]["Enums"]["creator_approval"]
          avatar_url?: string | null
          chat_intro?: string | null
          chat_outro?: string | null
          created_at?: string
          creator_note?: string | null
          delivery_days?: number | null
          display_name?: string | null
          email?: string | null
          features?: NonNullable<Json>
          id: string
          is_active?: boolean
          leaderboard_enabled?: boolean
          notifications_seen_at?: string | null
          notify_low_balance?: boolean
          notify_messages?: boolean
          notify_new_spin?: boolean
          onboarding_dismissed?: boolean
          org_id?: string | null
          public_slug?: string | null
          public_tagline?: string | null
          pwa_icon_mode?: string
          role?: Database["public"]["Enums"]["app_role"]
          terms_accepted_at?: string | null
          terms_version?: string | null
          theme?: NonNullable<Json>
          tip_url?: string | null
        }
        Update: {
          approval_status?: Database["public"]["Enums"]["creator_approval"]
          avatar_url?: string | null
          chat_intro?: string | null
          chat_outro?: string | null
          created_at?: string
          creator_note?: string | null
          delivery_days?: number | null
          display_name?: string | null
          email?: string | null
          features?: NonNullable<Json>
          id?: string
          is_active?: boolean
          leaderboard_enabled?: boolean
          notifications_seen_at?: string | null
          notify_low_balance?: boolean
          notify_messages?: boolean
          notify_new_spin?: boolean
          onboarding_dismissed?: boolean
          org_id?: string | null
          public_slug?: string | null
          public_tagline?: string | null
          pwa_icon_mode?: string
          role?: Database["public"]["Enums"]["app_role"]
          terms_accepted_at?: string | null
          terms_version?: string | null
          theme?: NonNullable<Json>
          tip_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "orgs"
            referencedColumns: ["id"]
          },
        ]
      }
      push_log: {
        Row: {
          item_id: string
          sent_at: string
          tag: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          item_id: string
          sent_at?: string
          tag: string
          user_id: string
        }
        Update: {
          item_id?: string
          sent_at?: string
          tag?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "push_log_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          failures: number
          id: string
          last_success_at: string | null
          p256dh: string
          show_details: boolean
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          failures?: number
          id?: string
          last_success_at?: string | null
          p256dh: string
          show_details?: boolean
          user_agent?: string | null
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          failures?: number
          id?: string
          last_success_at?: string | null
          p256dh?: string
          show_details?: boolean
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "push_subscriptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      redemptions: {
        Row: {
          actor_id: string | null
          cost_cents_at_award: number | null
          created_at: string
          creator_id: string
          due_at: string | null
          fulfilled_at: string | null
          id: string
          notes: string | null
          spin_id: string
          status: Database["public"]["Enums"]["redemption_status"]
          stock_unit: string | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          cost_cents_at_award?: number | null
          created_at?: string
          creator_id: string
          due_at?: string | null
          fulfilled_at?: string | null
          id?: string
          notes?: string | null
          spin_id: string
          status?: Database["public"]["Enums"]["redemption_status"]
          stock_unit?: string | null
        }
        Update: {
          actor_id?: string | null
          cost_cents_at_award?: number | null
          created_at?: string
          creator_id?: string
          due_at?: string | null
          fulfilled_at?: string | null
          id?: string
          notes?: string | null
          spin_id?: string
          status?: Database["public"]["Enums"]["redemption_status"]
          stock_unit?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "redemptions_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "redemptions_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "redemptions_spin_id_fkey"
            columns: ["spin_id"]
            isOneToOne: false
            referencedRelation: "spins"
            referencedColumns: ["id"]
          },
        ]
      }
      referrals: {
        Row: {
          bonus_spins: number
          created_at: string
          creator_id: string
          credited_at: string | null
          id: string
          referred_fan_id: string
          referrer_fan_id: string
        }
        ComputedFields: never
        Insert: {
          bonus_spins?: number
          created_at?: string
          creator_id: string
          credited_at?: string | null
          id?: string
          referred_fan_id: string
          referrer_fan_id: string
        }
        Update: {
          bonus_spins?: number
          created_at?: string
          creator_id?: string
          credited_at?: string | null
          id?: string
          referred_fan_id?: string
          referrer_fan_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "referrals_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referrals_referred_fan_id_fkey"
            columns: ["referred_fan_id"]
            isOneToOne: true
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referrals_referrer_fan_id_fkey"
            columns: ["referrer_fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
        ]
      }
      reward_crypto_canary: {
        Row: {
          cipher: string
          created_at: string
          fingerprint: string
          iv: string
          key_version: number
          singleton: boolean
        }
        ComputedFields: never
        Insert: {
          cipher: string
          created_at?: string
          fingerprint: string
          iv: string
          key_version: number
          singleton?: boolean
        }
        Update: {
          cipher?: string
          created_at?: string
          fingerprint?: string
          iv?: string
          key_version?: number
          singleton?: boolean
        }
        Relationships: []
      }
      spin_attempts: {
        Row: {
          context: Json | null
          created_at: string
          creator_id: string
          error: string | null
          fan_id: string | null
          fan_pass_id: string | null
          finished_at: string | null
          id: string
          request_hash: string
          result: Json | null
          spin_id: string | null
          state: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          context?: Json | null
          created_at?: string
          creator_id: string
          error?: string | null
          fan_id?: string | null
          fan_pass_id?: string | null
          finished_at?: string | null
          id: string
          request_hash: string
          result?: Json | null
          spin_id?: string | null
          state?: string
          token_hash: string
        }
        Update: {
          context?: Json | null
          created_at?: string
          creator_id?: string
          error?: string | null
          fan_id?: string | null
          fan_pass_id?: string | null
          finished_at?: string | null
          id?: string
          request_hash?: string
          result?: Json | null
          spin_id?: string | null
          state?: string
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "spin_attempts_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spin_attempts_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spin_attempts_fan_pass_id_fkey"
            columns: ["fan_pass_id"]
            isOneToOne: false
            referencedRelation: "fan_passes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spin_attempts_spin_id_fkey"
            columns: ["spin_id"]
            isOneToOne: true
            referencedRelation: "spins"
            referencedColumns: ["id"]
          },
        ]
      }
      spin_rewards: {
        Row: {
          cipher: string | null
          code_id: string | null
          created_at: string
          creator_id: string
          erased_at: string | null
          iv: string | null
          key_version: number
          kind: string
          last_viewed_at: string | null
          spin_id: string
          stock_after: number | null
          views: number
        }
        ComputedFields: never
        Insert: {
          cipher?: string | null
          code_id?: string | null
          created_at?: string
          creator_id: string
          erased_at?: string | null
          iv?: string | null
          key_version?: number
          kind: string
          last_viewed_at?: string | null
          spin_id: string
          stock_after?: number | null
          views?: number
        }
        Update: {
          cipher?: string | null
          code_id?: string | null
          created_at?: string
          creator_id?: string
          erased_at?: string | null
          iv?: string | null
          key_version?: number
          kind?: string
          last_viewed_at?: string | null
          spin_id?: string
          stock_after?: number | null
          views?: number
        }
        Relationships: [
          {
            foreignKeyName: "spin_rewards_code_id_fkey"
            columns: ["code_id"]
            isOneToOne: true
            referencedRelation: "prize_reward_codes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spin_rewards_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spin_rewards_spin_id_fkey"
            columns: ["spin_id"]
            isOneToOne: true
            referencedRelation: "spins"
            referencedColumns: ["id"]
          },
        ]
      }
      spins: {
        Row: {
          bingo_line: number | null
          campaign_id: string | null
          client_seed: string | null
          created_at: string
          creator_id: string
          fair_trace: Json | null
          fair_version: number | null
          fan_id: string | null
          fan_pass_id: string | null
          game_kind: string
          id: string
          kind: string
          nonce: number | null
          parent_spin_id: string | null
          pool_hash: string | null
          pool_snapshot: Json | null
          presentation: Json | null
          prize_id: string | null
          prize_image_url: string | null
          prize_label: string
          prize_rarity: Database["public"]["Enums"]["prize_rarity"]
          seed_commitment: string | null
          server_seed: string | null
          server_seed_hash: string | null
          share_id: string | null
          wheel_id: string
        }
        ComputedFields: never
        Insert: {
          bingo_line?: number | null
          campaign_id?: string | null
          client_seed?: string | null
          created_at?: string
          creator_id: string
          fair_trace?: Json | null
          fair_version?: number | null
          fan_id?: string | null
          fan_pass_id?: string | null
          game_kind?: string
          id?: string
          kind?: string
          nonce?: number | null
          parent_spin_id?: string | null
          pool_hash?: string | null
          pool_snapshot?: Json | null
          presentation?: Json | null
          prize_id?: string | null
          prize_image_url?: string | null
          prize_label: string
          prize_rarity?: Database["public"]["Enums"]["prize_rarity"]
          seed_commitment?: string | null
          server_seed?: string | null
          server_seed_hash?: string | null
          share_id?: string | null
          wheel_id: string
        }
        Update: {
          bingo_line?: number | null
          campaign_id?: string | null
          client_seed?: string | null
          created_at?: string
          creator_id?: string
          fair_trace?: Json | null
          fair_version?: number | null
          fan_id?: string | null
          fan_pass_id?: string | null
          game_kind?: string
          id?: string
          kind?: string
          nonce?: number | null
          parent_spin_id?: string | null
          pool_hash?: string | null
          pool_snapshot?: Json | null
          presentation?: Json | null
          prize_id?: string | null
          prize_image_url?: string | null
          prize_label?: string
          prize_rarity?: Database["public"]["Enums"]["prize_rarity"]
          seed_commitment?: string | null
          server_seed?: string | null
          server_seed_hash?: string | null
          share_id?: string | null
          wheel_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "spins_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spins_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spins_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spins_fan_pass_id_fkey"
            columns: ["fan_pass_id"]
            isOneToOne: false
            referencedRelation: "fan_passes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spins_parent_spin_id_fkey"
            columns: ["parent_spin_id"]
            isOneToOne: false
            referencedRelation: "spins"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spins_prize_id_fkey"
            columns: ["prize_id"]
            isOneToOne: false
            referencedRelation: "prizes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spins_wheel_id_fkey"
            columns: ["wheel_id"]
            isOneToOne: false
            referencedRelation: "wheels"
            referencedColumns: ["id"]
          },
        ]
      }
      system_health_checks: {
        Row: {
          canary_checked_at: string | null
          canary_failure_at: string | null
          canary_status: string
          invariant_counts: NonNullable<Json>
          invariants_checked_at: string | null
          invariants_status: string
          last_maintenance_at: string | null
          last_source: string
          singleton: boolean
        }
        ComputedFields: never
        Insert: {
          canary_checked_at?: string | null
          canary_failure_at?: string | null
          canary_status?: string
          invariant_counts?: NonNullable<Json>
          invariants_checked_at?: string | null
          invariants_status?: string
          last_maintenance_at?: string | null
          last_source?: string
          singleton?: boolean
        }
        Update: {
          canary_checked_at?: string | null
          canary_failure_at?: string | null
          canary_status?: string
          invariant_counts?: NonNullable<Json>
          invariants_checked_at?: string | null
          invariants_status?: string
          last_maintenance_at?: string | null
          last_source?: string
          singleton?: boolean
        }
        Relationships: []
      }
      webhook_secrets: {
        Row: {
          created_at: string
          creator_id: string
          rotated_at: string | null
          secret: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          creator_id: string
          rotated_at?: string | null
          secret: string
        }
        Update: {
          created_at?: string
          creator_id?: string
          rotated_at?: string | null
          secret?: string
        }
        Relationships: [
          {
            foreignKeyName: "webhook_secrets_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      webhooks: {
        Row: {
          created_at: string
          creator_id: string
          event: string
          id: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          creator_id: string
          event?: string
          id?: string
          url: string
        }
        Update: {
          created_at?: string
          creator_id?: string
          event?: string
          id?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "webhooks_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      wheel_templates: {
        Row: {
          brand_color: string
          created_at: string
          creator_id: string
          game_config: NonNullable<Json>
          game_kind: string
          game_ready: boolean
          id: string
          name: string
          prizes: NonNullable<Json>
          subtitle: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          brand_color?: string
          created_at?: string
          creator_id: string
          game_config?: NonNullable<Json>
          game_kind?: string
          game_ready?: boolean
          id?: string
          name: string
          prizes?: NonNullable<Json>
          subtitle?: string | null
          title?: string
        }
        Update: {
          brand_color?: string
          created_at?: string
          creator_id?: string
          game_config?: NonNullable<Json>
          game_kind?: string
          game_ready?: boolean
          id?: string
          name?: string
          prizes?: NonNullable<Json>
          subtitle?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "wheel_templates_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      wheels: {
        Row: {
          active_from: string | null
          active_until: string | null
          archived_at: string | null
          brand_color: string
          created_at: string
          creator_id: string
          game_config: NonNullable<Json>
          game_kind: string
          game_ready: boolean
          id: string
          is_active: boolean
          label_color: string | null
          label_size: string | null
          show_stock: boolean
          subtitle: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active_from?: string | null
          active_until?: string | null
          archived_at?: string | null
          brand_color?: string
          created_at?: string
          creator_id: string
          game_config?: NonNullable<Json>
          game_kind?: string
          game_ready?: boolean
          id?: string
          is_active?: boolean
          label_color?: string | null
          label_size?: string | null
          show_stock?: boolean
          subtitle?: string | null
          title?: string
          updated_at?: string
        }
        Update: {
          active_from?: string | null
          active_until?: string | null
          archived_at?: string | null
          brand_color?: string
          created_at?: string
          creator_id?: string
          game_config?: NonNullable<Json>
          game_kind?: string
          game_ready?: boolean
          id?: string
          is_active?: boolean
          label_color?: string | null
          label_size?: string | null
          show_stock?: boolean
          subtitle?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wheels_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      wishlists: {
        Row: {
          created_at: string
          creator_id: string
          fan_id: string
          id: string
          prize_id: string | null
          prize_label: string
          prize_rarity: Database["public"]["Enums"]["prize_rarity"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          creator_id: string
          fan_id: string
          id?: string
          prize_id?: string | null
          prize_label: string
          prize_rarity?: Database["public"]["Enums"]["prize_rarity"]
        }
        Update: {
          created_at?: string
          creator_id?: string
          fan_id?: string
          id?: string
          prize_id?: string | null
          prize_label?: string
          prize_rarity?: Database["public"]["Enums"]["prize_rarity"]
        }
        Relationships: [
          {
            foreignKeyName: "wishlists_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wishlists_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wishlists_prize_id_fkey"
            columns: ["prize_id"]
            isOneToOne: false
            referencedRelation: "prizes"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      _bingo_cells_valid: { Args: { p_cells: Json }; Returns: boolean }
      _bingo_completed_lines: { Args: { p_mask: number }; Returns: number }
      _bingo_public_state: { Args: { p_card: Json }; Returns: Json }
      _bingo_ready_error: { Args: { p_wheel: string }; Returns: string }
      _canonical_proof_json: { Args: { v: Json }; Returns: string }
      _commit_bingo_bonus: {
        Args: { p_bonus: Json; p_line: number; p_parent_id: string }
        Returns: Json
      }
      _create_pass_grant_core: {
        Args: {
          p_amount: number
          p_bonus: number
          p_campaign: string
          p_creator: string
          p_fan: string
          p_name: string
          p_pack?: string
          p_pack_units?: number
          p_referral_code?: string
          p_request: string
          p_spins: number
          p_wheel: string
        }
        Returns: Json
      }
      _creator_actor_allowed: {
        Args: {
          p_actor: string
          p_context: string
          p_creator: string
          p_permission: string
          p_scope: string
        }
        Returns: boolean
      }
      _creator_actor_context_valid: {
        Args: {
          p_actor: string
          p_context: string
          p_creator: string
          p_permission: string
        }
        Returns: boolean
      }
      _creator_actor_grant_allowed:
        | { Args: { p_actor: string; p_creator: string }; Returns: boolean }
        | {
            Args: {
              p_actor: string
              p_context: string
              p_creator: string
              p_scope?: string
            }
            Returns: boolean
          }
      _creator_default_wheel:
        | { Args: { p_campaign: string; p_creator: string }; Returns: string }
        | {
            Args: { p_campaign: string; p_creator: string; p_pinned: string }
            Returns: string
          }
      _creator_request_finish: {
        Args: { p_creator: string; p_outcome: Json; p_request: string }
        Returns: Json
      }
      _creator_request_open: {
        Args: {
          p_actor: string
          p_allowed: boolean
          p_creator: string
          p_hash: string
          p_kind: string
          p_request: string
        }
        Returns: Json
      }
      _creator_request_receipt: {
        Args: { p_creator: string; p_request: string }
        Returns: Json
      }
      _edit_grant_patch_core: {
        Args: { p_creator: string; p_grant: string; p_patch: Json }
        Returns: Json
      }
      _fan_import_result: {
        Args: { p_batch: string; p_replayed: boolean }
        Returns: Json
      }
      _focus_odds_increased: {
        Args: { p_excluded: Json; p_snapshot: Json }
        Returns: boolean
      }
      _game_actor_edit_allowed:
        | { Args: { p_actor: string; p_creator: string }; Returns: boolean }
        | {
            Args: { p_actor: string; p_context: string; p_creator: string }
            Returns: boolean
          }
      _game_feature_allowed: {
        Args: { p_creator: string; p_kind: string }
        Returns: boolean
      }
      _game_has_min_prizes: { Args: { p_wheel: string }; Returns: boolean }
      _game_is_chosen: { Args: { p_wheel: string }; Returns: boolean }
      _grant_focus_pack_core: {
        Args: {
          p_creator: string
          p_fan: string
          p_pack: string
          p_pass: string
          p_prize: string
          p_request: string
        }
        Returns: Json
      }
      _grant_pass_spins_core: {
        Args: {
          p_amount: number
          p_bonus: number
          p_campaign?: string
          p_creator: string
          p_fan: string
          p_pass: string
          p_request: string
          p_spins: number
        }
        Returns: Json
      }
      _import_fans_durable_core: {
        Args: {
          p_batch: string
          p_creator: string
          p_request_hash: string
          p_rows: Json
        }
        Returns: Json
      }
      _is_org_member: { Args: { p_org: string }; Returns: boolean }
      _lock_wheel_focus_fans: {
        Args: { p_creator: string; p_wheel: string }
        Returns: boolean
      }
      _lock_wheel_lifecycle: { Args: { p_wheel: string }; Returns: undefined }
      _looks_like_email: { Args: { p: string }; Returns: boolean }
      _my_confirmed_email: { Args: Record<PropertyKey, never>; Returns: string }
      _org_invite_email: { Args: { p_email: string }; Returns: string }
      _org_invite_throttled: { Args: { p_org: string }; Returns: boolean }
      _owns_org: { Args: { p_org: string }; Returns: boolean }
      _owns_org_seat: { Args: { p_member: string }; Returns: boolean }
      _release_fan_focus: { Args: { p_fan: string }; Returns: Json }
      _reserved_name: { Args: { p: string }; Returns: boolean }
      _resolved_spin_wheel: { Args: { p_pass: string }; Returns: string }
      _reward_crypto_inventory: {
        Args: Record<PropertyKey, never>
        Returns: {
          cipher: string
          creator_id: string
          cursor: string
          fingerprint: string
          iv: string
          key_version: number
          prize_id: string
          row_digest: string
        }[]
      }
      _safe_display_name: {
        Args: { p_email: string; p_name: string }
        Returns: string
      }
      _scratch_visible: { Args: { p_value: string }; Returns: string }
      _session_mfa_satisfied: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      _spin_attempt_context:
        | { Args: { p_pass: string }; Returns: Json }
        | { Args: { p_pass: string; p_wheel: string }; Returns: Json }
      _spin_attempt_receipt: {
        Args: { p_attempt: string; p_replayed: boolean }
        Returns: Json
      }
      _text_array_within: {
        Args: { p_max_each: number; p_max_items: number; p_values: string[] }
        Returns: boolean
      }
      _valid_public_slug: { Args: { p: string }; Returns: boolean }
      _valid_scratch_presentation: {
        Args: { p_presentation: Json; p_prize: string; p_snapshot: Json }
        Returns: boolean
      }
      _validate_bingo_presentation: {
        Args: {
          p_before: Json
          p_presentation: Json
          p_prize: string
          p_snapshot: Json
        }
        Returns: boolean
      }
      _validate_bingo_snapshot: {
        Args: { p_before: Json; p_context: Json; p_snapshot: Json }
        Returns: boolean
      }
      add_reward_codes: {
        Args: { p_codes: Json; p_creator: string; p_prize: string }
        Returns: number
      }
      admin_account_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          display_name: string
          email: string
          fans: number
          features: Json
          id: string
          is_active: boolean
          pending: number
          role: Database["public"]["Enums"]["app_role"]
          spins: number
          wheels: number
        }[]
      }
      admin_reserve_account_deletion: {
        Args: { p_target: string }
        Returns: string
      }
      archive_wheel: { Args: { p_wheel: string }; Returns: string }
      award_fan_referral: {
        Args: { p_creator: string; p_fan: string }
        Returns: Json
      }
      bootstrap_first_admin: {
        Args: { p_email: string; p_user: string }
        Returns: string
      }
      can_act_for: {
        Args: { perm: string; target_creator: string }
        Returns: boolean
      }
      cancel_fan_focus:
        | {
            Args: {
              p_actor: string
              p_context: string
              p_creator: string
              p_fan: string
              p_focus: string
            }
            Returns: Json
          }
        | {
            Args: { p_creator: string; p_fan: string; p_focus: string }
            Returns: Json
          }
      cancel_spin_attempt: {
        Args: {
          p_attempt: string
          p_error?: string
          p_request_hash: string
          p_token: string
        }
        Returns: Json
      }
      claim_app_error_alert: {
        Args: { p_error_id?: string; p_limit: number }
        Returns: Json
      }
      commit_spin_attempt: {
        Args: {
          p_attempt: string
          p_context: Json
          p_expected_reward: Json
          p_next_seed: Json
          p_request_hash: string
          p_spin: Json
          p_token: string
        }
        Returns: Json
      }
      create_pass_grant:
        | {
            Args: {
              p_actor?: string
              p_amount: number
              p_bonus: number
              p_campaign: string
              p_context: string
              p_creator: string
              p_fan: string
              p_name: string
              p_pack?: string
              p_pack_units?: number
              p_referral_code?: string
              p_request: string
              p_spins: number
              p_wheel: string
            }
            Returns: Json
          }
        | {
            Args: {
              p_actor?: string
              p_amount: number
              p_bonus: number
              p_campaign: string
              p_creator: string
              p_fan: string
              p_name: string
              p_pack?: string
              p_pack_units?: number
              p_referral_code?: string
              p_request: string
              p_spins: number
              p_wheel: string
            }
            Returns: Json
          }
      creator_analytics_summary: {
        Args: { p_creator?: string; p_days?: number }
        Returns: Json
      }
      creator_fan_summaries: {
        Args: {
          p_before_created?: string
          p_before_id?: string
          p_creator?: string
          p_limit?: number
          p_query?: string
        }
        Returns: {
          active_links: number
          blocked_at: string
          break_until: string
          campaign_names: string[]
          created_at: string
          display_name: string
          fan_id: string
          grant_count: number
          handle: string
          last_visit_day: string
          last_win_at: string
          last_win_label: string
          last_win_rarity: Database["public"]["Enums"]["prize_rarity"]
          links: number
          self_excluded: boolean
          spins_granted_total: number
          spins_remaining: number
          tags: string[]
          total_fans: number
          total_spent_cents: number
          wins: number
        }[]
      }
      creator_inbox_threads: {
        Args: {
          p_before_at?: string
          p_before_fan?: string
          p_creator?: string
          p_limit?: number
        }
        Returns: {
          fan_id: string
          fan_name: string
          last_at: string
          last_body: string
          last_sender: Database["public"]["Enums"]["message_sender"]
          unread: number
        }[]
      }
      creator_link_pass: {
        Args: { p_token: string }
        Returns: {
          campaign_id: string
          creator_id: string
          fan_id: string
          id: string
          is_active: boolean
        }[]
      }
      creator_link_tokens: {
        Args: { p_creator: string; p_fan?: string }
        Returns: {
          fan_id: string
          pass_id: string
          token: string
        }[]
      }
      creator_obligations: { Args: { p_creator?: string }; Returns: Json }
      creator_redemption_queue: {
        Args: {
          p_actor?: string
          p_before_at?: string
          p_before_id?: string
          p_creator?: string
          p_fan?: string
          p_limit?: number
          p_query?: string
          p_status?: string
        }
        Returns: {
          actor_id: string
          created_at: string
          due_at: string
          fair_trace: Json
          fan_id: string
          fan_name: string
          id: string
          notes: string
          pool_snapshot: Json
          prize_label: string
          prize_rarity: Database["public"]["Enums"]["prize_rarity"]
          reward_kind: string
          reward_last_viewed_at: string
          reward_views: number
          status: Database["public"]["Enums"]["redemption_status"]
        }[]
      }
      creator_storage_account: {
        Args: {
          p_action?: string
          p_actor?: string
          p_error?: string
          p_operation: string
          p_owner: string
          p_was_admin?: boolean
          p_worker?: string
        }
        Returns: Json
      }
      creator_storage_complete_remove: {
        Args: { p_id: string }
        Returns: boolean
      }
      creator_storage_dispatch: {
        Args: {
          p_attempt?: string
          p_id: string
          p_kind?: string
          p_object?: string
          p_operation: string
          p_origin_upload?: boolean
          p_outcome?: string
          p_owner: string
          p_worker?: string
        }
        Returns: Json
      }
      creator_storage_finish_upload: {
        Args: { p_id: string; p_outcome: string }
        Returns: boolean
      }
      creator_storage_manifest: {
        Args: {
          p_attempt: string
          p_bucket: string
          p_owner: string
          p_paths: Json
          p_worker: string
        }
        Returns: number
      }
      creator_storage_prune: { Args: { p_days?: number }; Returns: number }
      creator_storage_publish_media: {
        Args: {
          p_caption: string
          p_height: number
          p_id: string
          p_sort_order?: number
          p_width: number
        }
        Returns: Json
      }
      creator_storage_queue_remove: {
        Args: {
          p_actor?: string
          p_admin?: boolean
          p_objects: Json
          p_owner: string
        }
        Returns: number
      }
      creator_storage_register_upload: {
        Args: {
          p_bucket: string
          p_id: string
          p_owner: string
          p_path: string
        }
        Returns: Json
      }
      creator_storage_work_claim: { Args: { p_limit?: number }; Returns: Json }
      current_user_active: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      delete_campaign: {
        Args: { p_campaign: string; p_creator: string }
        Returns: string
      }
      delete_wheel: {
        Args: { p_only_if_empty?: boolean; p_wheel: string }
        Returns: string
      }
      edit_pass_grant:
        | {
            Args: {
              p_actor: string
              p_context: string
              p_creator: string
              p_grant: string
              p_patch: Json
              p_request: string
            }
            Returns: Json
          }
        | {
            Args: {
              p_amount: number
              p_bonus: number
              p_campaign?: string
              p_creator: string
              p_grant: string
              p_spins: number
              p_update_amount?: boolean
              p_update_campaign?: boolean
              p_update_spins?: boolean
            }
            Returns: Json
          }
      ensure_pass_commitment: { Args: { p_token: string }; Returns: Json }
      fan_take_break: {
        Args: { p_token: string; p_until: string }
        Returns: string
      }
      finalize_reward_spin: {
        Args: { p_expected: Json; p_spin: Json }
        Returns: Json
      }
      get_bingo_card_state: { Args: { p_token: string }; Returns: Json }
      get_fan_focus_state: { Args: { p_token: string }; Returns: Json }
      get_spin_attempt_status: {
        Args: { p_attempt: string; p_request_hash: string; p_token: string }
        Returns: Json
      }
      grant_focus_pack: {
        Args: {
          p_actor?: string
          p_context: string
          p_creator: string
          p_fan: string
          p_pack: string
          p_pass: string
          p_prize: string
          p_request: string
        }
        Returns: Json
      }
      grant_pass_spins:
        | {
            Args: {
              p_actor?: string
              p_amount: number
              p_bonus: number
              p_campaign?: string
              p_context: string
              p_creator: string
              p_fan: string
              p_pass: string
              p_request: string
              p_spins: number
            }
            Returns: Json
          }
        | {
            Args: {
              p_actor?: string
              p_amount: number
              p_bonus: number
              p_campaign?: string
              p_creator: string
              p_fan: string
              p_pass: string
              p_request: string
              p_spins: number
            }
            Returns: Json
          }
      import_fans_durable: {
        Args: {
          p_actor?: string
          p_batch: string
          p_context: string
          p_creator: string
          p_request_hash: string
          p_rows: Json
        }
        Returns: Json
      }
      initialize_reward_crypto_canary: {
        Args: {
          p_actor?: string
          p_canary: Json
          p_context?: string
          p_inventory_digest: string
        }
        Returns: Json
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      issue_creator_actor_context: {
        Args: { p_creator: string; p_permission: string }
        Returns: string
      }
      legal_terms_upcoming: { Args: Record<PropertyKey, never>; Returns: Json }
      legal_terms_version: { Args: Record<PropertyKey, never>; Returns: string }
      my_seat_creators: {
        Args: { p_limit?: number }
        Returns: {
          can_chat: boolean
          can_fulfil: boolean
          can_manage: boolean
          creator_id: string
          display_name: string
        }[]
      }
      org_account_stats: {
        Args: { p_org: string }
        Returns: {
          display_name: string
          email: string
          fans: number
          features: Json
          id: string
          is_active: boolean
          pending: number
          revenue: number
          role: Database["public"]["Enums"]["app_role"]
          spins: number
          wheels: number
        }[]
      }
      org_add_creator: {
        Args: { p_email: string; p_org: string }
        Returns: string
      }
      org_add_member: {
        Args: {
          p_email: string
          p_org: string
          p_role: Database["public"]["Enums"]["org_role"]
        }
        Returns: string
      }
      org_create: { Args: { p_name: string }; Returns: string }
      org_invite_creator: {
        Args: { p_email: string; p_org: string }
        Returns: string
      }
      org_invite_respond: {
        Args: { p_accept: boolean; p_invite: string }
        Returns: string
      }
      org_invite_revoke: { Args: { p_invite: string }; Returns: string }
      org_leave: { Args: { p_org: string }; Returns: string }
      org_remove_creator: {
        Args: { p_creator: string; p_org: string }
        Returns: string
      }
      org_remove_member: { Args: { p_member: string }; Returns: string }
      org_scope_creator: {
        Args: { p_creator: string; p_member: string; p_on: boolean }
        Returns: string
      }
      prepare_spin_attempt: {
        Args: { p_attempt: string; p_request_hash: string; p_token: string }
        Returns: Json
      }
      read_reward_crypto_canary: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      reconcile_creator_request: {
        Args: {
          p_actor: string
          p_authorized?: boolean
          p_cancel?: boolean
          p_context: string
          p_creator: string
          p_kind: string
          p_request: string
        }
        Returns: Json
      }
      record_app_error: {
        Args: {
          p_environment: string
          p_fingerprint: string
          p_max_rows?: number
          p_message: string
          p_route?: string
          p_source: string
          p_stack?: string
          p_user_agent?: string
        }
        Returns: Json
      }
      record_fan_ack: {
        Args: { p_ip_hash?: string; p_token: string; p_ua_hash?: string }
        Returns: Json
      }
      record_fan_reward_view: {
        Args: { p_spin: string; p_token: string }
        Returns: number
      }
      record_fan_reward_views: {
        Args: { p_spins: string[]; p_token: string }
        Returns: number
      }
      record_reward_view: { Args: { p_spin: string }; Returns: number }
      record_system_health_check: {
        Args: { p_canary_status: string; p_invariants?: Json; p_source: string }
        Returns: Json
      }
      record_terms_acceptance: {
        Args: { p_user: string; p_version: string }
        Returns: string
      }
      release_app_error_alert: { Args: { p_alert: string }; Returns: boolean }
      release_reward_code: { Args: { p_spin: string }; Returns: boolean }
      reserve_reward_code: {
        Args: { p_prize: string; p_spin: string }
        Returns: {
          code_cipher: string
          code_id: string
          code_iv: string
          code_key_version: number
        }[]
      }
      reserve_self_account_deletion: {
        Args: { p_user: string }
        Returns: string
      }
      reset_creator_content: {
        Args: { p_actor: string; p_context: string; p_creator: string }
        Returns: string
      }
      reward_crypto_inventory_page: {
        Args: { p_after?: string; p_limit?: number }
        Returns: Json
      }
      run_retention_cleanup: {
        Args: {
          p_app_error_days: number
          p_audit_days: number
          p_closed_invite_days: number
          p_notice_days: number
          p_tombstone_days: number
        }
        Returns: Json
      }
      run_reward_ledger_invariants: {
        Args: { p_row_limit?: number }
        Returns: Json
      }
      save_game_wheel:
        | {
            Args: {
              p_actor: string
              p_config: Json
              p_context: string
              p_creator: string
              p_expected_updated_at?: string
              p_prizes: Json
              p_ready?: boolean
              p_wheel: string
            }
            Returns: undefined
          }
        | {
            Args: {
              p_actor: string
              p_config: Json
              p_creator: string
              p_prizes: Json
              p_wheel: string
            }
            Returns: undefined
          }
      save_wheel_prizes: {
        Args: {
          p_creator: string
          p_expected_updated_at?: string
          p_prizes: Json
          p_wheel: string
        }
        Returns: undefined
      }
      schema_version: { Args: Record<PropertyKey, never>; Returns: number }
      scrub_fan_reward_values: { Args: { p_fan: string }; Returns: undefined }
      self_exclude_pass: { Args: { p_token: string }; Returns: string }
      set_active_wheel: { Args: { p_wheel: string }; Returns: string }
      set_chat_settings: {
        Args: { p_intro: string; p_outro: string }
        Returns: undefined
      }
      set_creator_note: {
        Args: { p_avatar: string; p_note: string }
        Returns: undefined
      }
      set_creator_theme: { Args: { p_theme: Json }; Returns: Json }
      set_display_name: { Args: { p_name: string }; Returns: undefined }
      set_fan_chat_mute: {
        Args: { p_muted: boolean; p_token: string }
        Returns: Json
      }
      set_fan_pass_game: {
        Args: {
          p_actor?: string
          p_context: string
          p_creator: string
          p_pass: string
          p_wheel: string
        }
        Returns: Json
      }
      set_leaderboard_enabled: {
        Args: { p_enabled: boolean }
        Returns: undefined
      }
      set_legal_terms_notice: {
        Args: { p_effective_at: string; p_version: string }
        Returns: Json
      }
      set_notification_prefs: {
        Args: {
          p_low_balance: boolean
          p_messages: boolean
          p_new_spin: boolean
        }
        Returns: undefined
      }
      set_notifications_seen: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      set_onboarding_dismissed: {
        Args: { p_dismissed: boolean }
        Returns: undefined
      }
      set_prize_delivery: {
        Args: {
          p_cipher?: string
          p_creator: string
          p_iv?: string
          p_key_version?: number
          p_kind: string
          p_prize: string
        }
        Returns: string
      }
      set_public_profile: {
        Args: { p_slug: string; p_tagline: string; p_tip_url: string }
        Returns: undefined
      }
      set_pwa_icon_mode: { Args: { p_mode: string }; Returns: undefined }
      set_redemption_state: {
        Args: { p_creator: string; p_patch: Json; p_redemption: string }
        Returns: Json
      }
      wipe_my_spin_attempts: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
    }
    Enums: {
      app_role: "admin" | "creator"
      creator_approval: "pending" | "approved" | "rejected"
      message_sender: "fan" | "creator"
      org_role: "owner" | "manager" | "chatter" | "fulfiller" | "analyst"
      prize_rarity: "common" | "uncommon" | "rare" | "epic" | "legendary"
      redemption_status: "pending" | "fulfilled" | "cancelled" | "in_progress"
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
      app_role: ["admin", "creator"],
      creator_approval: ["pending", "approved", "rejected"],
      message_sender: ["fan", "creator"],
      org_role: ["owner", "manager", "chatter", "fulfiller", "analyst"],
      prize_rarity: ["common", "uncommon", "rare", "epic", "legendary"],
      redemption_status: ["pending", "fulfilled", "cancelled", "in_progress"],
    },
  },
} as const
