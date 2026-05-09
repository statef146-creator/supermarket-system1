import { motion } from 'framer-motion';
import { CheckCircle, Calendar, Clock, User, Phone, MapPin, Package } from 'lucide-react';
import { formatDate } from '../utils/helpers';

export default function OrderReceipt({ order, onNewOrder }) {
  return (
    <motion.div
      className="receipt-container"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <div className="receipt-card">
        <div className="receipt-header">
          <div className="success-icon">
            <CheckCircle size={48} />
          </div>
          <h1>Order Confirmed! 🎉</h1>
          <p className="order-id">Order #{order.orderNumber}</p>
        </div>

        <div className="receipt-section">
          <h3>👤 Customer Details</h3>
          <div className="info-item">
            <User size={18} />
            <span>{order.customer.name}</span>
          </div>
          <div className="info-item">
            <Phone size={18} />
            <span>{order.customer.phone}</span>
          </div>
          {order.customer.email && (
            <div className="info-item">
              <User size={18} />
              <span>{order.customer.email}</span>
            </div>
          )}
          <div className="info-item">
            <MapPin size={18} />
            <span>{order.customer.address}</span>
          </div>
        </div>

        <div className="receipt-section">
          <h3>📅 Delivery Information</h3>
          <div className="pickup-info">
            <div className="pickup-item">
              <Calendar size={20} />
              <div>
                <strong>Date</strong>
                <p>{formatDate(order.pickup.date)}</p>
              </div>
            </div>
            <div className="pickup-item">
              <Clock size={20} />
              <div>
                <strong>Time</strong>
                <p>{order.pickup.timeSlot}</p>
              </div>
            </div>
          </div>
          <div className="pickup-info">
            <div className="pickup-item">
              <Package size={20} />
              <div>
                <strong>Payment</strong>
                <p>{order.payment === 'mpesa' ? 'M-Pesa' : order.payment === 'cash' ? 'Cash on Delivery' : 'Card on Delivery'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="receipt-section">
          <h3>🛒 Order Items ({order.items.length})</h3>
          {order.items.map((item) => (
            <div key={item.id} className="receipt-item">
              <span className="receipt-item-name">{item.name}</span>
              <span className="receipt-item-qty">× {item.quantity}</span>
              <span className="receipt-item-price">KSh {(item.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
          
          <div className="order-totals">
            <div className="total-row">
              <span>Subtotal</span>
              <span>KSh {order.subtotal.toLocaleString()}</span>
            </div>
            <div className="total-row">
              <span>Delivery Fee</span>
              <span>KSh {order.deliveryFee.toLocaleString()}</span>
            </div>
            <div className="total-row grand-total">
              <span>Total Paid</span>
              <span>KSh {order.total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {order.notes && (
          <div className="receipt-section">
            <h3>📝 Special Instructions</h3>
            <p className="notes-text">{order.notes}</p>
          </div>
        )}

        <div className="payment-info">
          <p>📞 For inquiries: 0700 123 456</p>
          <p>📧 Email: orders@kenyasupermarket.co.ke</p>
          <p>💳 Payment: M-Pesa / Cash / Card on Delivery</p>
        </div>

        <button className="new-order-btn" onClick={onNewOrder}>
          🛒 Place Another Order
        </button>
      </div>
    </motion.div>
  );
}