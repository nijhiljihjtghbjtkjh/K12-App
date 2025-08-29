import { Link } from "react-router-dom";
import { homework } from "@/data/homework";
import { ChevronRight } from "lucide-react";

export default function Placeholder({ title }: { title: string }) {
  if (title === "Homework") {
    return (
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-4 text-2xl font-semibold">Homework</h1>
        <div className="text-sm text-muted-foreground mb-4">Ch-1</div>
        <div className="divide-y rounded-lg border bg-card">
          {homework.map((item) => (
            <Link
              key={item.id}
              to={item.hasDetails ? `/homework/${item.id}` : "#"}
              className="flex items-start gap-4 p-4 hover:bg-accent/50 transition-colors"
            >
              <img
                src={item.avatar}
                alt={item.teacher}
                className="h-12 w-12 rounded-full object-cover"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-foreground">{item.subject}</h3>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">{item.date}</span>
                </div>
                <div className="text-sm text-muted-foreground mb-2">{item.teacher}</div>
                <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">{item.content}</p>
              </div>
              {item.hasDetails && (
                <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-1" />
              )}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card p-6 text-center">
      <h1 className="text-xl font-semibold tracking-wide">{title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        This page is ready to be customized. Tell me what to show here and I will build it next.
      </p>
      <div className="mt-6">
        <Link className="text-brand hover:underline" to="/">Back to Dashboard</Link>
      </div>
    </div>
  );
}
