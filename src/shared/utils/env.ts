/**
 * 環境変数を取得するヘルパー関数
 * 
 * 使用例:
 * ```typescript
 * import { getEnv } from '@/shared/utils/env';
 * 
 * const apiUrl = getEnv('VITE_API_URL', 'https://default-api.com');
 * ```
 */

export function getEnv(key: keyof ImportMetaEnv, defaultValue?: string): string {
  const value = import.meta.env[key];
  
  if (value === undefined) {
    if (defaultValue !== undefined) {
      return defaultValue;
    }
    throw new Error(`Environment variable ${key} is not defined`);
  }
  
  return value;
}

/**
 * 環境変数が定義されているかチェック
 */
export function hasEnv(key: keyof ImportMetaEnv): boolean {
  return import.meta.env[key] !== undefined;
}

/**
 * 現在の環境を取得
 */
export function isDevelopment(): boolean {
  return import.meta.env.DEV;
}

export function isProduction(): boolean {
  return import.meta.env.PROD;
}
