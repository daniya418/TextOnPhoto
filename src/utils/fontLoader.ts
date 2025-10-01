import WebFont from 'webfontloader';
import type { FontConfig } from '../types';

class FontLoader {
  private loadedFonts = new Set<string>();
  private loadingPromises = new Map<string, Promise<void>>();

  async loadFont(fontConfig: FontConfig): Promise<void> {
    const fontKey = `${fontConfig.family}-${fontConfig.variants.join('-')}`;
    
    if (this.loadedFonts.has(fontKey)) {
      return Promise.resolve();
    }

    if (this.loadingPromises.has(fontKey)) {
      return this.loadingPromises.get(fontKey)!;
    }

    const loadPromise = new Promise<void>((resolve, reject) => {
      WebFont.load({
        google: {
          families: [`${fontConfig.family}:${fontConfig.variants.join(',')}`],
        },
        active: () => {
          this.loadedFonts.add(fontKey);
          resolve();
        },
        inactive: () => {
          reject(new Error(`Failed to load font: ${fontConfig.family}`));
        },
        timeout: 5000,
      });
    });

    this.loadingPromises.set(fontKey, loadPromise);
    return loadPromise;
  }

  async loadFonts(fontConfigs: FontConfig[]): Promise<void> {
    const loadPromises = fontConfigs.map(config => this.loadFont(config));
    await Promise.allSettled(loadPromises);
  }

  isFontLoaded(fontFamily: string): boolean {
    return Array.from(this.loadedFonts).some(key => key.startsWith(fontFamily));
  }

  preloadLanguageFonts(language: string, fonts: FontConfig[]): void {
    // Preload fonts for a specific language
    fonts.forEach(font => {
      this.loadFont(font).catch(error => {
        console.warn(`Failed to preload font ${font.family}:`, error);
      });
    });
  }
}

export const fontLoader = new FontLoader();