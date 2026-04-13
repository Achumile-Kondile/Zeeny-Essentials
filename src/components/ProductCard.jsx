import React from 'react';

function ProductCard({ name, weight, price, description, image, onAdd }) {
  // If image is null or empty, use a placeholder so the site doesn't look broken
  // We use a direct path now because the images are in the /public/images folder
  const displayImage = image ? image : "https://via.placeholder.com/400x400?text=Premium+Herbal+Product+🌿";
// Inside ProductCard.jsx
<img 
  src={image ? image : 'https://via.placeholder.com/300?text=Zeeny+Essentials'} 
  alt={name} 
/>
  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        {/* The image src will now be something like "/images/Spirulina.png" */}
        <img 
          src={displayImage} 
          alt={name} 
          className="product-image" 
          onError={(e) => {
            // This is a safety net: if the filename is wrong, it swaps to a placeholder instead of crashing
            e.target.src = "https://via.placeholder.com/400x400?text=Zeeny+Essentials+🌿";
          }}
        />
        <div className="weight-badge">{weight}</div>
      </div>

      <div className="product-details">
        <div className="product-info-top">
          <h3>{name}</h3>
          <p className="description">{description}</p>
        </div>
        
        <div className="product-card-footer">
          <div className="price-tag">
            <span className="currency">R</span>
            <span className="amount">{price}</span>
          </div>
          <button 
            className="modern-add-btn" 
            onClick={onAdd}
            aria-label={`Add ${name} to basket`}
          >
            <span>Add</span>
            <span className="plus-icon">+</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;