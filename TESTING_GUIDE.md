# Foodly Testing Guide

Complete testing checklist for the MVP.

## Prerequisites

### Backend Setup
1. **Start Backend Server:**
   ```bash
   cd backend
   source venv/bin/activate
   python3 app.py
   ```
   ✅ Verify: Server runs on `http://localhost:5000`

2. **Start ngrok Tunnel:**
   ```bash
   ngrok http 5000
   ```
   ✅ Verify: Get URL like `https://xxxx.ngrok-free.app`

3. **Update iOS App URL (if ngrok URL changed):**
   - Open `Services/APIService.swift`
   - Update line 37 with your ngrok URL
   - Build the app again

### iOS App Setup
1. **Open in Xcode:**
   ```bash
   cd foodlyFrontend
   open foodlyFrontend.xcodeproj
   ```

2. **Add Camera Permissions (First Time Only):**
   - Follow instructions in [INFO_PLIST_SETUP.md](foodlyFrontend/INFO_PLIST_SETUP.md)
   - Add camera and photo library usage descriptions

3. **Build and Run:**
   - Select simulator (iPhone 15 recommended)
   - Press ▶️ Run

## Test Scenarios

### Test 1: Home Screen - Empty State
**Goal:** Verify empty state displays correctly

**Steps:**
1. Launch app for first time
2. Navigate to Home tab

**Expected Result:**
- ✅ See empty state with icon
- ✅ Message: "아직 기록이 없습니다"
- ✅ Instruction: "+ 버튼을 눌러 첫 식사를 기록해보세요"

---

### Test 2: Camera - Photo Selection
**Goal:** Test photo picker functionality

**Steps:**
1. Tap center + button (Camera tab)
2. Tap "사진 선택" button
3. **First time only:** Grant photo library permission
4. Select any food image from photos

**Expected Result:**
- ✅ Photo picker opens
- ✅ Selected image displays in preview
- ✅ "분석하기" and "다시 선택" buttons appear
- ✅ **Haptic feedback** when image is selected

---

### Test 3: AI Analysis (Requires OpenAI API Key)
**Goal:** Test OpenAI Vision API integration

**Prerequisites:**
- ✅ `OPENAI_API_KEY` set in `backend/.env`
- ✅ Backend server running
- ✅ ngrok tunnel active

**Steps:**
1. Select a food image
2. Tap "분석하기" button
3. Wait for analysis (5-10 seconds)

**Expected Result:**
- ✅ Loading overlay appears: "AI가 음식을 분석 중입니다..."
- ✅ **Haptic feedback** when analysis starts
- ✅ After completion, see:
  - Korean food name (e.g., "김치찌개")
  - Calories (e.g., "450 kcal")
  - Protein, carbs, fats in grams
- ✅ **Success haptic feedback** on completion
- ✅ "저장" and "취소" buttons appear

**If API call fails:**
- ✅ **Error haptic feedback**
- ✅ Error alert in Korean
- ✅ Can retry or select different image

---

### Test 4: Save Entry
**Goal:** Save analyzed food entry to backend

**Steps:**
1. After successful analysis
2. Tap "저장" button

**Expected Result:**
- ✅ Loading indicator appears
- ✅ **Success haptic feedback**
- ✅ Alert: "저장 완료"
- ✅ Returns to empty camera view
- ✅ Entry saved to database

---

### Test 5: View Entries in Home Feed
**Goal:** Verify entries display correctly

**Steps:**
1. Navigate to Home tab
2. Pull down to refresh

**Expected Result:**
- ✅ Entries grouped by date
- ✅ Korean date header (e.g., "10월 5일 토요일")
- ✅ Each entry shows:
  - Food image (loaded from backend)
  - Food name in Korean
  - Calories prominently displayed
  - Macros (protein, carbs, fats)
  - Timestamp in Korean (e.g., "오후 2:30")
- ✅ Most recent entries at top

---

### Test 6: Image Loading
**Goal:** Verify images load from backend

**Expected Result:**
- ✅ Images load asynchronously
- ✅ Loading spinner while fetching
- ✅ Image caches (doesn't reload on scroll)
- ✅ Placeholder if image fails to load

---

### Test 7: Swipe to Delete
**Goal:** Test delete functionality

**Steps:**
1. In Home tab, swipe left on an entry
2. Tap red "삭제" button
3. Confirm in alert dialog

**Expected Result:**
- ✅ Swipe reveals delete button
- ✅ Confirmation alert: "이 음식 기록을 삭제하시겠습니까?"
- ✅ **Success haptic feedback** on delete
- ✅ Entry removed from list immediately
- ✅ Entry deleted from backend (verify with refresh)

**Cancel Test:**
- ✅ Tap "취소" - entry remains

---

### Test 8: Pull to Refresh
**Goal:** Test data refresh

**Steps:**
1. In Home tab, pull down on list
2. Release

**Expected Result:**
- ✅ Loading indicator appears
- ✅ Latest entries fetched from backend
- ✅ List updates with any new entries

---

### Test 9: Settings - Clear Cache
**Goal:** Test cache clearing

**Steps:**
1. Navigate to Settings tab
2. Tap "캐시 삭제"
3. Confirm deletion

**Expected Result:**
- ✅ Confirmation alert appears
- ✅ **Success haptic feedback**
- ✅ Success message: "캐시가 삭제되었습니다"
- ✅ Images reload when navigating back to Home

---

### Test 10: Error Scenarios

#### 10.1 No Internet Connection
**Steps:**
1. Turn off WiFi on simulator/device
2. Try to load entries or upload image

**Expected Result:**
- ✅ Error alert in Korean
- ✅ **Error haptic feedback**
- ✅ Graceful error handling

#### 10.2 Backend Server Down
**Steps:**
1. Stop backend server
2. Try any API operation

**Expected Result:**
- ✅ Appropriate error message
- ✅ **Error haptic feedback**
- ✅ App doesn't crash

#### 10.3 Invalid Image
**Steps:**
1. Select non-food image
2. Analyze with AI

**Expected Result:**
- ✅ Analysis completes (may give low nutritional values)
- ✅ Still allows saving
- ✅ No crashes

---

## Korean Localization Tests

### Test 11: Korean Text Verification
**Goal:** Verify all UI is in Korean

**Check:**
- ✅ Tab names: "홈", "추가", "설정"
- ✅ Navigation titles
- ✅ Button labels
- ✅ Error messages
- ✅ Alert dialogs
- ✅ Empty states

### Test 12: Date/Time Formatting
**Goal:** Verify Korean date formatting

**Expected:**
- ✅ Dates: "10월 5일 토요일" format
- ✅ Times: "오후 2:30" format
- ✅ Numbers: Korean locale formatting

---

## Performance Tests

### Test 13: Multiple Entries
**Goal:** Test app with many entries

**Steps:**
1. Add 10+ food entries
2. Scroll through list
3. Check performance

**Expected Result:**
- ✅ Smooth scrolling
- ✅ Images load efficiently
- ✅ No lag or jank
- ✅ Date grouping works correctly

### Test 14: Large Images
**Goal:** Test with high-resolution images

**Steps:**
1. Select very large image
2. Upload and analyze

**Expected Result:**
- ✅ Image compressed before upload
- ✅ Upload completes in reasonable time
- ✅ Display works correctly

---

## Edge Cases

### Test 15: Multiple Rapid Actions
**Steps:**
1. Rapidly tap buttons
2. Quick navigation between tabs

**Expected Result:**
- ✅ No crashes
- ✅ Actions queue properly
- ✅ Haptic feedback doesn't overwhelm

### Test 16: App Backgrounding
**Steps:**
1. Start image upload
2. Background the app
3. Return to app

**Expected Result:**
- ✅ Upload continues or handles gracefully
- ✅ State preserved
- ✅ No data loss

---

## Checklist Summary

**Backend:**
- [ ] Server starts successfully
- [ ] All API endpoints respond
- [ ] Database operations work
- [ ] OpenAI integration functional

**Frontend - Core Features:**
- [ ] App launches successfully
- [ ] Camera/photo picker works
- [ ] AI analysis completes
- [ ] Entries save to backend
- [ ] Home feed displays entries
- [ ] Images load from backend
- [ ] Swipe to delete works
- [ ] Pull to refresh works

**Frontend - UX:**
- [ ] Haptic feedback on all major actions
- [ ] Loading states display correctly
- [ ] Error handling works
- [ ] Korean localization complete
- [ ] Smooth animations
- [ ] Cache management works

**Edge Cases:**
- [ ] No internet handled
- [ ] Server errors handled
- [ ] Large images work
- [ ] Many entries perform well

---

## Known Limitations (MVP)

- ❌ No real authentication (using mock user)
- ❌ Images shown as placeholders in Camera view after save
- ❌ No image editing/cropping
- ❌ No manual entry editing
- ❌ No nutrition goals/tracking
- ❌ No data export
- ❌ App icon is default/basic

These are planned for post-MVP development.

---

## Reporting Issues

If you encounter bugs:
1. Note the steps to reproduce
2. Check console logs in Xcode
3. Check backend logs
4. Verify ngrok tunnel is active
5. Document error messages
