import ButtonLink from '../components/common/ButtonLink.jsx'
import usePageMetadata from '../hooks/usePageMetadata.js'

function NotFoundPage() {
  usePageMetadata(
    'Page Not Found | InteractUp',
    'The requested InteractUp page could not be found.',
  )

  return (
    <section className="placeholder-page not-found-page">
      <div className="container placeholder-inner">
        <p className="eyebrow">
          <span aria-hidden="true" className="eyebrow-mark" />
          404 / Page not found
        </p>
        <h1>This path ends here.</h1>
        <p className="placeholder-description">
          The page may have moved, or the address might be mistyped.
        </p>
        <ButtonLink to="/">Return home</ButtonLink>
      </div>
    </section>
  )
}

export default NotFoundPage
