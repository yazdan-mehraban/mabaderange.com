export default function AdminPanelLoading() {
  return (
    <div className="space-y-4">
      <div className="h-8 w-48 animate-pulse rounded bg-border/60" />
      <div className="h-4 w-72 animate-pulse rounded bg-border/40" />
      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="h-24 animate-pulse rounded-[1.2rem] bg-border/40" />
        ))}
      </div>
    </div>
  );
}
