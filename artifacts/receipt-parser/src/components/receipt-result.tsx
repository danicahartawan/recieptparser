import { motion } from "framer-motion";
import { Store, Calendar, CreditCard, Receipt as ReceiptIcon, MapPin } from "lucide-react";
import type { ParsedReceipt } from "@workspace/api-client-react";
import { ReimbursementEmailPanel } from "@/components/reimbursement-email-panel";

interface ReceiptResultProps {
  data: ParsedReceipt;
  onReset: () => void;
}

export function ReceiptResult({ data, onReset }: ReceiptResultProps) {
  const formatCurrency = (amount: number | null | undefined) => {
    if (amount === null || amount === undefined) return "-";
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: data.currency || 'USD',
    }).format(amount);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="bg-white rounded-2xl shadow-xl shadow-black/5 border border-gray-100 overflow-hidden relative">
        {/* Receipt jagged edge effect using SVG */}
        <div className="absolute top-0 inset-x-0 h-2 w-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMCIgaGVpZ2h0PSI0IiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIj48cGF0aCBkPSJNMCAwbDUgNCA1LTRIem0wIDRoMTBWMEgweiIgZmlsbD0iI2Y5ZmFmYiIvPjwvc3ZnPg==')] bg-repeat-x rotate-180 opacity-50" />

        <div className="p-8 pt-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
              <Store className="w-6 h-6" />
            </div>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">
              {data.storeName || "Unknown Merchant"}
            </h2>
            {data.storeAddress && (
              <p className="text-sm text-gray-500 flex items-center justify-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {data.storeAddress}
              </p>
            )}
            {(data.date || data.time) && (
              <p className="text-sm text-gray-500 flex items-center justify-center gap-1.5 mt-1">
                <Calendar className="w-3.5 h-3.5" />
                {data.date} {data.time && `• ${data.time}`}
              </p>
            )}
          </div>

          <div className="w-full border-t-2 border-dashed border-gray-200 my-6" />

          {/* Items */}
          <div className="space-y-4 mb-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Itemized Bill</h3>
            {data.items && data.items.length > 0 ? (
              data.items.map((item, i) => (
                <div key={i} className="flex justify-between items-start gap-4 text-sm">
                  <div className="flex gap-2 flex-1">
                    {item.quantity && (
                      <span className="font-medium text-gray-500 w-6 shrink-0">{item.quantity}x</span>
                    )}
                    <span className="text-gray-800 break-words">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-medium text-gray-900">
                      {formatCurrency(item.totalPrice || item.unitPrice)}
                    </span>
                    {item.quantity && item.quantity > 1 && item.unitPrice && (
                      <div className="text-xs text-gray-400 mt-0.5">
                        {formatCurrency(item.unitPrice)} ea
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 italic text-center py-2">No items identified.</p>
            )}
          </div>

          <div className="w-full border-t-2 border-dashed border-gray-200 my-6" />

          {/* Totals */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{formatCurrency(data.subtotal)}</span>
            </div>
            {data.tax !== null && (
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>{formatCurrency(data.tax)}</span>
              </div>
            )}
            {data.tip !== null && (
              <div className="flex justify-between text-gray-600">
                <span>Tip</span>
                <span>{formatCurrency(data.tip)}</span>
              </div>
            )}
            
            <div className="flex justify-between items-center pt-3 mt-3 border-t border-gray-100">
              <span className="font-display text-lg font-bold text-gray-900">Total</span>
              <span className="font-display text-xl font-bold text-primary">
                {formatCurrency(data.total)}
              </span>
            </div>
          </div>

          {/* Footer Info */}
          {(data.paymentMethod || data.receiptNumber) && (
            <div className="mt-8 pt-6 border-t border-gray-100 bg-gray-50/50 -mx-8 -mb-8 p-8 flex flex-col sm:flex-row gap-4 justify-between text-xs text-gray-500">
              {data.paymentMethod && (
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  <span>Paid via {data.paymentMethod}</span>
                </div>
              )}
              {data.receiptNumber && (
                <div className="flex items-center gap-2">
                  <ReceiptIcon className="w-4 h-4" />
                  <span className="font-mono">#{data.receiptNumber}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {data.reimbursementEmail && (
        <ReimbursementEmailPanel email={data.reimbursementEmail} />
      )}

      <div className="mt-8 text-center pb-12">
        <button
          onClick={onReset}
          className="text-sm font-medium text-gray-500 hover:text-primary transition-colors px-4 py-2 rounded-full hover:bg-primary/5"
        >
          ← Parse Another Receipt
        </button>
      </div>
    </motion.div>
  );
}
