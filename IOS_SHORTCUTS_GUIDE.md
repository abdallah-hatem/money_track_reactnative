3# iOS Shortcuts & Automation Guide

## 🎯 Best Solutions for iOS

Since iOS restricts direct SMS access, here are the best working solutions:

---

## ✅ Solution 1: Clipboard + Auto-Open App (EASIEST)

### Create This iOS Shortcut:
1. Open **Shortcuts** app on iPhone
2. Tap **+** to create new shortcut
3. Add these actions:
   - **Get Clipboard**
   - **Open App** → Select "MoneyTrack" (your app name)
4. Name it "Quick Add Transaction"
5. Add to Home Screen

### How to Use:
1. Receive SMS from bank
2. **Open Messages app** → Long press message → **Copy**
3. Tap the shortcut icon
4. App opens with clipboard already detected ✨

---

## ✅ Solution 2: Siri Shortcut (VOICE ACTIVATED)

### Setup:
1. Create same shortcut as above
2. Record Siri phrase: "Add transaction" or "Quick add"

### How to Use:
1. Copy SMS text (from Messages app)
2. Say: "Hey Siri, add transaction"
3. App opens automatically with text detected

---

## ✅ Solution 3: Back Tap Shortcut (MOST CONVENIENT)

### Setup:
1. Go to **Settings** → **Accessibility**
2. Scroll to **Touch** → **Back Tap**
3. Choose **Double Tap** or **Triple Tap**
4. Select your "Quick Add Transaction" shortcut

### How to Use:
1. Copy SMS text (from Messages app)
2. Double/Triple tap back of iPhone
3. App opens instantly with text ready to parse

---

## 🚀 Advanced: URL Scheme Deep Link

Your app now supports deep linking with text:

```
moneytrack://parse?text=Spent%2050%20for%20lunch
```

### Create Advanced Shortcut:
1. **Get Clipboard**
2. **URL Encode** → Variable: Clipboard
3. **Open URL** → `moneytrack://parse?text=[Encoded Text]`

This will:
- Copy text
- Open app
- Auto-paste
- Auto-parse the transaction

---

## 📱 How to Actually Copy SMS/Notifications on iOS

### For SMS Messages:
1. **Open Messages app**
2. Tap on the SMS from your bank
3. **Long press the message bubble**
4. Tap **"Copy"**
5. Use any shortcut method above

### For InstaPay/Bank App Notifications:
iOS doesn't allow copying notification text directly. Here are your options:

#### Method 1: Screenshot + Live Text (iOS 15+)
1. **Screenshot the notification** (Power + Volume Up)
2. Tap the screenshot thumbnail
3. Tap the **Live Text icon** (text selection in bottom right)
4. Select the transaction text
5. Tap **"Copy"**
6. Use shortcut

#### Method 2: Open the App
1. Tap the InstaPay notification
2. Opens InstaPay app with transaction details
3. **Select and copy the transaction text** from the app
4. Use shortcut

#### Method 3: Manual Entry
1. See the notification
2. Open your MoneyTrack app
3. Type manually in the Quick Add field
4. Parser will extract the details

---

## 🎨 Widget Option (Future Enhancement)

Add a home screen widget that shows:
- Today's balance
- Quick "Add Transaction" button
- Opens app ready to paste

---

## 🔐 Privacy Note

All these methods require **manual copying** of text, which is actually better for:
- Privacy (app doesn't access messages without permission)
- Security (you control what gets shared)
- Accuracy (you verify before submitting)

The app's clipboard monitoring makes this seamless!
