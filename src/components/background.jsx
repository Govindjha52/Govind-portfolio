export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-neutral-950" />
      <div className="absolute -top-40 -left-20 h-[60vh] w-[60vw] rounded-full bg-emerald-500/20 blur-3xl animate-[spin_30s_linear_infinite]" />
      <div className="absolute top-24 -right-24 h-[55vh] w-[55vw] rounded-full bg-rose-500/20 blur-3xl animate-[spin_40s_linear_infinite_reverse]" />
      <div className="absolute -bottom-24 left-1/3 h-[45vh] w-[45vw] rounded-full bg-purple-500/20 blur-3xl animate-[spin_60s_linear_infinite]" />
      <div className="absolute inset-0 bg-[radial-gradient(600px_300px_at_50%_0%,rgba(255,255,255,0.06),transparent)]" />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: 'url("/noise.png")', backgroundRepeat: "repeat" }}
        aria-hidden="true"
      />
    </div>
  )
}
