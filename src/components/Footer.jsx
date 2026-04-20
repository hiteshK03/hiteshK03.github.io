export default function Footer() {
  return (
    <footer className="text-center py-8 pb-12 text-xs text-tertiary border-t border-edge">
      <div className="container mx-auto px-[clamp(1.25rem,4vw,3rem)]">
        Hitesh Kandala &middot; {new Date().getFullYear()}
      </div>
    </footer>
  )
}
