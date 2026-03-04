#!/bin/bash
set -e

# =============================================
# Deploy Script for Lead Gen Sites
# Usage: ./deploy.sh <client-folder-name>
# Example: ./deploy.sh example-roofing
# =============================================

CLIENT_NAME=$1

if [ -z "$CLIENT_NAME" ]; then
  echo "❌ Error: Please provide a client folder name."
  echo "Usage: ./deploy.sh <client-folder-name>"
  echo ""
  echo "Available clients:"
  ls -1 clients/ | grep -v _template
  exit 1
fi

CLIENT_CONFIG="clients/$CLIENT_NAME/site-config.ts"

if [ ! -f "$CLIENT_CONFIG" ]; then
  echo "❌ Error: Client config not found at $CLIENT_CONFIG"
  echo ""
  echo "Available clients:"
  ls -1 clients/ | grep -v _template
  echo ""
  echo "To create a new client:"
  echo "  1. cp -r clients/_template clients/$CLIENT_NAME"
  echo "  2. Edit clients/$CLIENT_NAME/site-config.ts"
  echo "  3. Run ./deploy.sh $CLIENT_NAME"
  exit 1
fi

echo "🔧 Deploying site for: $CLIENT_NAME"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Step 1: Copy client config
echo "📋 Copying client config..."
cp "$CLIENT_CONFIG" config/site-config.ts
echo "   ✅ Config copied from $CLIENT_CONFIG"

# Step 2: Clear old data (fresh leads file for new deployment)
echo "🗑️  Resetting leads data..."
echo "[]" > data/leads.json
echo "   ✅ Leads data reset"

# Step 3: Build
echo "🔨 Building Next.js project..."
npm run build
echo "   ✅ Build complete"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ Ready to deploy!"
echo ""
echo "Deploy to Vercel:"
echo "  vercel --prod"
echo ""
echo "Or start locally:"
echo "  npm run start"
