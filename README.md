# 🚗 Hyderabad to Karimnagar Car Rental Website

A professional, SEO-optimized, and fully responsive website for car rental services from Hyderabad to Karimnagar and nearby cities.

## ✨ Features

- **SEO Optimized**: Proper meta tags, structured data (JSON-LD), semantic HTML
- **Fully Responsive**: Mobile, Tablet, Laptop, Desktop - all screen sizes
- **Modern UI/UX**: Beautiful design with smooth animations
- **Bootstrap 5**: Professional styling with custom CSS
- **Component-Based**: Organized folder structure for easy maintenance
- **Performance**: Optimized images and code

## 📁 Project Structure

```
car-web/
├── app/
│   ├── components/
│   │   ├── Navbar/
│   │   │   └── Navbar.tsx          # Sticky navigation bar
│   │   ├── Hero/
│   │   │   └── Hero.tsx            # Hero section with CTA
│   │   ├── Cars/
│   │   │   └── Cars.tsx            # Available cars section
│   │   ├── Driver/
│   │   │   └── Driver.tsx          # Driver/Owner details
│   │   ├── Routes/
│   │   │   └── Routes.tsx          # Routes & travel services
│   │   ├── WhyChooseUs/
│   │   │   └── WhyChooseUs.tsx     # Why choose us section
│   │   ├── Testimonials/
│   │   │   └── Testimonials.tsx    # Customer testimonials
│   │   └── Footer/
│   │       └── Footer.tsx          # Footer with contact info
│   ├── globals.css                 # Global styles & animations
│   ├── layout.tsx                  # Root layout with SEO meta
│   └── page.tsx                    # Main page (imports all sections)
├── public/                         # Static assets
└── package.json
```

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
npm run build
npm start
```

## 📝 Configuration

### Update Contact Information

Replace `+91XXXXXXXX` with your actual phone number in:
- `app/components/Navbar/Navbar.tsx`
- `app/components/Hero/Hero.tsx`
- `app/components/Driver/Driver.tsx`
- `app/components/Routes/Routes.tsx`
- `app/components/Footer/Footer.tsx`
- `app/layout.tsx` (in structured data)

### Update WhatsApp Number

Replace `91XXXXXXXX` in WhatsApp links (`https://wa.me/91XXXXXXXX`) with your actual WhatsApp number.

### Update Driver Information

Edit `app/components/Driver/Driver.tsx` to update:
- Driver name
- Experience
- Languages
- Location
- Driver image URL

### Update Car Information

Edit `app/components/Cars/Cars.tsx` to modify car details.

## 🎨 Customization

### Colors

Edit CSS variables in `app/globals.css`:
```css
:root {
  --primary: #ff6b35;      /* Primary color (orange) */
  --secondary: #004e89;    /* Secondary color (blue) */
  --dark: #1a1a1a;         /* Dark text */
  --light: #f8f9fa;        /* Light background */
}
```

### Fonts

The project uses Geist Sans font from Next.js. You can change fonts in `app/layout.tsx`.

## 📱 Responsive Breakpoints

- **Mobile**: < 576px
- **Tablet**: 576px - 768px
- **Laptop**: 768px - 992px
- **Desktop**: > 992px

## 🔍 SEO Features

- ✅ Semantic HTML5 structure
- ✅ Proper H1, H2, H3 hierarchy
- ✅ Meta tags (title, description, keywords)
- ✅ Open Graph tags
- ✅ Structured data (JSON-LD)
- ✅ Alt text for images
- ✅ Internal linking
- ✅ Mobile-friendly design

## 📞 Sections

1. **Navbar**: Sticky navigation with call/WhatsApp buttons
2. **Hero**: Main conversion section with H1/H2
3. **Cars**: Available vehicles showcase
4. **Driver**: Trust-building driver information
5. **Routes**: Service areas and routes
6. **Why Choose Us**: Key benefits
7. **Testimonials**: Customer reviews
8. **Footer**: Contact and quick links

## 🛠️ Technologies Used

- **Next.js 16**: React framework
- **TypeScript**: Type safety
- **Bootstrap 5**: CSS framework
- **Bootstrap Icons**: Icon library
- **Custom CSS**: Animations and styling

## 📄 License

Private project - All rights reserved

---

**Note**: Remember to replace placeholder phone numbers and images before deploying to production!
