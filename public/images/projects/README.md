# Project Images Directory

## Structure

```
public/images/projects/
├── training/          # Training project images
├── development/       # Development project images
├── ai-data/          # AI & Data project images
└── hr/               # HR project images
```

## How to Add Images

### 1. Add Image Files
Place your images in the appropriate category folder. For example:
```
public/images/projects/training/smkn64-1.jpg
public/images/projects/training/smkn64-2.jpg
public/images/projects/development/lms-dashboard.png
```

### 2. Update Project Data
Edit the corresponding project file in `src/data/projects/` and update the `images` array:

```javascript
images: [
  "/images/projects/training/smkn64-1.jpg",
  "/images/projects/training/smkn64-2.jpg",
  "/images/projects/training/smkn64-3.jpg"
]
```

## Supported Formats
- `.jpg` / `.jpeg`
- `.png`
- `.webp`
- `.svg`

## Recommended Image Specs
- **Resolution**: 1200x800px or 16:9 ratio
- **File size**: < 500KB (optimize for web)
- **Format**: WebP for best compression, or JPG/PNG

## Placeholder Images (Temporary)
Currently using Unsplash URLs as placeholders. Replace with your own images by:
1. Adding images to the appropriate folder
2. Updating the project data file with local paths
3. Using relative paths starting with `/images/projects/...`

## Example

Before (Unsplash):
```javascript
images: [
  "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1000"
]
```

After (Local):
```javascript
images: [
  "/images/projects/training/my-project-photo.jpg"
]
```
