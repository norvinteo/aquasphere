# Aquasphere Marine Services - One-Page Website Content Plan

## Project Overview
**Client:** Aquasphere Marine Services  
**Type:** One-page corporate website  
**Purpose:** Simple online presence for marine services company  
**SEO:** Not required (as per client brief)

## Key Requirements from Client Brief
- Keep it simple and general
- Focus on marine services without locking down specific offerings
- Services to include: Marine Inspection, Ship Agency, Brokerage/Trading
- Position as "One-Stop Solution" company
- No SEO optimization needed
- Just need contact information

## Brand Guidelines Summary
- **Primary Color:** #3C941B (Green) - Growth, reliability
- **Secondary Color:** #005C88 (Blue) - Trust, marine connection
- **Primary Font:** Raleway - Headlines and titles
- **Secondary Font:** Inter - Body text and UI elements
- **Logo Elements:** Droplet + Wave symbolizing marine expertise and partnership

## One-Page Website Structure

### 1. Hero Section
**Purpose:** Immediate brand impact and value proposition

**Content:**
- **Headline:** "Your One-Stop Marine Solutions Partner"
- **Subheadline:** "Comprehensive marine services delivered with expertise and trust"
- **Background:** Full-width ocean/marine imagery with subtle overlay
- **Logo:** Main logo (droplet on wave version)
- **CTA Button:** "Explore Our Services" (smooth scroll to services section)

### 2. About Section
**Purpose:** Brief company introduction establishing credibility

**Content:**
- **Headline:** "Marine Excellence, Simplified"
- **Text:** "At Aquasphere Marine Services, we streamline your marine operations with comprehensive solutions. From inspection to trading, we handle every aspect of your marine needs with professional expertise and proven reliability."
- **Key Points:**
  - Experienced marine professionals
  - End-to-end service solutions
  - Global reach, local expertise
- **Visual:** Company icon or team photo

### 3. Services Section
**Purpose:** Overview of service offerings (kept general as requested)

**Layout:** 3-column grid with icon cards

**Service 1: Marine Inspection**
- **Icon:** Professional inspection/certification icon (e.g., clipboard with checkmark or shield with checkmark)
- **Title:** "Marine Inspection"
- **Description:** "Comprehensive vessel inspections and surveys conducted by certified marine professionals, ensuring compliance and safety standards."

**Service 2: Ship Agency**
- **Icon:** Professional anchor or ship wheel icon
- **Title:** "Ship Agency Services"
- **Description:** "Full-service ship agency support including port clearances, crew changes, and vessel logistics management."

**Service 3: Brokerage & Trading**
- **Icon:** Professional chart/graph or balance scale icon
- **Title:** "Marine Brokerage & Trading"
- **Description:** "Expert brokerage services and trading solutions for vessels, equipment, and marine resources."

### 4. Why Choose Us Section
**Purpose:** Differentiation and value proposition

**Content:**
- **Headline:** "Your Trusted Marine Partner"
- **Three Value Points:**
  1. **One-Stop Solution:** "All your marine needs under one roof"
  2. **Expert Team:** "Decades of combined industry experience"
  3. **Global Network:** "International reach with local expertise"
- **Background:** Subtle wave pattern using brand colors

### 5. Contact Section
**Purpose:** Easy contact and location information

**Content:**
- **Headline:** "Get In Touch"
- **Direct Contact Info Layout:** Two-column grid
  - **Left Column:**
    - Phone number with icon
    - Email address with icon
    - Office address with icon
    - Operating hours with icon
  - **Right Column:**
    - Embedded Google Maps (if applicable)
    - Or professional office/marine imagery

### 6. Footer
**Purpose:** Additional information and copyright

**Content:**
- **Logo:** Letterhead version
- **Quick Links:** Services, About, Contact
- **Copyright:** "© 2025 Aquasphere Marine Services Sdn Bhd. All rights reserved."

## Design Specifications

### Professional Icon Style
- **Icon Library:** Font Awesome Pro or custom SVG icons
- **Style:** Outlined or solid professional icons (no cartoonish elements)
- **Size:** Consistent 48-64px for service icons
- **Color:** Primary green or secondary blue with hover transitions
- **Examples:**
  - Marine Inspection: Shield with checkmark, Certificate badge, or Clipboard with seal
  - Ship Agency: Ship wheel, Anchor, or Navigation compass
  - Brokerage & Trading: Balance scales, Growth chart, or Professional handshake icon

### Color Usage
- **Primary Green (#3C941B):** Headlines, CTA buttons, active states
- **Secondary Blue (#005C88):** Section backgrounds, accents, hover states
- **White (#FFFFFF):** Primary background, text on colored backgrounds
- **Gray (#666666):** Body text, supporting information
- **Light Gray (#F5F5F5):** Alternate section backgrounds

### Typography
- **Hero Headline:** Raleway 48px, Bold
- **Section Headlines:** Raleway 36px, SemiBold
- **Subheadlines:** Raleway 24px, Medium
- **Body Text:** Inter 16px, Regular
- **Button Text:** Inter 16px, SemiBold

### Spacing & Layout
- **Section Padding:** 80px top/bottom
- **Container Max Width:** 1200px
- **Mobile Breakpoint:** 768px
- **Content Margins:** 20px on mobile, 40px on desktop

### Interactive Elements
- **Smooth Scrolling:** Between sections
- **Hover Effects:** Color transitions on buttons and links
- **Mobile Menu:** Hamburger menu for navigation
- **Form Validation:** Basic client-side validation

## Animation & Visual Effects (GSAP)

### GSAP Implementation Strategy
- **Core Library:** GSAP 3.x with ScrollTrigger plugin
- **Performance:** GPU-accelerated animations with will-change optimization
- **Accessibility:** Respect prefers-reduced-motion settings
- **Mobile Optimization:** Simplified animations for touch devices

### Section-Specific Animations

#### 1. Hero Section Animations
- **Logo Animation:** 
  - Droplet falls from top with bounce effect (duration: 1.5s)
  - Wave slides in from bottom (duration: 1s, delay: 0.5s)
  - Subtle floating animation loop (yoyo: true, duration: 3s)
- **Text Animations:**
  - Headline: SplitText animation with staggered letter reveal
  - Subheadline: Fade up with blur effect (duration: 0.8s)
  - CTA Button: Scale and glow pulse effect
- **Background Effects:**
  - Parallax ocean background (speed: 0.5)
  - Animated wave overlay using SVG morphing
  - Particle bubbles floating upward

#### 2. Navigation Animations
- **Scroll Effects:**
  - Background blur and color shift on scroll (ScrollTrigger)
  - Logo shrink animation (scale: 0.8)
  - Menu items stagger fade on mobile open
- **Hover States:**
  - Smooth underline reveal animation
  - Color transition with subtle scale (1.02)

#### 3. About Section Animations
- **Content Reveal:**
  - Headline: Text mask reveal from left
  - Paragraph: Line-by-line fade in (stagger: 0.2s)
  - Key points: Icon rotation and text slide (stagger: 0.3s)
- **Visual Elements:**
  - Company icon: 3D rotation on scroll
  - Background wave pattern: Continuous flow animation

#### 4. Services Section Animations
- **Card Animations:**
  - Initial: Cards fade up with rotation (stagger: 0.2s)
  - Hover: 3D tilt effect with shadow depth
  - Icon animations: Draw SVG paths on view
- **Background:**
  - Floating geometric shapes with parallax
  - Color gradient shift on scroll

#### 5. Why Choose Us Animations
- **Value Points:**
  - Counter animations for statistics
  - Progress bars with wave fill effect
  - Icons: Bounce in with elastic ease
- **Interactive Elements:**
  - Hover cards with depth perception
  - Ripple effect on click

#### 6. Contact Section Animations
- **Contact Info:**
  - Icons: Subtle rotation on hover
  - Text: Fade in with stagger effect (0.1s delay)
  - Contact cards: Soft shadow elevation on hover
- **Map Integration:**
  - Fade in with zoom effect
  - Pin drop animation on load

### Global Animation Effects

#### Scroll-Based Animations
- **Scroll Progress Indicator:** Top bar showing page progress
- **Section Transitions:** Smooth fade with slight scale
- **Parallax Layers:**
  - Background: speed 0.5
  - Mid-ground elements: speed 0.7
  - Foreground content: speed 1

#### Loading & Transitions
- **Page Loader:**
  - Wave animation with logo reveal
  - Smooth curtain transition (duration: 1.5s)
- **Section Reveals:**
  - Intersection Observer triggers
  - Staggered content appearance

#### Micro-Interactions
- **Button States:**
  - Hover: Scale 1.05 with shadow expansion
  - Click: Scale 0.95 with ripple effect
- **Link Animations:**
  - Underline draw on hover
  - Color transition with ease
- **Form Feedback:**
  - Success: Green checkmark draw
  - Error: Shake animation with red highlight

### Enhanced Visual Elements

#### Particle System
- **Subtle Bubble Particles:**
  - Small, professional sizing (2-8px)
  - Low opacity (0.1-0.3) for subtle effect
  - Gentle upward float animation
  - Non-interactive for cleaner experience

#### SVG Animations
- **Wave Patterns:**
  - Morphing wave shapes (3 variations)
  - Continuous loop with seamless blend
- **Icon Animations:**
  - Path drawing on scroll
  - Rotation and scale combinations

#### Background Effects
- **Gradient Mesh:**
  - Animated color transitions
  - Responds to scroll position
- **Depth Layers:**
  - Multiple parallax backgrounds
  - Blur effect for depth perception

### Performance Optimizations
- **Lazy Loading:** Animations initialize on viewport entry
- **RAF Throttling:** 60fps cap for smooth performance
- **GPU Acceleration:** Transform3d for heavy animations
- **Mobile Fallbacks:** Simplified animations for touch devices

## Technical Considerations
- **Responsive Design:** Mobile-first approach
- **Performance:** Optimized images, GSAP with minimal overhead
- **Accessibility:** WCAG 2.1 AA compliance, reduced motion support
- **Browser Support:** Modern browsers (Chrome, Firefox, Safari, Edge)
- **Hosting:** Static hosting with CDN for assets
- **Dependencies:**
  - GSAP Core 3.x
  - ScrollTrigger Plugin
  - SplitText Plugin (optional for text effects)
  - DrawSVG Plugin (optional for path animations)

## Content Management
- Static HTML/CSS/JS for simplicity
- No CMS required
- Easy to update contact information
- Minimal maintenance needs

## Timeline & Deliverables
1. **Design Mockup:** Visual representation of all sections
2. **Development:** Responsive HTML/CSS/JS implementation
3. **Testing:** Cross-browser and device testing
4. **Deployment:** Upload to client's hosting
5. **Handover:** Basic documentation for updates