# 🚀 GitHub Setup Guide

Quick reference for uploading this project to GitHub.

## 📋 Prerequisites

1. **Git installed** - Check with: `git --version`
2. **GitHub account** - Create at [github.com](https://github.com)
3. **Project folder** - You're already in it!

## 🎯 Quick Upload (5 Steps)

### Step 1: Initialize Git Repository
```bash
cd /home/admin123/Плот/schedule
git init
```

### Step 2: Add All Files
```bash
git add .
```

### Step 3: Create First Commit
```bash
git commit -m "Initial commit: Yoga for Programmers schedule app"
```

### Step 4: Create GitHub Repository
1. Go to [github.com/new](https://github.com/new)
2. Repository name: `yoga-schedule` (or your choice)
3. Description: "Interactive yoga class schedule for programmers"
4. Choose: **Public** or Private
5. **DON'T** initialize with README (we already have one)
6. Click **Create repository**

### Step 5: Push to GitHub
```bash
# Replace 'yourusername' with your GitHub username
git remote add origin https://github.com/yourusername/yoga-schedule.git
git branch -M main
git push -u origin main
```

## ✅ Done!

Your project is now on GitHub! 🎉

Visit: `https://github.com/yourusername/yoga-schedule`

---

## 🌐 Enable GitHub Pages (Optional)

### Method 1: Automatic (Workflow Included)
1. Push to GitHub (steps above)
2. Go to **Settings** → **Pages**
3. Under "Source", select **main** branch
4. Click **Save**
5. Your site will be live at: `https://yourusername.github.io/yoga-schedule/classes.html`

The included `.github/workflows/static.yml` will automatically deploy on every push!

### Method 2: Manual
1. Go to repository **Settings**
2. Scroll to **Pages** section
3. Under "Source", select **main** branch
4. Select folder: **/ (root)**
5. Click **Save**
6. Wait 2-3 minutes for deployment

---

## 🔧 Common Git Commands

### Update Repository
```bash
# After making changes
git add .
git commit -m "Description of changes"
git push
```

### Check Status
```bash
git status
```

### View History
```bash
git log --oneline
```

### Create New Branch
```bash
git checkout -b feature-name
```

### Switch Branches
```bash
git checkout main
```

### Pull Latest Changes
```bash
git pull
```

---

## 📝 Customization Before Upload

Update these placeholders in the files:

### README.md
- Replace `yourusername` with your GitHub username
- Update author information
- Add your contact details

### PROJECT_INFO.md  
- Update team/author section
- Add your email/links

### Repository Settings (After Upload)
1. Add topics/tags: `yoga`, `javascript`, `ajax`, `schedule`, `webapp`
2. Set website URL (if using GitHub Pages)
3. Add description
4. Update social preview image (optional)

---

## 🎨 Repository Description

**Suggested description:**
```
Interactive yoga class schedule application for programmers. Features dynamic AJAX content loading, tabbed navigation, and enrollment system. Built with vanilla JavaScript, no frameworks.
```

**Topics to add:**
- yoga
- schedule
- javascript
- ajax
- webapp
- html5
- css3
- static-site
- frontend
- wellness

---

## 🔐 SSH Setup (Alternative to HTTPS)

If you prefer SSH over HTTPS:

### 1. Generate SSH Key
```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

### 2. Add to SSH Agent
```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

### 3. Copy Public Key
```bash
cat ~/.ssh/id_ed25519.pub
```

### 4. Add to GitHub
1. Go to [GitHub SSH Settings](https://github.com/settings/keys)
2. Click **New SSH key**
3. Paste your public key
4. Click **Add SSH key**

### 5. Use SSH Remote
```bash
git remote set-url origin git@github.com:yourusername/yoga-schedule.git
```

---

## 🆘 Troubleshooting

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/yourusername/yoga-schedule.git
```

### Error: "failed to push"
```bash
git pull origin main --rebase
git push origin main
```

### Error: "permission denied"
- Check your GitHub credentials
- Use personal access token instead of password
- Or set up SSH (see above)

### Forgot to add .gitignore
```bash
git rm -r --cached .
git add .
git commit -m "Apply .gitignore"
```

---

## 📊 Next Steps After Upload

1. ✅ Enable GitHub Pages
2. ✅ Add repository topics
3. ✅ Create first release (v1.0.0)
4. ✅ Share the link!
5. ✅ Star your own repository 😄

### Create a Release
1. Go to **Releases** → **Create a new release**
2. Tag: `v1.0.0`
3. Title: `Initial Release - Yoga Schedule v1.0`
4. Description: Copy from CHANGELOG.md
5. Click **Publish release**

---

## 🎉 You're Done!

Your project is now:
- ✅ Version controlled with Git
- ✅ Hosted on GitHub
- ✅ Deployed online (if using Pages)
- ✅ Ready for collaboration
- ✅ Professional and organized

**Share your project:**
- Tweet the link
- Add to your portfolio
- Share with friends
- Submit to showcase sites

---

## 📞 Need Help?

- **Git Help**: `git help <command>`
- **GitHub Docs**: [docs.github.com](https://docs.github.com)
- **Git Tutorial**: [git-scm.com/docs/gittutorial](https://git-scm.com/docs/gittutorial)

---

**Good luck with your project! 🚀**

