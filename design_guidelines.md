# Rajshree Realty Group - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from luxury real estate brands like Sotheby's International Realty and Christie's Real Estate, combined with modern web aesthetics. The design emphasizes premium positioning, visual storytelling, and sophisticated user experience befitting high-end property transactions.

## Core Design Principles
1. **Luxurious Elegance**: Every element conveys premium quality and trustworthiness
2. **Visual Hierarchy**: Guide users from emotional appeal (hero) to practical information (properties) to conversion (contact)
3. **Breathing Room**: Generous spacing creates sophistication, avoiding cramped layouts
4. **Immersive Imagery**: High-quality visuals dominate, text supports

## Color Palette
- **Primary**: Royal Blue (#1e40af to #1e3a8a range) - authority, trust, premium
- **Secondary**: Pure White (#ffffff) - clean, modern, spacious
- **Accent**: Gold (#d4af37 to #f59e0b) - luxury, exclusivity, premium highlights
- **Neutrals**: Warm grays (#f3f4f6, #e5e7eb, #6b7280) for supporting text and backgrounds
- **Success**: Emerald green for "Available" status badges

## Typography System
- **Display/Hero**: Large, bold serif or modern sans-serif (60-72px desktop, 32-40px mobile) - commanding presence
- **Headings H1**: 48-56px, medium weight, tight letter-spacing
- **Headings H2**: 36-42px for section titles
- **Headings H3**: 24-28px for property card titles, feature headings
- **Body**: 16-18px, comfortable reading with 1.6-1.8 line height
- **Captions/Labels**: 14px for metadata (location, property type, price labels)
- **CTA Buttons**: 16-18px, medium-bold weight, uppercase tracking

## Layout System
**Spacing Philosophy**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32 for consistent rhythm

- **Section Padding**: py-16 to py-32 (mobile: py-12 to py-20)
- **Component Spacing**: gap-6 to gap-8 for grids
- **Card Padding**: p-6 to p-8
- **Container Max-Width**: max-w-7xl with px-4 to px-8 gutters

## Page-Specific Design Specifications

### Hero Section (Home)
- **Full-viewport immersive design** (80-90vh)
- High-quality background image: Modern luxury home exterior with city skyline at golden hour
- **Overlay**: Dark gradient (black 40% opacity to transparent) ensuring text readability
- **Content Positioning**: Center-aligned with vertical centering
- **Tagline Treatment**: Large display typography in white, gold underline accent on "Dream Home"
- **CTA Buttons**: Primary (royal blue with gold hover) + Secondary (outlined white) with backdrop-blur-sm
- **Trust Indicators**: Below CTAs - "Trusted by 5000+ Families" with subtle icon row (Delhi, Dehradun, Lucknow, Sultanpur location pins)

### Property Cards (Multi-use Component)
- **Card Structure**: Elevated white cards with subtle shadow (shadow-lg hover:shadow-2xl)
- **Image Section**: 16:10 aspect ratio, rounded-t-xl, image slider with 3-5 property photos
- **Navigation Dots**: Gold indicators below image
- **Content Layout**: p-6 spacing
  - Price: Large, bold, royal blue
  - Property Type Badge: Small pill (Villa/Apartment/Plot) in gold
  - Title: H3 sizing, 2-line clamp
  - Location: Icon + text in gray
  - Quick Specs: Icon row (bedrooms, bathrooms, area) 
- **CTA Button**: Full-width "View Details" in royal blue
- **Hover State**: Subtle lift (translate-y-1) and enhanced shadow

### About Us Section
- **Layout**: 2-column desktop (text left, image collage right), stack on mobile
- **Image Treatment**: Asymmetric grid of 3-4 office/team images with rounded corners
- **Content**: Company story, values grid (3 columns with icons), achievement stats
- **Stats Display**: Large numbers in gold, labels in gray

### Properties Page
- **Filter Bar**: Sticky top bar with dropdowns (Type, Location, Price Range, Status)
- **Grid Layout**: 3 columns desktop (lg:grid-cols-3), 2 tablet (md:grid-cols-2), 1 mobile
- **Featured Section**: Carousel of premium listings at top, then standard grid below
- **Load More**: Centered button rather than pagination for modern feel

### Locations Section
- **4-Column Grid**: Each city gets dedicated card
- **Card Design**: Location photo background with dark overlay, white text
- **Hover Effect**: Zoom image slightly (scale-105), reveal "Explore Properties" button
- **Stats**: Property count and average price range per location

### Contact/Enquiry Form
- **2-Column Layout**: Form left (60%), office info + map right (40%)
- **Form Fields**: Name, Email, Phone, Property Interest (dropdown), Budget Range, Message
- **Input Styling**: White backgrounds, royal blue focus rings, generous padding
- **Submit Button**: Large, gold with royal blue hover
- **Office Info**: Icons + text for each location with address, phone, email

## Navigation
- **Desktop**: Horizontal bar, white background with subtle shadow, logo left, links center, CTA button right
- **Mobile**: Hamburger menu, full-screen overlay with animated slide-in
- **Logo**: Company name with gold accent element
- **Active State**: Royal blue underline on current page

## Interactive Elements

### Floating Action Buttons
- **WhatsApp**: Fixed bottom-right, green circular button with icon, pulse animation
- **Call Now**: Adjacent to WhatsApp, royal blue circular, phone icon
- **Position**: bottom-6 right-6, z-50

### Image Galleries/Sliders
- **Arrow Navigation**: Circular buttons with subtle blur background
- **Transition**: Smooth fade (300ms) between images
- **Indicator Dots**: Gold active, gray inactive

### Animations (Subtle & Premium)
- **Scroll Reveal**: Fade-up on section entry (stagger children by 100ms)
- **Hover Interactions**: Scale images (scale-105), lift cards (translate-y-1)
- **Page Transitions**: Fade between routes (200ms)
- **Button Hovers**: Smooth color transitions (300ms)
- **Hero**: Parallax effect on background image (slow scroll)

## Images Required
1. **Hero Background**: Modern luxury villa at sunset/golden hour - architectural photography
2. **Property Cards**: 15-20 property images (exteriors, interiors, aerial views)
3. **About Section**: Office/team photos, handshake/professional imagery
4. **Location Cards**: Skyline/landmark photos for each city
5. **Icons**: Use Heroicons via CDN for all UI icons

## Responsive Breakpoints
- **Mobile**: < 768px (single column, stacked layouts)
- **Tablet**: 768-1024px (2 columns where applicable)
- **Desktop**: > 1024px (3-4 columns, full layouts)

## Accessibility
- **Contrast Ratios**: All text meets WCAG AA (4.5:1 minimum)
- **Focus Indicators**: Royal blue outline (2px) on all interactive elements
- **Alt Text**: Descriptive for all property images
- **Form Labels**: Visible and associated with inputs
- **Keyboard Navigation**: Full support with logical tab order

This comprehensive design creates a premium, conversion-focused real estate platform that positions Rajshree Realty Group as a luxury market leader.