import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { ShoppingCart, Star } from 'lucide-react';

function ProductCard({ product }) {
    const { addToCart } = useContext(CartContext);

    return (
        <div style={{
            background: 'white',
            borderRadius: '15px',
            padding: '25px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
            transition: 'all 0.3s ease',
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Product Badge */}
            <div style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
                color: 'white',
                padding: '5px 15px',
                borderRadius: '20px',
                fontSize: '0.8rem',
                fontWeight: '600',
                zIndex: '1'
            }}>
                LEGO®
            </div>
            
            {/* Product Image Placeholder */}
            <div style={{
                width: '100%',
                height: '200px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '10px',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
            }}>
                <div style={{
                    width: '80%',
                    height: '80%',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '5px',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    {[...Array(4)].map((_, i) => (
                        <div key={i} style={{
                            width: '40px',
                            height: '20px',
                            background: i % 2 === 0 ? '#ff6b6b' : '#4ecdc4',
                            borderRadius: '3px',
                            transform: `rotate(${i * 5}deg)`
                        }} />
                    ))}
                </div>
            </div>
            
            {/* Product Rating */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                marginBottom: '10px'
            }}>
                {[...Array(5)].map((_, i) => (
                    <Star 
                        key={i} 
                        size={16} 
                        fill={i < Math.floor(product.rating) ? "#FFD700" : "#ddd"}
                        color={i < Math.floor(product.rating) ? "#FFD700" : "#ddd"}
                    />
                ))}
                <span style={{ marginLeft: '5px', fontSize: '0.9rem', color: '#666' }}>
                    {product.rating}
                </span>
            </div>
            
            {/* Product Info */}
            <h3 style={{
                fontSize: '1.3rem',
                fontWeight: '600',
                marginBottom: '10px',
                color: '#1a1a1a',
                flex: '1'
            }}>
                {product.name}
            </h3>
            
            <p style={{
                color: '#666',
                fontSize: '0.95rem',
                marginBottom: '20px',
                lineHeight: '1.5',
                flex: '2'
            }}>
                {product.description}
            </p>
            
            {/* Price and Add to Cart */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 'auto',
                paddingTop: '20px',
                borderTop: '1px solid #eee'
            }}>
                <div>
                    <span style={{
                        fontSize: '1.8rem',
                        fontWeight: '700',
                        color: '#ff6b6b'
                    }}>
                        {product.price} €
                    </span>
                </div>
                
                <button 
                    onClick={() => addToCart(product)}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '12px 25px',
                        background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50px',
                        fontSize: '0.95rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'transform 0.2s ease'
                    }}
                >
                    <ShoppingCart size={18} />
                    Ajouter
                </button>
            </div>
        </div>
    );
}

export default ProductCard;