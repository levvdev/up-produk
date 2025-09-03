
import { Request, Response } from 'express';
import multer from 'multer';
import { Client } from '@replit/object-storage';

// Configure multer for memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// Create Object Storage client lazily
let client: Client | null = null;

function getClient(): Client {
  if (!client) {
    client = new Client();
  }
  return client;
}

export const uploadImage = upload.single('image');

export async function handleImageUpload(req: Request, res: Response) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Generate unique filename
    const timestamp = Date.now();
    const fileExtension = req.file.originalname.split('.').pop();
    const fileName = `products/${timestamp}.${fileExtension}`;

    // Upload to Object Storage
    await getClient().uploadFromBytes(fileName, req.file.buffer);

    // Return the Object Storage URL
    const imageUrl = `/api/images/${fileName}`;
    
    res.json({ url: imageUrl });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Upload failed' });
  }
}

export async function serveImage(req: Request, res: Response) {
  try {
    const fileName = req.params.fileName;
    const filePath = `products/${fileName}`;
    
    // Download from Object Storage
    const imageBuffer = await getClient().downloadAsBytes(filePath);
    
    // Set appropriate content type
    const fileExtension = fileName.split('.').pop()?.toLowerCase();
    let contentType = 'image/jpeg';
    
    switch (fileExtension) {
      case 'png':
        contentType = 'image/png';
        break;
      case 'gif':
        contentType = 'image/gif';
        break;
      case 'webp':
        contentType = 'image/webp';
        break;
    }
    
    res.set('Content-Type', contentType);
    res.set('Cache-Control', 'public, max-age=31536000'); // Cache for 1 year
    res.send(imageBuffer);
  } catch (error) {
    console.error('Serve image error:', error);
    res.status(404).json({ error: 'Image not found' });
  }
}
