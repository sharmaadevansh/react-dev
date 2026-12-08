import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import App from './App.jsx'

// 1. Initialize the QueryClient with global options
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Global default: query data stays fresh for 1 minute before considered stale
      staleTime: 1000 * 60,
      // Refetch when window regains focus if data is stale
      refetchOnWindowFocus: false,
      // Retry failed requests once
      retry: 1,
    },
  },
})

// 2. Wrap App inside QueryClientProvider
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
)
