import { motion } from 'framer-motion';
import { Cloudinary } from '@cloudinary/url-gen';
import { AdvancedImage } from '@cloudinary/react';
import { fill } from '@cloudinary/url-gen/actions/resize';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { DELIVERY_FEE } from '../data/products';

const cld = new Cloudinary({ cloud: { cloudName: 'demo' } });

export default function Cart({ cart, onUpdateQty, onRemove, onCheckout, onBack }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>🛒 Your Cart is Empty</h2>
        <p>Start shopping to add products to your order!</p>
        <button onClick={onBack}>Start Shopping</button>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <button className="back-btn" onClick={onBack}>← Back to Shop</button>
      <h2>Shopping Cart ({cart.length} items)</h2>
      
      <div className="cart-items">
        {cart.map((item) => {
          const myImg = cld.image(item.imageId).resize(fill().width(80).height(80));
          return (
            <motion.div
              key={item.id}
              className="cart-item"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="cart-item-image">
                <AdvancedImage cldImg={myImg} alt={item.name} />
              </div>
              <div className="cart-item-details">
                <h4>{item.name}</h4>
                <p>{item.unit}</p>
                <p className="item-price">KSh {item.price.toLocaleString()} × {item.quantity}</p>
              </div>
              <div className="cart-item-controls">
                <button onClick={() => onUpdateQty(item.id, -1)} disabled={item.quantity <= 1}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => onUpdateQty(item.id, 1)}>+</button>
                <button className="remove-btn" onClick={() => onRemove(item.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal:</span>
          <span>KSh {total.toLocaleString()}</span>
        </div>
        <div className="summary-row">
          <span>Delivery Fee:</span>
          <span>KSh {DELIVERY_FEE.toLocaleString()}</span>
        </div>
        <div className="summary-row total">
          <span>Total:</span>
          <span>KSh {(total + DELIVERY_FEE).toLocaleString()}</span>
        </div>
        <button className="checkout-btn" onClick={onCheckout}>
          Proceed to Checkout →
        </button>
      </div>
    </div>
  );
}