import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'

const STALE_TIME_MS = 30000 // 30 seconds

// Data fetcher function
const fetchUsers = async () => {
  const response = await fetch('https://dummyjson.com/users')
  if (!response.ok) {
    throw new Error('Failed to fetch users from API')
  }
  const data = await response.json()
  return data.users
}

const Users = () => {
  // 1. TanStack Query Hook with staleTime
  const {
    data: users = [],
    isLoading,
    isError,
    error,
    isFetching,
    dataUpdatedAt,
    refetch,
  } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
    staleTime: STALE_TIME_MS, // Data stays "fresh" for 30 seconds
    gcTime: 1000 * 60 * 5,    // Cache persists in memory for 5 minutes
  })

  // Timer to calculate countdown until current cache becomes stale
  const [secondsRemaining, setSecondsRemaining] = useState(0)

  useEffect(() => {
    if (!dataUpdatedAt) return

    const interval = setInterval(() => {
      const elapsed = Date.now() - dataUpdatedAt
      const remaining = Math.max(0, Math.ceil((STALE_TIME_MS - elapsed) / 1000))
      setSecondsRemaining(remaining)
    }, 500)

    return () => clearInterval(interval)
  }, [dataUpdatedAt])

  const isDataFresh = secondsRemaining > 0

  return (
    <section className="page">
      <div className="users-header">
        <div>
          <h1>Users Directory</h1>
          <p>Powered by <strong>TanStack Query (React Query)</strong> with <code>staleTime</code> caching.</p>
        </div>
      </div>

      {/* =========================================
          Interactive Stale Time & Cache Inspector
         ========================================= */}
      <div className="query-inspector-card">
        <div className="inspector-top">
          <h3>⚡ React Query Cache Inspector</h3>
          <div className="inspector-actions">
            <button
              className="refetch-btn"
              onClick={() => refetch()}
              disabled={isFetching}
            >
              {isFetching ? 'Fetching...' : '🔄 Force Refetch'}
            </button>
          </div>
        </div>

        <div className="inspector-grid">
          <div className="inspector-stat">
            <span className="stat-label">Cache Status</span>
            <span className={`status-badge ${isDataFresh ? 'badge-fresh' : 'badge-stale'}`}>
              {isDataFresh ? `🟢 FRESH (${secondsRemaining}s left)` : '🟡 STALE (Will refetch)'}
            </span>
          </div>

          <div className="inspector-stat">
            <span className="stat-label">Network Activity</span>
            <span className="stat-value">
              {isFetching ? '⏳ Background Fetching...' : '💤 Idle (Cached)'}
            </span>
          </div>

          <div className="inspector-stat">
            <span className="stat-label">Configured staleTime</span>
            <span className="stat-value"><code>30 Seconds</code></span>
          </div>

          <div className="inspector-stat">
            <span className="stat-label">Last Updated At</span>
            <span className="stat-value">
              {dataUpdatedAt ? new Date(dataUpdatedAt).toLocaleTimeString() : 'N/A'}
            </span>
          </div>
        </div>

        <div className="inspector-tip">
          💡 <strong>How to test <code>staleTime</code>:</strong>
          <ul>
            <li>Click <strong>"Products"</strong> or <strong>"About"</strong> in the navigation, then immediately come back here.</li>
            <li>If you return within <strong>30 seconds</strong>, the data appears <strong>instantly</strong> from cache with <strong>0 network requests</strong> because it is <strong>FRESH</strong>.</li>
            <li>If you wait more than 30 seconds, the query becomes <strong>STALE</strong> and React Query will quietly re-fetch in the background to keep data in sync!</li>
          </ul>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="loading-box">
          <p>Loading users from API...</p>
        </div>
      )}

      {/* Error State */}
      {isError && (
        <div className="error-box">
          <p className="error">Error loading users: {error.message}</p>
          <button className="back-btn" onClick={() => refetch()}>Retry</button>
        </div>
      )}

      {/* Render Users List */}
      {!isLoading && !isError && (
        <div className="users-list">
          {users.map((user) => (
            <article className="user-card" key={user.id}>
              <h2>
                {user.firstName} {user.lastName}
              </h2>
              <p className="user-email">{user.email}</p>
              <p className="user-meta">{user.company?.title || 'Engineer'} &bull; {user.address?.city || 'Remote'}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Users
