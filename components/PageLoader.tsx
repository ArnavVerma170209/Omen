export default function PageLoader() {
  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-[#001215]">
      <div
        role="status"
        aria-label="Loading"
        className="size-8 animate-spin rounded-full border-2 border-teal-300/20 border-t-teal-300"
      />
    </div>
  )
}
