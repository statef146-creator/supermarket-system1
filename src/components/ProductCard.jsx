import { motion } from 'framer-motion';
import { Cloudinary } from '@cloudinary/url-gen';
import { AdvancedImage } from '@cloudinary/react';
import { fill } from '@cloudinary/url-gen/actions/resize';
import { ShoppingCart } from 'lucide-react';

const cld = new Cloudinary({ cloud: { cloudName: 'demo' } });

export default function ProductCard({ product, onAddToCart }) {
  const myImg = cld.image(product.imageId).resize(fill().width(400).height(300));

  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
    >
      <div className="product-image">
        <AdvancedImage cldImg={myImg} alt={product.name} />
      </div>
      <div className="product-info">
        <span className="product-unit">{product.unit}</span>
        <h3>{product.name}</h3>
        <div className="product-footer">
          <span className="product-price">KSh {product.price.toLocaleString()}</span>
          <button className="add-btn" onClick={() => onAddToCart(product)}>
            <ShoppingCart size={16} /> Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}