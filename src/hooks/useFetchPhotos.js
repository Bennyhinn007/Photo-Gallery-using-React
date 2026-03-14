import { useState, useEffect } from 'react'

export const useFetchPhotos = () => {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchPhotos = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch('https://picsum.photos/v2/list?limit=30')
      if (!response.ok) {
        throw new Error('Failed to fetch photos')
      }
      const data = await response.json()
      setPhotos(data)
    } catch (err) {
      setError(err.message || 'An error occurred while fetching photos')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPhotos()
  }, [])

  return { photos, loading, error, retry: fetchPhotos }
}
