import { useEffect } from 'react';

/**
 * Custom Hook for setting up keyboard shortcuts
 * @param {Object} shortcuts - Keys are shortcut combinations like 'Alt+d', values are callbacks
 */
export function useKeyboardShortcuts(shortcuts) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      const keysPressed = [];
      if (event.ctrlKey) keysPressed.push('ctrl');
      if (event.altKey) keysPressed.push('alt');
      if (event.shiftKey) keysPressed.push('shift');
      keysPressed.push(event.key.toLowerCase());

      const activeCombination = keysPressed.join('+');

      // Check if this combination matches any of the shortcuts
      Object.keys(shortcuts).forEach((shortcut) => {
        const normalizedShortcut = shortcut.toLowerCase();
        
        // Match exact combination (e.g. 'alt+d' or 'ctrl+shift+a')
        if (normalizedShortcut === activeCombination) {
          event.preventDefault();
          shortcuts[shortcut](event);
        }
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [shortcuts]);
}
