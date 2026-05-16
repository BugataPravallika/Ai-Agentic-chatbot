# MongoDB Connection Fix Guide

## Current Error
```
Error connecting to MongoDB: querySrv ECONNREFUSED _mongodb._tcp.cluster0.qwolhzh.mongodb.net
```

This means your application **cannot reach** MongoDB Atlas. This is typically because your IP address is not whitelisted.

## ✅ Quick Fix Steps

### Step 1: Go to MongoDB Atlas
1. Open https://cloud.mongodb.com/v2
2. Login to your account
3. Go to **Network Access** (left sidebar)

### Step 2: Whitelist Your IP
1. Click **+ Add IP Address**
2. **OPTION A (Quick for Development):** Click "Add Current IP Address"
   - This will detect and add your current IP
3. **OPTION B (Open for Testing):** 
   - Enter `0.0.0.0/0` (allows all IPs - NOT for production)
4. Click **Confirm**

### Step 3: Verify MongoDB Status
1. Go to **Deployments** → **Clusters**
2. Check that your cluster (cluster0) has a **green checkmark** (running state)

### Step 4: Check Your Connection String
Your `.env` file should have:
```
MONGODB_URI=mongodb+srv://pravallikabugata_db_user:hUz024HLqQLGxRBE@cluster0.qwolhzh.mongodb.net/?appName=Cluster0
```

⚠️ **Make sure:**
- No spaces in the URI
- Password is correct
- Database name is correct

### Step 5: Restart Your Server
```bash
npm run dev
```

---

## 🔍 If Still Not Working

### Test Your Connection Locally
```bash
# Install MongoDB Shell (if not already)
npm install -g mongodb-mongosh

# Test the connection
mongosh "mongodb+srv://pravallikabugata_db_user:hUz024HLqQLGxRBE@cluster0.qwolhzh.mongodb.net/?appName=Cluster0"
```

### Check Your Credentials
1. Go to MongoDB Atlas → Database Access
2. Verify your username: `pravallikabugata_db_user`
3. If password is wrong, reset it (copy new password carefully)
4. Update `.env` with new password

### Check Cluster Configuration
1. Go to Deployments → Clusters
2. Click on **cluster0**
3. Verify the **Connection String** matches your `.env`
4. Click "Connect" and copy the **Driver** connection string if needed

---

## 📋 Common Issues & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| `ECONNREFUSED` | IP not whitelisted | Add IP to Network Access |
| `authentication failed` | Wrong credentials | Reset password in Database Access |
| `ENOTFOUND` | DNS issue | Check internet connection |
| `connect ECONNREFUSED` | Cluster not running | Restart cluster in MongoDB Atlas |

---

## ✨ Tips
- The new connection code has **automatic retries** - it will try 5 times with backoff
- Each attempt waits longer (exponential backoff)
- Better error messages will tell you exactly what's wrong

Good luck! 🚀
