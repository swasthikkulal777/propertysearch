# PropertyFinder - Airbnb-like Property Booking App

A modern, full-featured property finder web application built with **Next.js 16**, **React 19**, **Mapbox GL JS**, and **Tailwind CSS**. Discover and book unique properties with an interactive map interface similar to Airbnb.

## 🎯 Features

### Core Features
- ✅ **Interactive Mapbox GL JS Map** - Beautiful, responsive map with custom markers
- ✅ **Property Listings** - Hardcoded database of 8 properties with full details
- ✅ **Dynamic Filtering** - Filter by price range and property type
- ✅ **Responsive Sidebar** - Property list with real-time filtering
- ✅ **Recently Viewed Tracking** - Track viewed properties using sessionStorage
- ✅ **Property Detail Pages** - Dynamic SSR pages for each property
- ✅ **SEO Optimized** - Open Graph meta tags for social sharing
- ✅ **Modern UI** - Airbnb-inspired design with Tailwind CSS

### Map Features
- 🗺️ Custom circular markers with property photos
- 📍 Interactive popups with property information
- 🎯 "View Details" button in popup cards
- 🔍 Zoom and pan controls
- 🎨 Professional map styling

### Filtering System
- 💰 Price range slider (₹0 - ₹20,000+)
- 🏠 Property type checkboxes (Apartment, Villa, Shared Room)
- ⚡ Real-time filter updates
- 🔄 Synchronized map and sidebar updates

### Recently Viewed
- 📋 Tracks last 5 viewed properties
- 💾 Persists using sessionStorage
- 🔗 Quick access to previously viewed properties
- 📸 Thumbnail previews

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Mapbox GL JS account (free tier available)

### Installation

1. **Clone the repository**
   ```bash
   cd c:\Users\swast\Desktop\excelon1\my-airbnb-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```bash
   NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=your_mapbox_access_token_here
   ```

   Get your free Mapbox token:
   - Visit [Mapbox](https://www.mapbox.com/)
   - Sign up for a free account
   - Go to Account → Tokens
   - Copy your default public token

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/
│   ├── page.js                 # Home page with map and filters
│   ├── property/
│   │   └── [id]/
│   │       └── page.js         # Dynamic property detail page
│   ├── layout.js               # Root layout
│   └── globals.css             # Global styles
├── components/
│   ├── Map.js                  # Mapbox GL JS map component
│   ├── Filters.js              # Filter controls component
│   ├── PropertyList.js         # Property list component
│   └── RecentlyViewed.js       # Recently viewed component
├── data/
│   └── properties.js           # Hardcoded properties database
├── public/                     # Static assets
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
└── package.json                # Dependencies
```

## 🏗️ Architecture

### Pages Router vs App Router
The project uses **Next.js App Router** (located in `/src/app`) with client components for interactive features. The property detail page uses dynamic routing with `[id]` pattern.

### Key Components

#### Map Component (`src/components/Map.js`)
- Initializes Mapbox GL JS map
- Manages custom markers with property photos
- Creates interactive popups with property details
- Handles marker click events
- Responsive to property list changes

#### Filters Component (`src/components/Filters.js`)
- Price range slider (0 - 20,000)
- Property type checkboxes
- Real-time filter state management
- Callback to parent for filter updates

#### PropertyList Component (`src/components/PropertyList.js`)
- Displays filtered properties
- Shows property image, title, type, and price
- Links to property detail pages
- Responsive card layout

#### RecentlyViewed Component (`src/components/RecentlyViewed.js`)
- Displays recently viewed properties
- Fetches data from sessionStorage
- Shows up to 5 recent properties
- Quick navigation links

## 📊 Data Structure

### Property Object
```javascript
{
  id: 1,
  title: 'Modern Apartment in Downtown',
  lat: 12.9716,
  lng: 77.5946,
  price: 4500,
  type: 'Apartment',
  photo: 'https://...',
  description: 'Beautiful modern apartment...'
}
```

### Available Properties
1. **Modern Apartment in Downtown** - ₹4,500/night
2. **Luxury Villa with Pool** - ₹12,000/night
3. **Cozy Shared Room** - ₹1,200/night
4. **Spacious Family Apartment** - ₹6,500/night
5. **Beachfront Villa** - ₹15,000/night
6. **Studio Apartment with Balcony** - ₹3,200/night
7. **Private Villa with Garden** - ₹10,000/night
8. **Budget Shared Dormitory** - ₹800/night

## 🎨 Styling

### Tailwind CSS
- Custom rose color palette (Airbnb-inspired)
- Responsive grid layouts
- Smooth transitions and hover effects
- Mobile-first design approach

### Color Scheme
- **Primary**: Rose-500 (#f43f5e)
- **Secondary**: Gray palette
- **Backgrounds**: White and light gray

## 🌐 SEO & Meta Tags

Each property detail page includes:
- **og:title** - Property title
- **og:description** - Property type and price
- **og:image** - Property photo
- **og:url** - Property page URL
- **twitter:card** - Twitter card metadata

## 💾 Session Storage

Recently viewed properties are stored in `sessionStorage` with key `recentlyViewed`:
```javascript
// Example stored data
[
  {
    id: 1,
    title: 'Modern Apartment in Downtown',
    // ... other properties
  },
  // ... up to 5 items
]
```

## 🔧 Configuration Files

### `tailwind.config.js`
- Extends default theme with custom colors
- Includes @tailwindcss/forms plugin
- Scans all component files for class names

### `postcss.config.js`
- Enables Tailwind CSS processing
- Includes autoprefixer for browser compatibility

### `next.config.mjs`
- Next.js configuration
- Optimized for production builds

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Environment Variables for Production
Set `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN` in your deployment platform's environment variables.

## 📱 Responsive Design

The app is fully responsive across:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large screens (1280px+)

## 🐛 Troubleshooting

### Map not showing
- Verify Mapbox token is set in `.env.local`
- Check browser console for errors
- Ensure token has appropriate permissions

### Filters not working
- Clear browser cache
- Check that properties data is loaded
- Verify filter state in React DevTools

### Recently Viewed not persisting
- Check if sessionStorage is enabled
- Verify property data structure
- Check browser console for errors

## 📚 Technologies Used

- **Next.js 16** - React framework
- **React 19** - UI library
- **Mapbox GL JS 2.15** - Interactive maps
- **Tailwind CSS 3.3** - Utility-first CSS
- **JavaScript (ES6+)** - No TypeScript

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Mapbox GL JS Documentation](https://docs.mapbox.com/mapbox-gl-js/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📧 Support

For issues or questions, please open an issue on the repository.

---

**Happy Property Hunting! 🏠✨**
