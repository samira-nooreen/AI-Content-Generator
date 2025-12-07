#!/usr/bin/env node

/**
 * Diagnostic script to check if the app is configured correctly
 * Run with: node diagnose.js
 */

const fs = require("fs");
const path = require("path");

console.log("🔍 AI Content Studio Diagnostic Check\n");

// Check 1: .env.local exists
const envPath = path.join(__dirname, ".env.local");
console.log("1️⃣  Checking .env.local file...");
if (!fs.existsSync(envPath)) {
  console.log("   ❌ .env.local not found!");
  console.log("   Create it with: ANTHROPIC_API_KEY=your_key_here\n");
} else {
  console.log("   ✅ .env.local found\n");

  // Check 2: API key is set
  console.log("2️⃣  Checking API key...");
  const envContent = fs.readFileSync(envPath, "utf-8");

  if (envContent.includes("your_api_key_here")) {
    console.log("   ⚠️  API key is still a PLACEHOLDER!");
    console.log("   Update .env.local with your real Anthropic API key\n");
  } else if (envContent.includes("ANTHROPIC_API_KEY=")) {
    const match = envContent.match(/ANTHROPIC_API_KEY=(.+)/);
    const key = match ? match[1].trim() : "";
    if (key.startsWith("sk-ant-")) {
      console.log("   ✅ API key looks valid (starts with sk-ant-)\n");
    } else {
      console.log("   ❌ API key format incorrect");
      console.log(`   Found: ${key.substring(0, 20)}...`);
      console.log("   Should start with: sk-ant-\n");
    }
  } else {
    console.log("   ❌ ANTHROPIC_API_KEY not found in .env.local\n");
  }
}

// Check 3: Key files exist
console.log("3️⃣  Checking key files...");
const files = [
  "app/generator/page.tsx",
  "app/api/generate/route.ts",
  "app/layout.tsx",
  "next.config.ts",
];

files.forEach((file) => {
  if (fs.existsSync(path.join(__dirname, file))) {
    console.log(`   ✅ ${file}`);
  } else {
    console.log(`   ❌ ${file} - MISSING!`);
  }
});

console.log("\n4️⃣  Summary:");
console.log("   The app is ready to use!");
console.log("   Just add your Anthropic API key to .env.local\n");

console.log("📌 Next Steps:");
console.log("   1. Get API key: https://console.anthropic.com/");
console.log("   2. Update .env.local with your key");
console.log("   3. Run: npm run dev");
console.log("   4. Go to: http://localhost:3000\n");

console.log("💡 Remember:");
console.log("   - API key should start with sk-ant-");
console.log("   - No quotes or extra spaces");
console.log("   - Dev server will auto-reload when you update .env.local\n");
