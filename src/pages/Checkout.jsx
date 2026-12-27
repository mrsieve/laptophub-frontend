import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { useCart } from '../context/CartContext';
import { money } from '../utils/productHelpers';

const initialForm = { name: '', phone: '', email: '', address: '', city: '', notes: '', payment: 'cod' };

export default function Checkout() {
  const { cart, subtotal, shipping, total, clearCart } = useCart();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const [showCardModal, setShowCardModal] = useState(false);
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [cardError, setCardError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((err) => ({ ...err, [name]: '' }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = 'This field is required.';
    if (!form.phone.trim()) next.phone = 'This field is required.';
    else if (!/^[0-9+\-\s()]{8,15}$/.test(form.phone)) next.phone = 'Please enter a valid phone number.';
    if (!form.email.trim()) next.email = 'This field is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email address.';
    if (!form.address.trim()) next.address = 'This field is required.';
    if (!form.city.trim()) next.city = 'This field is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function submitOrder() {
    setSubmitting(true);
    setSubmitError('');
    // No backend is wired up — simulate placing the order locally.
    await new Promise((resolve) => setTimeout(resolve, 600));
    setOrderNumber(`LH-${Math.floor(100000 + Math.random() * 900000)}`);
    clearCart();
    setSubmitting(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!cart.length || !validate()) return;
    if (form.payment === 'card') {
      setCardError('');
      setShowCardModal(true);
      return;
    }
    submitOrder();
  }

  function handleCardChange(e) {
    const { name, value } = e.target;
    if (name === 'number') {
      const digits = value.replace(/\D/g, '').slice(0, 16);
      const formatted = digits.replace(/(.{4})/g, '$1 ').trim();
      setCard((c) => ({ ...c, number: formatted }));
      return;
    }
    if (name === 'expiry') {
      const digits = value.replace(/\D/g, '').slice(0, 4);
      const formatted = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
      setCard((c) => ({ ...c, expiry: formatted }));
      return;
    }
    if (name === 'cvv') {
      setCard((c) => ({ ...c, cvv: value.replace(/\D/g, '').slice(0, 4) }));
      return;
    }
    setCard((c) => ({ ...c, [name]: value }));
  }

  async function handleCardSubmit(e) {
    e.preventDefault();
    if (!card.number.trim() || !card.name.trim() || !card.expiry.trim() || !card.cvv.trim()) {
      setCardError('Please fill in all card details.');
      return;
    }
    if (!/^[0-9\s]{13,19}$/.test(card.number)) {
      setCardError('Please enter a valid card number.');
      return;
    }
    if (!/^\d{2}\/\d{2}$/.test(card.expiry)) {
      setCardError('Please enter expiry as MM/YY.');
      return;
    }
    const [month, year] = card.expiry.split('/').map(Number);
    // A card stays valid until the end of its expiry month
    if (month < 1 || month > 12 || new Date(2000 + year, month, 1) <= new Date()) {
      setCardError('This card is expired or the expiry date is not valid.');
      return;
    }
    if (!/^\d{3,4}$/.test(card.cvv)) {
      setCardError('Please enter a valid CVV.');
      return;
    }
    setShowCardModal(false);
    await submitOrder();
  }

  if (orderNumber) {
    return (
      <Layout>
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow">Almost There</span>
            <h1>Checkout</h1>
          </div>
        </section>
        <section style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="order-confirm">
              <div className="confirm-icon">✓</div>
              <h3>Order Placed!</h3>
              <p>Thank you for your purchase. Your order <strong>#{orderNumber}</strong> has been received and will be processed shortly. A confirmation email is on its way.</p>
              <Link to="/" className="btn btn-primary" style={{ marginTop: '24px' }}>Back to Home</Link>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Almost There</span>
          <h1>Checkout</h1>
          <p>Review your order and enter your shipping details to complete your purchase.</p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="checkout-layout">
            <div>
              <div className="form-card">
                {submitError && <div className="form-success show" style={{ background: '#fee2e2', color: '#b91c1c' }}>{submitError}</div>}
                <form onSubmit={handleSubmit} noValidate>
                  <h3 style={{ marginBottom: '20px' }}>Shipping Information</h3>
                  <div className="form-row">
                    <div className={`form-group${errors.name ? ' invalid' : ''}`}>
                      <label htmlFor="ch-name">Full Name</label>
                      <input type="text" id="ch-name" name="name" placeholder="Your name" value={form.name} onChange={handleChange} />
                      <span className="form-error">{errors.name}</span>
                    </div>
                    <div className={`form-group${errors.phone ? ' invalid' : ''}`}>
                      <label htmlFor="ch-phone">Phone Number</label>
                      <input type="tel" id="ch-phone" name="phone" placeholder="012 345 678" value={form.phone} onChange={handleChange} />
                      <span className="form-error">{errors.phone}</span>
                    </div>
                  </div>
                  <div className={`form-group${errors.email ? ' invalid' : ''}`}>
                    <label htmlFor="ch-email">Email Address</label>
                    <input type="email" id="ch-email" name="email" placeholder="yourname@example.com" value={form.email} onChange={handleChange} />
                    <span className="form-error">{errors.email}</span>
                  </div>
                  <div className={`form-group${errors.address ? ' invalid' : ''}`}>
                    <label htmlFor="ch-address">Delivery Address</label>
                    <input type="text" id="ch-address" name="address" placeholder="Street, house number" value={form.address} onChange={handleChange} />
                    <span className="form-error">{errors.address}</span>
                  </div>
                  <div className="form-row">
                    <div className={`form-group${errors.city ? ' invalid' : ''}`}>
                      <label htmlFor="ch-city">City / Province</label>
                      <input type="text" id="ch-city" name="city" placeholder="e.g. Phnom Penh" value={form.city} onChange={handleChange} />
                      <span className="form-error">{errors.city}</span>
                    </div>
                    <div className="form-group">
                      <label htmlFor="ch-notes">Delivery Notes (optional)</label>
                      <input type="text" id="ch-notes" name="notes" placeholder="Landmark, preferred time..." value={form.notes} onChange={handleChange} />
                      <span className="form-error"></span>
                    </div>
                  </div>

                  <h3 style={{ margin: '26px 0 16px' }}>Payment Method</h3>
                  <div className="payment-options">
                    <label className="payment-option"><input type="radio" name="payment" value="cod" checked={form.payment === 'cod'} onChange={handleChange} /> Cash on Delivery (COD)</label>
                    <label className="payment-option"><input type="radio" name="payment" value="card" checked={form.payment === 'card'} onChange={handleChange} /> Credit / Debit Card</label>
                    <label className="payment-option"><input type="radio" name="payment" value="aba" checked={form.payment === 'aba'} onChange={handleChange} /> ABA PayWay</label>
                  </div>

                  <button type="submit" className="btn btn-primary btn-block" disabled={submitting || !cart.length}>
                    {submitting ? 'Placing Order…' : 'Place Order'}
                  </button>
                </form>
              </div>
            </div>

            <div>
              <div className="checkout-summary">
                <h3>Order Summary</h3>
                {cart.length === 0 ? (
                  <div className="checkout-empty">
                    Your cart is empty. <Link to="/shop" style={{ color: 'var(--primary)', fontWeight: 600 }}>Browse the shop →</Link>
                  </div>
                ) : (
                  <>
                    {cart.map((item) => (
                      <div className="checkout-item" key={item.id}>
                        <span>{item.qty} × {item.name}</span>
                        <span>{money(item.price * item.qty)}</span>
                      </div>
                    ))}
                    <div className="cart-summary-row" style={{ marginTop: '14px' }}><span>Subtotal</span><span>{money(subtotal)}</span></div>
                    <div className="cart-summary-row"><span>Shipping</span><span>{money(shipping)}</span></div>
                    <div className="cart-summary-row total"><span>Total</span><span>{money(total)}</span></div>

                    <div className="delivery-contact-block">
                      <h4>Delivery Information</h4>
                      <div className="delivery-contact-row"><span>Courier</span><span>LaptopHub Express</span></div>
                      <div className="delivery-contact-row"><span>Phone</span><span>+855 123 456 789</span></div>
                      <div className="delivery-contact-row"><span>Telegram</span><span>@laptophub_delivery</span></div>
                      <div className="delivery-contact-row"><span>Email</span><span>delivery@laptophub.com</span></div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {showCardModal && (
        <div className="modal-overlay" onClick={() => setShowCardModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: '6px' }}>Enter Card Details</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>
              Total to charge: <strong>{money(total)}</strong>
            </p>
            <form onSubmit={handleCardSubmit}>
              {cardError && <div className="form-error" style={{ marginBottom: '12px' }}>{cardError}</div>}
              <div className="form-group">
                <label>Card Number</label>
                <input name="number" placeholder="4242 4242 4242 4242" value={card.number} onChange={handleCardChange} />
              </div>
              <div className="form-group">
                <label>Name on Card</label>
                <input name="name" placeholder="Full name" value={card.name} onChange={handleCardChange} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry (MM/YY)</label>
                  <input name="expiry" placeholder="MM/YY" value={card.expiry} onChange={handleCardChange} />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input name="cvv" placeholder="123" value={card.cvv} onChange={handleCardChange} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowCardModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={submitting}>
                  {submitting ? 'Processing…' : 'Pay Now'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
