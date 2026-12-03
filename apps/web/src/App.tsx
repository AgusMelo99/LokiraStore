import { ORDER_STATUS_LABELS, ORDER_STATUSES } from "@lokira/shared";

export function App() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-12">
      <span className="w-fit rounded-full bg-stone-900 px-3 py-1 text-xs font-medium text-white">
        MVP v0.1.0
      </span>
      <h1 className="mt-4 text-3xl font-bold tracking-tight">LokiraStore</h1>
      <p className="mt-2 text-sm text-stone-600">
        Monorepo conectado con éxito. Estados compartidos desde{" "}
        <code className="rounded bg-stone-200 px-1.5 py-0.5 text-xs">@lokira/shared</code>:
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {ORDER_STATUSES.map((status) => (
          <span
            key={status}
            className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium shadow-xs"
          >
            {ORDER_STATUS_LABELS[status]}
          </span>
        ))}
      </div>
    </main>
  );
}
