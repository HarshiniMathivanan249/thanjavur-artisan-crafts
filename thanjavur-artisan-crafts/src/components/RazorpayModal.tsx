import { useState, useEffect, FormEvent } from 'react';
import { X, ShieldCheck, Smartphone, CreditCard, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

interface RazorpayModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  paymentTitle: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  onPaymentSuccess: (paymentId: string) => void;
}

export default function RazorpayModal({
  isOpen,
  onClose,
  amount,
  paymentTitle,
  customerName,
  customerEmail,
  customerPhone,
  onPaymentSuccess
}: RazorpayModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking'>('upi');
  const [step, setStep] = useState<'select' | 'processing' | 'otp' | 'success' | 'failure'>('select');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [upiId, setUpiId] = useState(customerEmail ? `${customerEmail.split('@')[0]}@okaxis` : '9361899359@okbizaxis');
  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (step === 'processing') {
      const timer = setTimeout(() => {
        if (paymentMethod === 'card') {
          setStep('otp');
        } else {
          setStep('success');
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [step, paymentMethod]);

  useEffect(() => {
    if (step === 'success') {
      const interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            const mockPaymentId = `pay_${Math.random().toString(36).substring(2, 11).toUpperCase()}`;
            onPaymentSuccess(mockPaymentId);
            onClose();
            return 5;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [step, onClose, onPaymentSuccess]);

  if (!isOpen) return null;

  // Generate real UPI payment deep link
  const payeeUPI = 'harshinimathivanan02@okaxis';
  const merchantName = 'Thanjavur Artisan Crafts';
  const encodedMerchant = encodeURIComponent(merchantName);
  const encodedNote = encodeURIComponent(`Payment for ${paymentTitle}`);
  const upiLink = `upi://pay?pa=${payeeUPI}&pn=${encodedMerchant}&am=${amount}&cu=INR&tn=${encodedNote}`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiLink)}`;

  const handleCardSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStep('processing');
  };

  const handleOtpSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStep('success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="relative w-full max-w-md overflow-hidden bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col">
        
        {/* Header banner */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-blue-600 text-white font-bold text-xs px-2.5 py-1 rounded tracking-wide font-sans">
              RAZORPAY
            </span>
            <div className="text-left">
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-sans font-bold leading-none">TEST MODE</p>
              <h4 className="text-sm font-semibold font-sans mt-0.5">{merchantName}</h4>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="text-slate-400 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-full"
          >
            <X size={18} />
          </button>
        </div>

        {/* Razorpay transaction summary bar */}
        <div className="bg-slate-50 border-b border-gray-200 px-6 py-3 flex justify-between items-center text-xs font-sans">
          <span className="text-slate-500 font-medium">Ref: {paymentTitle}</span>
          <span className="font-bold text-slate-800 text-sm">₹{amount.toLocaleString('en-IN')}</span>
        </div>

        <div className="p-6 overflow-y-auto max-h-[75vh]">
          {step === 'select' && (
            <div className="space-y-6">
              <div className="text-center">
                <p className="text-[11px] font-bold text-blue-600 uppercase tracking-widest font-sans">Select Payment Method</p>
                <p className="text-xs text-slate-500 mt-1">Harshini's Trust Network (WhatsApp Support: 9361899359)</p>
              </div>

              {/* Tab selector */}
              <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-xl font-sans text-xs">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`py-2 px-3 rounded-lg font-bold transition-all flex items-center justify-center gap-2 ${
                    paymentMethod === 'upi' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Smartphone size={14} />
                  UPI / QR Scan
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`py-2 px-3 rounded-lg font-bold transition-all flex items-center justify-center gap-2 ${
                    paymentMethod === 'card' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <CreditCard size={14} />
                  Cards
                </button>
              </div>

              {/* UPI QR Code Section */}
              {paymentMethod === 'upi' && (
                <div className="space-y-5 text-center">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center mx-auto max-w-[270px]">
                    <img 
                      src={qrCodeUrl} 
                      alt="UPI QR Code" 
                      className="w-48 h-48 border border-slate-100 rounded-lg shadow-sm"
                    />
                    <div className="mt-3 text-center">
                      <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold font-sans">SCAN QR CODE TO PAY</p>
                      <p className="text-xs font-bold text-slate-700 mt-0.5">{payeeUPI}</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 font-sans">
                    <p className="text-xs text-slate-500">Or type your UPI ID to request a payment:</p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="e.g. name@okaxis"
                        className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-hidden focus:border-blue-500"
                      />
                      <button
                        type="button"
                        onClick={() => setStep('processing')}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg font-bold text-xs hover:bg-blue-700 transition-colors flex items-center gap-1 shrink-0"
                      >
                        Pay ₹{amount}
                        <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-4 text-[10px] text-slate-500 italic leading-relaxed">
                    Scan with BHIM, Google Pay, PhonePe, Paytm, or any banking app to instantly transfer ₹{amount} test payment to Harshini's account.
                  </div>
                </div>
              )}

              {/* Cards Section */}
              {paymentMethod === 'card' && (
                <form onSubmit={handleCardSubmit} className="space-y-4 text-left font-sans text-xs">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-600 uppercase tracking-wider">Card Number</label>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                      maxLength={19}
                      placeholder="4111 1111 1111 1111"
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-hidden focus:border-blue-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-600 uppercase tracking-wider">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        required
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="12/28"
                        maxLength={5}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-hidden focus:border-blue-500 text-center"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-slate-600 uppercase tracking-wider">CVV</label>
                      <input
                        type="password"
                        required
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                        placeholder="•••"
                        maxLength={3}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-hidden focus:border-blue-500 text-center"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold text-sm tracking-wider uppercase transition-colors shadow-md mt-6"
                  >
                    Pay Securely ₹{amount}
                  </button>
                </form>
              )}
            </div>
          )}

          {step === 'processing' && (
            <div className="py-12 text-center space-y-4">
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-sm font-semibold text-slate-700 font-sans">Connecting with your bank...</p>
              <p className="text-xs text-slate-400">Processing secure transaction via Razorpay gateway.</p>
            </div>
          )}

          {step === 'otp' && (
            <form onSubmit={handleOtpSubmit} className="py-6 space-y-6 text-center font-sans">
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-slate-700">Enter OTP</h4>
                <p className="text-xs text-slate-500">A test code has been sent to {customerPhone || '+91 XXXXX XXXXX'}</p>
              </div>

              <div className="max-w-[150px] mx-auto">
                <input
                  type="text"
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="123456"
                  maxLength={6}
                  className="w-full px-4 py-3 border-2 border-blue-600 rounded-lg text-lg font-bold text-center focus:outline-hidden tracking-widest"
                />
              </div>

              <div className="space-y-3">
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold text-sm tracking-wider uppercase transition-colors"
                >
                  Verify &amp; Pay
                </button>
                <button
                  type="button"
                  onClick={() => setStep('select')}
                  className="text-xs text-slate-500 hover:text-blue-600 underline font-medium"
                >
                  Cancel and change payment method
                </button>
              </div>
            </form>
          )}

          {step === 'success' && (
            <div className="py-10 text-center space-y-6">
              <div className="bg-emerald-50 text-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 size={40} />
              </div>
              <div className="space-y-1 font-sans">
                <h4 className="text-lg font-bold text-slate-800">Payment Successful!</h4>
                <p className="text-xs text-emerald-600 font-bold uppercase tracking-wider">Test Order Verified</p>
                <p className="text-xs text-slate-500 mt-2">Redirecting in {countdown} seconds...</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 text-left font-sans text-xs space-y-2">
                <div className="flex justify-between"><span className="text-slate-500">Merchant:</span><span className="font-bold">{merchantName}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Customer:</span><span className="font-bold">{customerName || 'Guest'}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Amount Paid:</span><span className="font-bold text-slate-800">₹{amount}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Payee ID:</span><span className="font-bold text-blue-600">{payeeUPI}</span></div>
              </div>
            </div>
          )}

          {step === 'failure' && (
            <div className="py-10 text-center space-y-6 font-sans">
              <div className="bg-rose-50 text-rose-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <AlertTriangle size={40} />
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-bold text-slate-800">Transaction Failed</h4>
                <p className="text-xs text-slate-500">The payment could not be processed at this time.</p>
              </div>
              <button
                type="button"
                onClick={() => setStep('select')}
                className="w-full bg-slate-800 hover:bg-slate-900 text-white py-2.5 rounded-lg font-bold text-xs tracking-wider uppercase transition-colors"
              >
                Try Again
              </button>
            </div>
          )}
        </div>

        {/* Footer badges */}
        <div className="bg-slate-100 px-6 py-4 flex items-center justify-between text-[10px] text-slate-500 font-sans border-t border-slate-200">
          <span className="flex items-center gap-1">
            <ShieldCheck size={14} className="text-emerald-600" />
            256-bit SSL Encryption
          </span>
          <span className="uppercase tracking-widest font-bold">PCI DSS COMPLIANT</span>
        </div>

      </div>
    </div>
  );
}
