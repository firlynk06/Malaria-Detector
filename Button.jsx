export default function Button({ as: Tag = 'button', className = '', ...props }) {
  return (
    <Tag
      className={`inline-flex items-center justify-center rounded-[6.75px] bg-brand px-8 py-2.5 text-[clamp(16px,1.7vw,21.6px)] text-white shadow-[0_5.4px_2.7px_rgba(0,0,0,0.25)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:bg-step-off disabled:shadow-none disabled:hover:brightness-100 ${className}`}
      {...props}
    />
  )
}
