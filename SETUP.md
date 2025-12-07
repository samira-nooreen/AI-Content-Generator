# AI Content Studio - Setup Guide

## ⚡ Quick Setup (2 minutes)

### Step 1: Get Your Anthropic API Key

1. Go to https://console.anthropic.com/
2. Sign up or log in to your account
3. Click **"API Keys"** in the left sidebar
4. Click **"Create Key"** button
5. Copy your API key (keep it secret!)

### Step 2: Add API Key to Project

1. Open `.env.local` file in the project root
2. Replace `your_api_key_here` with your actual API key:
   ```
   ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxx
   ```
3. Save the file

### Step 3: Run the Project

```bash
npm run dev
```

Then open: http://localhost:3000

---

## ✅ How to Use

1. **Write a Brief**: Describe what content you want to create
2. **Customize Settings** (optional):
   - Click the ⚙️ icon to adjust content type, tone, and length
3. **Generate**: Click the "Generate Content" button
4. **Use Your Content**:
   - 📋 Copy to clipboard with the copy icon
   - 💾 Download as text file with the download icon
   - 🔄 Regenerate with the refresh icon

---

## 🐛 Troubleshooting

### "Failed to fetch" or "Error generating content"

- Make sure you created `.env.local` file
- Verify the API key is correctly copied (starts with `sk-ant-`)
- Verify it's set as `ANTHROPIC_API_KEY` (not `NEXT_PUBLIC_ANTHROPIC_API_KEY`)
- Make sure there are no extra spaces or quotes around the key
- Restart the development server (`npm run dev`) after adding the key
- Restart the development server (`npm run dev`)

### "Error generating content"

- Check your internet connection
- Verify your Anthropic account has available credits
- Check the browser console (F12) for detailed error messages

### Text not visible in input box

- This has been fixed! The text should now be clearly visible

---

## 📝 Content Types Available

- **Marketing Copy** - Persuasive and engaging
- **Blog Post** - Well-structured articles
- **Social Media** - Engaging captions
- **Email Campaign** - Effective messages
- **Product Description** - Compelling details

---

## 💡 Tips

- Your generation history is automatically saved in your browser
- Try different tones and lengths to find what works best
- Use the quick templates as starting points
- Generated content is stored locally (no data sent to servers except API calls)

---

**Questions?** Check the main README.md for more information!
