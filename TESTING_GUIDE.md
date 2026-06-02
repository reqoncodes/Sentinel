# SENTINEL Feature Testing Guide

## Quick Start

**Server:** `localhost:3000`

### Login Credentials (Demo)
```
Admin:
- Username: admin
- Password: 123

Demo Tenants:
- Username: tenant1-4
- Password: 123 (same for all)
```

---

## Test Scenario 1: Create New Tenant Account

**Steps:**
1. Login as `admin` / `123`
2. Navigate to **"Accounts"** in sidebar (Management section)
3. Click **"New Account"** button
4. Fill in form:
   - Full Name: "John Doe"
   - Email: "john@example.com"
   - Username: "johndoe"
   - Password: "secure123"
   - Phone: "+63912345678"
   - University: "Tech University"
   - Program: "Computer Science"
   - Status: Active
5. Click **"Create Account"**
6. Verify account appears in table
7. **Test Login:** Logout, login as `johndoe` / `secure123`
8. **Verify:** New tenant can access their dashboard

---

## Test Scenario 2: Edit Tenant Account

**Steps:**
1. In **Accounts** page
2. Find any tenant in the table
3. Click **edit icon** (pencil)
4. Modify any field (e.g., Full Name)
5. Click **"Update Account"**
6. Verify changes appear in table

---

## Test Scenario 3: Toggle Account Status

**Steps:**
1. In **Accounts** page
2. Look for status badges (green "Active" / red "Inactive")
3. Click on the status badge to toggle
4. Verify status changes immediately

---

## Test Scenario 4: Delete Account

**Steps:**
1. In **Accounts** page
2. Find account to delete
3. Click **delete icon** (trash)
4. Confirm deletion when prompted
5. Verify account removed from table
6. Try logging in with deleted account - should fail

---

## Test Scenario 5: Search Accounts

**Steps:**
1. In **Accounts** page
2. Type in search box (search by name/email/username)
3. Verify table filters in real-time
4. Clear search to see all accounts

---

## Test Scenario 6: Configure Watt Limit

**Steps:**
1. Login as admin
2. Navigate to **"Settings"** (Management section)
3. Find **"Max Watt Limit (W)"** field
4. Change value (e.g., from 1000 to 800)
5. Note the description: "Maximum safe watt limit for all nodes"
6. Click **"Save"** button
7. Verify activity log shows settings update

---

## Test Scenario 7: View Admin Profile

**Steps:**
1. Login as admin
2. Navigate to **"Profile"** (Account section)
3. Verify profile card shows administrator info
4. Click **"Edit"** button
5. Modify Full Name or Email
6. Click **"Save Changes"**
7. Verify changes persist by refreshing page

---

## Test Scenario 8: View Tenant Profile

**Steps:**
1. Login as tenant (e.g., `tenant1` / `123`)
2. Navigate to **"Profile"** (Account section in tenant sidebar)
3. Verify tenant name and ID displayed
4. View account information section
5. Click **"Edit"** button
6. Modify profile fields
7. Click **"Save Changes"**
8. Logout and login again - changes should persist

---

## Test Scenario 9: Admin View Tenant Profile

**Steps:**
1. Login as admin
2. Navigate to **"Smart Nodes"** or **"Tenants"**
3. Click on tenant to view their dashboard
4. Click **"Profile"** in tenant sidebar
5. Verify admin can view tenant profile
6. Verify edit functionality works

---

## Test Scenario 10: Navigation Verification

**Admin Sidebar:**
- [ ] Navigation section: Dashboard, Smart Nodes, Energy, Alerts
- [ ] Management section: **Accounts** (NEW), Settings
- [ ] Account section: **Profile** (NEW)
- [ ] All icons visible and correct
- [ ] Active indicators show
- [ ] Hover effects work

**Tenant Sidebar:**
- [ ] Navigation section: Dashboard, Control Panel, Settings
- [ ] Account section: **Profile** (NEW)
- [ ] All icons visible and correct
- [ ] Hover effects work

---

## Data Verification

**Check localStorage (F12 → Application → LocalStorage):**
- `sentinel-accounts` - Should contain account array
- `sentinel-users` - Should contain user objects
- `sentinel-passwords` - Should contain password map
- `sentinel-profiles` - Should contain profile objects
- `sentinel-user` - Should contain current logged-in user

---

## Performance Check

- ✅ Account table loads instantly
- ✅ Search filters in real-time (no lag)
- ✅ Profile edits save instantly
- ✅ Navigation transitions smooth
- ✅ No console errors

---

## Edge Cases to Test

1. **Duplicate Username:**
   - Try creating account with existing username → Should show error

2. **Empty Fields:**
   - Try creating without required fields → Should show error alert

3. **Session Persistence:**
   - Login → Refresh page → Should still be logged in

4. **Account Deletion Impact:**
   - Delete account → That user can't login anymore

5. **Status Toggle Impact:**
   - Toggle account to "Inactive" → User can still login (if desired behavior)
   - Toggle back to "Active" → Confirm status updates

---

## Known Behaviors (Expected)

✅ Demo accounts (tenant1-4) pre-populated on first load
✅ All data persists in localStorage (survives refresh)
✅ Admin can see all tenants and manage accounts
✅ Tenants can only see their own profile
✅ No Firebase backend (pure localStorage - for demo)
✅ Profile changes immediate (no server sync delay)

---

## Troubleshooting

**"Account not found" when logging in:**
- Check spelling of username
- Verify account exists in Accounts page
- Check if account status is "Active"

**Profile changes not saving:**
- Verify edit mode was clicked
- Ensure "Save Changes" button is clicked
- Check browser localStorage is enabled

**Navigation items not showing:**
- Verify you're logged in
- Verify you're on correct page (admin vs tenant)
- Refresh page

---

## Success Criteria

✅ All three features working (Accounts CRUD, Watt Limit, Profile)
✅ No TypeScript errors
✅ No console errors
✅ Responsive design maintained
✅ Navigation properly organized
✅ Existing features still work
✅ Data persists across sessions
✅ UI consistent with design

---

**Last Updated:** 2026-05-28
**Status:** Ready for Demo & Testing
