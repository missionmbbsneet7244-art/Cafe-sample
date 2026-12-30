import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { CartItem, MenuItem } from '../types/cafe';
import { VegIndicator } from './KolamMotifs';

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  itemsById: Record<string, MenuItem>;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export function OrderDrawer({
  isOpen,
  onClose,
  cart,
  itemsById,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: OrderDrawerProps) {
  const [diningMode, setDiningMode] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [guestName, setGuestName] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    total: number;
    mode: 'dine-in' | 'takeaway';
    name: string;
    count: number;
  } | null>(null);

  if (!isOpen) return null;

  const lineItems = cart
    .map((entry) => ({
      ...entry,
      item: itemsById[entry.itemId],
    }))
    .filter((entry): entry is { itemId: string; quantity: number; item: MenuItem } =>
      Boolean(entry.item),
    );

  const subtotal = lineItems.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0,
  );
  const itemCount = lineItems.reduce((sum, entry) => sum + entry.quantity, 0);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (lineItems.length === 0) return;

    const orderNum = `SM-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setConfirmedOrder({
      orderNumber: orderNum,
      total: subtotal,
      mode: diningMode,
      name: guestName.trim() || 'Guest',
      count: itemCount,
    });
    onClearCart();
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Order Bag"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={handleClose}
        aria-label="Close order bag"
        className="absolute inset-0 bg-[#082718]/55 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Drawer panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#D5E4DB] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#0E3B25]" aria-hidden="true" />
            <h2 className="font-display text-xl font-medium text-[#0E3B25]">
              Your Order Bag
            </h2>
            {!confirmedOrder && itemCount > 0 && (
              <span className="text-xs font-semibold tabular-nums text-[#165134]">
                ({itemCount})
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close order bag drawer"
            className="flex h-10 w-10 items-center justify-center rounded-md text-[#0E3B25] transition-colors hover:bg-[#F3F7F4] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {confirmedOrder ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E7F0EA] text-[#0E3B25]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <p className="mt-4 text-xs font-semibold text-[#165134]">
                Order Summary Ready · {confirmedOrder.orderNumber}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-medium text-[#0E3B25]">
                Thank you, {confirmedOrder.name}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#2C4B3A]">
                Your {confirmedOrder.mode === 'dine-in' ? 'dine-in' : 'takeaway'}{' '}
                request for {confirmedOrder.count}{' '}
                {confirmedOrder.count === 1 ? 'item' : 'items'} has been prepared
                for counter preview.
              </p>
              <div className="mt-6 w-full rounded-lg border border-[#D5E4DB] bg-[#F3F7F4] p-4 text-sm">
                <div className="flex items-center justify-between text-[#2C4B3A]">
                  <span>Reference</span>
                  <span className="font-semibold tabular-nums text-[#0E3B25]">
                    {confirmedOrder.orderNumber}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-[#D5E4DB] pt-2 text-[#0E3B25]">
                  <span className="font-medium">Total Payable</span>
                  <span className="text-lg font-semibold tabular-nums">
                    ₹{confirmedOrder.total}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0E3B25] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#165134] cursor-pointer"
              >
                Continue Browsing Menu
              </button>
            </div>
          ) : lineItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F3F7F4] text-[#165134]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-medium text-[#0E3B25]">
                Your order bag is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#2C4B3A]">
                Add a crisp Plain Dosa, steamed idli, or a traditional degree
                filter kaapi from the menu to begin.
              </p>
              <a
                href="#menu"
                onClick={handleClose}
                className="mt-6 inline-flex min-h-[42px] items-center rounded-md bg-[#0E3B25] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#165134]"
              >
                Explore Menu
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Itemized List */}
              <ul className="divide-y divide-[#E7F0EA]">
                {lineItems.map(({ item, quantity }) => (
                  <li key={item.id} className="flex items-start justify-between gap-4 py-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <VegIndicator tone="dark" />
                        <h3 className="truncate font-display text-base font-medium text-[#0E3B25]">
                          {item.name}
                        </h3>
                      </div>
                      <p className="mt-0.5 text-xs text-[#3D5A48] tabular-nums">
                        ₹{item.price} each · ₹{item.price * quantity} total
                      </p>
                      <div className="mt-3 flex items-center gap-3">
                        <div className="inline-flex items-center overflow-hidden rounded-md border border-[#C3D8CB]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`Decrease ${item.name}`}
                            className="flex h-8 w-8 items-center justify-center text-[#0E3B25] hover:bg-[#F3F7F4] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[26px] text-center text-xs font-semibold tabular-nums text-[#0E3B25]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`Increase ${item.name}`}
                            className="flex h-8 w-8 items-center justify-center text-[#0E3B25] hover:bg-[#F3F7F4] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#3D5A48] hover:text-[#0E3B25] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    <span className="text-sm font-semibold tabular-nums text-[#0E3B25] shrink-0">
                      ₹{item.price * quantity}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Dining Preference & Guest Note Form */}
              <form
                id="order-form"
                onSubmit={handlePlaceOrder}
                className="space-y-4 rounded-xl border border-[#D5E4DB] bg-[#F3F7F4] p-4"
              >
                <div>
                  <span className="block text-xs font-semibold text-[#0E3B25]">
                    Service Preference
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-1.5 rounded-md bg-white p-1 border border-[#D5E4DB]">
                    <button
                      type="button"
                      onClick={() => setDiningMode('dine-in')}
                      className={`min-h-[36px] rounded text-xs font-semibold transition-colors cursor-pointer ${
                        diningMode === 'dine-in'
                          ? 'bg-[#0E3B25] text-white'
                          : 'text-[#165134] hover:bg-[#E7F0EA]'
                      }`}
                    >
                      Dine-In
                    </button>
                    <button
                      type="button"
                      onClick={() => setDiningMode('takeaway')}
                      className={`min-h-[36px] rounded text-xs font-semibold transition-colors cursor-pointer ${
                        diningMode === 'takeaway'
                          ? 'bg-[#0E3B25] text-white'
                          : 'text-[#165134] hover:bg-[#E7F0EA]'
                      }`}
                    >
                      Takeaway
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="guest-name"
                    className="block text-xs font-semibold text-[#0E3B25]"
                  >
                    Your Name
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Ananya Krishnan"
                    className="mt-1.5 min-h-[40px] w-full rounded-md border border-[#C3D8CB] bg-white px-3 text-sm text-[#0E3B25] placeholder:text-[#4D6B59] focus:border-[#0E3B25] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-notes"
                    className="block text-xs font-semibold text-[#0E3B25]"
                  >
                    Kitchen Preference (Optional)
                  </label>
                  <textarea
                    id="order-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Extra crisp dosa, less sugar in kaapi..."
                    className="mt-1.5 w-full rounded-md border border-[#C3D8CB] bg-white px-3 py-2 text-sm text-[#0E3B25] placeholder:text-[#4D6B59] focus:border-[#0E3B25] focus:outline-none"
                  />
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {!confirmedOrder && lineItems.length > 0 && (
          <div className="border-t border-[#D5E4DB] bg-white px-5 py-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#2C4B3A]">Subtotal</span>
              <span className="text-xl font-semibold tabular-nums text-[#0E3B25]">
                ₹{subtotal}
              </span>
            </div>
            <p className="text-xs text-[#3D5A48]">
              Pay at the café counter upon pickup or table service.
            </p>
            <button
              type="submit"
              form="order-form"
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#0E3B25] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#165134] cursor-pointer"
            >
              Confirm Order Preview · ₹{subtotal}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
