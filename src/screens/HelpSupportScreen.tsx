import React, { useRef, useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { BARISTA_AVATAR_URL } from '../data/seedData';
import { SafeImage } from '../components/SafeImage';

const ISSUE_OPTIONS = ['Late Delivery', 'Cold / Spilled Beverage', 'Wrong Pastry', 'Other'];

const FAQS = [
  {
    q: 'How fast do beverage refunds process?',
    a: 'Refunds to your Maju Digital Wallet reflect instantly. For original credit or debit cards, transactions typically settle within 1–3 business days depending on your banking provider.',
  },
  {
    q: 'Can I modify an order after confirmation?',
    a: 'You can request customizations or cancellations within 90 seconds of ordering before our baristas pull your espresso shot. After brewing begins, modifications can only be made via instant chat.',
  },
  {
    q: 'What if my coffee arrived spilled or cold?',
    a: 'We maintain strict temperature guarantees! Snap a fast photo above, and we will issue an immediate replacement voucher along with wallet compensation with no friction.',
  },
  {
    q: 'How do I redeem my Maju Bean points?',
    a: 'Every 100 Maju Beans earns you $1.00 credit towards any espresso drink or pastry. Points can be applied seamlessly at checkout with one tap.',
  },
];

export function HelpSupportScreen() {
  const { orders, tickets, submitSupportTicket, showToast } = useCafe();

  const [selectedOrderId, setSelectedOrderId] = useState(orders[0]?.id ?? 'MAJU-89421');
  const [issueType, setIssueType] = useState('Late Delivery');
  const [message, setMessage] = useState('');
  const [attachmentName, setAttachmentName] = useState<string>('');
  const [resolution, setResolution] = useState<'balance' | 'voucher' | 'call'>('balance');
  const [createdTicketId, setCreatedTicketId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'Maya (Shift Lead)',
      text: 'Welcome to Maju Barista Care! How can I make your coffee experience wonderful today?',
    },
  ]);

  const fileRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const prefillTopic = (topic: string) => {
    setMessage(`Inquiry regarding ${topic}: `);
    setCreatedTicketId(null);
    textareaRef.current?.focus();
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setAttachmentName(file ? file.name : 'cup_spill_damage.jpg attached (1.4MB)');
  };

  const handleTicketSubmit = () => {
    setSubmitting(true);
    setTimeout(() => {
      const created = submitSupportTicket({
        orderId: selectedOrderId,
        issueType,
        message: message.trim() || `Assistance requested for ${issueType}`,
        resolution,
        attachmentName: attachmentName || undefined,
      });
      setSubmitting(false);
      setCreatedTicketId(created.id);
      setMessage('');
      setAttachmentName('');
      showToast(`Ticket #${created.id} created! Barista Lead notified.`);
    }, 900);
  };

  const sendBaristaChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const text = chatInput.trim();
    setChatMessages((prev) => [...prev, { sender: 'You', text }]);
    setChatInput('');
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'Maya (Shift Lead)',
          text: 'Thanks for reaching out! I am checking directly with our Franklin Ave baristas right now and will take care of this for you.',
        },
      ]);
    }, 750);
  };

  return (
    <div className="flex flex-col w-full max-w-2xl mx-auto px-gutter-mobile gap-space-lg pb-28 pt-2">
      {/* Friendly Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-surface-container p-space-lg shadow-sm">
        <div className="flex items-center justify-between gap-space-md">
          <div className="flex flex-col gap-space-2xs z-10 max-w-[72%]">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container-highest text-secondary text-[11px] font-bold w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              Dedicated Barista Care
            </span>
            <h2 className="font-display text-[26px] leading-[34px] font-bold text-primary tracking-tight">
              We’re here to make every sip perfect
            </h2>
            <p className="text-[14px] text-on-surface-variant">
              Something not quite right with your brew or pastry? Let’s fix it immediately.
            </p>
          </div>
          <div className="w-20 h-20 shrink-0 relative flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-surface-variant flex items-center justify-center text-secondary shadow-sm">
              <span className="material-symbols-outlined material-symbols-filled text-[36px]">
                emoji_food_beverage
              </span>
            </div>
            <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed shadow-sm">
              <span className="material-symbols-outlined text-[14px]">favorite</span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Barista Quick-Chat Floating Action Banner */}
      <button
        type="button"
        onClick={() => setChatOpen(true)}
        className="w-full text-left relative overflow-hidden rounded-2xl bg-primary text-on-primary p-space-md shadow-md flex items-center justify-between gap-space-sm cursor-pointer hover:bg-primary-container transition-all"
      >
        <div className="flex items-center gap-space-sm">
          <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 shadow-sm bg-surface-container">
            <SafeImage
              src={BARISTA_AVATAR_URL}
              alt="Shift supervisor Maya at Maju Cafe"
              className="w-full h-full object-cover"
              fallbackIcon="person"
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-tertiary-fixed border-2 border-primary" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-display text-[16px] font-semibold text-on-primary">
                Instant Barista Chat
              </span>
              <span className="px-1.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-bold">
                Active
              </span>
            </div>
            <span className="text-[12px] text-on-primary-container">
              Typically replies in under 2 mins
            </span>
          </div>
        </div>
        <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-on-secondary shrink-0 shadow-sm">
          <span className="material-symbols-outlined text-[20px]">chat</span>
        </div>
      </button>

      {/* Quick Assistance Topic Tiles */}
      <div className="flex flex-col gap-space-xs">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-[18px] font-semibold text-primary">Quick Assistance</h3>
          <span className="text-[12px] font-semibold text-on-surface-variant">Tap to start</span>
        </div>
        <div className="grid grid-cols-2 gap-space-xs">
          {[
            { icon: 'moped', title: 'Where is my order?', sub: 'Live courier status & ETA' },
            {
              icon: 'shopping_bag_speed',
              title: 'Missing / wrong item',
              sub: 'Instant credit or remake',
            },
            { icon: 'stars', title: 'Loyalty & Beans', sub: 'Points & reward vouchers' },
            {
              icon: 'credit_card',
              title: 'Payment & Refund',
              sub: 'Receipt inquiries & balance',
            },
          ].map((tile) => (
            <button
              key={tile.title}
              type="button"
              onClick={() => prefillTopic(tile.title)}
              className="flex flex-col items-start p-space-md rounded-2xl bg-surface-container-low hover:bg-surface-container text-left transition-colors shadow-sm cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-surface-container-highest text-secondary flex items-center justify-center mb-space-xs">
                <span className="material-symbols-outlined text-[18px]">{tile.icon}</span>
              </div>
              <span className="font-display text-[15px] font-semibold text-on-surface">
                {tile.title}
              </span>
              <span className="text-[12px] text-on-surface-variant mt-0.5">{tile.sub}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Resolution & Ticket Form Card */}
      <div className="flex flex-col rounded-2xl bg-surface-container-lowest p-space-lg shadow-sm gap-space-md">
        <div className="flex items-center justify-between pb-2 border-b border-outline-variant/30">
          <div className="flex flex-col">
            <h3 className="font-display text-[18px] font-semibold text-primary">Report an Issue</h3>
            <p className="text-[12px] text-on-surface-variant">
              Our cafe shift lead handles requests directly.
            </p>
          </div>
          <div className="w-7 h-7 rounded-full bg-surface-container flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[18px]">assignment_turned_in</span>
          </div>
        </div>

        <div className="flex flex-col gap-space-2xs">
          <label className="text-[12px] font-semibold text-on-surface">Select Order</label>
          <div className="relative">
            <select
              value={selectedOrderId}
              onChange={(e) => setSelectedOrderId(e.target.value)}
              className="w-full appearance-none rounded-xl bg-surface-container-low text-on-surface text-[14px] py-3 px-4 pr-10 focus:outline-none focus:bg-surface-container-high transition-colors"
            >
              {orders.map((ord) => (
                <option key={ord.id} value={ord.id}>
                  Order #{ord.id} (${ord.total.toFixed(2)}) • {ord.createdAtLabel}
                </option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-3 top-3 pointer-events-none text-on-surface-variant text-[20px]">
              expand_more
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-space-2xs">
          <label className="text-[12px] font-semibold text-on-surface">What happened?</label>
          <div className="flex flex-wrap gap-space-2xs">
            {ISSUE_OPTIONS.map((opt) => {
              const active = issueType === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setIssueType(opt)}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-space-2xs">
          <div className="flex justify-between items-center">
            <label className="text-[12px] font-semibold text-on-surface">Describe the Issue</label>
            <span className="text-[11px] font-bold text-on-surface-variant tabular-nums">
              {message.length}/300
            </span>
          </div>
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={300}
            rows={3}
            className="w-full rounded-xl bg-surface-container-low text-on-surface text-[14px] p-3.5 focus:outline-none focus:bg-surface-container-high transition-colors resize-none"
            placeholder="Describe the issue so our barista manager can resolve it promptly..."
          />
        </div>

        <div className="flex flex-col gap-space-2xs">
          <label className="text-[12px] font-semibold text-on-surface">
            Attach Evidence (Optional)
          </label>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFilePick}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="relative rounded-xl bg-surface-container-low p-space-md flex flex-col items-center justify-center text-center gap-2 cursor-pointer hover:bg-surface-container transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-surface-container-highest text-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]">add_a_photo</span>
            </div>
            <div className="flex flex-col">
              <span
                className={`font-display text-[15px] font-semibold ${
                  attachmentName ? 'text-secondary' : 'text-on-surface'
                }`}
              >
                {attachmentName || 'Attach photo of receipt or packaging'}
              </span>
              <span className="text-[12px] text-on-surface-variant">PNG, JPG up to 10MB</span>
            </div>
          </button>
        </div>

        <div className="flex flex-col gap-space-2xs">
          <label className="text-[12px] font-semibold text-on-surface">Preferred Resolution</label>
          <div className="flex flex-col gap-space-xs">
            {[
              {
                val: 'balance' as const,
                title: 'Refund to Maju Balance',
                sub: 'Instant credit + 50 bonus Maju Beans',
              },
              {
                val: 'voucher' as const,
                title: 'Redelivery Voucher',
                sub: 'Free signature beverage on your next order',
              },
              {
                val: 'call' as const,
                title: 'Call me directly',
                sub: 'Barista shift lead will phone within 15 min',
              },
            ].map((item) => (
              <label
                key={item.val}
                className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-low cursor-pointer hover:bg-surface-container transition-colors"
              >
                <input
                  type="radio"
                  name="resolution"
                  checked={resolution === item.val}
                  onChange={() => setResolution(item.val)}
                  className="accent-secondary w-4 h-4"
                />
                <div className="flex flex-col">
                  <span className="font-display text-[15px] font-semibold text-on-surface">
                    {item.title}
                  </span>
                  <span className="text-[12px] text-on-surface-variant">{item.sub}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        <button
          type="button"
          disabled={submitting}
          onClick={handleTicketSubmit}
          className={`w-full py-3.5 rounded-full text-[15px] font-semibold shadow-md transition-all flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer ${
            createdTicketId
              ? 'bg-tertiary-fixed text-on-tertiary-fixed'
              : 'bg-primary hover:bg-primary-container text-on-primary'
          }`}
        >
          {submitting ? (
            <>
              <span className="material-symbols-outlined text-[18px] animate-spin">refresh</span>
              <span>Transmitting to Barista Team...</span>
            </>
          ) : createdTicketId ? (
            <>
              <span className="material-symbols-outlined text-[18px]">check_circle</span>
              <span>Ticket #{createdTicketId} Created! We will respond shortly.</span>
            </>
          ) : (
            <>
              <span>Send to Cafe Support Team</span>
              <span className="material-symbols-outlined text-[18px]">send</span>
            </>
          )}
        </button>
      </div>

      {tickets.length > 0 && (
        <div className="flex flex-col gap-space-xs">
          <h3 className="font-display text-[16px] font-semibold text-primary">
            Your Recent Support Tickets
          </h3>
          {tickets.map((t) => (
            <div
              key={t.id}
              className="rounded-xl bg-surface-container-lowest p-space-sm shadow-sm flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-primary truncate">
                  #{t.id} · {t.issueType} (Order #{t.orderId})
                </p>
                <p className="text-[12px] text-on-surface-variant truncate">{t.message}</p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-bold shrink-0">
                {t.status}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* FAQ Accordion */}
      <div className="flex flex-col gap-space-xs">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-[18px] font-semibold text-primary">
            Frequently Asked Questions
          </h3>
          <button
            type="button"
            onClick={() => setOpenFaqIdx(openFaqIdx === null ? 0 : null)}
            className="text-[12px] font-semibold text-secondary cursor-pointer"
          >
            {openFaqIdx === null ? 'Expand First' : 'Collapse'}
          </button>
        </div>

        <div className="flex flex-col gap-space-xs">
          {FAQS.map((faq, idx) => {
            const open = openFaqIdx === idx;
            return (
              <div
                key={faq.q}
                className="rounded-2xl bg-surface-container-lowest shadow-sm overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(open ? null : idx)}
                  className="w-full p-space-md flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="font-display text-[15px] font-semibold text-primary pr-2">
                    {faq.q}
                  </span>
                  <span
                    className={`material-symbols-outlined text-[20px] text-on-surface-variant transition-transform ${
                      open ? 'rotate-180' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {open && (
                  <div className="px-space-md pb-space-md text-on-surface-variant text-[14px]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Store Contact Footer Card */}
      <div className="rounded-2xl bg-surface-container-low p-space-md flex items-center justify-between gap-space-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-surface-container-highest text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]">storefront</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-[15px] font-semibold text-primary">
              Downtown Flagship Roastery
            </span>
            <span className="text-[12px] text-on-surface-variant">Daily: 6:30 AM – 8:00 PM</span>
          </div>
        </div>
        <a
          href="tel:5550192834"
          className="px-3 py-1.5 rounded-full bg-surface text-primary text-[12px] font-semibold hover:bg-surface-container transition-colors shadow-sm flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-[16px]">call</span>
          <span>Call</span>
        </a>
      </div>

      {/* Instant Barista Chat Modal */}
      {chatOpen && (
        <div className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-5 shadow-2xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <SafeImage
                  src={BARISTA_AVATAR_URL}
                  alt="Maya"
                  className="w-9 h-9 rounded-full object-cover"
                />
                <div>
                  <p className="font-display text-[15px] font-semibold text-primary">
                    Maju Barista Care
                  </p>
                  <p className="text-[11px] text-tertiary-container font-semibold">
                    Online · Under 2 min reply
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="max-h-56 overflow-y-auto space-y-2 p-3 rounded-xl bg-surface-container-low">
              {chatMessages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    m.sender === 'You' ? 'items-end' : 'items-start'
                  }`}
                >
                  <span className="text-[10px] text-on-surface-variant mb-0.5">{m.sender}</span>
                  <div
                    className={`px-3 py-2 rounded-xl text-[13px] max-w-[85%] ${
                      m.sender === 'You'
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-lowest text-on-surface shadow-xs'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={sendBaristaChat} className="flex items-center gap-2">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Write a message to Maya..."
                className="flex-1 px-3.5 py-2.5 rounded-full bg-surface-container-low text-[13px] text-on-surface focus:outline-none"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">send</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
