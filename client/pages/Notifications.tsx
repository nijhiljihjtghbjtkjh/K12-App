import { notifications } from "@/data/notifications";

export default function Notifications() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-4 text-2xl font-semibold">Notifications</h1>
      <div className="divide-y rounded-lg border bg-card">
        {notifications.map((n) => (
          <div key={n.id} className="flex items-start gap-4 p-4">
            <div className="h-10 w-10 shrink-0 rounded-full bg-muted" />
            <div className="flex-1 text-sm leading-relaxed">
              <p>{n.message}</p>
              <div className="mt-1 text-xs text-muted-foreground">{n.author}</div>
            </div>
            <div className="whitespace-nowrap text-xs text-muted-foreground">{n.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
