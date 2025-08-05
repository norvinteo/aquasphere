# Image Integration Plan for Aquasphere Website

## Step-by-Step Image Implementation Guide

### Step 1: Create Image Directory Structure
```
assets/
├── images/
│   ├── hero/
│   │   └── hero-ocean-bg.webp
│   ├── about/
│   │   └── marine-professionals.webp
│   ├── services/
│   │   ├── marine-inspection.webp
│   │   ├── ship-agency.webp
│   │   └── marine-trading.webp
│   ├── contact/
│   │   └── malaysia-port.webp
│   └── patterns/
│       └── wave-pattern.png
```

### Step 2: HTML Updates Required

#### Hero Section Update
```html
<!-- Current -->
<section id="hero" class="hero">
    <div class="hero-background">
        <div class="wave-overlay"></div>
    </div>
    ...
</section>

<!-- Updated -->
<section id="hero" class="hero">
    <div class="hero-background">
        <img src="assets/images/hero/hero-ocean-bg.webp" alt="Cargo ships on ocean horizon at sunrise" class="hero-bg-image">
        <div class="hero-overlay"></div>
        <div class="wave-overlay"></div>
    </div>
    ...
</section>
```

#### About Section Update
```html
<!-- Add after .about-content -->
<div class="about-visual">
    <img src="assets/images/about/marine-professionals.webp" alt="Marine professionals reviewing navigation data" class="about-image">
</div>
```

#### Services Section Update
```html
<!-- Update each service-card -->
<div class="service-card">
    <div class="service-image">
        <img src="assets/images/services/marine-inspection.webp" alt="Marine surveyor inspecting vessel">
    </div>
    <div class="service-content">
        <div class="service-icon">
            <i class="fas fa-clipboard-check"></i>
        </div>
        <h3>Marine Inspection</h3>
        <p>...</p>
    </div>
</div>
```

### Step 3: CSS Updates Required

#### Hero Section Styles
```css
.hero-background {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
}

.hero-bg-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
}

.hero-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
        135deg,
        rgba(0, 92, 136, 0.8) 0%,
        rgba(60, 148, 27, 0.6) 100%
    );
}
```

#### About Section Styles
```css
.about-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
}

.about-visual {
    position: relative;
    overflow: hidden;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.about-image {
    width: 100%;
    height: auto;
    display: block;
    transition: transform 0.3s ease;
}

.about-visual:hover .about-image {
    transform: scale(1.05);
}
```

#### Services Section Styles
```css
.service-card {
    overflow: hidden;
    background: var(--white);
}

.service-image {
    width: 100%;
    height: 200px;
    overflow: hidden;
    position: relative;
}

.service-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.service-card:hover .service-image img {
    transform: scale(1.1);
}

.service-content {
    padding: 2rem;
}

.service-icon {
    position: absolute;
    top: -30px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--white);
    width: 60px;
    height: 60px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}
```

### Step 4: Performance Optimizations

#### Lazy Loading Implementation
```html
<img src="assets/images/services/marine-inspection.webp" 
     alt="Marine surveyor inspecting vessel"
     loading="lazy">
```

#### Responsive Images
```html
<picture>
    <source media="(max-width: 768px)" 
            srcset="assets/images/hero/hero-ocean-bg-mobile.webp">
    <source media="(min-width: 769px)" 
            srcset="assets/images/hero/hero-ocean-bg.webp">
    <img src="assets/images/hero/hero-ocean-bg.webp" 
         alt="Cargo ships on ocean horizon at sunrise">
</picture>
```

### Step 5: Image Optimization Checklist

- [ ] Compress all images to under 500KB
- [ ] Create 2x versions for retina displays
- [ ] Generate mobile-specific versions for hero image
- [ ] Add proper alt text for accessibility
- [ ] Implement lazy loading for below-fold images
- [ ] Test loading performance with Chrome DevTools
- [ ] Ensure images work with existing GSAP animations

### Step 6: Fallback Styles

```css
/* Fallback gradient if image fails to load */
.hero-background {
    background: linear-gradient(
        135deg,
        #f0f9ff 0%,
        #e6f7ff 100%
    );
}

/* Placeholder while images load */
.service-image {
    background-color: var(--light-gray);
    position: relative;
}

.service-image::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 50px;
    height: 50px;
    border: 3px solid var(--primary-green);
    border-radius: 50%;
    border-top-color: transparent;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    to { transform: translate(-50%, -50%) rotate(360deg); }
}
```

## Benefits of Image Integration

1. **Visual Appeal:** Professional imagery creates immediate trust and credibility
2. **Emotional Connection:** Marine imagery resonates with target audience
3. **Service Clarity:** Visual representation helps explain services better
4. **Brand Reinforcement:** Consistent imagery strengthens brand identity
5. **User Engagement:** Images break up text and improve readability
6. **SEO Benefits:** Properly tagged images can improve search visibility

## Mobile Considerations

- Hero image should be cropped differently for mobile (more vertical)
- Service images might be hidden on very small screens to save bandwidth
- Lazy loading is especially important for mobile users
- WebP format is used throughout for better compression and quality