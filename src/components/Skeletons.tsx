export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-sky-400/20 bg-[#0B1F3A]/70 shadow-sm">
      <div className="aspect-[4/3] animate-pulse bg-[#06142B]" />
      <div className="space-y-3 p-4">
        <div className="h-3 w-16 animate-pulse rounded bg-[#0A294E]" />
        <div className="h-4 w-full animate-pulse rounded bg-[#0A294E]" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-[#0A294E]" />
        <div className="h-7 w-24 animate-pulse rounded bg-[#0A294E]" />
        <div className="h-10 w-full animate-pulse rounded-xl bg-[#0A294E]" />
      </div>
    </div>
  )
}

export function BranchSkeleton() {
  return (
    <div className="rounded-2xl border border-sky-400/20 bg-[#0B1F3A]/70 p-5">
      <div className="flex items-center gap-3">
        <div className="h-9 w-10 animate-pulse rounded bg-[#0A294E]" />
        <div className="h-5 w-20 animate-pulse rounded-full bg-[#0A294E]" />
      </div>
      <div className="mt-4 h-4 w-3/4 animate-pulse rounded bg-[#0A294E]" />
      <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-[#0A294E]" />
      <div className="mt-4 h-9 w-full animate-pulse rounded-xl bg-[#0A294E]" />
    </div>
  )
}