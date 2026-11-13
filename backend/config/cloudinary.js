const cloudinary = require('cloudinary').v2;
const streamifier = require('streamifier');
const path = require('path');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Upload a file buffer to Cloudinary
 * @param {Buffer} buffer - File buffer from multer
 * @param {string} originalName - Original filename
 * @param {string} mimeType - File mimetype
 * @returns {Promise<{ publicUrl: string, filePath: string }>}
 */
function uploadToCloudinary(buffer, originalName, mimeType) {
  return new Promise((resolve, reject) => {
    const sanitizedOriginalName = (originalName || 'cv').replace(/[^a-zA-Z0-9._-]/g, '_');
    const ext = path.extname(sanitizedOriginalName) || '';
    const baseName = path.basename(sanitizedOriginalName, ext);
    const uniqueName = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}_${baseName}`;

    // Cloudinary upload stream
    const cld_upload_stream = cloudinary.uploader.upload_stream(
      {
        folder: 'resumes',
        public_id: uniqueName,
        resource_type: 'auto', // Auto detects raw (pdf) or image
      },
      (error, result) => {
        if (error) {
          console.error('Cloudinary upload error:', error);
          return reject(new Error(`Failed to upload to Cloudinary: ${error.message}`));
        }
        
        // Return same structure as old Supabase to avoid breaking changes
        resolve({
          publicUrl: result.secure_url,
          filePath: result.public_id,
        });
      }
    );

    streamifier.createReadStream(buffer).pipe(cld_upload_stream);
  });
}

module.exports = {
  cloudinary,
  uploadToCloudinary,
};
