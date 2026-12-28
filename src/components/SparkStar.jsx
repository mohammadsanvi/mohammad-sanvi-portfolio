export default function SparkStar({ size = 16, className = '', ...rest }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d="M12 0c.95 7.25 4.75 11.05 12 12-7.25.95-11.05 4.75-12 12-.95-7.25-4.75-11.05-12-12C7.25 11.05 11.05 7.25 12 0Z" />
    </svg>
  );
}
