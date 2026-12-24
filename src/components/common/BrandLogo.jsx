function BrandLogo({ size = 24 }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      viewBox="0 0 36 36"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M18 4L30 11V25L18 32L6 25V11L18 4Z"
        stroke="#f0d79a"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
      <path
        d="M12.5 21.5L18 11.5L23.5 21.5"
        stroke="#f8f6ee"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.2"
      />
      <circle cx="18" cy="24.5" fill="#d4b06a" r="2.2" />
      <circle cx="18" cy="11.5" fill="#f0d79a" r="1.8" />
    </svg>
  )
}

export default BrandLogo

