# Dayanand Kumar - Biodata Portfolio

Modern, minimal biodata/portfolio website built with Next.js and Tailwind CSS.

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Vercel

### Method 1: Deploy via Vercel Dashboard (Easiest)

1. **Create a GitHub Repository**
   - Go to [GitHub](https://github.com/new)
   - Create a new repository (e.g., "dayanand-biodata")
   - Don't initialize with README (we already have files)

2. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

3. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"
   - Your site will be live in ~2 minutes!

### Method 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```
   
3. **Follow the prompts:**
   - Login to your Vercel account
   - Confirm project settings
   - Deploy!

## Custom Domain (Optional)

After deployment:
1. Go to your Vercel project dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Update your DNS records as instructed

## Project Structure

```
.
├── components/
│   └── BiodataPortfolio.jsx    # Main biodata component
├── pages/
│   ├── _app.js                 # App wrapper with global CSS
│   └── index.js                # Home page
├── styles/
│   └── globals.css             # Global styles + Tailwind
├── package.json                # Dependencies
├── tailwind.config.js          # Tailwind configuration
└── postcss.config.js           # PostCSS configuration
```

## Technologies Used

- **Next.js** - React framework
- **Tailwind CSS** - Utility-first CSS
- **React** - UI library

## Customization

To customize the content, edit `components/BiodataPortfolio.jsx`:
- Update personal information
- Modify skills and portfolio items
- Change color scheme (search for "teal-500" and replace)
- Add/remove sections

---

Built with ❤️ by Dayanand Kumar
