#!/bin/bash
# NexGen Agency - Deployment Setup Script

echo "🚀 NexGen Agency Deployment Setup"
echo "=================================="

# Step 1: Initialize Git
echo "📁 Initializing Git Repository..."
git init
git config user.name "Your Name"
git config user.email "your.email@example.com"

# Step 2: Create .gitignore
echo "🚫 Creating .gitignore..."
echo "node_modules/" > .gitignore
echo ".env" >> .gitignore
echo ".DS_Store" >> .gitignore

# Step 3: Add all files
echo "📦 Adding files to Git..."
git add .

# Step 4: Initial commit
echo "📝 Creating initial commit..."
git commit -m "🚀 Initial commit - NexGen Agency Website"

echo ""
echo "✅ Git setup complete!"
echo ""
echo "📋 Next Steps:"
echo "1. Go to https://github.com/new"
echo "2. Create a new repository called 'nexgen-agency'"
echo "3. Run these commands in terminal:"
echo ""
echo "   git remote add origin https://github.com/YOUR_USERNAME/nexgen-agency.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "4. Go to https://railway.app"
echo "5. Click 'New Project' → 'Deploy from GitHub'"
echo "6. Select your repository"
echo "7. Add Environment Variable:"
echo "   - Key: MONGO_URI"
echo "   - Value: mongodb+srv://arbinukheda1234_db_user:yphECDnw0n1S8v91@cluster0.fzgcdsx.mongodb.net/?appName=Cluster0"
echo ""
echo "🌍 Your site will be live in minutes!"
