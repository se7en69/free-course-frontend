// Ad Blocker Detection Utility

export interface AdBlockerDetectionResult {
  isAdBlockerDetected: boolean;
  detectionMethod: string;
  confidence: 'low' | 'medium' | 'high';
}

class AdBlockerDetector {
  private detectionMethods: Array<() => Promise<boolean>> = [];
  private detectionResults: boolean[] = [];

  constructor() {
    this.initializeDetectionMethods();
  }

  private initializeDetectionMethods() {
    // Method 1: Try to load a known ad script
    this.detectionMethods.push(async () => {
      return new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js';
        script.onload = () => resolve(false); // No ad blocker
        script.onerror = () => resolve(true); // Ad blocker detected
        script.style.display = 'none';
        document.head.appendChild(script);
        
        // Clean up after 3 seconds
        setTimeout(() => {
          if (script.parentNode) {
            script.parentNode.removeChild(script);
          }
        }, 3000);
        // Network timeout treated as inconclusive (not blocked)
        setTimeout(() => resolve(false), 3500);
      });
    });

    // Method 2: Try to create an element with ad-related class names
    this.detectionMethods.push(async () => {
      return new Promise((resolve) => {
        const testElement = document.createElement('div');
        testElement.className = 'adsbox ad-banner advertisement';
        testElement.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;';
        testElement.innerHTML = '&nbsp;';
        
        document.body.appendChild(testElement);
        
        // Check if the element was blocked/modified
        setTimeout(() => {
          const isBlocked = testElement.offsetHeight === 0 || 
                           testElement.offsetWidth === 0 ||
                           testElement.style.display === 'none' ||
                           testElement.style.visibility === 'hidden';
          
          if (testElement.parentNode) {
            testElement.parentNode.removeChild(testElement);
          }
          
          resolve(isBlocked);
        }, 100);
      });
    });

    // Method 3: Try to load a fake ad image
    this.detectionMethods.push(async () => {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(false);
        img.onerror = () => resolve(true);
        img.src = 'https://googleads.g.doubleclick.net/pagead/ads?client=ca-pub-test&output=html&h=250&slotname=test&w=300&lmt=1';
        
        // Timeout after 2 seconds (inconclusive => not blocked)
        setTimeout(() => resolve(false), 2000);
      });
    });

    // Method 4: Check for blocked requests in console
    this.detectionMethods.push(async () => {
      return new Promise((resolve) => {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', 'https://googleads.g.doubleclick.net/pagead/ads?client=ca-pub-test', true);
        xhr.onreadystatechange = () => {
          if (xhr.readyState === 4) {
            resolve(xhr.status === 0 || xhr.status >= 400);
          }
        };
        xhr.onerror = () => resolve(true);
        xhr.send();
        
        // Timeout after 3 seconds (inconclusive => not blocked)
        setTimeout(() => resolve(false), 3000);
      });
    });

    // Method 5: Check for common ad blocker patterns in DOM
    this.detectionMethods.push(async () => {
      return new Promise((resolve) => {
        // Check if common ad blocker scripts are present
        const adBlockerScripts = [
          'adblock',
          'ublock',
          'adblockplus',
          'ghostery',
          'privacy-badger'
        ];
        
        const scripts = Array.from(document.scripts);
        const hasAdBlockerScript = scripts.some(script => 
          adBlockerScripts.some(blocker => 
            script.src.toLowerCase().includes(blocker) || 
            script.innerHTML.toLowerCase().includes(blocker)
          )
        );
        
        resolve(hasAdBlockerScript);
      });
    });

    // Method 6: Check for blocked iframe with ad content
    this.detectionMethods.push(async () => {
      return new Promise((resolve) => {
        const iframe = document.createElement('iframe');
        iframe.src = 'https://googleads.g.doubleclick.net/pagead/ads?client=ca-pub-test&output=html&h=250&slotname=test&w=300&lmt=1';
        iframe.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;';
        iframe.style.display = 'none';
        
        document.body.appendChild(iframe);
        
        setTimeout(() => {
          const isBlocked = iframe.offsetHeight === 0 || 
                           iframe.offsetWidth === 0 ||
                           iframe.style.display === 'none' ||
                           iframe.contentDocument === null;
          
          if (iframe.parentNode) {
            iframe.parentNode.removeChild(iframe);
          }
          
          resolve(isBlocked);
        }, 1000);
        // Safety timeout: inconclusive => not blocked
        setTimeout(() => resolve(false), 2000);
      });
    });

    // Method 7: Check for blocked fetch requests
    this.detectionMethods.push(async () => {
      return new Promise((resolve) => {
        fetch('https://googleads.g.doubleclick.net/pagead/ads?client=ca-pub-test&output=html&h=250&slotname=test&w=300&lmt=1', {
          method: 'GET',
          mode: 'no-cors'
        })
        .then(() => resolve(false))
        .catch(() => resolve(true));
        
        // Timeout after 2 seconds (inconclusive => not blocked)
        setTimeout(() => resolve(false), 2000);
      });
    });

    // Method 8: Check for modified window properties
    this.detectionMethods.push(async () => {
      return new Promise((resolve) => {
        // Check if common ad-related properties are blocked
        const adProperties = [
          'adsbygoogle',
          'google_ad_client',
          'google_ad_slot',
          'googletag'
        ];
        
        const hasBlockedProperties = adProperties.some(prop => {
          try {
            return window[prop as keyof Window] === undefined;
          } catch {
            return true;
          }
        });
        
        resolve(hasBlockedProperties);
      });
    });
  }

  async detectAdBlocker(): Promise<AdBlockerDetectionResult> {
    this.detectionResults = [];
    
    // Run all detection methods in parallel
    const promises = this.detectionMethods.map(async (method, index) => {
      try {
        const result = await method();
        this.detectionResults[index] = result;
        return result;
      } catch (error) {
        console.warn(`Ad blocker detection method ${index + 1} failed:`, error);
        this.detectionResults[index] = true; // Assume blocked on error
        return true;
      }
    });

    await Promise.all(promises);

    // Calculate results
    const blockedCount = this.detectionResults.filter(result => result).length;
    const totalMethods = this.detectionResults.length;
    const blockedPercentage = (blockedCount / totalMethods) * 100;
    // Core signals: 0 (script load), 1 (DOM ad class), 7 (window props)
    const coreSignals = [0, 1, 7];
    const coreBlockedCount = coreSignals.reduce((count, idx) => count + (this.detectionResults[idx] ? 1 : 0), 0);

    let confidence: 'low' | 'medium' | 'high';
    let detectionMethod: string;

    if (blockedPercentage >= 80) {
      confidence = 'high';
      detectionMethod = 'Multiple detection methods confirmed ad blocker';
    } else if (blockedPercentage >= 50) {
      confidence = 'medium';
      detectionMethod = 'Some detection methods suggest ad blocker';
    } else {
      confidence = 'low';
      detectionMethod = 'Minimal evidence of ad blocker';
    }

    // Decision: rely only on core signals to avoid network false positives
    const coreBlocked = coreBlockedCount >= 2;

    return {
      isAdBlockerDetected: coreBlocked,
      detectionMethod,
      confidence
    };
  }

  // Quick detection method for immediate blocking
  quickDetect(): boolean {
    try {
      // Create a test element with ad-related attributes
      const testElement = document.createElement('div');
      testElement.className = 'adsbox';
      testElement.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;';
      testElement.innerHTML = '&nbsp;';
      
      document.body.appendChild(testElement);
      
      const isBlocked = testElement.offsetHeight === 0 || 
                       testElement.offsetWidth === 0 ||
                       testElement.style.display === 'none';
      
      if (testElement.parentNode) {
        testElement.parentNode.removeChild(testElement);
      }
      
      return isBlocked;
    } catch (error) {
      console.warn('Quick ad blocker detection failed:', error);
      return false;
    }
  }

  // Enforce detection: always return false for user-disabled checks and no-op setters
  hasUserDisabledDetection(): boolean {
    return false;
  }

  disableDetection(): void {
    // no-op to prevent bypass
  }

  enableDetection(): void {
    // no-op; detection is always enabled
  }
}

// Create singleton instance
export const adBlockerDetector = new AdBlockerDetector();

// Export convenience functions
export const detectAdBlocker = () => adBlockerDetector.detectAdBlocker();
export const quickDetectAdBlocker = () => adBlockerDetector.quickDetect();
// Exported functions remain but enforce no-bypass behavior
export const isDetectionDisabled = () => adBlockerDetector.hasUserDisabledDetection();
export const disableAdBlockerDetection = () => adBlockerDetector.disableDetection();
export const enableAdBlockerDetection = () => adBlockerDetector.enableDetection();
