import { RouterProvider } from 'react-router';
import { AuthProvider } from './contexts/AuthContext';
import { router } from './routes';
import { Toaster } from 'sonner';

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--agriflow-surface)',
            color: 'white',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            fontFamily: 'var(--font-ui)',
          },
        }}
      />
    </AuthProvider>
  );
}

export default App;