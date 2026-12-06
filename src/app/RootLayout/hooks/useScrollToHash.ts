import { useEffect } from 'react'
import { useLocation } from 'react-router'

// The router does not scroll to #anchors, so links like "/#contact" need this.
export const useScrollToHash = () => {
  const { hash, key } = useLocation()

  useEffect(() => {
    if (!hash) return
    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
  }, [hash, key])
}
