import { motion } from 'framer-motion';
import { TIME_SLOTS } from '../data/products';

export default function Checkout({ formData, onInputChange, onSubmit, onBack, isSubmitting }) {
  return (
    <div className="checkout-container">
      <button className="back-btn" onClick={onBack}>← Back to Cart</button>
      <h2>📦 Complete Your Order</h2>

      <form onSubmit={onSubmit} className="checkout-form">
        <div className="form-section">
          <h3>👤 Customer Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={onInputChange}
                placeholder="e.g. John Kamau"
                required
              />
            </div>
            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={onInputChange}
                placeholder="e.g. 0712 345 678"
                pattern="[0-9]{10}"
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={onInputChange}
              placeholder="e.g. john@example.com"
            />
          </div>
          <div className="form-group">
            <label>Delivery Address *</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={onInputChange}
              placeholder="e.g. 123 Kenyatta Avenue, Nairobi, Kenya"
              rows="3"
              required
            />
          </div>
        </div>

        <div className="form-section">
          <h3>📅 Pickup/Delivery Schedule</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Preferred Date *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={onInputChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            <div className="form-group">
              <label>Time Slot *</label>
              <select
                name="timeSlot"
                value={formData.timeSlot}
                onChange={onInputChange}
                required
              >
                <option value="">Select a time</option>
                {TIME_SLOTS.map((slot) => (
                  <option key={slot.id} value={slot.id}>{slot.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>💳 Payment Method</h3>
          <div className="form-group">
            <label>
              <input
                type="radio"
                name="payment"
                value="mpesa"
                checked={formData.payment === 'mpesa'}
                onChange={onInputChange}
              />
              M-Pesa
            </label>
          </div>
          <div className="form-group">
            <label>
              <input
                type="radio"
                name="payment"
                value="cash"
                checked={formData.payment === 'cash'}
                onChange={onInputChange}
              />
              Cash on Delivery
            </label>
          </div>
          <div className="form-group">
            <label>
              <input
                type="radio"
                name="payment"
                value="card"
                checked={formData.payment === 'card'}
                onChange={onInputChange}
              />
              Card on Delivery
            </label>
          </div>
        </div>

        <div className="form-section">
          <h3>📝 Special Instructions</h3>
          <div className="form-group">
            <textarea
              name="notes"
              value={formData.notes}
              onChange={onInputChange}
              placeholder="Any special requests? (e.g., 'Call before delivery', 'Leave at gate')"
              rows="2"
            />
          </div>
        </div>

        <button type="submit" className="submit-btn" disabled={isSubmitting}>
          {isSubmitting ? 'Processing...' : '✅ Confirm Pre-Order'}
        </button>
      </form>
    </div>
  );
}