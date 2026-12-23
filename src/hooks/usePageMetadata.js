import { useEffect } from 'react'

function usePageMetadata(title, description) {
  useEffect(() => {
    const previousTitle = document.title
    const metaDescription = document.querySelector('meta[name="description"]')
    const previousDescription = metaDescription?.getAttribute('content')

    document.title = title
    metaDescription?.setAttribute('content', description)

    return () => {
      document.title = previousTitle
      if (previousDescription !== null && metaDescription) {
        metaDescription.setAttribute('content', previousDescription)
      }
    }
  }, [description, title])
}

export default usePageMetadata
