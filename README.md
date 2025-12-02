# React App Template

汎用的なReactプロジェクトテンプレート - Frontend Mentor課題やその他のReactプロジェクトに使用できます。

## 技術スタック

- **React** 19 - UIライブラリ
- **TypeScript** - 型安全性
- **Vite** - 高速ビルドツール
- **SWC** - 高速TypeScriptコンパイラ
- **React Router** v7 - ルーティング
- **TanStack Query** v5 - サーバー状態管理
- **SCSS with CSS Modules** - スタイリング

## 特徴

- ✅ Feature-basedアーキテクチャ
- ✅ Path alias (`@/`) 設定済み
- ✅ CSS Modules with TypeScript
- ✅ ライト/ダークテーマ切り替え機能
- ✅ レスポンシブデザイン用のmixins
- ✅ 汎用APIクライアント
- ✅ React Queryセットアップ済み
- ✅ ESLint + Prettier設定済み
- ✅ **Husky + lint-staged** - コミット前の自動チェック
- ✅ **Error Boundary** - エラーハンドリング
- ✅ **環境変数の型定義** - 型安全な環境変数アクセス

## 前提条件

- **Node.js** 18以上
- **pnpm** (推奨パッケージマネージャー)
- **VSCode** (推奨エディタ - 拡張機能が自動設定されます)

### pnpmのインストール

```bash
npm install -g pnpm
```

### VSCode拡張機能

プロジェクトを開くと、以下の拡張機能のインストールが推奨されます：
- **Prettier** - コードフォーマッター
- **ESLint** - コード品質チェック

これらは保存時に自動的にコードをフォーマット・修正します。

## セットアップ

```bash
# 依存関係のインストール
pnpm install

# 環境変数の設定（オプション）
cp .env.example .env
# .envファイルを編集して必要な環境変数を設定

# 開発サーバーの起動
pnpm dev

# ビルド
pnpm build

# ビルドのプレビュー
pnpm preview

# Linter実行（エラーチェック）
pnpm lint

# Linter実行（自動修正）
pnpm lint:fix

# コードフォーマット
pnpm format

# フォーマットチェック（CIで使用）
pnpm format:check

# 型チェック
pnpm type-check
```

## プロジェクト構造

```
src/
├── api/                    # API層
│   └── client.ts          # 汎用APIクライアント
├── features/              # 機能ごとのディレクトリ
│   └── theme/            # テーマ管理機能
│       ├── components/
│       ├── hooks/
│       └── context/
├── shared/               # 共通コンポーネント
│   └── components/
│       └── layout/
├── styles/              # グローバルスタイル
│   ├── abstracts/      # 変数、mixins
│   ├── base/           # リセット、タイポグラフィ
│   └── layout/         # レイアウト
├── router/             # ルーティング設定
├── App.tsx
└── main.tsx
```

## 新しい機能の追加方法

### 1. featuresディレクトリに機能を追加

```
src/features/my-feature/
├── components/        # 機能固有のコンポーネント
├── pages/            # ページコンポーネント
├── hooks/            # カスタムフック
├── services/         # API呼び出し
├── types/            # 型定義
└── utils/            # ユーティリティ関数
```

### 2. 型定義の作成

```typescript
// src/features/my-feature/types/index.ts
export interface MyData {
  id: string;
  name: string;
}
```

### 3. API Serviceの作成

```typescript
// src/features/my-feature/services/myApi.ts
import { fetchApi } from '@/api/client';
import type { MyData } from '../types';

const API_BASE_URL = 'https://api.example.com';

export const myApi = {
  getData: (): Promise<MyData[]> => {
    return fetchApi<MyData[]>(`${API_BASE_URL}/data`);
  },
};
```

### 4. カスタムフックの作成

```typescript
// src/features/my-feature/hooks/useMyData.ts
import { useQuery } from '@tanstack/react-query';
import { myApi } from '../services/myApi';
import type { MyData } from '../types';

export function useMyData() {
  return useQuery<MyData[], Error>({
    queryKey: ['myData'],
    queryFn: myApi.getData,
  });
}
```

### 5. ページコンポーネントの作成

```tsx
// src/features/my-feature/pages/MyPage.tsx
import { useMyData } from '../hooks/useMyData';

export function MyPage() {
  const { data, isLoading, error } = useMyData();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="container">
      {/* 実装 */}
    </div>
  );
}
```

### 6. ルーターに追加

```typescript
// src/router/index.tsx
import { MyPage } from '@/features/my-feature/pages/MyPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        path: 'my-page',
        element: <MyPage />,
      },
    ],
  },
]);
```

## スタイリングガイド

### CSS Modules

```tsx
// Component.tsx
import styles from './Component.module.scss';

export function Component() {
  return <div className={styles.container}>Content</div>;
}
```

```scss
// Component.module.scss
.container {
  @include flex-center;
  padding: $spacing-md;
  background: var(--color-elements);
}
```

### 利用可能なmixins

- `@include flex-center` - 中央揃えflex
- `@include flex-between` - 両端揃えflex
- `@include flex-column` - 縦方向のflex
- `@include mobile { ... }` - モバイル用メディアクエリ
- `@include tablet { ... }` - タブレット用メディアクエリ
- `@include desktop { ... }` - デスクトップ用メディアクエリ
- `@include card` - カードスタイル
- `@include card-hover` - カードホバー効果
- `@include container` - コンテナレイアウト

### デザイントークン

変数は `src/styles/abstracts/_variables.scss` に定義されています：

- カラー: `$blue-900`, `$grey-950`, `$white` など
- スペーシング: `$spacing-xs` から `$spacing-2xl`
- ブレークポイント: `$breakpoint-mobile`, `$breakpoint-tablet`, `$breakpoint-desktop`
- シャドウ: `$shadow-sm`, `$shadow-md`, `$shadow-lg`

## テーマ管理

ライト/ダークテーマが自動的に設定されています。

```tsx
import { useTheme } from '@/features/theme/hooks/useTheme';

function MyComponent() {
  const { theme, toggleTheme } = useTheme();
  
  return <button onClick={toggleTheme}>Toggle Theme</button>;
}
```

## ベストプラクティス

1. **Named Exports** - default exportではなくnamed exportを使用
2. **型定義** - すべてのデータに適切な型を定義
3. **Feature-based構造** - 機能ごとにファイルをまとめる
4. **CSS Modules** - グローバルなクラス名の衝突を防ぐ
5. **Custom Hooks** - ロジックを再利用可能に
6. **Error Handling** - 適切なエラーハンドリングを実装
7. **コミット前** - `pnpm lint` と `pnpm format` を実行
8. **保存時自動フォーマット** - VSCodeの設定で有効化済み

## トラブルシューティング

### pnpmが見つからない

```bash
npm install -g pnpm
```

### モジュールが見つからない

```bash
pnpm install
```

### 型エラー

```bash
# TypeScriptの設定を確認
pnpm type-check
```

### Lintエラー

```bash
# エラーを確認
pnpm lint

# 自動修正を試す
pnpm lint:fix
```

### フォーマットの不一致

```bash
# すべてのファイルをフォーマット
pnpm format
```

### VSCodeで保存時にフォーマットされない

1. Prettier拡張機能がインストールされているか確認
2. VSCodeの設定で「Format On Save」が有効か確認
3. VSCodeをリロード (Cmd/Ctrl + Shift + P → "Reload Window")

## ライセンス

MIT

---

## 🎯 追加機能の詳細

### Husky + lint-staged

コミット前に自動的にコード品質をチェック：

- **自動Lint**: コミット時にESLintが自動実行
- **自動フォーマット**: Prettierが自動でコードを整形
- **品質保証**: 壊れたコードがリポジトリに入るのを防ぐ

```bash
# pnpm install 後に自動でセットアップされます
# 設定は package.json の lint-staged セクションで変更可能
```

### Error Boundary

アプリ全体をエラーから守ります：

```tsx
// すでにApp.tsxに組み込み済み
// カスタムfallbackを使う場合:
<ErrorBoundary fallback={<CustomErrorPage />}>
  <YourComponent />
</ErrorBoundary>
```

- 開発環境ではエラー詳細を表示
- 本番環境ではユーザーフレンドリーなメッセージ
- 「再試行」ボタンで状態をリセット

### 環境変数の型定義

型安全に環境変数を使用：

```typescript
// src/vite-env.d.ts で型定義
// .env ファイルで値を設定
VITE_API_URL=https://api.example.com

// コードで使用
import { getEnv } from '@/shared/utils/env';

const apiUrl = getEnv('VITE_API_URL', 'https://default-api.com');
```

**重要**: 
- 環境変数は `VITE_` プレフィックスが必要
- 新しい環境変数を追加したら `src/vite-env.d.ts` も更新
- `.env` はGitにコミットしない（`.env.example` のみコミット）
