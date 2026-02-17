# STEM Beyond Capitals

A modern React website for STEM Beyond Capitals, featuring educational resources, articles, and olympiad competition information.

## 🚀 Features

- **Home Page**: Hero section with mission statement, featured articles, and upcoming olympiads
- **About Page**: Organization mission, vision, values, and impact statistics
- **Articles Page**: Searchable and filterable collection of STEM articles
- **Olympiads Page**: Upcoming and past olympiad competitions with countdown timers
- **CMS Integration**: Powered by Sanity for easy content management
- **Modern Design**: Dark theme with vibrant gradients, glassmorphism, and smooth animations
- **Fully Responsive**: Optimized for mobile, tablet, and desktop

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A Sanity account (free at [sanity.io](https://www.sanity.io))

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   cd "C:\Users\USUARIO\Desktop\STEM Beyond Capitals\STEMBeyondCapitals"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Sanity CMS**
   
   a. Create a free account at [sanity.io](https://www.sanity.io)
   
   b. Create a new Sanity project:
   ```bash
   npm install -g @sanity/cli
   sanity init
   ```
   
   c. Copy `.env.example` to `.env`:
   ```bash
   copy .env.example .env
   ```
   
   d. Update `.env` with your Sanity credentials:
   ```
   VITE_SANITY_PROJECT_ID=your_project_id_here
   VITE_SANITY_DATASET=production
   VITE_SANITY_API_VERSION=2024-01-01
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:5173`

## 📝 Adding Content

### Setting up Sanity Studio

1. In your Sanity project dashboard, go to the Studio
2. Use the schemas defined in `/schemas` to create:
   - **Articles**: Educational content with categories, images, and featured flag
   - **Olympiads**: Competition information with dates, deadlines, and registration links

### Content Types

**Articles Schema:**
- Title
- Slug
- Author
- Main Image
- Category (Mathematics, Physics, Chemistry, Biology, Computer Science, Engineering, General)
- Excerpt
- Body (Rich text)
- Published Date
- Featured (boolean)

**Olympiads Schema:**
- Name
- Slug
- Description
- Image
- Category (Mathematics, Physics, Chemistry, Biology, Computer Science, Astronomy, Multi-Subject)
- Event Date
- Registration Deadline
- Registration Link

## 🎨 Customization

### Colors

Edit the CSS custom properties in `src/index.css`:

```css
:root {
  --color-accent-primary: #6366f1;
  --color-accent-secondary: #8b5cf6;
  --color-accent-tertiary: #ec4899;
  /* ... more colors */
}
```

### Typography

Change the font in `src/index.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;500;600;700;800&display=swap');

:root {
  --font-family: 'YourFont', sans-serif;
}
```

## 📦 Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Netlify

1. Push your code to GitHub
2. Connect repository in Netlify
3. Add environment variables
4. Deploy!

## 📁 Project Structure

```
STEMBeyondCapitals/
├── src/
│   ├── components/       # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ArticleCard.jsx
│   │   └── OlympiadCard.jsx
│   ├── pages/           # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Articles.jsx
│   │   └── Olympiads.jsx
│   ├── lib/             # Utilities
│   │   └── sanity.js    # Sanity client
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── schemas/             # Sanity schemas
│   ├── article.js
│   ├── olympiad.js
│   └── index.js
├── index.html
├── package.json
└── vite.config.js
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues:

1. Make sure all dependencies are installed: `npm install`
2. Verify your Sanity credentials in `.env`
3. Check that your Sanity project has the correct schemas
4. Clear your browser cache and restart the dev server

## 🎯 Next Steps

- [ ] Set up your Sanity project
- [ ] Add your first articles and olympiads
- [ ] Customize colors and branding
- [ ] Deploy to production
- [ ] Share with your community!

---

Built with ❤️ using React, Vite, and Sanity CMS