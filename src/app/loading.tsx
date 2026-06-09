export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="absolute -inset-4 rounded-full border-2 border-blush/30 animate-pulse-ring" />
          <div className="flex h-12 w-12 items-center justify-center rounded-full gradient-blush">
            <span className="font-serif text-lg text-white">B</span>
          </div>
        </div>
        <p className="font-accent text-sm text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}
