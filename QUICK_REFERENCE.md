# PropertyFinder - Quick Reference Card

## 🚀 Start Here

```bash
# 1. Install dependencies
npm install

# 2. Create .env.local
echo "NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=your_token_here" > .env.local

# 3. Run dev server
npm run dev

# 4. Open browser
# http://localhost:3000
```

---

## 📁 Key Files at a Glance

| File | Purpose |
|------|---------|
| `src/app/page.js` | Home page (map + filters + sidebar) |
| `src/app/property/[id]/page.js` | Property detail page |
| `src/components/Map.js` | Mapbox map component |
| `src/components/Filters.js` | Filter controls |
| `src/components/PropertyList.js` | Property listings |
| `src/components/RecentlyViewed.js` | Recently viewed section |
| `src/data/properties.js` | 8 hardcoded properties |
| `tailwind.config.js` | Tailwind configuration |

---

## 🎯 Main Features

### Home Page (`/`)
- Interactive Mapbox map with custom markers
- Price range slider (₹0 - ₹20,000+)
- Property type filters (Apartment, Villa, Shared Room)
- Sidebar with property list
- Recently viewed section

### Property Detail Page (`/property/[id]`)
- Full property information
- Embedded map showing location
- Open Graph meta tags for sharing
- Recently viewed carousel

---

## 🛠️ Common Tasks

### Add a New Property
Edit `src/data/properties.js`:
```javascript
{
  id: 9,
  title: 'Your Property Title',
  lat: 12.9716,
  lng: 77.5946,
  price: 5000,
  type: 'Apartment',
  photo: 'https://...',
  description: 'Your description'
}
```

### Change Map Center
Edit `src/app/page.js`:
```javascript
initialViewState={{
  longitude: 77.5946,  // Change this
  latitude: 12.9716,   // And this
  zoom: 12,
}}
```

### Modify Price Range
Edit `src/components/Filters.js`:
```javascript
<input
  type="range"
  min="0"
  max="50000"  // Change max price
  step="500"
  value={maxPrice}
  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
/>
```

### Update Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  rose: {
    500: '#f43f5e',  // Change primary color
    600: '#e11d48',
  },
}
```

---

## 📊 Data Structure

### Property Object
```javascript
{
  id: 1,
  title: 'Modern Apartment',
  lat: 12.9716,
  lng: 77.5946,
  price: 4500,
  type: 'Apartment',
  photo: 'https://...',
  description: 'Beautiful apartment...'
}
```

### SessionStorage Format
```javascript
sessionStorage.getItem('recentlyViewed')
// Returns: [{ id, title, price, type, photo, ... }, ...]
```

---

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

---

## 🗺️ Routes

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | `src/app/page.js` | Home page |
| `/property/1` | `src/app/property/[id]/page.js` | Property detail |
| `/property/2` | `src/app/property/[id]/page.js` | Property detail |
| etc. | etc. | etc. |

---

## 🎨 Styling Classes

### Common Tailwind Classes Used
```javascript
// Layout
'flex', 'flex-col', 'flex-1', 'overflow-hidden'

// Colors
'bg-white', 'bg-gray-50', 'text-rose-500', 'border-gray-200'

// Spacing
'p-4', 'px-6', 'py-4', 'mb-4', 'gap-4'

// Effects
'shadow-sm', 'rounded-lg', 'hover:bg-gray-50', 'transition'

// Responsive
'w-96', 'h-screen', 'max-w-7xl', 'md:grid-cols-3'
```

---

## 🐛 Debugging Tips

### Map not showing?
```javascript
// Check token in browser console
console.log(process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN)
```

### Filters not working?
```javascript
// Check React DevTools for state updates
// Verify properties array is loaded
console.log(allProperties)
```

### Recently viewed not saving?
```javascript
// Check sessionStorage
console.log(sessionStorage.getItem('recentlyViewed'))
```

---

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (sidebar full width)
- **Tablet**: 768px - 1024px (sidebar 50%)
- **Desktop**: > 1024px (sidebar 384px / w-96)

---

## 🔐 Environment Variables

```bash
# .env.local
NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=pk.eyJ1...
```

Get token from: https://www.mapbox.com/account/tokens/

---

## 📚 Documentation Files

- `PROPERTY_FINDER_README.md` - Full documentation
- `SETUP_GUIDE.md` - Setup instructions
- `IMPLEMENTATION_SUMMARY.md` - Implementation details
- `VERIFICATION_CHECKLIST.md` - Feature checklist
- `QUICK_REFERENCE.md` - This file

---

## ✨ Tech Stack

- **Framework**: Next.js 16
- **UI Library**: React 19
- **Maps**: Mapbox GL JS 2.15
- **Styling**: Tailwind CSS 3.3
- **Language**: JavaScript (ES6+)

---

## 🎯 Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Set Mapbox token in `.env.local`
3. ✅ Run dev server: `npm run dev`
4. ✅ Open `http://localhost:3000`
5. ✅ Test all features
6. ✅ Deploy to Vercel

---

## 💡 Pro Tips

- Use React DevTools to debug component state
- Use browser DevTools to inspect Mapbox map
- Check console for any errors
- Test on mobile devices for responsive design
- Use Vercel for easy deployment

---

**Happy Coding! 🚀**
