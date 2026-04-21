import { supabase } from '../lib/supabase';

export const StorageService = {
  /**
   * Upload a file to a specific workspace bucket
   */
  async uploadFile(file: File, workspaceId: string, path: string = 'general') {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
    const fullPath = `${workspaceId}/${path}/${fileName}`;

    // 1. Upload to Supabase Storage
    const { error: uploadError } = await supabase.storage
      .from('assets')
      .upload(fullPath, file);

    if (uploadError) throw uploadError;

    // 2. Log asset metadata in Database
    const { data: asset, error: dbError } = await supabase
      .from('assets')
      .insert({
        workspace_id: workspaceId,
        storage_path: fullPath,
        file_name: file.name,
        content_type: file.type,
        file_size: file.size,
      })
      .select()
      .single();

    if (dbError) throw dbError;
    return asset;
  },

  /**
   * Get a temporary signed URL for a private file
   */
  async getSignedUrl(storagePath: string, expiresIn: number = 3600) {
    const { data, error } = await supabase.storage
      .from('assets')
      .createSignedUrl(storagePath, expiresIn);

    if (error) throw error;
    return data.signedUrl;
  },

  /**
   * Delete an asset and its file
   */
  async deleteAsset(assetId: string, storagePath: string) {
    // Delete file from storage
    const { error: storageError } = await supabase.storage
      .from('assets')
      .remove([storagePath]);

    if (storageError) throw storageError;

    // Delete metadata from DB
    const { error: dbError } = await supabase
      .from('assets')
      .delete()
      .eq('id', assetId);

    if (dbError) throw dbError;
  }
};
