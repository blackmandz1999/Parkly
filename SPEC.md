# Parkly DZ - Smart Parking Platform for Algeria

## Project Overview
- **Project Name**: Parkly DZ
- **Type**: Web Application (SPA-like with Vanilla JS)
- **Core Functionality**: Smart parking discovery and booking platform with AI predictions
- **Target Users**: Drivers in Algeria (Oran, Algiers, Constantine, etc.)
- **Goal**: Create a premium product ready for investment, not a student project

---

## Design System

### Color Palette
| Name | Hex Code | Usage |
|------|----------|-------|
| Primary | #3B82F6 | Buttons, highlights, active states |
| Dark Background | #0F172A | Main background, sidebar |
| Surface/Card | #1E293B | Cards, bottom sheet, panels |
| White | #FFFFFF | Text, icons on dark |
| Success | #22C55E | Available spots, confirmations |
| Warning | #F59E0B | Medium availability |
| Danger | #EF4444 | Full, errors |
| Text Secondary | #94A3B8 | Subtle text, placeholders |

### Typography
- **Font Family**: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif
- **Headings**: 700 weight
- **Body**: 400/500 weight
- **Sizes**: 
  - H1: 32px
  - H2: 24px
  - H3: 18px
  - Body: 16px
  - Small: 14px

### Spacing System (8px grid)
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px

### Border Radius
- Small: 8px
- Medium: 12px
- Large: 16px
- XL: 24px

---

## UI/UX Specification

### 1. Main Page Layout

#### Header (Floating Search Bar)
- Position: Fixed top, centered
- Width: max 600px
- Height: 56px
- Background: #1E293B with 90% opacity + backdrop blur
- Border: 1px solid rgba(255,255,255,0.1)
- Border radius: 28px (pill shape)
- Shadow: 0 8px 32px rgba(0,0,0,0.4)
- Contains:
  - Search icon (left)
  - Input field with placeholder "ابحث عن موقف..."
  - Location indicator (right)

#### Map Container
- Position: Fixed, full screen
- Z-index: 0
- Google Maps with dark style
- Default center: Oran, Algeria (35.6918, -0.6417)
- Zoom: 13

#### Parking Markers
- Custom markers with availability indicator
- 3-5 parking locations around Oran
- Click triggers bottom sheet

#### Bottom Sheet (Uber-style)
- Position: Fixed bottom
- Background: #1E293B
- Border radius: 24px top-left and top-right
- Initial height: 100px (collapsed)
- Expanded height: 400px
- Drag handle: 40px width, 4px height, centered
- Contains:
  - Parking name (H2)
  - Address
  - Price per hour
  - AI availability prediction
  - Available spots count
  - "احجز الآن" button

### 2. Interactive Elements

#### Buttons
- Primary: #3B82F6 background, white text, 16px radius
- Height: 52px
- Font: 16px, 600 weight
- Hover: brightness(1.1) + scale(1.02)
- Active: scale(0.98)
- Loading state: spinner animation

#### Toast Notifications
- Position: Top center
- Background: #22C55E (success) / #EF4444 (error)
- Border radius: 12px
- Animation: slide down + fade in
- Duration: 3 seconds

### 3. Dashboard Page

#### Sidebar
- Width: 260px
- Background: #0F172A
- Contains:
  - Logo
  - Navigation items
  - Active state indicator

#### Stats Cards
- Grid: 3 columns
- Card background: #1E293B
- Border radius: 16px
- Icon + Number + Label

#### Charts
- Simple bar chart using CSS
- Shows bookings by hour

#### Bookings Table
- Columns: ID, Parking, User, Time, Status, Amount
- Striped rows
- Hover effect

---

## Functionality Specification

### AI Prediction System
```
predictAvailability(parking, time) → {
  availableSpots: number,
  status: 'green' | 'yellow' | 'red',
  confidence: number
}
```

Logic:
- Based on current hour and parking capacity
- Green: >50% available
- Yellow: 20-50% available
- Red: <20% available
- Updates every 5 seconds

### Booking System
1. User clicks "احجز الآن"
2. Show loading spinner (1.5s)
3. On success:
   - Show success toast
   - Decrease available spots
   - Update UI immediately
   - Store in localStorage

### Data Storage (localStorage)
- `parkly_bookings`: Array of booking objects
- `parkly_stats`: Dashboard statistics

---

## File Structure
```
parkly-dz/
├── index.html          # Main app
├── dashboard.html      # Admin panel
├── css/
│   └── styles.css      # All styles
├── js/
│   ├── app.js          # Main initialization
│   ├── map.js          # Google Maps integration
│   ├── ai.js           # AI prediction system
│   ├── booking.js      # Booking logic
│   └── ui.js           # UI components
└── assets/
    └── icons/          # Custom icons
```

---

## Animations & Micro-interactions

1. **Page Load**: Fade in + slide up (0.5s)
2. **Bottom Sheet**: Slide up with spring effect
3. **Button Hover**: Scale + brightness
4. **Marker Click**: Pulse animation
5. **Toast**: Slide down + fade
6. **Numbers**: Count up animation
7. **Cards**: Subtle hover lift

---

## Acceptance Criteria

- [ ] Map loads with dark style centered on Oran
- [ ] Search bar is floating and functional
- [ ] At least 3 parking markers displayed
- [ ] Clicking marker opens bottom sheet
- [ ] AI predictions update every 5 seconds
- [ ] Booking button shows loading then success
- [ ] Dashboard shows stats, charts, and table
- [ ] All animations are smooth (60fps)
- [ ] Responsive on mobile devices
- [ ] No console errors

---

## Google Maps API Key
- User needs to insert their own key in map.js
- Placeholder: 'YOUR_GOOGLE_MAPS_API_KEY'
- For demo, uses OpenStreetMap as fallback

---

## Notes for Developer
- Use CSS custom properties for theming
- Keep all JavaScript modular
- Add comments in Arabic/English
- Test on mobile viewport
- Ensure accessibility (contrast, focus states)