"use client"

import { CreditCard, MapPin, Tag, ShieldAlert, ArrowLeft } from "lucide-react"
import { Input } from "@/src/components/ui/input"
import { Button } from "@/src/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Separator } from "@/src/components/ui/separator"

interface CheckoutFormProps {
  onPlaceOrder?: (details: any) => void;
  onBack?: () => void;
  total?: number;
}

export default function CheckoutForm({ onPlaceOrder, onBack, total = 220 }: CheckoutFormProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0c0a09] p-6 relative overflow-x-hidden">
      <button 
        onClick={onBack}
        className="fixed top-4 left-4 md:top-8 md:left-8 z-50 size-10 md:size-12 flex items-center justify-center rounded-xl bg-stone-900/80 backdrop-blur-md border border-stone-800 text-stone-500 hover:text-white hover:border-amber-500/50 transition-all duration-300 group"
        title="Back to Shop"
      >
        <ArrowLeft className="size-5 md:size-6 group-hover:-translate-x-1 transition-transform" />
      </button>

      <div className="w-full max-w-md mb-6 p-4 rounded-2xl bg-amber-950/20 border border-amber-900/30 flex items-start gap-3 mt-12 md:mt-0">
        <ShieldAlert className="size-5 text-amber-500 shrink-0 mt-0.5" />
        <p className="text-xs text-amber-200/70 leading-relaxed">
          <span className="font-bold text-amber-500 uppercase tracking-wider block mb-1">Disclaimer</span>
          This is a development demo for showcase purposes. Please do not enter any real personal or financial details. All payment options are confidential and simulated.
        </p>
      </div>

      <Card className="w-full max-w-md shadow-2xl border-stone-800 rounded-[2rem] overflow-hidden">
        <CardHeader className="border-b border-stone-800/50 bg-stone-900/30">
          <CardTitle className="text-xl font-bold tracking-tight text-white">Order Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          {/* Shipping Section */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1.5 bg-stone-800 rounded-lg text-stone-400">
                <MapPin className="h-4 w-4" />
              </div>
              <span className="text-sm font-bold text-white">Delivery Address</span>
            </div>
            <div className="pl-9 space-y-1">
              <p className="text-sm text-stone-400">742 Evergreen Terrace</p>
              <p className="text-sm text-stone-500">Springfield, USA</p>
            </div>
          </div>

          <Separator />

          {/* Payment Method Section */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1.5 bg-stone-800 rounded-lg text-stone-400">
                <CreditCard className="h-4 w-4" />
              </div>
              <span className="text-sm font-bold text-white">Billing Method</span>
            </div>
            <div className="pl-9 space-y-1">
              <p className="text-sm text-stone-400">Mastercard</p>
              <p className="text-sm text-stone-500">**** **** **** 1234</p>
            </div>
          </div>

          <Separator />

          {/* Promo Code Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-stone-800 rounded-lg text-stone-400">
                <Tag className="h-4 w-4" />
              </div>
              <span className="text-sm font-bold text-white">Apply Discount Code</span>
            </div>
            <div className="flex gap-2 pl-9">
              <Input placeholder="Enter discount code" className="flex-1 h-11" />
              <Button variant="secondary" className="h-11 px-6">Redeem</Button>
            </div>
          </div>

          <Separator />

          {/* Payment Summary */}
          <div className="space-y-3">
            <span className="text-sm font-bold text-white">Payment Details</span>
            <div className="grid grid-cols-2 gap-y-2 text-sm mt-2">
              <span className="text-stone-500">Delivery Fee:</span>
              <span className="text-right font-medium text-stone-300">$5.00</span>
              <span className="text-stone-500">Taxes (8%):</span>
              <span className="text-right font-medium text-stone-300">${(Math.max(0, total - 5) * 0.08).toFixed(2)}</span>
              <span className="text-stone-500">Item Subtotal:</span>
              <span className="text-right font-medium text-stone-300">${Math.max(0, total - 5 - (Math.max(0, total - 5) * 0.08)).toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Footer Checkout */}
      <div className="w-full max-w-md mt-6 flex items-center justify-between rounded-3xl border border-stone-800 px-6 py-4 bg-stone-900/30 backdrop-blur-xl shadow-2xl">
        <div className="flex flex-col">
          <span className="text-xs text-stone-500 font-bold uppercase tracking-widest">Total Amount</span>
          <span className="text-2xl font-bold text-amber-500">${total.toFixed(2)}</span>
        </div>
        <Button 
          size="lg" 
          className="px-10 h-14 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-bold shadow-lg shadow-amber-900/20"
          onClick={() => onPlaceOrder?.({ total })}
        >
          Place Order
        </Button>
      </div>
    </div>
  )
}
