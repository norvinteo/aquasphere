# Placeholder Image Creation Guide

Since you'll need to generate the actual images using the prompts provided, here's how to add temporary placeholder images for testing:

## Quick Placeholder Setup

You can use these free placeholder services to test the website while waiting for the actual images:

### 1. Hero Background
```
https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&h=1080&fit=crop
```
Deep blue ocean view that matches brand colors.

### 2. About Section
```
https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop
```
Professional team in business setting.

### 3. Marine Inspection
```
https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=600&h=400&fit=crop
```
Ship inspection related image.

### 4. Ship Agency
```
https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=600&h=400&fit=crop
```
Container ship at port.

### 5. Marine Trading
```
https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop
```
Trading/analytics screens.

### 6. Contact Background
```
https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop
```
Port at dusk/evening.

## How to Download and Use

1. Create placeholder images using curl:
```bash
# Hero image
curl -o assets/images/hero/hero-ocean-bg.jpg "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&h=1080&fit=crop"

# About image
curl -o assets/images/about/marine-professionals.jpg "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop"

# Service images
curl -o assets/images/services/marine-inspection.jpg "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=600&h=400&fit=crop"
curl -o assets/images/services/ship-agency.jpg "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=600&h=400&fit=crop"
curl -o assets/images/services/marine-trading.jpg "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop"

# Contact background
curl -o assets/images/contact/malaysia-port.jpg "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop"
```

2. For mobile hero image, create a cropped version:
```bash
# You'll need to manually crop or use an image editor
# For now, use the same image
cp assets/images/hero/hero-ocean-bg.jpg assets/images/hero/hero-ocean-bg-mobile.jpg
```

## Alternative: Solid Color Placeholders

If you prefer to use solid colors instead:

1. Create colored placeholder images using ImageMagick:
```bash
# Install ImageMagick first if needed
# brew install imagemagick (on Mac)

# Create blue placeholder for hero
convert -size 1920x1080 xc:'#005C88' assets/images/hero/hero-ocean-bg.jpg

# Create green placeholder for about
convert -size 800x600 xc:'#3C941B' assets/images/about/marine-professionals.jpg

# Create service placeholders
convert -size 600x400 xc:'#005C88' assets/images/services/marine-inspection.jpg
convert -size 600x400 xc:'#3C941B' assets/images/services/ship-agency.jpg
convert -size 600x400 xc:'#005C88' assets/images/services/marine-trading.jpg

# Create contact placeholder
convert -size 1200x600 xc:'#666666' assets/images/contact/malaysia-port.jpg
```

## Notes

- These are temporary placeholders for development
- Replace with actual generated images using the prompts in `image-prompts.md`
- The website is fully functional with or without images due to fallback styles
- All images have proper alt text for accessibility