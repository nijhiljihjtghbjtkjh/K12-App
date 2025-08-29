import { Link } from "react-router-dom";
import { homework } from "@/data/homework";
import { feeData, studentFeeInfo } from "@/data/fees";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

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

  if (title === "School Fee") {
    return (
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-2xl font-semibold">School Fee</h1>

        {/* Student Info Section */}
        <div className="flex items-center gap-4 mb-6 bg-card p-4 rounded-lg border">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2Fda7abc3321674c79b9af9ccbd12e77ec%2Faf1c670c6b9b4dd2b4cbec2104ce658b?format=webp&width=100"
            alt="Student"
            className="h-16 w-16 rounded-full object-cover"
          />
          <div className="flex-1">
            <h2 className="text-lg font-semibold">{studentFeeInfo.name}</h2>
            <p className="text-sm text-muted-foreground">ID: {studentFeeInfo.id}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">INR0.00</div>
          </div>
        </div>

        {/* Fee Table */}
        <div className="bg-card rounded-lg border overflow-hidden">
          <div className="grid grid-cols-5 gap-4 p-4 bg-muted/50 border-b font-medium">
            <div className="flex items-center gap-2">
              <input type="checkbox" className="rounded" />
              <span>INSTALLMENT ↓</span>
            </div>
            <div className="text-center">FEE</div>
            <div className="text-center">PAID</div>
            <div className="text-center">DUES</div>
            <div></div>
          </div>

          {feeData.map((fee) => (
            <div key={fee.id} className="grid grid-cols-5 gap-4 p-4 border-b last:border-b-0 hover:bg-accent/50">
              <div className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span>{fee.installment}</span>
              </div>
              <div className="text-center">{fee.fee}</div>
              <div className="text-center">{fee.paid}</div>
              <div className="text-center font-medium">{fee.dues}</div>
              <div></div>
            </div>
          ))}
        </div>

        {/* Second Student Section */}
        <div className="flex items-center gap-4 mt-8 mb-6 bg-card p-4 rounded-lg border">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2Fda7abc3321674c79b9af9ccbd12e77ec%2Faf1c670c6b9b4dd2b4cbec2104ce658b?format=webp&width=100"
            alt="Student"
            className="h-16 w-16 rounded-full object-cover"
          />
          <div className="flex-1">
            <h2 className="text-lg font-semibold">NIRAJ KUMAR</h2>
            <p className="text-sm text-muted-foreground">ID: 10247M4869</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">INR0.00</div>
          </div>
        </div>

        {/* Refund Policy Button */}
        <div className="text-center mt-8">
          <Button variant="outline" className="text-red-500 border-red-200 hover:bg-red-50">
            Refund Policy
          </Button>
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
