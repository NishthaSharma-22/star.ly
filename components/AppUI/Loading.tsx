export default function Loading() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-4">
      <div className="flex gap-2">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="h-2.5 w-2.5 animate-bounce rounded-full bg-primary"
            style={{ animationDelay: `${dot * 150}ms` }}
          />
        ))}
      </div>
      <p className="text-sm text-muted-foreground">Loading your account...</p>
    </div>
  );
}
