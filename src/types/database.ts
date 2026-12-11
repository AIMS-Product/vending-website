export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  graphql_public: {
    Tables: {
      [_ in never]: never;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      graphql: {
        Args: {
          extensions?: Json;
          operationName?: string;
          query?: string;
          variables?: Json;
        };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
  public: {
    Tables: {
      cac_months: {
        Row: {
          days_elapsed: number | null;
          days_in_month: number;
          month: string;
          note: string | null;
          updated_at: string;
        };
        Insert: {
          days_elapsed?: number | null;
          days_in_month: number;
          month: string;
          note?: string | null;
          updated_at?: string;
        };
        Update: {
          days_elapsed?: number | null;
          days_in_month?: number;
          month?: string;
          note?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      cac_routes: {
        Row: {
          closed_won: number | null;
          fixed_monthly_cost: number | null;
          group_label: string;
          id: string;
          march_cac: number | null;
          month: string;
          notes: string | null;
          owner: string | null;
          sort_order: number;
          spend_channel: string | null;
          spend_source: string;
          updated_at: string;
          variable_spend: number | null;
          route: string;
        };
        Insert: {
          closed_won?: number | null;
          fixed_monthly_cost?: number | null;
          group_label: string;
          id?: string;
          march_cac?: number | null;
          month: string;
          notes?: string | null;
          owner?: string | null;
          sort_order?: number;
          spend_channel?: string | null;
          spend_source?: string;
          updated_at?: string;
          variable_spend?: number | null;
          route: string;
        };
        Update: {
          closed_won?: number | null;
          fixed_monthly_cost?: number | null;
          group_label?: string;
          id?: string;
          march_cac?: number | null;
          month?: string;
          notes?: string | null;
          owner?: string | null;
          sort_order?: number;
          spend_channel?: string | null;
          spend_source?: string;
          updated_at?: string;
          variable_spend?: number | null;
          route?: string;
        };
        Relationships: [];
      };
      app_user_emails: {
        Row: {
          added_at: string;
          email: string;
          role: string;
        };
        Insert: {
          added_at?: string;
          email: string;
          role?: string;
        };
        Update: {
          added_at?: string;
          email?: string;
          role?: string;
        };
        Relationships: [];
      };
      app_user_events: {
        Row: {
          actor_email: string;
          actor_user_id: string | null;
          created_at: string;
          event_type: string;
          id: string;
          metadata: Json;
          new_role: string | null;
          old_role: string | null;
          target_email: string;
          target_user_id: string | null;
        };
        Insert: {
          actor_email: string;
          actor_user_id?: string | null;
          created_at?: string;
          event_type: string;
          id?: string;
          metadata?: Json;
          new_role?: string | null;
          old_role?: string | null;
          target_email: string;
          target_user_id?: string | null;
        };
        Update: {
          actor_email?: string;
          actor_user_id?: string | null;
          created_at?: string;
          event_type?: string;
          id?: string;
          metadata?: Json;
          new_role?: string | null;
          old_role?: string | null;
          target_email?: string;
          target_user_id?: string | null;
        };
        Relationships: [];
      };
      app_users: {
        Row: {
          added_at: string;
          email: string;
          role: string;
          user_id: string;
        };
        Insert: {
          added_at?: string;
          email: string;
          role?: string;
          user_id: string;
        };
        Update: {
          added_at?: string;
          email?: string;
          role?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      page_builder_comments: {
        Row: {
          block_id: string | null;
          body: string;
          created_at: string;
          created_by: string | null;
          id: string;
          page_id: string;
          resolved_at: string | null;
          resolved_by: string | null;
          updated_at: string;
        };
        Insert: {
          block_id?: string | null;
          body: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          page_id: string;
          resolved_at?: string | null;
          resolved_by?: string | null;
          updated_at?: string;
        };
        Update: {
          block_id?: string | null;
          body?: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          page_id?: string;
          resolved_at?: string | null;
          resolved_by?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      page_builder_content_pieces: {
        Row: {
          block_type: string;
          block_variant: string;
          created_at: string;
          id: string;
          internal_tags: string[];
          page_type: string;
          payload: Json;
          provenance: Json;
          route_path: string;
          source_block_id: string;
          source_page_id: string;
          source_revision_id: string;
          title: string;
          updated_at: string;
        };
        Insert: {
          block_type: string;
          block_variant: string;
          created_at?: string;
          id?: string;
          internal_tags?: string[];
          page_type: string;
          payload?: Json;
          provenance?: Json;
          route_path: string;
          source_block_id: string;
          source_page_id: string;
          source_revision_id: string;
          title: string;
          updated_at?: string;
        };
        Update: {
          block_type?: string;
          block_variant?: string;
          created_at?: string;
          id?: string;
          internal_tags?: string[];
          page_type?: string;
          payload?: Json;
          provenance?: Json;
          route_path?: string;
          source_block_id?: string;
          source_page_id?: string;
          source_revision_id?: string;
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      page_builder_route_prefixes: {
        Row: {
          created_at: string;
          id: string;
          is_default: boolean;
          label: string;
          prefix: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          is_default?: boolean;
          label?: string;
          prefix: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          is_default?: boolean;
          label?: string;
          prefix?: string;
        };
        Relationships: [];
      };
      lead_forward_settings: {
        Row: {
          capture_types: string[];
          enabled: boolean;
          field_ids: Json;
          id: string;
          traffic_source_mode: string;
          traffic_sources: string[];
          updated_at: string;
          updated_by: string | null;
          webhook_url: string | null;
        };
        Insert: {
          capture_types?: string[];
          enabled?: boolean;
          field_ids?: Json;
          id: string;
          traffic_source_mode?: string;
          traffic_sources?: string[];
          updated_at?: string;
          updated_by?: string | null;
          webhook_url?: string | null;
        };
        Update: {
          capture_types?: string[];
          enabled?: boolean;
          field_ids?: Json;
          id?: string;
          traffic_source_mode?: string;
          traffic_sources?: string[];
          updated_at?: string;
          updated_by?: string | null;
          webhook_url?: string | null;
        };
        Relationships: [];
      };
      lead_submissions: {
        Row: {
          budget: string | null;
          business_stage: string | null;
          city: string | null;
          close_contact_id: string | null;
          close_lead_id: string | null;
          close_sync_attempt_count: number;
          close_sync_last_attempted_at: string | null;
          close_sync_last_error: string | null;
          close_sync_next_retry_at: string | null;
          close_sync_status: string | null;
          close_sync_synced_at: string | null;
          call_booked_at: string | null;
          booked_by_setter: string | null;
          entry_resource_tag: string | null;
          close_lead_created_at: string | null;
          call_outcome: string | null;
          close_status_at: string | null;
          closed_won_at: string | null;
          closed_won_source: string | null;
          closed_won_value: number | null;
          call_status: string | null;
          call_reconciled_at: string | null;
          created_at: string;
          email: string;
          form_type: string;
          full_name: string;
          id: string;
          idempotency_key: string;
          landing_path: string | null;
          latest_qualification_completed_at: string | null;
          latest_qualification_form_id: string | null;
          latest_qualification_form_version_id: string | null;
          latest_qualification_session_id: string | null;
          latest_qualification_started_at: string | null;
          lifecycle_status: string;
          message: string | null;
          metadata: Json;
          newsletter_subscribed_at: string | null;
          notification_attempted_at: string | null;
          notification_error: string | null;
          notification_sent_at: string | null;
          phone: string | null;
          qualification_summary: Json;
          referrer: string | null;
          source_block_id: string | null;
          source_cta_tracking_name: string | null;
          source_page_id: string | null;
          source_page_slug: string | null;
          source_path: string | null;
          state_region: string | null;
          status: string;
          target_keyword: string | null;
          timeline: string | null;
          updated_at: string;
          user_agent: string | null;
          utm_campaign: string | null;
          utm_content: string | null;
          utm_medium: string | null;
          utm_source: string | null;
          utm_term: string | null;
        };
        Insert: {
          budget?: string | null;
          business_stage?: string | null;
          city?: string | null;
          close_contact_id?: string | null;
          close_lead_id?: string | null;
          close_sync_attempt_count?: number;
          close_sync_last_attempted_at?: string | null;
          close_sync_last_error?: string | null;
          close_sync_next_retry_at?: string | null;
          close_sync_status?: string | null;
          close_sync_synced_at?: string | null;
          call_booked_at?: string | null;
          booked_by_setter?: string | null;
          entry_resource_tag?: string | null;
          close_lead_created_at?: string | null;
          call_outcome?: string | null;
          close_status_at?: string | null;
          closed_won_at?: string | null;
          closed_won_source?: string | null;
          closed_won_value?: number | null;
          call_status?: string | null;
          call_reconciled_at?: string | null;
          created_at?: string;
          email: string;
          form_type: string;
          full_name: string;
          id?: string;
          idempotency_key: string;
          landing_path?: string | null;
          latest_qualification_completed_at?: string | null;
          latest_qualification_form_id?: string | null;
          latest_qualification_form_version_id?: string | null;
          latest_qualification_session_id?: string | null;
          latest_qualification_started_at?: string | null;
          lifecycle_status?: string;
          message?: string | null;
          metadata?: Json;
          newsletter_subscribed_at?: string | null;
          notification_attempted_at?: string | null;
          notification_error?: string | null;
          notification_sent_at?: string | null;
          phone?: string | null;
          qualification_summary?: Json;
          referrer?: string | null;
          source_block_id?: string | null;
          source_cta_tracking_name?: string | null;
          source_page_id?: string | null;
          source_page_slug?: string | null;
          source_path?: string | null;
          state_region?: string | null;
          status?: string;
          target_keyword?: string | null;
          timeline?: string | null;
          updated_at?: string;
          user_agent?: string | null;
          utm_campaign?: string | null;
          utm_content?: string | null;
          utm_medium?: string | null;
          utm_source?: string | null;
          utm_term?: string | null;
        };
        Update: {
          budget?: string | null;
          business_stage?: string | null;
          city?: string | null;
          close_contact_id?: string | null;
          close_lead_id?: string | null;
          close_sync_attempt_count?: number;
          close_sync_last_attempted_at?: string | null;
          close_sync_last_error?: string | null;
          close_sync_next_retry_at?: string | null;
          close_sync_status?: string | null;
          close_sync_synced_at?: string | null;
          call_booked_at?: string | null;
          booked_by_setter?: string | null;
          entry_resource_tag?: string | null;
          close_lead_created_at?: string | null;
          call_outcome?: string | null;
          close_status_at?: string | null;
          closed_won_at?: string | null;
          closed_won_source?: string | null;
          closed_won_value?: number | null;
          call_status?: string | null;
          call_reconciled_at?: string | null;
          created_at?: string;
          email?: string;
          form_type?: string;
          full_name?: string;
          id?: string;
          idempotency_key?: string;
          landing_path?: string | null;
          latest_qualification_completed_at?: string | null;
          latest_qualification_form_id?: string | null;
          latest_qualification_form_version_id?: string | null;
          latest_qualification_session_id?: string | null;
          latest_qualification_started_at?: string | null;
          lifecycle_status?: string;
          message?: string | null;
          metadata?: Json;
          newsletter_subscribed_at?: string | null;
          notification_attempted_at?: string | null;
          notification_error?: string | null;
          notification_sent_at?: string | null;
          phone?: string | null;
          qualification_summary?: Json;
          referrer?: string | null;
          source_block_id?: string | null;
          source_cta_tracking_name?: string | null;
          source_page_id?: string | null;
          source_page_slug?: string | null;
          source_path?: string | null;
          state_region?: string | null;
          status?: string;
          target_keyword?: string | null;
          timeline?: string | null;
          updated_at?: string;
          user_agent?: string | null;
          utm_campaign?: string | null;
          utm_content?: string | null;
          utm_medium?: string | null;
          utm_source?: string | null;
          utm_term?: string | null;
        };
        Relationships: [];
      };
      qualification_forms: {
        Row: {
          created_at: string;
          created_by: string | null;
          current_published_version_id: string | null;
          draft_schema: Json;
          id: string;
          is_default: boolean;
          name: string;
          slug: string | null;
          status: string;
          updated_at: string;
          updated_by: string | null;
        };
        Insert: {
          created_at?: string;
          created_by?: string | null;
          current_published_version_id?: string | null;
          draft_schema?: Json;
          id?: string;
          is_default?: boolean;
          name: string;
          slug?: string | null;
          status?: string;
          updated_at?: string;
          updated_by?: string | null;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          current_published_version_id?: string | null;
          draft_schema?: Json;
          id?: string;
          is_default?: boolean;
          name?: string;
          slug?: string | null;
          status?: string;
          updated_at?: string;
          updated_by?: string | null;
        };
        Relationships: [];
      };
      qualification_form_versions: {
        Row: {
          created_at: string;
          form_id: string;
          id: string;
          normalized_roles: string[];
          published_at: string;
          published_by: string | null;
          question_count: number;
          schema_snapshot: Json;
          version_number: number;
        };
        Insert: {
          created_at?: string;
          form_id: string;
          id?: string;
          normalized_roles?: string[];
          published_at?: string;
          published_by?: string | null;
          question_count?: number;
          schema_snapshot: Json;
          version_number: number;
        };
        Update: {
          created_at?: string;
          form_id?: string;
          id?: string;
          normalized_roles?: string[];
          published_at?: string;
          published_by?: string | null;
          question_count?: number;
          schema_snapshot?: Json;
          version_number?: number;
        };
        Relationships: [];
      };
      qualification_sessions: {
        Row: {
          answer_count: number;
          completed_at: string | null;
          completion_redirect_path: string | null;
          consent_accepted_at: string | null;
          consent_question_snapshot: Json | null;
          consent_source_attribution: Json;
          consent_user_agent: string | null;
          created_at: string;
          current_question_id: string | null;
          experiment_key: string | null;
          expires_at: string;
          form_id: string;
          form_version_id: string;
          id: string;
          landing_path: string | null;
          lead_submission_id: string;
          normalized_summary: Json;
          referrer: string | null;
          session_token_hash: string;
          source_block_id: string | null;
          source_cta_tracking_name: string | null;
          source_page_id: string | null;
          source_page_slug: string | null;
          source_path: string | null;
          stale_at: string;
          started_at: string | null;
          status: string;
          target_keyword: string | null;
          updated_at: string;
          user_agent: string | null;
          utm_campaign: string | null;
          utm_content: string | null;
          utm_medium: string | null;
          utm_source: string | null;
          utm_term: string | null;
          variant_key: string | null;
        };
        Insert: {
          answer_count?: number;
          completed_at?: string | null;
          completion_redirect_path?: string | null;
          consent_accepted_at?: string | null;
          consent_question_snapshot?: Json | null;
          consent_source_attribution?: Json;
          consent_user_agent?: string | null;
          created_at?: string;
          current_question_id?: string | null;
          experiment_key?: string | null;
          expires_at: string;
          form_id: string;
          form_version_id: string;
          id?: string;
          landing_path?: string | null;
          lead_submission_id: string;
          normalized_summary?: Json;
          referrer?: string | null;
          session_token_hash: string;
          source_block_id?: string | null;
          source_cta_tracking_name?: string | null;
          source_page_id?: string | null;
          source_page_slug?: string | null;
          source_path?: string | null;
          stale_at: string;
          started_at?: string | null;
          status?: string;
          target_keyword?: string | null;
          updated_at?: string;
          user_agent?: string | null;
          utm_campaign?: string | null;
          utm_content?: string | null;
          utm_medium?: string | null;
          utm_source?: string | null;
          utm_term?: string | null;
          variant_key?: string | null;
        };
        Update: {
          answer_count?: number;
          completed_at?: string | null;
          completion_redirect_path?: string | null;
          consent_accepted_at?: string | null;
          consent_question_snapshot?: Json | null;
          consent_source_attribution?: Json;
          consent_user_agent?: string | null;
          created_at?: string;
          current_question_id?: string | null;
          experiment_key?: string | null;
          expires_at?: string;
          form_id?: string;
          form_version_id?: string;
          id?: string;
          landing_path?: string | null;
          lead_submission_id?: string;
          normalized_summary?: Json;
          referrer?: string | null;
          session_token_hash?: string;
          source_block_id?: string | null;
          source_cta_tracking_name?: string | null;
          source_page_id?: string | null;
          source_page_slug?: string | null;
          source_path?: string | null;
          stale_at?: string;
          started_at?: string | null;
          status?: string;
          target_keyword?: string | null;
          updated_at?: string;
          user_agent?: string | null;
          utm_campaign?: string | null;
          utm_content?: string | null;
          utm_medium?: string | null;
          utm_source?: string | null;
          utm_term?: string | null;
          variant_key?: string | null;
        };
        Relationships: [];
      };
      qualification_answers: {
        Row: {
          answer_value: Json;
          answered_at: string;
          created_at: string;
          form_version_id: string;
          id: string;
          lead_submission_id: string;
          normalized_role: string | null;
          normalized_value: Json;
          option_snapshots: Json;
          question_id: string;
          question_snapshot: Json;
          question_type: string;
          session_id: string;
          updated_at: string;
        };
        Insert: {
          answer_value: Json;
          answered_at?: string;
          created_at?: string;
          form_version_id: string;
          id?: string;
          lead_submission_id: string;
          normalized_role?: string | null;
          normalized_value?: Json;
          option_snapshots?: Json;
          question_id: string;
          question_snapshot: Json;
          question_type: string;
          session_id: string;
          updated_at?: string;
        };
        Update: {
          answer_value?: Json;
          answered_at?: string;
          created_at?: string;
          form_version_id?: string;
          id?: string;
          lead_submission_id?: string;
          normalized_role?: string | null;
          normalized_value?: Json;
          option_snapshots?: Json;
          question_id?: string;
          question_snapshot?: Json;
          question_type?: string;
          session_id?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      calendly_bookings: {
        Row: {
          cancel_reason: string | null;
          canceled_at: string | null;
          created_at: string;
          event_end_at: string | null;
          event_kind: string;
          event_start_at: string | null;
          id: string;
          invitee_email: string | null;
          invitee_name: string | null;
          invitee_uri: string;
          lead_submission_id: string | null;
          raw_payload: Json;
          scheduled_event_name: string | null;
          scheduled_event_uri: string | null;
          source_path: string | null;
          status: string;
          updated_at: string;
          utm_campaign: string | null;
          utm_content: string | null;
          utm_medium: string | null;
          utm_source: string | null;
          utm_term: string | null;
        };
        Insert: {
          cancel_reason?: string | null;
          canceled_at?: string | null;
          created_at?: string;
          event_end_at?: string | null;
          event_kind: string;
          event_start_at?: string | null;
          id?: string;
          invitee_email?: string | null;
          invitee_name?: string | null;
          invitee_uri: string;
          lead_submission_id?: string | null;
          raw_payload?: Json;
          scheduled_event_name?: string | null;
          scheduled_event_uri?: string | null;
          source_path?: string | null;
          status?: string;
          updated_at?: string;
          utm_campaign?: string | null;
          utm_content?: string | null;
          utm_medium?: string | null;
          utm_source?: string | null;
          utm_term?: string | null;
        };
        Update: {
          cancel_reason?: string | null;
          canceled_at?: string | null;
          created_at?: string;
          event_end_at?: string | null;
          event_kind?: string;
          event_start_at?: string | null;
          id?: string;
          invitee_email?: string | null;
          invitee_name?: string | null;
          invitee_uri?: string;
          lead_submission_id?: string | null;
          raw_payload?: Json;
          scheduled_event_name?: string | null;
          scheduled_event_uri?: string | null;
          source_path?: string | null;
          status?: string;
          updated_at?: string;
          utm_campaign?: string | null;
          utm_content?: string | null;
          utm_medium?: string | null;
          utm_source?: string | null;
          utm_term?: string | null;
        };
        Relationships: [];
      };
      bitly_link_clicks: {
        Row: {
          bitly_id: string;
          clicks: number;
          day: string;
          synced_at: string;
          utm_campaign: string | null;
        };
        Insert: {
          bitly_id: string;
          clicks?: number;
          day: string;
          synced_at?: string;
          utm_campaign?: string | null;
        };
        Update: {
          bitly_id?: string;
          clicks?: number;
          day?: string;
          synced_at?: string;
          utm_campaign?: string | null;
        };
        Relationships: [];
      };
      channel_daily: {
        Row: {
          booked: number | null;
          clicks: number | null;
          impressions: number | null;
          leads: number | null;
          reach: number | null;
          revenue: number | null;
          showed: number | null;
          spend: number | null;
          thankyou_visits: number | null;
          visits: number | null;
          won: number | null;
          campaign: string;
          channel: string;
          content: string;
          day: string;
          destination: string;
          medium: string;
          source: string;
          synced_at: string;
        };
        Insert: {
          booked?: number | null;
          clicks?: number | null;
          impressions?: number | null;
          leads?: number | null;
          reach?: number | null;
          revenue?: number | null;
          showed?: number | null;
          spend?: number | null;
          thankyou_visits?: number | null;
          visits?: number | null;
          won?: number | null;
          campaign: string;
          channel: string;
          content: string;
          day: string;
          destination: string;
          medium: string;
          source: string;
          synced_at?: string;
        };
        Update: {
          booked?: number | null;
          clicks?: number | null;
          impressions?: number | null;
          leads?: number | null;
          reach?: number | null;
          revenue?: number | null;
          showed?: number | null;
          spend?: number | null;
          thankyou_visits?: number | null;
          visits?: number | null;
          won?: number | null;
          campaign?: string;
          channel?: string;
          content?: string;
          day?: string;
          destination?: string;
          medium?: string;
          source?: string;
          synced_at?: string;
        };
        Relationships: [];
      };
      channel_sync_runs: {
        Row: {
          connector: string;
          error: string | null;
          finished_at: string | null;
          id: number;
          rows_written: number;
          started_at: string;
        };
        Insert: {
          connector: string;
          error?: string | null;
          finished_at?: string | null;
          id?: number;
          rows_written?: number;
          started_at?: string;
        };
        Update: {
          connector?: string;
          error?: string | null;
          finished_at?: string | null;
          id?: number;
          rows_written?: number;
          started_at?: string;
        };
        Relationships: [];
      };
      webinar_events: {
        Row: {
          attendees: number | null;
          attendees_at_offer: number | null;
          booked_calls: number | null;
          booked_ever: number | null;
          booked_night_of: number | null;
          booked_within_7d: number | null;
          booking_maturing: boolean;
          date: string;
          format: string;
          label: string;
          length_min: number | null;
          notes: string | null;
          peak_attendees: number | null;
          pitch_start_min: number | null;
          pulled_at: Json;
          received_at: string;
          registrations: number | null;
          registrations_ad_attributed: number | null;
          revenue: number | null;
          revenue_maturing: boolean;
          show_no_booking: number | null;
          showed: number | null;
          spend: number | null;
          won: number | null;
        };
        Insert: {
          attendees?: number | null;
          attendees_at_offer?: number | null;
          booked_calls?: number | null;
          booked_ever?: number | null;
          booked_night_of?: number | null;
          booked_within_7d?: number | null;
          booking_maturing: boolean;
          date: string;
          format: string;
          label: string;
          length_min?: number | null;
          notes?: string | null;
          peak_attendees?: number | null;
          pitch_start_min?: number | null;
          pulled_at?: Json;
          received_at?: string;
          registrations?: number | null;
          registrations_ad_attributed?: number | null;
          revenue?: number | null;
          revenue_maturing: boolean;
          show_no_booking?: number | null;
          showed?: number | null;
          spend?: number | null;
          won?: number | null;
        };
        Update: {
          attendees?: number | null;
          attendees_at_offer?: number | null;
          booked_calls?: number | null;
          booked_ever?: number | null;
          booked_night_of?: number | null;
          booked_within_7d?: number | null;
          booking_maturing?: boolean;
          date?: string;
          format?: string;
          label?: string;
          length_min?: number | null;
          notes?: string | null;
          peak_attendees?: number | null;
          pitch_start_min?: number | null;
          pulled_at?: Json;
          received_at?: string;
          registrations?: number | null;
          registrations_ad_attributed?: number | null;
          revenue?: number | null;
          revenue_maturing?: boolean;
          show_no_booking?: number | null;
          showed?: number | null;
          spend?: number | null;
          won?: number | null;
        };
        Relationships: [];
      };
      close_meeting_leads: {
        Row: {
          business_line: string | null;
          contact_utms: Json;
          funnel: string | null;
          lead_id: string;
          resource_tag: string | null;
          setter_name: string | null;
          synced_at: string;
        };
        Insert: {
          business_line?: string | null;
          contact_utms?: Json;
          funnel?: string | null;
          lead_id: string;
          resource_tag?: string | null;
          setter_name?: string | null;
          synced_at?: string;
        };
        Update: {
          business_line?: string | null;
          contact_utms?: Json;
          funnel?: string | null;
          lead_id?: string;
          resource_tag?: string | null;
          setter_name?: string | null;
          synced_at?: string;
        };
        Relationships: [];
      };
      close_meetings: {
        Row: {
          date_created: string;
          date_updated: string | null;
          id: string;
          lead_id: string;
          outcome: string | null;
          reschedule_note: boolean;
          starts_at: string | null;
          status: string | null;
          synced_at: string;
          title: string | null;
          user_id: string | null;
          user_name: string | null;
        };
        Insert: {
          date_created: string;
          date_updated?: string | null;
          id: string;
          lead_id: string;
          outcome?: string | null;
          reschedule_note?: boolean;
          starts_at?: string | null;
          status?: string | null;
          synced_at?: string;
          title?: string | null;
          user_id?: string | null;
          user_name?: string | null;
        };
        Update: {
          date_created?: string;
          date_updated?: string | null;
          id?: string;
          lead_id?: string;
          outcome?: string | null;
          reschedule_note?: boolean;
          starts_at?: string | null;
          status?: string | null;
          synced_at?: string;
          title?: string | null;
          user_id?: string | null;
          user_name?: string | null;
        };
        Relationships: [];
      };
      close_lead_funnel: {
        Row: {
          booked_by: string | null;
          business_line: string | null;
          call_disposition: string | null;
          display_name: string | null;
          email: string | null;
          entry_source: string | null;
          first_call_show_up: string | null;
          first_sales_call_booked_date: string | null;
          funnel: string | null;
          lead_created_at: string | null;
          lead_id: string;
          lead_owner: string | null;
          lead_source: string | null;
          lead_updated_at: string | null;
          latest_sales_call_booked_date: string | null;
          marketing_source_type: string | null;
          qualified: string | null;
          sales_team_lane: string | null;
          setter_name: string | null;
          status_label: string | null;
          synced_at: string;
        };
        Insert: {
          booked_by?: string | null;
          business_line?: string | null;
          call_disposition?: string | null;
          display_name?: string | null;
          email?: string | null;
          entry_source?: string | null;
          first_call_show_up?: string | null;
          first_sales_call_booked_date?: string | null;
          funnel?: string | null;
          lead_created_at?: string | null;
          lead_id: string;
          lead_owner?: string | null;
          lead_source?: string | null;
          lead_updated_at?: string | null;
          latest_sales_call_booked_date?: string | null;
          marketing_source_type?: string | null;
          qualified?: string | null;
          sales_team_lane?: string | null;
          setter_name?: string | null;
          status_label?: string | null;
          synced_at?: string;
        };
        Update: {
          booked_by?: string | null;
          business_line?: string | null;
          call_disposition?: string | null;
          display_name?: string | null;
          email?: string | null;
          entry_source?: string | null;
          first_call_show_up?: string | null;
          first_sales_call_booked_date?: string | null;
          funnel?: string | null;
          lead_created_at?: string | null;
          lead_id?: string;
          lead_owner?: string | null;
          lead_source?: string | null;
          lead_updated_at?: string | null;
          latest_sales_call_booked_date?: string | null;
          marketing_source_type?: string | null;
          qualified?: string | null;
          sales_team_lane?: string | null;
          setter_name?: string | null;
          status_label?: string | null;
          synced_at?: string;
        };
        Relationships: [];
      };
      ghl_email_stats: {
        Row: {
          clicked: number;
          delivered: number;
          opened: number;
          replied: number;
          sent: number;
          snapshot_day: string;
          synced_at: string;
          workflow_id: string;
          workflow_name: string;
        };
        Insert: {
          clicked?: number;
          delivered?: number;
          opened?: number;
          replied?: number;
          sent?: number;
          snapshot_day: string;
          synced_at?: string;
          workflow_id: string;
          workflow_name: string;
        };
        Update: {
          clicked?: number;
          delivered?: number;
          opened?: number;
          replied?: number;
          sent?: number;
          snapshot_day?: string;
          synced_at?: string;
          workflow_id?: string;
          workflow_name?: string;
        };
        Relationships: [];
      };
      metricool_posts: {
        Row: {
          brand_id: string | null;
          clicks: number | null;
          impressions: number | null;
          link: string | null;
          link_compliant: boolean | null;
          link_problems: string[];
          metrics: Json;
          network: string;
          permalink: string | null;
          post_id: string;
          published_at: string;
          reach: number | null;
          synced_at: string;
          text_excerpt: string | null;
          utm_campaign: string | null;
          utm_content: string | null;
          utm_medium: string | null;
          utm_source: string | null;
          utm_term: string | null;
        };
        Insert: {
          brand_id?: string | null;
          clicks?: number | null;
          impressions?: number | null;
          link?: string | null;
          link_compliant?: boolean | null;
          link_problems?: string[];
          metrics?: Json;
          network: string;
          permalink?: string | null;
          post_id: string;
          published_at: string;
          reach?: number | null;
          synced_at?: string;
          text_excerpt?: string | null;
          utm_campaign?: string | null;
          utm_content?: string | null;
          utm_medium?: string | null;
          utm_source?: string | null;
          utm_term?: string | null;
        };
        Update: {
          brand_id?: string | null;
          clicks?: number | null;
          impressions?: number | null;
          link?: string | null;
          link_compliant?: boolean | null;
          link_problems?: string[];
          metrics?: Json;
          network?: string;
          permalink?: string | null;
          post_id?: string;
          published_at?: string;
          reach?: number | null;
          synced_at?: string;
          text_excerpt?: string | null;
          utm_campaign?: string | null;
          utm_content?: string | null;
          utm_medium?: string | null;
          utm_source?: string | null;
          utm_term?: string | null;
        };
        Relationships: [];
      };
      manychat_contacts: {
        Row: {
          account: string;
          custom_fields: Json;
          fetched_at: string;
          ig_username: string | null;
          last_interaction_at: string | null;
          name: string | null;
          optin_keyword: string | null;
          subscribed_at: string | null;
          subscriber_id: string;
          tags: Json;
        };
        Insert: {
          account: string;
          custom_fields?: Json;
          fetched_at?: string;
          ig_username?: string | null;
          last_interaction_at?: string | null;
          name?: string | null;
          optin_keyword?: string | null;
          subscribed_at?: string | null;
          subscriber_id: string;
          tags?: Json;
        };
        Update: {
          account?: string;
          custom_fields?: Json;
          fetched_at?: string;
          ig_username?: string | null;
          last_interaction_at?: string | null;
          name?: string | null;
          optin_keyword?: string | null;
          subscribed_at?: string | null;
          subscriber_id?: string;
          tags?: Json;
        };
        Relationships: [];
      };
      manychat_events: {
        Row: {
          account: string;
          day: string;
          email: string | null;
          enriched: boolean;
          event: string;
          ig_username: string | null;
          occurred_at: string;
          phone: string | null;
          received_at: string;
          subscribed_at: string | null;
          subscriber_id: string;
          tags: Json;
        };
        Insert: {
          account?: string;
          day: string;
          email?: string | null;
          enriched?: boolean;
          event: string;
          ig_username?: string | null;
          occurred_at: string;
          phone?: string | null;
          received_at?: string;
          subscribed_at?: string | null;
          subscriber_id: string;
          tags?: Json;
        };
        Update: {
          account?: string;
          day?: string;
          email?: string | null;
          enriched?: boolean;
          event?: string;
          ig_username?: string | null;
          occurred_at?: string;
          phone?: string | null;
          received_at?: string;
          subscribed_at?: string | null;
          subscriber_id?: string;
          tags?: Json;
        };
        Relationships: [];
      };
      manychat_lead_matches: {
        Row: {
          account: string | null;
          candidates: Json;
          close_lead_id: string;
          level: string;
          matched_at: string;
          rules_version: number;
          signals: string[];
          subscriber_id: string | null;
        };
        Insert: {
          account?: string | null;
          candidates?: Json;
          close_lead_id: string;
          level: string;
          matched_at?: string;
          rules_version: number;
          signals?: string[];
          subscriber_id?: string | null;
        };
        Update: {
          account?: string | null;
          candidates?: Json;
          close_lead_id?: string;
          level?: string;
          matched_at?: string;
          rules_version?: number;
          signals?: string[];
          subscriber_id?: string | null;
        };
        Relationships: [];
      };
      data_audit_runs: {
        Row: {
          check_id: string;
          detail: string;
          diff_pct: number | null;
          id: number;
          label: string;
          ours: number | null;
          run_at: string;
          source: number | null;
          source_name: string;
          status: string;
          window_label: string;
        };
        Insert: {
          check_id: string;
          detail: string;
          diff_pct?: number | null;
          id?: number;
          label: string;
          ours?: number | null;
          run_at?: string;
          source?: number | null;
          source_name: string;
          status: string;
          window_label: string;
        };
        Update: {
          check_id?: string;
          detail?: string;
          diff_pct?: number | null;
          id?: number;
          label?: string;
          ours?: number | null;
          run_at?: string;
          source?: number | null;
          source_name?: string;
          status?: string;
          window_label?: string;
        };
        Relationships: [];
      };
      calendly_booking_sessions: {
        Row: {
          invitee_uri: string;
          linked_at: string;
          vp_session_id: string;
        };
        Insert: {
          invitee_uri: string;
          linked_at?: string;
          vp_session_id: string;
        };
        Update: {
          invitee_uri?: string;
          linked_at?: string;
          vp_session_id?: string;
        };
        Relationships: [];
      };
      lead_video_views: {
        Row: {
          duration_seconds: number | null;
          embed_id: string;
          first_played_at: string;
          last_seen_at: string;
          max_percent: number;
          page_path: string | null;
          vp_session_id: string;
        };
        Insert: {
          duration_seconds?: number | null;
          embed_id: string;
          first_played_at?: string;
          last_seen_at?: string;
          max_percent?: number;
          page_path?: string | null;
          vp_session_id: string;
        };
        Update: {
          duration_seconds?: number | null;
          embed_id?: string;
          first_played_at?: string;
          last_seen_at?: string;
          max_percent?: number;
          page_path?: string | null;
          vp_session_id?: string;
        };
        Relationships: [];
      };
      ga4_page_views: {
        Row: {
          day: string;
          engaged_sessions: number;
          key_events: number;
          landing_page: string;
          new_users: number;
          screen_page_views: number;
          sessions: number;
          synced_at: string;
          user_engagement_seconds: number;
          utm_campaign: string;
          utm_source: string;
        };
        Insert: {
          day: string;
          engaged_sessions?: number;
          key_events?: number;
          landing_page: string;
          new_users?: number;
          screen_page_views?: number;
          sessions?: number;
          synced_at?: string;
          user_engagement_seconds?: number;
          utm_campaign: string;
          utm_source: string;
        };
        Update: {
          day?: string;
          engaged_sessions?: number;
          key_events?: number;
          landing_page?: string;
          new_users?: number;
          screen_page_views?: number;
          sessions?: number;
          synced_at?: string;
          user_engagement_seconds?: number;
          utm_campaign?: string;
          utm_source?: string;
        };
        Relationships: [];
      };
      marketing_links: {
        Row: {
          base_url: string;
          bitly_id: string | null;
          bitly_url: string | null;
          clicks_synced_at: string | null;
          created_at: string;
          created_by: string;
          id: string;
          label: string | null;
          url: string;
          utm_campaign: string;
          utm_content: string;
          utm_medium: string;
          utm_source: string;
          utm_term: string;
        };
        Insert: {
          base_url: string;
          bitly_id?: string | null;
          bitly_url?: string | null;
          clicks_synced_at?: string | null;
          created_at?: string;
          created_by: string;
          id?: string;
          label?: string | null;
          url: string;
          utm_campaign: string;
          utm_content: string;
          utm_medium: string;
          utm_source: string;
          utm_term: string;
        };
        Update: {
          base_url?: string;
          bitly_id?: string | null;
          bitly_url?: string | null;
          clicks_synced_at?: string | null;
          created_at?: string;
          created_by?: string;
          id?: string;
          label?: string | null;
          url?: string;
          utm_campaign?: string;
          utm_content?: string;
          utm_medium?: string;
          utm_source?: string;
          utm_term?: string;
        };
        Relationships: [];
      };
      lead_page_views: {
        Row: {
          id: number;
          occurred_at: string;
          occurred_on: string;
          path: string;
          utm_campaign: string | null;
          utm_content: string | null;
          utm_source: string | null;
          vp_session_id: string;
        };
        Insert: {
          id?: number;
          occurred_at?: string;
          occurred_on: string;
          path: string;
          utm_campaign?: string | null;
          utm_content?: string | null;
          utm_source?: string | null;
          vp_session_id: string;
        };
        Update: {
          id?: number;
          occurred_at?: string;
          occurred_on?: string;
          path?: string;
          utm_campaign?: string | null;
          utm_content?: string | null;
          utm_source?: string | null;
          vp_session_id?: string;
        };
        Relationships: [];
      };
      ltf_events: {
        Row: {
          created_at: string;
          kind: string;
          visitor_id: string;
        };
        Insert: {
          created_at?: string;
          kind: string;
          visitor_id: string;
        };
        Update: {
          created_at?: string;
          kind?: string;
          visitor_id?: string;
        };
        Relationships: [];
      };
      ltf_orders: {
        Row: {
          payment_failures: number;
          payment_intent_id: string | null;
          refunded_cents: number;
          access_token: string;
          amount_cents: number | null;
          checkout_expires_at: string | null;
          checkout_url: string | null;
          created_at: string;
          currency: string | null;
          delivery_error: string | null;
          delivery_status: string;
          download_count: number;
          email: string | null;
          external_id: string;
          fee_cents: number | null;
          id: string;
          last_downloaded_at: string | null;
          name: string | null;
          paid_at: string | null;
          payment_status: string;
          phone: string | null;
          refunded_at: string | null;
          updated_at: string;
          utm_campaign: string | null;
          utm_source: string | null;
          visitor_id: string | null;
        };
        Insert: {
          payment_failures?: number;
          payment_intent_id?: string | null;
          refunded_cents?: number;
          access_token: string;
          amount_cents?: number | null;
          checkout_expires_at?: string | null;
          checkout_url?: string | null;
          created_at?: string;
          currency?: string | null;
          delivery_error?: string | null;
          delivery_status?: string;
          download_count?: number;
          email?: string | null;
          external_id: string;
          fee_cents?: number | null;
          id?: string;
          last_downloaded_at?: string | null;
          name?: string | null;
          paid_at?: string | null;
          payment_status?: string;
          phone?: string | null;
          refunded_at?: string | null;
          updated_at?: string;
          utm_campaign?: string | null;
          utm_source?: string | null;
          visitor_id?: string | null;
        };
        Update: {
          payment_failures?: number;
          payment_intent_id?: string | null;
          refunded_cents?: number;
          access_token?: string;
          amount_cents?: number | null;
          checkout_expires_at?: string | null;
          checkout_url?: string | null;
          created_at?: string;
          currency?: string | null;
          delivery_error?: string | null;
          delivery_status?: string;
          download_count?: number;
          email?: string | null;
          external_id?: string;
          fee_cents?: number | null;
          id?: string;
          last_downloaded_at?: string | null;
          name?: string | null;
          paid_at?: string | null;
          payment_status?: string;
          phone?: string | null;
          refunded_at?: string | null;
          updated_at?: string;
          utm_campaign?: string | null;
          utm_source?: string | null;
          visitor_id?: string | null;
        };
        Relationships: [];
      };
      apple_wallet_registrations: {
        Row: {
          device_library_id: string;
          serial_number: string;
          push_token: string;
          room_start: string;
          created_at: string;
        };
        Insert: {
          device_library_id: string;
          serial_number: string;
          push_token: string;
          room_start: string;
          created_at?: string;
        };
        Update: {
          device_library_id?: string;
          serial_number?: string;
          push_token?: string;
          room_start?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      ltf_visitors: {
        Row: {
          is_bot: boolean;
          created_at: string;
          utm_campaign: string | null;
          utm_content: string | null;
          utm_medium: string | null;
          utm_source: string | null;
          visitor_id: string;
        };
        Insert: {
          is_bot?: boolean;
          created_at?: string;
          utm_campaign?: string | null;
          utm_content?: string | null;
          utm_medium?: string | null;
          utm_source?: string | null;
          visitor_id: string;
        };
        Update: {
          is_bot?: boolean;
          created_at?: string;
          utm_campaign?: string | null;
          utm_content?: string | null;
          utm_medium?: string | null;
          utm_source?: string | null;
          visitor_id?: string;
        };
        Relationships: [];
      };
      youtube_playback_sync_state: {
        Row: {
          synced_at: string;
          synced_through: string;
          video_id: string;
        };
        Insert: {
          synced_at?: string;
          synced_through: string;
          video_id: string;
        };
        Update: {
          synced_at?: string;
          synced_through?: string;
          video_id?: string;
        };
        Relationships: [];
      };
      youtube_video_daily: {
        Row: {
          card_clicks: number | null;
          card_impressions: number | null;
          day: string;
          impressions: number | null;
          synced_at: string;
          video_id: string;
          views: number | null;
        };
        Insert: {
          card_clicks?: number | null;
          card_impressions?: number | null;
          day: string;
          impressions?: number | null;
          synced_at?: string;
          video_id: string;
          views?: number | null;
        };
        Update: {
          card_clicks?: number | null;
          card_impressions?: number | null;
          day?: string;
          impressions?: number | null;
          synced_at?: string;
          video_id?: string;
          views?: number | null;
        };
        Relationships: [];
      };
      youtube_video_embed_pages: {
        Row: {
          engaged_views: number | null;
          minutes_watched: number | null;
          month: string;
          page: string;
          synced_at: string;
          video_id: string;
          views: number | null;
        };
        Insert: {
          engaged_views?: number | null;
          minutes_watched?: number | null;
          month: string;
          page: string;
          synced_at?: string;
          video_id: string;
          views?: number | null;
        };
        Update: {
          engaged_views?: number | null;
          minutes_watched?: number | null;
          month?: string;
          page?: string;
          synced_at?: string;
          video_id?: string;
          views?: number | null;
        };
        Relationships: [];
      };
      youtube_video_playback_daily: {
        Row: {
          day: string;
          engaged_views: number | null;
          location_type: string;
          minutes_watched: number | null;
          synced_at: string;
          video_id: string;
          views: number | null;
        };
        Insert: {
          day: string;
          engaged_views?: number | null;
          location_type: string;
          minutes_watched?: number | null;
          synced_at?: string;
          video_id: string;
          views?: number | null;
        };
        Update: {
          day?: string;
          engaged_views?: number | null;
          location_type?: string;
          minutes_watched?: number | null;
          synced_at?: string;
          video_id?: string;
          views?: number | null;
        };
        Relationships: [];
      };
      youtube_videos: {
        Row: {
          bitly_id: string | null;
          bitly_url: string | null;
          clicks_synced_at: string | null;
          created_at: string;
          destination_path: string | null;
          in_description: boolean;
          published_at: string | null;
          redirect_verified: boolean;
          title: string;
          updated_at: string;
          utm_campaign: string;
          video_id: string | null;
          video_url: string;
        };
        Insert: {
          bitly_id?: string | null;
          bitly_url?: string | null;
          clicks_synced_at?: string | null;
          created_at?: string;
          destination_path?: string | null;
          in_description?: boolean;
          published_at?: string | null;
          redirect_verified?: boolean;
          title: string;
          updated_at?: string;
          utm_campaign: string;
          video_id?: string | null;
          video_url: string;
        };
        Update: {
          bitly_id?: string | null;
          bitly_url?: string | null;
          clicks_synced_at?: string | null;
          created_at?: string;
          destination_path?: string | null;
          in_description?: boolean;
          published_at?: string | null;
          redirect_verified?: boolean;
          title?: string;
          updated_at?: string;
          utm_campaign?: string;
          video_id?: string | null;
          video_url?: string;
        };
        Relationships: [];
      };
      close_sync_events: {
        Row: {
          attempt_count: number;
          close_contact_id: string | null;
          close_lead_id: string | null;
          created_at: string;
          dedupe_key: string | null;
          event_type: string;
          id: string;
          last_attempted_at: string | null;
          last_error: string | null;
          lead_submission_id: string | null;
          max_attempts: number;
          next_retry_at: string;
          payload: Json;
          session_id: string | null;
          status: string;
          synced_at: string | null;
          updated_at: string;
        };
        Insert: {
          attempt_count?: number;
          close_contact_id?: string | null;
          close_lead_id?: string | null;
          created_at?: string;
          dedupe_key?: string | null;
          event_type: string;
          id?: string;
          last_attempted_at?: string | null;
          last_error?: string | null;
          lead_submission_id?: string | null;
          max_attempts?: number;
          next_retry_at?: string;
          payload?: Json;
          session_id?: string | null;
          status?: string;
          synced_at?: string | null;
          updated_at?: string;
        };
        Update: {
          attempt_count?: number;
          close_contact_id?: string | null;
          close_lead_id?: string | null;
          created_at?: string;
          dedupe_key?: string | null;
          event_type?: string;
          id?: string;
          last_attempted_at?: string | null;
          last_error?: string | null;
          lead_submission_id?: string | null;
          max_attempts?: number;
          next_retry_at?: string;
          payload?: Json;
          session_id?: string | null;
          status?: string;
          synced_at?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      media_assets: {
        Row: {
          alt_text: string | null;
          asset_type: string;
          caption: string | null;
          created_at: string;
          duration_seconds: number | null;
          external_url: string | null;
          height: number | null;
          id: string;
          source_rights_notes: string | null;
          storage_bucket: string | null;
          storage_path: string | null;
          tags: string[];
          thumbnail_asset_id: string | null;
          title: string;
          updated_at: string;
          uploaded_by: string | null;
          width: number | null;
        };
        Insert: {
          alt_text?: string | null;
          asset_type: string;
          caption?: string | null;
          created_at?: string;
          duration_seconds?: number | null;
          external_url?: string | null;
          height?: number | null;
          id?: string;
          source_rights_notes?: string | null;
          storage_bucket?: string | null;
          storage_path?: string | null;
          tags?: string[];
          thumbnail_asset_id?: string | null;
          title: string;
          updated_at?: string;
          uploaded_by?: string | null;
          width?: number | null;
        };
        Update: {
          alt_text?: string | null;
          asset_type?: string;
          caption?: string | null;
          created_at?: string;
          duration_seconds?: number | null;
          external_url?: string | null;
          height?: number | null;
          id?: string;
          source_rights_notes?: string | null;
          storage_bucket?: string | null;
          storage_path?: string | null;
          tags?: string[];
          thumbnail_asset_id?: string | null;
          title?: string;
          updated_at?: string;
          uploaded_by?: string | null;
          width?: number | null;
        };
        Relationships: [];
      };
      proof_items: {
        Row: {
          approved: boolean;
          asset_id: string | null;
          body: string;
          created_at: string;
          id: string;
          kind: string;
          name: string | null;
          role_or_context: string | null;
          source_rights_notes: string | null;
          updated_at: string;
        };
        Insert: {
          approved?: boolean;
          asset_id?: string | null;
          body: string;
          created_at?: string;
          id?: string;
          kind: string;
          name?: string | null;
          role_or_context?: string | null;
          source_rights_notes?: string | null;
          updated_at?: string;
        };
        Update: {
          approved?: boolean;
          asset_id?: string | null;
          body?: string;
          created_at?: string;
          id?: string;
          kind?: string;
          name?: string | null;
          role_or_context?: string | null;
          source_rights_notes?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      cta_presets: {
        Row: {
          created_at: string;
          href: string;
          id: string;
          label: string;
          style_preset: string;
          tracking_name: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          href: string;
          id?: string;
          label: string;
          style_preset?: string;
          tracking_name: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          href?: string;
          id?: string;
          label?: string;
          style_preset?: string;
          tracking_name?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      source_documents: {
        Row: {
          asset_id: string | null;
          body: string;
          created_at: string;
          created_by: string | null;
          id: string;
          source_type: string;
          tags: string[];
          title: string;
          updated_at: string;
        };
        Insert: {
          asset_id?: string | null;
          body: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          source_type: string;
          tags?: string[];
          title: string;
          updated_at?: string;
        };
        Update: {
          asset_id?: string | null;
          body?: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          source_type?: string;
          tags?: string[];
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      source_excerpts: {
        Row: {
          approved: boolean;
          approved_at: string | null;
          approved_by: string | null;
          created_at: string;
          excerpt: string;
          id: string;
          source_document_id: string;
          topic_tags: string[];
          updated_at: string;
        };
        Insert: {
          approved?: boolean;
          approved_at?: string | null;
          approved_by?: string | null;
          created_at?: string;
          excerpt: string;
          id?: string;
          source_document_id: string;
          topic_tags?: string[];
          updated_at?: string;
        };
        Update: {
          approved?: boolean;
          approved_at?: string | null;
          approved_by?: string | null;
          created_at?: string;
          excerpt?: string;
          id?: string;
          source_document_id?: string;
          topic_tags?: string[];
          updated_at?: string;
        };
        Relationships: [];
      };
      approved_claims: {
        Row: {
          approved_at: string | null;
          approved_by: string | null;
          claim: string;
          claim_type: string;
          created_at: string;
          id: string;
          risk_level: string;
          source_excerpt_id: string;
          updated_at: string;
          usage_notes: string | null;
        };
        Insert: {
          approved_at?: string | null;
          approved_by?: string | null;
          claim: string;
          claim_type?: string;
          created_at?: string;
          id?: string;
          risk_level?: string;
          source_excerpt_id: string;
          updated_at?: string;
          usage_notes?: string | null;
        };
        Update: {
          approved_at?: string | null;
          approved_by?: string | null;
          claim?: string;
          claim_type?: string;
          created_at?: string;
          id?: string;
          risk_level?: string;
          source_excerpt_id?: string;
          updated_at?: string;
          usage_notes?: string | null;
        };
        Relationships: [];
      };
      ai_page_proposals: {
        Row: {
          accepted_at: string | null;
          accepted_block_ids: string[];
          accepted_by: string | null;
          created_at: string;
          created_by: string | null;
          id: string;
          model: string;
          page_id: string;
          prompt_version: string;
          proposal_json: Json;
          selected_approved_claim_ids: string[];
          selected_source_document_ids: string[];
          selected_source_excerpt_ids: string[];
          status: string;
          updated_at: string;
          warnings: Json;
        };
        Insert: {
          accepted_at?: string | null;
          accepted_block_ids?: string[];
          accepted_by?: string | null;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          model: string;
          page_id: string;
          prompt_version: string;
          proposal_json: Json;
          selected_approved_claim_ids?: string[];
          selected_source_document_ids?: string[];
          selected_source_excerpt_ids?: string[];
          status?: string;
          updated_at?: string;
          warnings?: Json;
        };
        Update: {
          accepted_at?: string | null;
          accepted_block_ids?: string[];
          accepted_by?: string | null;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          model?: string;
          page_id?: string;
          prompt_version?: string;
          proposal_json?: Json;
          selected_approved_claim_ids?: string[];
          selected_source_document_ids?: string[];
          selected_source_excerpt_ids?: string[];
          status?: string;
          updated_at?: string;
          warnings?: Json;
        };
        Relationships: [];
      };
      news_posts: {
        Row: {
          body: string;
          cover_alt: string | null;
          cover_url: string | null;
          created_at: string;
          excerpt: string | null;
          meta_description: string | null;
          id: string;
          published_at: string | null;
          seo_title: string | null;
          slug: string;
          status: string;
          title: string;
          updated_at: string;
        };
        Insert: {
          body: string;
          cover_alt?: string | null;
          cover_url?: string | null;
          created_at?: string;
          excerpt?: string | null;
          meta_description?: string | null;
          id?: string;
          published_at?: string | null;
          seo_title?: string | null;
          slug: string;
          status?: string;
          title: string;
          updated_at?: string;
        };
        Update: {
          body?: string;
          cover_alt?: string | null;
          cover_url?: string | null;
          created_at?: string;
          excerpt?: string | null;
          meta_description?: string | null;
          id?: string;
          published_at?: string | null;
          seo_title?: string | null;
          slug?: string;
          status?: string;
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      case_studies: {
        Row: {
          body: string;
          cover_alt: string | null;
          cover_url: string | null;
          created_at: string;
          excerpt: string | null;
          featured: boolean;
          id: string;
          location_count: number | null;
          location_types: string[];
          machine_count: number | null;
          member_name: string;
          member_role: string | null;
          monthly_revenue_usd: number | null;
          months_to_result: number | null;
          prior_occupation: string | null;
          published_at: string | null;
          quote: string | null;
          quote_attribution: string | null;
          related_slugs: string[];
          slug: string;
          stats: Json;
          status: string;
          tags: string[];
          title: string;
          updated_at: string;
          youtube_video_id: string | null;
        };
        Insert: {
          body?: string;
          cover_alt?: string | null;
          cover_url?: string | null;
          created_at?: string;
          excerpt?: string | null;
          featured?: boolean;
          id?: string;
          location_count?: number | null;
          location_types?: string[];
          machine_count?: number | null;
          member_name: string;
          member_role?: string | null;
          monthly_revenue_usd?: number | null;
          months_to_result?: number | null;
          prior_occupation?: string | null;
          published_at?: string | null;
          quote?: string | null;
          quote_attribution?: string | null;
          related_slugs?: string[];
          slug: string;
          stats?: Json;
          status?: string;
          tags?: string[];
          title: string;
          updated_at?: string;
          youtube_video_id?: string | null;
        };
        Update: {
          body?: string;
          cover_alt?: string | null;
          cover_url?: string | null;
          created_at?: string;
          excerpt?: string | null;
          featured?: boolean;
          id?: string;
          location_count?: number | null;
          location_types?: string[];
          machine_count?: number | null;
          member_name?: string;
          member_role?: string | null;
          monthly_revenue_usd?: number | null;
          months_to_result?: number | null;
          prior_occupation?: string | null;
          published_at?: string | null;
          quote?: string | null;
          quote_attribution?: string | null;
          related_slugs?: string[];
          slug?: string;
          stats?: Json;
          status?: string;
          tags?: string[];
          title?: string;
          updated_at?: string;
          youtube_video_id?: string | null;
        };
        Relationships: [];
      };
      page_revisions: {
        Row: {
          content_snapshot: Json;
          created_at: string;
          created_by: string | null;
          id: string;
          label: string | null;
          page_id: string;
          revision_type: string;
          seo_snapshot: Json;
        };
        Insert: {
          content_snapshot: Json;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          label?: string | null;
          page_id: string;
          revision_type: string;
          seo_snapshot?: Json;
        };
        Update: {
          content_snapshot?: Json;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          label?: string | null;
          page_id?: string;
          revision_type?: string;
          seo_snapshot?: Json;
        };
        Relationships: [];
      };
      page_preview_tokens: {
        Row: {
          created_at: string;
          created_by: string | null;
          expires_at: string;
          id: string;
          page_id: string;
          revoked_at: string | null;
          token_hash: string;
          token_prefix: string;
        };
        Insert: {
          created_at?: string;
          created_by?: string | null;
          expires_at: string;
          id?: string;
          page_id: string;
          revoked_at?: string | null;
          token_hash: string;
          token_prefix: string;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          expires_at?: string;
          id?: string;
          page_id?: string;
          revoked_at?: string | null;
          token_hash?: string;
          token_prefix?: string;
        };
        Relationships: [];
      };
      redirects: {
        Row: {
          created_at: string;
          created_by: string | null;
          created_reason: string;
          destination_path: string;
          id: string;
          page_id: string | null;
          source_path: string;
          status_code: number;
        };
        Insert: {
          created_at?: string;
          created_by?: string | null;
          created_reason?: string;
          destination_path: string;
          id?: string;
          page_id?: string | null;
          source_path: string;
          status_code?: number;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          created_reason?: string;
          destination_path?: string;
          id?: string;
          page_id?: string | null;
          source_path?: string;
          status_code?: number;
        };
        Relationships: [];
      };
      seo_content_pieces: {
        Row: {
          draft_file: string | null;
          hub: number;
          id: string;
          last_refreshed_at: string | null;
          notes: string | null;
          primary_keyword: string;
          priority: string;
          sequence_week: number | null;
          slug: string;
          status: string;
          title: string;
          updated_at: string;
          verify_flags: number;
          word_count: number | null;
        };
        Insert: {
          draft_file?: string | null;
          hub: number;
          id: string;
          last_refreshed_at?: string | null;
          notes?: string | null;
          primary_keyword: string;
          priority?: string;
          sequence_week?: number | null;
          slug: string;
          status?: string;
          title: string;
          updated_at?: string;
          verify_flags?: number;
          word_count?: number | null;
        };
        Update: {
          draft_file?: string | null;
          hub?: number;
          id?: string;
          last_refreshed_at?: string | null;
          notes?: string | null;
          primary_keyword?: string;
          priority?: string;
          sequence_week?: number | null;
          slug?: string;
          status?: string;
          title?: string;
          updated_at?: string;
          verify_flags?: number;
          word_count?: number | null;
        };
        Relationships: [];
      };
      seo_gsc_daily: {
        Row: {
          brand_clicks: number;
          brand_impressions: number;
          clicks: number;
          day: string;
          impressions: number;
          position: number | null;
          synced_at: string;
        };
        Insert: {
          brand_clicks?: number;
          brand_impressions?: number;
          clicks?: number;
          day: string;
          impressions?: number;
          position?: number | null;
          synced_at?: string;
        };
        Update: {
          brand_clicks?: number;
          brand_impressions?: number;
          clicks?: number;
          day?: string;
          impressions?: number;
          position?: number | null;
          synced_at?: string;
        };
        Relationships: [];
      };
      seo_gsc_page_daily: {
        Row: {
          clicks: number;
          day: string;
          impressions: number;
          page: string;
          position: number | null;
          synced_at: string;
        };
        Insert: {
          clicks?: number;
          day: string;
          impressions?: number;
          page: string;
          position?: number | null;
          synced_at?: string;
        };
        Update: {
          clicks?: number;
          day?: string;
          impressions?: number;
          page?: string;
          position?: number | null;
          synced_at?: string;
        };
        Relationships: [];
      };
      seo_gsc_query_daily: {
        Row: {
          clicks: number;
          day: string;
          impressions: number;
          page: string;
          position: number | null;
          query: string;
          synced_at: string;
        };
        Insert: {
          clicks?: number;
          day: string;
          impressions?: number;
          page: string;
          position?: number | null;
          query: string;
          synced_at?: string;
        };
        Update: {
          clicks?: number;
          day?: string;
          impressions?: number;
          page?: string;
          position?: number | null;
          query?: string;
          synced_at?: string;
        };
        Relationships: [];
      };
      seo_keyword_volume_monthly: {
        Row: {
          keyword: string;
          month: string;
          volume: number;
        };
        Insert: {
          keyword: string;
          month: string;
          volume: number;
        };
        Update: {
          keyword?: string;
          month?: string;
          volume?: number;
        };
        Relationships: [];
      };
      seo_keywords: {
        Row: {
          competition: number | null;
          cpc: number | null;
          created_at: string;
          hub: string | null;
          kd: number | null;
          keyword: string;
          piece_ids: string[];
          role: string;
          tracked: boolean;
          updated_at: string;
          volume: number | null;
        };
        Insert: {
          competition?: number | null;
          cpc?: number | null;
          created_at?: string;
          hub?: string | null;
          kd?: number | null;
          keyword: string;
          piece_ids?: string[];
          role?: string;
          tracked?: boolean;
          updated_at?: string;
          volume?: number | null;
        };
        Update: {
          competition?: number | null;
          cpc?: number | null;
          created_at?: string;
          hub?: string | null;
          kd?: number | null;
          keyword?: string;
          piece_ids?: string[];
          role?: string;
          tracked?: boolean;
          updated_at?: string;
          volume?: number | null;
        };
        Relationships: [];
      };
      seo_ai_checks: {
        Row: {
          cited_hosts: string[];
          cites_site: boolean;
          cites_youtube: boolean;
          day: string;
          engine: string;
          mentions_vp: boolean;
          query: string;
          synced_at: string;
          vp_position: number | null;
        };
        Insert: {
          cited_hosts?: string[];
          cites_site?: boolean;
          cites_youtube?: boolean;
          day: string;
          engine: string;
          mentions_vp?: boolean;
          query: string;
          synced_at?: string;
          vp_position?: number | null;
        };
        Update: {
          cited_hosts?: string[];
          cites_site?: boolean;
          cites_youtube?: boolean;
          day?: string;
          engine?: string;
          mentions_vp?: boolean;
          query?: string;
          synced_at?: string;
          vp_position?: number | null;
        };
        Relationships: [];
      };
      seo_baselines: {
        Row: {
          created_at: string;
          day: string;
          detail: Json;
          metric: string;
          value: number | null;
        };
        Insert: {
          created_at?: string;
          day: string;
          detail?: Json;
          metric: string;
          value?: number | null;
        };
        Update: {
          created_at?: string;
          day?: string;
          detail?: Json;
          metric?: string;
          value?: number | null;
        };
        Relationships: [];
      };
      seo_monthly_reviews: {
        Row: {
          answers: Json;
          created_at: string;
          month: string;
          reviewed_by: string | null;
          snapshot: Json;
          updated_at: string;
        };
        Insert: {
          answers?: Json;
          created_at?: string;
          month: string;
          reviewed_by?: string | null;
          snapshot?: Json;
          updated_at?: string;
        };
        Update: {
          answers?: Json;
          created_at?: string;
          month?: string;
          reviewed_by?: string | null;
          snapshot?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
      seo_rank_snapshots: {
        Row: {
          ai_overview: boolean;
          aio_cites_site: boolean;
          aio_cites_youtube: boolean;
          aio_refs: string[];
          day: string;
          keyword: string;
          serp_features: string[];
          synced_at: string;
          top10: Json;
          vp_position: number | null;
          vp_url: string | null;
        };
        Insert: {
          ai_overview?: boolean;
          aio_cites_site?: boolean;
          aio_cites_youtube?: boolean;
          aio_refs?: string[];
          day: string;
          keyword: string;
          serp_features?: string[];
          synced_at?: string;
          top10?: Json;
          vp_position?: number | null;
          vp_url?: string | null;
        };
        Update: {
          ai_overview?: boolean;
          aio_cites_site?: boolean;
          aio_cites_youtube?: boolean;
          aio_refs?: string[];
          day?: string;
          keyword?: string;
          serp_features?: string[];
          synced_at?: string;
          top10?: Json;
          vp_position?: number | null;
          vp_url?: string | null;
        };
        Relationships: [];
      };
      seo_tasks: {
        Row: {
          created_at: string;
          created_by: string;
          detail: string | null;
          done_at: string | null;
          due_date: string | null;
          evidence: Json;
          id: string;
          metrics_after_14: Json | null;
          metrics_after_28: Json | null;
          metrics_at_done: Json | null;
          owner: string | null;
          phase: string | null;
          piece_id: string | null;
          priority: string;
          seed_key: string | null;
          status: string;
          subject: string | null;
          title: string;
          trigger_code: number | null;
          type: string;
          updated_at: string;
          url: string | null;
        };
        Insert: {
          created_at?: string;
          created_by?: string;
          detail?: string | null;
          done_at?: string | null;
          due_date?: string | null;
          evidence?: Json;
          id?: string;
          metrics_after_14?: Json | null;
          metrics_after_28?: Json | null;
          metrics_at_done?: Json | null;
          owner?: string | null;
          phase?: string | null;
          piece_id?: string | null;
          priority?: string;
          seed_key?: string | null;
          status?: string;
          subject?: string | null;
          title: string;
          trigger_code?: number | null;
          type: string;
          updated_at?: string;
          url?: string | null;
        };
        Update: {
          created_at?: string;
          created_by?: string;
          detail?: string | null;
          done_at?: string | null;
          due_date?: string | null;
          evidence?: Json;
          id?: string;
          metrics_after_14?: Json | null;
          metrics_after_28?: Json | null;
          metrics_at_done?: Json | null;
          owner?: string | null;
          phase?: string | null;
          piece_id?: string | null;
          priority?: string;
          seed_key?: string | null;
          status?: string;
          subject?: string | null;
          title?: string;
          trigger_code?: number | null;
          type?: string;
          updated_at?: string;
          url?: string | null;
        };
        Relationships: [];
      };
      social_account_daily: {
        Row: {
          brand_id: string;
          day: string;
          followers: number | null;
          impressions: number | null;
          interactions: number | null;
          network: string;
          posts: number | null;
          reach: number | null;
          synced_at: string;
        };
        Insert: {
          brand_id: string;
          day: string;
          followers?: number | null;
          impressions?: number | null;
          interactions?: number | null;
          network: string;
          posts?: number | null;
          reach?: number | null;
          synced_at?: string;
        };
        Update: {
          brand_id?: string;
          day?: string;
          followers?: number | null;
          impressions?: number | null;
          interactions?: number | null;
          network?: string;
          posts?: number | null;
          reach?: number | null;
          synced_at?: string;
        };
        Relationships: [];
      };
      seo_gsc_query_totals_daily: {
        Row: {
          clicks: number;
          day: string;
          impressions: number;
          position: number | null;
          query: string;
          synced_at: string;
        };
        Insert: {
          clicks?: number;
          day: string;
          impressions?: number;
          position?: number | null;
          query: string;
          synced_at?: string;
        };
        Update: {
          clicks?: number;
          day?: string;
          impressions?: number;
          position?: number | null;
          query?: string;
          synced_at?: string;
        };
        Relationships: [];
      };
      dataforseo_spend: {
        Row: {
          calls: number;
          endpoint: string;
          month: string;
          usd: number;
        };
        Insert: {
          calls?: number;
          endpoint: string;
          month: string;
          usd?: number;
        };
        Update: {
          calls?: number;
          endpoint?: string;
          month?: string;
          usd?: number;
        };
        Relationships: [];
      };
      seo_competitor_keywords: {
        Row: {
          domain: string;
          keyword: string;
          month: string;
          position: number | null;
          url: string | null;
          volume: number | null;
        };
        Insert: {
          domain: string;
          keyword: string;
          month: string;
          position?: number | null;
          url?: string | null;
          volume?: number | null;
        };
        Update: {
          domain?: string;
          keyword?: string;
          month?: string;
          position?: number | null;
          url?: string | null;
          volume?: number | null;
        };
        Relationships: [];
      };
      seo_pages: {
        Row: {
          archive_behavior: string;
          archive_redirect_url: string | null;
          archived_at: string | null;
          canonical_url: string | null;
          created_at: string;
          created_by: string | null;
          draft_content: Json;
          draft_settings: Json;
          campaign_label: string | null;
          footer_variant: Json;
          funnel_stage: string | null;
          id: string;
          internal_tags: string[];
          lifecycle_status: string;
          meta_description: string | null;
          next_review_at: string | null;
          noindex: boolean;
          og_asset_id: string | null;
          og_description: string | null;
          og_title: string | null;
          page_type: string;
          published_at: string | null;
          published_content: Json | null;
          published_revision_id: string | null;
          review_period_months: number;
          route_path: string;
          route_prefix: string;
          scheduled_publish_at: string | null;
          scheduled_publish_attempts: number;
          scheduled_publish_error: string | null;
          scheduled_publish_last_attempt_at: string | null;
          scheduled_publish_locked_at: string | null;
          scheduled_publish_status: string;
          seo_title: string | null;
          sitemap_enabled: boolean;
          slug: string;
          status: string;
          structured_data_settings: Json;
          target_keyword: string | null;
          template_key: string;
          title: string;
          topic_cluster: string | null;
          updated_at: string;
          updated_by: string | null;
        };
        Insert: {
          archive_behavior?: string;
          archive_redirect_url?: string | null;
          archived_at?: string | null;
          canonical_url?: string | null;
          created_at?: string;
          created_by?: string | null;
          draft_content?: Json;
          draft_settings?: Json;
          campaign_label?: string | null;
          footer_variant?: Json;
          funnel_stage?: string | null;
          id?: string;
          internal_tags?: string[];
          lifecycle_status?: string;
          meta_description?: string | null;
          next_review_at?: string | null;
          noindex?: boolean;
          og_asset_id?: string | null;
          og_description?: string | null;
          og_title?: string | null;
          page_type?: string;
          published_at?: string | null;
          published_content?: Json | null;
          published_revision_id?: string | null;
          review_period_months?: number;
          route_path?: string;
          route_prefix?: string;
          scheduled_publish_at?: string | null;
          scheduled_publish_attempts?: number;
          scheduled_publish_error?: string | null;
          scheduled_publish_last_attempt_at?: string | null;
          scheduled_publish_locked_at?: string | null;
          scheduled_publish_status?: string;
          seo_title?: string | null;
          sitemap_enabled?: boolean;
          slug: string;
          status?: string;
          structured_data_settings?: Json;
          target_keyword?: string | null;
          template_key?: string;
          title: string;
          topic_cluster?: string | null;
          updated_at?: string;
          updated_by?: string | null;
        };
        Update: {
          archive_behavior?: string;
          archive_redirect_url?: string | null;
          archived_at?: string | null;
          canonical_url?: string | null;
          created_at?: string;
          created_by?: string | null;
          draft_content?: Json;
          draft_settings?: Json;
          campaign_label?: string | null;
          footer_variant?: Json;
          funnel_stage?: string | null;
          id?: string;
          internal_tags?: string[];
          lifecycle_status?: string;
          meta_description?: string | null;
          next_review_at?: string | null;
          noindex?: boolean;
          og_asset_id?: string | null;
          og_description?: string | null;
          og_title?: string | null;
          page_type?: string;
          published_at?: string | null;
          published_content?: Json | null;
          published_revision_id?: string | null;
          review_period_months?: number;
          route_path?: string;
          route_prefix?: string;
          scheduled_publish_at?: string | null;
          scheduled_publish_attempts?: number;
          scheduled_publish_error?: string | null;
          scheduled_publish_last_attempt_at?: string | null;
          scheduled_publish_locked_at?: string | null;
          scheduled_publish_status?: string;
          seo_title?: string | null;
          sitemap_enabled?: boolean;
          slug?: string;
          status?: string;
          structured_data_settings?: Json;
          target_keyword?: string | null;
          template_key?: string;
          title?: string;
          topic_cluster?: string | null;
          updated_at?: string;
          updated_by?: string | null;
        };
        Relationships: [];
      };
      public_request_hits: {
        Row: {
          action: string;
          email_hash: string | null;
          id: number;
          ip: string | null;
          occurred_at: string;
        };
        Insert: {
          action: string;
          email_hash?: string | null;
          id?: number;
          ip?: string | null;
          occurred_at?: string;
        };
        Update: {
          action?: string;
          email_hash?: string | null;
          id?: number;
          ip?: string | null;
          occurred_at?: string;
        };
        Relationships: [];
      };
      popups: {
        Row: {
          accent_color: string | null;
          body: string;
          created_at: string;
          created_by: string | null;
          dismiss_text: string | null;
          eyebrow: string | null;
          featured_value_label: string | null;
          featured_value_note: string | null;
          featured_value_value: string | null;
          frequency: string;
          headline: string;
          id: string;
          offer_code: string | null;
          primary_cta_href: string;
          primary_cta_label: string;
          secondary_cta_href: string | null;
          secondary_cta_label: string | null;
          status: string;
          target_url_patterns: string[];
          exclude_url_patterns: string[] | null;
          include_homepage: boolean | null;
          exclude_homepage: boolean | null;
          trigger: string;
          trigger_threshold: number | null;
          updated_at: string;
          updated_by: string | null;
        };
        Insert: {
          accent_color?: string | null;
          body: string;
          created_at?: string;
          created_by?: string | null;
          dismiss_text?: string | null;
          eyebrow?: string | null;
          featured_value_label?: string | null;
          featured_value_note?: string | null;
          featured_value_value?: string | null;
          frequency?: string;
          headline: string;
          id?: string;
          offer_code?: string | null;
          primary_cta_href: string;
          primary_cta_label: string;
          secondary_cta_href?: string | null;
          secondary_cta_label?: string | null;
          status?: string;
          target_url_patterns?: string[];
          exclude_url_patterns?: string[] | null;
          include_homepage?: boolean | null;
          exclude_homepage?: boolean | null;
          trigger: string;
          trigger_threshold?: number | null;
          updated_at?: string;
          updated_by?: string | null;
        };
        Update: {
          accent_color?: string | null;
          body?: string;
          created_at?: string;
          created_by?: string | null;
          dismiss_text?: string | null;
          eyebrow?: string | null;
          featured_value_label?: string | null;
          featured_value_note?: string | null;
          featured_value_value?: string | null;
          frequency?: string;
          headline?: string;
          id?: string;
          offer_code?: string | null;
          primary_cta_href?: string;
          primary_cta_label?: string;
          secondary_cta_href?: string | null;
          secondary_cta_label?: string | null;
          status?: string;
          target_url_patterns?: string[];
          exclude_url_patterns?: string[] | null;
          include_homepage?: boolean | null;
          exclude_homepage?: boolean | null;
          trigger?: string;
          trigger_threshold?: number | null;
          updated_at?: string;
          updated_by?: string | null;
        };
        Relationships: [];
      };
      popup_events: {
        Row: {
          event_type: string;
          id: number;
          occurred_at: string;
          page_path: string | null;
          popup_id: string;
        };
        Insert: {
          event_type: string;
          id?: number;
          occurred_at?: string;
          page_path?: string | null;
          popup_id: string;
        };
        Update: {
          event_type?: string;
          id?: number;
          occurred_at?: string;
          page_path?: string | null;
          popup_id?: string;
        };
        Relationships: [];
      };
      chatbot_config: {
        Row: {
          avatar_url: string | null;
          brand_color: string | null;
          capture_aggressiveness: string;
          capture_mode: string;
          enabled: boolean;
          exit_intent_capture: boolean;
          follow_up_message: string | null;
          greeting: string | null;
          id: number;
          idle_trigger_seconds: number;
          knowledge_base: string | null;
          lead_routing_emails: string | null;
          support_email: string | null;
          model: string;
          notify_enabled: boolean;
          persona_name: string;
          quick_actions: Json;
          starter_questions: Json;
          teaser_text: string | null;
          updated_at: string;
        };
        Insert: {
          avatar_url?: string | null;
          brand_color?: string | null;
          capture_aggressiveness?: string;
          capture_mode?: string;
          enabled?: boolean;
          exit_intent_capture?: boolean;
          follow_up_message?: string | null;
          greeting?: string | null;
          id?: number;
          idle_trigger_seconds?: number;
          knowledge_base?: string | null;
          lead_routing_emails?: string | null;
          support_email?: string | null;
          model?: string;
          notify_enabled?: boolean;
          persona_name?: string;
          quick_actions?: Json;
          starter_questions?: Json;
          teaser_text?: string | null;
          updated_at?: string;
        };
        Update: {
          avatar_url?: string | null;
          brand_color?: string | null;
          capture_aggressiveness?: string;
          capture_mode?: string;
          enabled?: boolean;
          exit_intent_capture?: boolean;
          follow_up_message?: string | null;
          greeting?: string | null;
          id?: number;
          idle_trigger_seconds?: number;
          knowledge_base?: string | null;
          lead_routing_emails?: string | null;
          support_email?: string | null;
          model?: string;
          notify_enabled?: boolean;
          persona_name?: string;
          quick_actions?: Json;
          starter_questions?: Json;
          teaser_text?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      chatbot_conversations: {
        Row: {
          attribution_source: string | null;
          booked_event_uri: string | null;
          call_booked_at: string | null;
          captured_email: string | null;
          captured_name: string | null;
          captured_phone: string | null;
          created_at: string;
          handed_off_at: string | null;
          handoff_reason: string | null;
          handoff_emailed_at: string | null;
          handoff_emailed_to: string | null;
          handoff_email_error: string | null;
          id: string;
          last_message_at: string;
          lead_submission_id: string | null;
          message_count: number;
          messages: Json;
          page_url: string | null;
          prospect_profile: Json | null;
          prospect_profile_emailed_at: string | null;
          session_id: string;
          status: string;
          user_agent: string | null;
          visitor_hash: string | null;
        };
        Insert: {
          attribution_source?: string | null;
          booked_event_uri?: string | null;
          call_booked_at?: string | null;
          captured_email?: string | null;
          captured_name?: string | null;
          captured_phone?: string | null;
          created_at?: string;
          handed_off_at?: string | null;
          handoff_reason?: string | null;
          handoff_emailed_at?: string | null;
          handoff_emailed_to?: string | null;
          handoff_email_error?: string | null;
          id?: string;
          last_message_at?: string;
          lead_submission_id?: string | null;
          message_count?: number;
          messages?: Json;
          page_url?: string | null;
          prospect_profile?: Json | null;
          prospect_profile_emailed_at?: string | null;
          session_id: string;
          status?: string;
          user_agent?: string | null;
          visitor_hash?: string | null;
        };
        Update: {
          attribution_source?: string | null;
          booked_event_uri?: string | null;
          call_booked_at?: string | null;
          captured_email?: string | null;
          captured_name?: string | null;
          captured_phone?: string | null;
          created_at?: string;
          handed_off_at?: string | null;
          handoff_reason?: string | null;
          handoff_emailed_at?: string | null;
          handoff_emailed_to?: string | null;
          handoff_email_error?: string | null;
          id?: string;
          last_message_at?: string;
          lead_submission_id?: string | null;
          message_count?: number;
          messages?: Json;
          page_url?: string | null;
          prospect_profile?: Json | null;
          prospect_profile_emailed_at?: string | null;
          session_id?: string;
          status?: string;
          user_agent?: string | null;
          visitor_hash?: string | null;
        };
        Relationships: [];
      };
      chatbot_unknown_questions: {
        Row: {
          answer: string | null;
          answered_at: string | null;
          ask_count: number;
          conversation_id: string | null;
          created_at: string;
          dedupe_key: string;
          id: string;
          last_asked_at: string;
          question: string;
          status: string;
        };
        Insert: {
          answer?: string | null;
          answered_at?: string | null;
          ask_count?: number;
          conversation_id?: string | null;
          created_at?: string;
          dedupe_key: string;
          id?: string;
          last_asked_at?: string;
          question: string;
          status?: string;
        };
        Update: {
          answer?: string | null;
          answered_at?: string | null;
          ask_count?: number;
          conversation_id?: string | null;
          created_at?: string;
          dedupe_key?: string;
          id?: string;
          last_asked_at?: string;
          question?: string;
          status?: string;
        };
        Relationships: [];
      };
      chatbot_conversation_flags: {
        Row: {
          conversation_id: string;
          created_at: string;
          created_by: string | null;
          flag: string;
          id: string;
          note: string | null;
        };
        Insert: {
          conversation_id: string;
          created_at?: string;
          created_by?: string | null;
          flag: string;
          id?: string;
          note?: string | null;
        };
        Update: {
          conversation_id?: string;
          created_at?: string;
          created_by?: string | null;
          flag?: string;
          id?: string;
          note?: string | null;
        };
        Relationships: [];
      };
      chatbot_learning_runs: {
        Row: {
          conversations_scanned: number;
          error: string | null;
          finished_at: string | null;
          id: string;
          ok: boolean | null;
          records_written: number;
          started_at: string;
        };
        Insert: {
          conversations_scanned?: number;
          error?: string | null;
          finished_at?: string | null;
          id?: string;
          ok?: boolean | null;
          records_written?: number;
          started_at?: string;
        };
        Update: {
          conversations_scanned?: number;
          error?: string | null;
          finished_at?: string | null;
          id?: string;
          ok?: boolean | null;
          records_written?: number;
          started_at?: string;
        };
        Relationships: [];
      };
      chatbot_learning_cases: {
        Row: {
          case_type: string;
          confidence: number;
          conversation_id: string | null;
          created_at: string;
          dedupe_key: string;
          evidence: Json | null;
          id: string;
          reason_summary: string;
          resolved_at: string | null;
          status: string;
        };
        Insert: {
          case_type: string;
          confidence?: number;
          conversation_id?: string | null;
          created_at?: string;
          dedupe_key: string;
          evidence?: Json | null;
          id?: string;
          reason_summary: string;
          resolved_at?: string | null;
          status?: string;
        };
        Update: {
          case_type?: string;
          confidence?: number;
          conversation_id?: string | null;
          created_at?: string;
          dedupe_key?: string;
          evidence?: Json | null;
          id?: string;
          reason_summary?: string;
          resolved_at?: string | null;
          status?: string;
        };
        Relationships: [];
      };
      chatbot_follow_up_tasks: {
        Row: {
          channel: string;
          conversation_id: string | null;
          created_at: string;
          dedupe_key: string;
          draft_body: string | null;
          draft_subject: string | null;
          due_at: string | null;
          id: string;
          learning_case_id: string | null;
          priority: number;
          reason_summary: string;
          status: string;
          task_type: string;
        };
        Insert: {
          channel?: string;
          conversation_id?: string | null;
          created_at?: string;
          dedupe_key: string;
          draft_body?: string | null;
          draft_subject?: string | null;
          due_at?: string | null;
          id?: string;
          learning_case_id?: string | null;
          priority?: number;
          reason_summary: string;
          status?: string;
          task_type: string;
        };
        Update: {
          channel?: string;
          conversation_id?: string | null;
          created_at?: string;
          dedupe_key?: string;
          draft_body?: string | null;
          draft_subject?: string | null;
          due_at?: string | null;
          id?: string;
          learning_case_id?: string | null;
          priority?: number;
          reason_summary?: string;
          status?: string;
          task_type?: string;
        };
        Relationships: [];
      };
      chatbot_insights: {
        Row: {
          affected_count: number;
          created_at: string;
          dedupe_key: string;
          evidence: Json | null;
          id: string;
          impact_score: number;
          insight_type: string;
          resolved_at: string | null;
          status: string;
          summary: string;
          title: string;
        };
        Insert: {
          affected_count?: number;
          created_at?: string;
          dedupe_key: string;
          evidence?: Json | null;
          id?: string;
          impact_score?: number;
          insight_type: string;
          resolved_at?: string | null;
          status?: string;
          summary: string;
          title: string;
        };
        Update: {
          affected_count?: number;
          created_at?: string;
          dedupe_key?: string;
          evidence?: Json | null;
          id?: string;
          impact_score?: number;
          insight_type?: string;
          resolved_at?: string | null;
          status?: string;
          summary?: string;
          title?: string;
        };
        Relationships: [];
      };
      chatbot_knowledge_suggestions: {
        Row: {
          affected_count: number;
          applied_at: string | null;
          created_at: string;
          dedupe_key: string;
          id: string;
          pattern_type: string;
          source_case_ids: string[] | null;
          status: string;
          suggested_text: string;
        };
        Insert: {
          affected_count?: number;
          applied_at?: string | null;
          created_at?: string;
          dedupe_key: string;
          id?: string;
          pattern_type: string;
          source_case_ids?: string[] | null;
          status?: string;
          suggested_text: string;
        };
        Update: {
          affected_count?: number;
          applied_at?: string | null;
          created_at?: string;
          dedupe_key?: string;
          id?: string;
          pattern_type?: string;
          source_case_ids?: string[] | null;
          status?: string;
          suggested_text?: string;
        };
        Relationships: [];
      };
      chatbot_site_recommendations: {
        Row: {
          created_at: string;
          dedupe_key: string;
          id: string;
          recommendation_type: string;
          status: string;
          suggested_body: string;
          suggested_title: string;
        };
        Insert: {
          created_at?: string;
          dedupe_key: string;
          id?: string;
          recommendation_type: string;
          status?: string;
          suggested_body: string;
          suggested_title: string;
        };
        Update: {
          created_at?: string;
          dedupe_key?: string;
          id?: string;
          recommendation_type?: string;
          status?: string;
          suggested_body?: string;
          suggested_title?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      ltf_report: {
        Row: {
          buyers: number | null;
          buyers_downloaded: number | null;
          checkout_starts: number | null;
          delivery_failures: number | null;
          fee_cents: number | null;
          free_orders: number | null;
          gross_cents: number | null;
          offer_views: number | null;
          payment_failures: number | null;
          refunded_cents: number | null;
          refunds: number | null;
          visitors: number | null;
        };
        Relationships: [];
      };
      published_seo_pages: {
        Row: {
          canonical_url: string | null;
          id: string;
          meta_description: string | null;
          noindex: boolean;
          page_type: string;
          published_at: string | null;
          published_content: Json | null;
          route_path: string;
          route_prefix: string;
          seo_title: string | null;
          sitemap_enabled: boolean;
          slug: string;
          structured_data_settings: Json;
          target_keyword: string | null;
          title: string;
          updated_at: string;
        };
        Insert: never;
        Update: never;
        Relationships: [];
      };
    };
    Functions: {
      apply_seo_page_revision_update_atomically: {
        Args: {
          p_actor_id: string | null;
          p_content_snapshot: Json;
          p_draft_content: Json;
          p_page_id: string;
          p_revision_label: string;
          p_revision_type: string;
          p_seo_patch: Json;
          p_seo_snapshot: Json;
        };
        Returns: Json;
      };
      archive_seo_page_atomically: {
        Args: {
          p_actor_id: string | null;
          p_archive_behavior: string;
          p_archive_redirect_url: string | null;
          p_archived_at: string;
          p_current_slug: string | null;
          p_page_id: string;
        };
        Returns: Json;
      };
      accept_ai_proposal_blocks: {
        Args: {
          p_accepted_at: string;
          p_accepted_block_ids: string[];
          p_actor_id: string | null;
          p_label: string;
          p_next_content: Json;
          p_page_id: string;
          p_proposal_id: string;
          p_seo_snapshot: Json;
        };
        Returns: Json;
      };
      chatbot_append_message: {
        Args: {
          p_conversation_id: string;
          p_message: Json;
        };
        Returns: undefined;
      };
      chatbot_log_unknown_question: {
        Args: {
          p_conversation_id: string;
          p_dedupe_key: string;
          p_question: string;
        };
        Returns: undefined;
      };
      record_video_view: {
        Args: {
          p_vp_session_id: string;
          p_embed_id: string;
          p_percent: number;
          p_page_path?: string | null;
          p_duration_seconds?: number | null;
          p_occurred_at?: string;
        };
        Returns: undefined;
      };
      is_app_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
      prune_seo_page_manual_save_revisions: {
        Args: {
          p_page_id: string;
          p_keep?: number;
        };
        Returns: number;
      };
      publish_seo_page_atomically: {
        Args: {
          p_actor_id: string | null;
          p_canonical_url: string | null;
          p_meta_description: string | null;
          p_noindex: boolean;
          p_page_id: string;
          p_published_at: string;
          p_published_content: Json;
          p_revision_label?: string | null;
          p_route_path: string;
          p_route_prefix: string;
          p_seo_snapshot: Json;
          p_seo_title: string | null;
          p_sitemap_enabled: boolean;
          p_slug: string;
          p_structured_data_settings: Json;
          p_target_keyword: string | null;
          p_title: string;
        };
        Returns: Json;
      };
      update_seo_page_slug_with_redirect: {
        Args: {
          p_actor_id: string | null;
          p_next_slug: string;
          p_next_route_path: string;
          p_next_route_prefix: string;
          p_page_id: string;
        };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const;
