import { createBrowserRouter } from 'react-router';
import { RootLayout } from '@/shared/components/layout/RootLayout';

// 課題に応じてページコンポーネントをインポート・追加
// import { HomePage } from '@/features/pages/HomePage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: (
          <div className="container" style={{ marginTop: '2rem' }}>
            <h1>Welcome to React Template</h1>
            <p>ここからプロジェクトを始めてください。</p>
            <p>詳細はREADME.mdを参照してください。</p>
          </div>
        ),
      },
      // 必要に応じてルートを追加
      // {
      //   path: 'about',
      //   element: <AboutPage />,
      // },
    ],
  },
]);
