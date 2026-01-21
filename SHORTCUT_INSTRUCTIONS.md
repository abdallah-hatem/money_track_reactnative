# 📱 iOS Shortcut Setup Instructions

## 🚀 Quick Setup (5 minutes)

### Method 1: Simple Clipboard + Open App

1. Open **Shortcuts** app
2. Tap **+** (top right)
3. Add these actions:
   - Search "Get Clipboard" → Add
   - Search "Open App" → Add → Select "MoneyTrack"
4. Tap shortcut name → Rename to "Quick Add"
5. Tap ⚙️ icon → "Add to Home Screen"

**Usage**: Copy SMS → Tap shortcut → App opens with text detected ✨

---

### Method 2: Advanced Deep Link (Auto-Paste & Parse)

1. Open **Shortcuts** app
2. Tap **+** (top right)
3. Add these actions in order:

   **Action 1**: Get Clipboard
   - Search "Get Clipboard"
   - Add it

   **Action 2**: URL Encode
   - Search "URL Encode"
   - Add it
   - Make sure it uses "Clipboard" variable

   **Action 3**: Set Variable
   - Search "Set Variable"
   - Name it "EncodedText"

   **Action 4**: Text
   - Search "Text"
   - Type: `moneytrack://parse?text=`
   - Tap at end → Insert Variable → Select "EncodedText"

   **Action 5**: Open URLs
   - Search "Open URLs"
   - Add it
   - Make sure it uses the Text from Action 4

4. Name it "Auto Add Transaction"
5. Add to Home Screen

**Usage**: Copy SMS → Tap shortcut → App opens, pastes, AND auto-parses! 🎯

---

## 🎙️ Siri Voice Activation

For either shortcut above:
1. Open the shortcut
2. Tap ⚙️ → "Add to Siri"
3. Record phrase: "Add transaction"

**Usage**: Copy SMS → Say "Hey Siri, add transaction"

---

## 👆 Back Tap Activation (iPhone X and later)

1. **Settings** → **Accessibility**
2. **Touch** → **Back Tap**
3. Choose **Double Tap** or **Triple Tap**
4. Select your shortcut

**Usage**: Copy SMS → Double/Triple tap back of phone → App opens instantly! ⚡

---

## 📋 For InstaPay Notifications

### Option 1: Copy Notification Text
1. Long press InstaPay notification
2. Look for "Copy" button
3. Copy the text
4. Use any shortcut above

### Option 2: Screenshot → Extract Text
1. Screenshot the notification
2. Long press screenshot → "Copy Text"
3. Use shortcut

---

## 🔗 Deep Link Format

Your app now supports:
```
moneytrack://parse?text=Spent%2050%20for%20lunch
```

You can create custom shortcuts with any text!

---

## ✅ Testing Your Shortcut

### Test the simple shortcut:
1. Copy this: "Spent 50 for lunch"
2. Run your shortcut
3. App should open with clipboard detected

### Test the advanced shortcut:
1. Copy this: "Withdrawn 200 from ATM"
2. Run your shortcut
3. App should open, paste, and show success!

---

## 💡 Pro Tips

1. **Widget**: Add shortcut to Today View widget for quick access
2. **Automation**: Create automation triggered by time/location
3. **Multiple Shortcuts**: Create different shortcuts for different banks
4. **Share**: Share shortcuts with family/friends using the same app

---

## 🆘 Troubleshooting

**App doesn't open?**
- Make sure app name in shortcut matches exactly
- Try reinstalling the app

**Text not pasted?**
- Check clipboard has transaction text
- Make sure text contains numbers

**Deep link not working?**
- Rebuild app after adding deep link config
- Check URL scheme is correct: `moneytrack://`

---

## 🎨 Advanced: Automation Ideas

### Auto-parse morning transactions:
1. **Automation** → **Time of Day**
2. Set to 9 AM daily
3. Run your "Auto Add Transaction" shortcut
4. Only if clipboard has text

### Location-based:
1. **Automation** → **Arrive**
2. Set location: Home/Office
3. Run shortcut if clipboard has transaction

---

Enjoy hassle-free transaction tracking! 🎉
