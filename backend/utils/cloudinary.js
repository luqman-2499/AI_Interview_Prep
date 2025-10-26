const cloudinary = require('cloudinary').v2;

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'dtxm7y4sz',
  api_key: process.env.CLOUDINARY_API_KEY || '735453195827512',
  api_secret: process.env.CLOUDINARY_API_SECRET || '7aM1LAk0UlSRYscxIWjZ2OLxChc',
});

// Upload image to Cloudinary
const uploadToCloudinary = async (file) => {
  try {
    if (!file) {
      throw new Error('No file provided');
    }

    // Upload image to Cloudinary
    const result = await cloudinary.uploader.upload(file.path, {
      folder: 'profile_pictures',
      transformation: [
        { width: 500, height: 500, crop: 'limit', quality: 'auto' },
      ],
    });

    return {
      success: true,
      imageUrl: result.secure_url,
      publicId: result.public_id,
    };
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

// Delete image from Cloudinary
const deleteFromCloudinary = async (publicId) => {
  try {
    if (!publicId) return;

    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error('Cloudinary delete error:', error);
  }
};

module.exports = {
  uploadToCloudinary,
  deleteFromCloudinary,
};