import { Send, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import Badge from "../ui/Badge";

/**
 * Reusable UPI transaction row (GPay / PhonePe / Paytm style).
 */
export default function UpiTransactionRow({ payment, compact = false }) {
  const {
    id,
    customer,
    vpa,
    amount,
    method,
    status,
    date,
    time,
    tone = "success",
  } = payment;

  const iconMap = {
    Completed: <CheckCircle2 size={14} strokeWidth={2} />,
    Pending: <Clock size={14} strokeWidth={2} />,
    Failed: <AlertCircle size={14} strokeWidth={2} />,
  };

  return (
    <div className={`list-row ${compact ? "compact" : ""}`} data-upi={id}>
      <div className="flex items-center gap-10">
        <span className={`stat-icon ${tone} sm`}>
          <Send size={13} strokeWidth={2} />
        </span>
        <div className="list-main" style={{ minWidth: 0 }}>
          <div className="text-sm fw-700">{customer}</div>
          <div className="text-xs muted">{vpa} · {method}</div>
        </div>
        <div className="text-xs muted">{date} {time ? `· ${time}` : ""}</div>
        <Badge tone={tone}>{status}</Badge>
        <div className="text-sm fw-700">₹{amount.toLocaleString()}</div>
        {iconMap[status]}
      </div>
    </div>
  );
}
