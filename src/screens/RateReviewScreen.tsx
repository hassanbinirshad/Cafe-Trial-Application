import React, { useMemo, useRef, useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { COURIER_AVATAR_URL, REVIEW_UPLOAD_SAMPLE_URL } from '../data/seedData';
import { SafeImage } from '../components/SafeImage';

const STAR_LABELS: Record<number, string> = {
  1: 'Could be better ☕',
  2: 'It was okay 🙂',
  3: 'Good brew! 👍',
  4: 'Really great! 🌟',
  5: 'Exceptional! ✨',
};

const TAG_OPTIONS = [
  'Fresh & Hot 🔥',
  'Perfect Brew ☕',
  'Fast Delivery ⚡',
  'Friendly Courier 😊',
  'Eco Packaging 🌿',
];

export function RateReviewScreen() {
  const {
    orders,
    reviewTargetOrderId,
    submitOrderReview,
    goBack,
    navigate,
    showToast,
  } = useCafe();

  const order = useMemo(
    () => orders.find((o) => o.id === reviewTargetOrderId) ?? orders[0],
    [orders, reviewTargetOrderId]
  );

  const [stars, setStars] = useState<number>(5);
  const [selectedTags, setSelectedTags] = useState<string[]>([
    'Fresh & Hot 🔥',
    'Perfect Brew ☕',
  ]);
  const [courierThumbsUp, setCourierThumbsUp] = useState<boolean | null>(true);
  const [tipOption, setTipOption] = useState<'1' | '2' | '3' | 'custom'>('2');
  const [customTip, setCustomTip] = useState<string>('5');
  const [comments, setComments] = useState<string>('');
  const [photoPreview, setPhotoPreview] = useState<{ url: string; name: string } | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPhotoPreview({
          url: typeof reader.result === 'string' ? reader.result : REVIEW_UPLOAD_SAMPLE_URL,
          name: file.name,
        });
      };
      reader.readAsDataURL(file);
    } else {
      setPhotoPreview({ url: REVIEW_UPLOAD_SAMPLE_URL, name: 'caramel-foam.jpg' });
    }
  };

  const handleSubmit = () => {
    const tipVal =
      tipOption === 'custom' ? Number(customTip) || 0 : Number(tipOption) || 0;
    const earned = submitOrderReview(order.id, {
      rating: stars,
      comment: comments,
      tags: selectedTags,
      courierThumbsUp,
      tipAmount: tipVal,
      hasPhoto: !!photoPreview,
    });
    setSubmitted(true);
    showToast(`Review shared! Earned +${earned} Maju Beans 🎉`);
    setTimeout(() => {
      navigate('order-history');
    }, 1500);
  };

  const itemSummaryText = order.items.map((i) => i.name).slice(0, 2).join(', ');
  const rewardAmount = photoPreview ? 40 : 25;

  return (
    <div className="flex flex-col w-full px-gutter-mobile py-space-sm space-y-space-md max-w-lg mx-auto pb-28">
      {/* Top Dismiss Bar & Title */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-xs">
          <button
            type="button"
            aria-label="Close review"
            onClick={goBack}
            className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
          <span className="font-display text-[20px] font-semibold text-primary">
            Rate Your Experience
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 bg-surface-container-high rounded-full">
          <span className="material-symbols-outlined material-symbols-filled text-secondary text-[18px]">
            stars
          </span>
          <span className="text-[11px] font-bold text-on-surface-variant">+40 Beans Max</span>
        </div>
      </div>

      {/* Order Context Card */}
      <div className="bg-surface-container-low rounded-xl p-space-sm flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-space-sm min-w-0">
          <div className="w-12 h-12 rounded-lg bg-surface-container-highest shrink-0 overflow-hidden">
            <SafeImage
              src={order.items[0]?.image || REVIEW_UPLOAD_SAMPLE_URL}
              alt={itemSummaryText}
              className="w-full h-full object-cover"
              fallbackLabel="Order"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[12px] font-semibold text-secondary uppercase tracking-wider">
                Maju Roastery
              </span>
              <span className="w-1 h-1 rounded-full bg-outline-variant" />
              <span className="text-[12px] text-on-surface-variant">
                {order.createdAtLabel}
              </span>
            </div>
            <p className="font-display text-[15px] font-semibold text-primary truncate">
              Order #{order.id}
            </p>
            <p className="text-[12px] text-on-surface-variant truncate">{itemSummaryText}</p>
          </div>
        </div>
        <span className="material-symbols-outlined text-outline text-[20px] shrink-0 ml-2">
          check_circle
        </span>
      </div>

      {/* Section: Coffee & Food Experience */}
      <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm space-y-space-sm">
        <div className="text-center space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">
            Cafe Delights
          </span>
          <h2 className="font-display text-[18px] font-semibold text-primary">
            How was your coffee &amp; food?
          </h2>
        </div>

        {/* 5 Star Interactive Picker */}
        <div className="flex flex-col items-center justify-center pt-space-xs">
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3, 4, 5].map((val) => {
              const filled = val <= stars;
              return (
                <button
                  key={val}
                  type="button"
                  aria-label={`${val} stars`}
                  onClick={() => setStars(val)}
                  className="p-1 transition-transform active:scale-125 focus:outline-none cursor-pointer"
                >
                  <span
                    className={`material-symbols-outlined text-[36px] ${
                      filled
                        ? 'material-symbols-filled text-secondary-container'
                        : 'text-outline-variant'
                    }`}
                  >
                    star
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-[14px] font-semibold text-secondary mt-2 px-3 py-0.5 rounded-full bg-surface-container-high transition-all">
            {STAR_LABELS[stars]}
          </p>
        </div>

        {/* Delight Feedback Tag Chips */}
        <div className="pt-space-xs">
          <p className="text-[12px] text-on-surface-variant text-center mb-2">
            What stood out today?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {TAG_OPTIONS.map((tag) => {
              const active = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-all active:scale-95 cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary shadow-xs'
                      : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Section: Courier Experience */}
      <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm space-y-space-xs">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-space-sm min-w-0">
            <div className="relative shrink-0">
              <SafeImage
                src={COURIER_AVATAR_URL}
                alt={order.courierName}
                className="w-12 h-12 rounded-full object-cover"
                fallbackIcon="person"
              />
              <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-tertiary-container text-on-tertiary-container rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined material-symbols-filled text-[13px]">
                  moped
                </span>
              </span>
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wide text-on-surface-variant">
                Your Courier
              </span>
              <p className="font-display text-[15px] font-semibold text-primary truncate">
                {order.courierName}
              </p>
              <span className="text-[12px] text-secondary">Arrived 4 mins early</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label="Rate courier poorly"
              onClick={() => setCourierThumbsUp(false)}
              className={`w-11 h-11 rounded-full flex items-center justify-center active:scale-90 transition-all cursor-pointer ${
                courierThumbsUp === false
                  ? 'bg-error text-on-error shadow-sm'
                  : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[22px] ${
                  courierThumbsUp === false ? 'material-symbols-filled' : ''
                }`}
              >
                thumb_down
              </span>
            </button>
            <button
              type="button"
              aria-label="Rate courier great"
              onClick={() => setCourierThumbsUp(true)}
              className={`w-11 h-11 rounded-full flex items-center justify-center active:scale-90 transition-all cursor-pointer ${
                courierThumbsUp === true
                  ? 'bg-secondary-container text-on-primary shadow-sm'
                  : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[22px] ${
                  courierThumbsUp === true ? 'material-symbols-filled' : ''
                }`}
              >
                thumb_up
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Delivery Tip Selector */}
      <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm space-y-space-xs">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-[16px] font-semibold text-primary">
              Add a tip for {order.courierName.split(' ')[0]}
            </h3>
            <p className="text-[12px] text-on-surface-variant">
              100% of tips go directly to your courier
            </p>
          </div>
          <span className="material-symbols-outlined text-secondary text-[22px]">
            volunteer_activism
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2 pt-space-2xs">
          {(['1', '2', '3', 'custom'] as const).map((opt) => {
            const active = tipOption === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setTipOption(opt)}
                className={`py-2.5 rounded-xl text-[14px] font-semibold transition-all text-center active:scale-95 cursor-pointer tabular-nums ${
                  active
                    ? 'bg-primary text-on-primary shadow-xs'
                    : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                }`}
              >
                {opt === 'custom' ? 'Custom' : `$${opt}`}
              </button>
            );
          })}
        </div>
        {tipOption === 'custom' && (
          <div className="pt-2 flex items-center gap-2">
            <span className="text-[14px] font-semibold text-primary">$</span>
            <input
              type="number"
              min="0"
              step="0.5"
              value={customTip}
              onChange={(e) => setCustomTip(e.target.value)}
              className="w-28 px-3 py-2 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none tabular-nums"
              placeholder="5.00"
            />
          </div>
        )}
      </div>

      {/* Review Commentary & Media Section */}
      <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm space-y-space-sm">
        <div className="flex items-center justify-between">
          <label className="font-display text-[16px] font-semibold text-primary" htmlFor="review-comments">
            Share your thoughts
          </label>
          <span className="text-[11px] font-bold text-on-surface-variant tabular-nums">
            {comments.length}/250
          </span>
        </div>
        <textarea
          id="review-comments"
          maxLength={250}
          rows={3}
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          className="w-full bg-surface-container-low rounded-xl p-3 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest transition-all resize-none"
          placeholder={`Tell us what you loved about your ${itemSummaryText}...`}
        />

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="pt-space-2xs flex gap-2">
          <button
            type="button"
            onClick={() => setPhotoPreview({ url: REVIEW_UPLOAD_SAMPLE_URL, name: 'caramel-foam.jpg' })}
            className="flex-1 py-3 px-4 rounded-xl bg-surface-container-low hover:bg-surface-container text-primary flex items-center justify-between transition-all active:scale-[0.99] group cursor-pointer"
          >
            <div className="flex items-center gap-space-xs">
              <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-primary group-hover:bg-surface-container-highest transition-colors">
                <span className="material-symbols-outlined text-[18px]">add_a_photo</span>
              </div>
              <span className="text-[12px] font-semibold text-primary">
                + Add a photo of your brew/bite
              </span>
            </div>
            <span className="text-[11px] font-bold bg-surface-container-high text-secondary px-2.5 py-1 rounded-full flex items-center gap-1 shrink-0">
              <span className="material-symbols-outlined material-symbols-filled text-[14px]">
                stars
              </span>
              +15 Beans
            </span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Upload from device"
            className="px-3 rounded-xl bg-surface-container text-primary hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">upload</span>
          </button>
        </div>

        {photoPreview && (
          <div className="flex items-center gap-2 pt-1">
            <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-surface-container-highest shrink-0">
              <SafeImage
                src={photoPreview.url}
                alt="Uploaded coffee art preview"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Remove photo"
                onClick={() => setPhotoPreview(null)}
                className="absolute top-1 right-1 w-5 h-5 rounded-full bg-primary text-on-primary flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[12px]">close</span>
              </button>
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-bold text-primary">{photoPreview.name}</span>
              <span className="text-[12px] text-secondary">+15 bonus unlocked!</span>
            </div>
          </div>
        )}
      </div>

      {/* Submit CTA */}
      <div className="pt-space-xs pb-space-sm">
        <button
          type="button"
          onClick={handleSubmit}
          className={`w-full py-4 px-6 rounded-full text-[14px] font-semibold shadow-md transition-all flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer ${
            submitted
              ? 'bg-secondary text-on-secondary'
              : 'bg-primary text-on-primary hover:bg-primary-container'
          }`}
        >
          <span className="material-symbols-outlined material-symbols-filled text-[20px]">
            loyalty
          </span>
          <span>
            {submitted
              ? 'Review Shared! +Beans Added 🎉'
              : `Submit Review & Earn ${rewardAmount} Beans`}
          </span>
        </button>
        <p className="text-[12px] text-center text-on-surface-variant mt-2">
          Reviews help our baristas and community flourish
        </p>
      </div>
    </div>
  );
}
