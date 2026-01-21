import { useState, useEffect } from 'react';
import * as Clipboard from 'expo-clipboard';

export function useClipboardMonitor(onClipboardChange?: (text: string) => void) {
  const [clipboardText, setClipboardText] = useState<string>('');
  const [lastClipboard, setLastClipboard] = useState<string>('');

  useEffect(() => {
    // Check clipboard every 2 seconds when app is active
    const interval = setInterval(async () => {
      const text = await Clipboard.getStringAsync();

      // Only trigger if clipboard content changed and contains numbers (likely transaction)
      if (text && text !== lastClipboard && /\d+/.test(text)) {
        setLastClipboard(text);
        setClipboardText(text);
        onClipboardChange?.(text);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [lastClipboard, onClipboardChange]);

  const pasteFromClipboard = async () => {
    const text = await Clipboard.getStringAsync();
    setClipboardText(text);
    return text;
  };

  const clearClipboard = () => {
    setClipboardText('');
    setLastClipboard('');
  };

  return {
    clipboardText,
    pasteFromClipboard,
    clearClipboard,
  };
}
