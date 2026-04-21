import { supabase } from '../lib/supabase';

export type AITaskType = 'text-generation' | 'image-analysis' | 'summarization' | 'embedding';

export const AIService = {
  /**
   * Trigger an AI task via Supabase Edge Function
   */
  async processTask(type: AITaskType, input: any, workspaceId?: string) {
    const { data, error } = await supabase.functions.invoke('ai-processor', {
      body: {
        type,
        input,
        workspaceId,
      },
    });

    if (error) throw error;
    return data;
  },

  /**
   * Create a background AI job record (to be picked up by an Edge Function)
   */
  async createJob(userId: string, taskType: AITaskType, input: any, workspaceId?: string) {
    const { data, error } = await supabase
      .from('ai_jobs')
      .insert({
        user_id: userId,
        workspace_id: workspaceId,
        task_type: taskType,
        input_data: input,
        status: 'pending',
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Get the status of a background job
   */
  async getJobStatus(jobId: string) {
    const { data, error } = await supabase
      .from('ai_jobs')
      .select('*')
      .eq('id', jobId)
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Subscribe to job updates (Realtime)
   */
  subscribeToJob(jobId: string, onUpdate: (payload: any) => void) {
    return supabase
      .channel(`job-${jobId}`)
      .on(
        'postgres_changes',
        { event: 'UPDATE', filter: `id=eq.${jobId}`, schema: 'public', table: 'ai_jobs' },
        (payload) => onUpdate(payload.new)
      )
      .subscribe();
  }
};
