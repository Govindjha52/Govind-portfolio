export default function Button({ className = "", variant = "primary", children, ...props }) {
  const base = "btn"
  const style = variant === "ghost" ? "btn-ghost" : "btn-primary"
  return (
    <button className={`${base} ${style} ${className}`} {...props}>
      {children}
    </button>
  )
}
