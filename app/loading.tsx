export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="h-16 w-16 rounded-full border-4 border-emerald-200 dark:border-emerald-900"></div>
          <div className="absolute top-0 left-0 h-16 w-16 rounded-full border-4 border-transparent border-t-emerald-600 animate-spin"></div>
        </div>
        <p className="text-muted-foreground animate-pulse">جارٍ التحميل...</p>
      </div>
    </div>
  )
}
