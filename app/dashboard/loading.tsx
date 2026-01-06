export default function DashboardLoading() {
  return (
    <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="h-12 w-12 rounded-full border-4 border-emerald-200 dark:border-emerald-900"></div>
          <div className="absolute top-0 left-0 h-12 w-12 rounded-full border-4 border-transparent border-t-emerald-600 animate-spin"></div>
        </div>
        <p className="text-sm text-muted-foreground animate-pulse">جارٍ التحميل...</p>
      </div>
    </div>
  )
}
