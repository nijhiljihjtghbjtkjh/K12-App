import { Link } from "react-router-dom";

export default function Placeholder({ title }: { title: string }) {
  return (
    <div className="rounded-lg border border-border bg-[#16161b] p-6 text-center">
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
