const { createClient } = require('@supabase/supabase-js');
const path = require('path');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
const BUCKET_NAME = process.env.SUPABASE_BUCKET || 'uploads';

let supabase = null;
if (supabaseUrl && supabaseKey) {
  supabase = createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false },
  });
}

/**
 * Upload a file buffer to Supabase Storage bucket
 * @param {Buffer} buffer - File buffer from multer
 * @param {string} originalName - Original filename
 * @param {string} mimeType - File mimetype
 * @returns {Promise<{ publicUrl: string, filePath: string }>}
 */
async function uploadToSupabase(buffer, originalName, mimeType) {
  if (!supabase) {
    // Re-check in case env was loaded late
    const currentUrl = process.env.SUPABASE_URL;
    const currentKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
    if (currentUrl && currentKey) {
      supabase = createClient(currentUrl, currentKey, {
        auth: { persistSession: false },
      });
    } else {
      throw new Error('Supabase client is not configured. Please check SUPABASE_URL and SUPABASE_ANON_KEY / SUPABASE_SERVICE_ROLE_KEY in .env');
    }
  }

  const sanitizedOriginalName = (originalName || 'cv').replace(/[^a-zA-Z0-9._-]/g, '_');
  const ext = path.extname(sanitizedOriginalName) || '';
  const baseName = path.basename(sanitizedOriginalName, ext);
  const uniqueName = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}_${baseName}${ext}`;
  const filePath = `resumes/${uniqueName}`;

  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filePath, buffer, {
      contentType: mimeType || 'application/octet-stream',
      upsert: false,
    });

  if (error) {
    console.error('Supabase upload error:', error);
    throw new Error(`Failed to upload to Supabase: ${error.message}`);
  }

  const { data: urlData } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(filePath);

  return {
    publicUrl: urlData.publicUrl,
    filePath,
  };
}

module.exports = {
  supabase,
  uploadToSupabase,
  BUCKET_NAME,
};
