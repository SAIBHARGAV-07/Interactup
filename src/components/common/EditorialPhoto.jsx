function EditorialPhoto({ image, className = '', priority = false }) {
  return (
    <figure className={`editorial-photo ${className}`.trim()}>
      <div className="editorial-photo-frame">
        <img
          alt={image.alt}
          decoding="async"
          fetchPriority={priority ? 'high' : undefined}
          loading={priority ? 'eager' : 'lazy'}
          sizes="(min-width: 760px) 50vw, 100vw"
          src={image.src}
        />
      </div>
      <figcaption className="editorial-photo-caption">
        <span>Illustrative photography</span>
        <span>Not an InteractUp event</span>
      </figcaption>
    </figure>
  )
}

export default EditorialPhoto
