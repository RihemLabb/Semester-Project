import { useState } from "react";
import { motion } from 'framer-motion';
import ProductCard from "../components/ProductCard";
import ThreeScene from "../components/ThreeScene";
import { ShoppingBag, Star, Shield, Truck, PlayCircle } from 'lucide-react';
function Home() {
    const [products] = useState([
        {
            id: 1,
            name: "LEGO Star Wars Millennium Falcon",
            price: 159.99,
            description: "Le vaisseau légendaire de Star Wars",
            rating: 4.9
        },
        {
            id: 2,
            name: "LEGO Harry Potter Poudlard",
            price: 299.99,
            description: "Le château de Poudlard avec ses détails magiques",
            rating: 4.8
        },
        {
            id: 3,
            name: "LEGO Technic Bugatti Chiron",
            price: 399.99,
            description: "Réplique détaillée de la supercar Bugatti",
            rating: 4.9
        },
        {
            id: 4,
            name: "LEGO Architecture New York",
            price: 89.99,
            description: "Skyline emblématique de New York",
            rating: 4.7
        },
        {
            id: 5,
            name: "LEGO Ideas Grand Piano",
            price: 349.99,
            description: "Piano fonctionnel avec moteur et application",
            rating: 4.8
        },
        {
            id: 6,
            name: "LEGO Marvel Avengers Tower",
            price: 249.99,
            description: "La tour des Avengers avec figurines exclusives",
            rating: 4.6
        },
    ]);

    return (
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 20px' }}>
            {/* Hero Section with 3D Scene */}
            <section style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '40px',
                alignItems: 'center',
                padding: '60px 0',
                minHeight: '600px'
            }}>
                <div style={{ paddingRight: '40px' }}>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{
                            fontSize: '3.5rem',
                            fontWeight: '800',
                            marginBottom: '20px',
                            lineHeight: '1.2',
                            color: '#1a1a1a'
                        }}
                    >
                        Construisez Votre <span style={{
                            background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4, #45b7d1)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }}>Imagination</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        style={{
                            fontSize: '1.25rem',
                            color: '#666',
                            marginBottom: '40px',
                            lineHeight: '1.6'
                        }}
                    >
                        Découvrez les meilleurs sets LEGO® du monde.
                        Constructions interactives, créativité sans limites.
                    </motion.p>
                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '15px 40px',
                            background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '50px',
                            fontSize: '1.1rem',
                            fontWeight: '600',
                            cursor: 'pointer'
                        }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <ShoppingBag size={20} />
                        Découvrir la Collection
                    </motion.button>
                </div>
                <div>
                    <ThreeScene />
                </div>
            </section>

            {/* Features Section */}
            <section style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '30px',
                padding: '80px 0'
            }}>
                <div style={{
                    textAlign: 'center',
                    padding: '40px 20px',
                    borderRadius: '15px',
                    background: 'linear-gradient(145deg, #ffffff, #f0f0f0)',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
                    transition: 'transform 0.3s ease'
                }}>
                    <Shield style={{
                        width: '50px',
                        height: '50px',
                        margin: '0 auto 20px',
                        padding: '10px',
                        background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
                        borderRadius: '12px',
                        color: 'white'
                    }} />
                    <h3 style={{ marginBottom: '10px', color: '#1a1a1a' }}>LEGO® Authentique</h3>
                    <p style={{ color: '#666' }}>Produits 100% authentiques avec garantie</p>
                </div>

                <div style={{
                    textAlign: 'center',
                    padding: '40px 20px',
                    borderRadius: '15px',
                    background: 'linear-gradient(145deg, #ffffff, #f0f0f0)',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
                    transition: 'transform 0.3s ease'
                }}>
                    <Truck style={{
                        width: '50px',
                        height: '50px',
                        margin: '0 auto 20px',
                        padding: '10px',
                        background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
                        borderRadius: '12px',
                        color: 'white'
                    }} />
                    <h3 style={{ marginBottom: '10px', color: '#1a1a1a' }}>Livraison Gratuite</h3>
                    <p style={{ color: '#666' }}>Livraison offerte dès 100€ d'achat</p>
                </div>

                <div style={{
                    textAlign: 'center',
                    padding: '40px 20px',
                    borderRadius: '15px',
                    background: 'linear-gradient(145deg, #ffffff, #f0f0f0)',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
                    transition: 'transform 0.3s ease'
                }}>
                    <Star style={{
                        width: '50px',
                        height: '50px',
                        margin: '0 auto 20px',
                        padding: '10px',
                        background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
                        borderRadius: '12px',
                        color: 'white'
                    }} />
                    <h3 style={{ marginBottom: '10px', color: '#1a1a1a' }}>Éditions Limitées</h3>
                    <p style={{ color: '#666' }}>Collections exclusives disponibles</p>
                </div>
            </section>

            {/* Featured Products */}
            <section style={{ padding: '80px 0' }}>
                <h2 style={{
                    textAlign: 'center',
                    fontSize: '2.5rem',
                    fontWeight: '700',
                    marginBottom: '20px',
                    color: '#1a1a1a'
                }}>
                    Nos Collections Exclusives
                </h2>
                <p style={{
                    textAlign: 'center',
                    fontSize: '1.1rem',
                    color: '#666',
                    marginBottom: '60px'
                }}>
                    Découvrez nos meilleurs sets LEGO, soigneusement sélectionnés pour vous
                </p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '30px',
                    marginTop: '40px'
                }}>
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            {/* 3D Builder Preview */}
            <section style={{
                padding: '80px 0 120px',
                background: 'linear-gradient(145deg, #ffffff, #f8f9fa)',
                borderRadius: '20px',
                margin: '40px 0'
            }}>
                <h2 style={{
                    textAlign: 'center',
                    fontSize: '2.5rem',
                    fontWeight: '700',
                    marginBottom: '20px',
                    color: '#1a1a1a'
                }}>
                    Visualisez en 3D
                </h2>
                <p style={{
                    textAlign: 'center',
                    fontSize: '1.1rem',
                    color: '#666',
                    marginBottom: '60px'
                }}>
                    Tournez, zoomez et explorez chaque détail de vos sets LEGO en 3D
                </p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '40px',
                    maxWidth: '1000px',
                    margin: '0 auto'
                }}>
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center'
                    }}>
                        <h3 style={{
                            fontSize: '2rem',
                            marginBottom: '20px',
                            color: '#1a1a1a'
                        }}>
                            Essayez Notre Visionneuse 3D
                        </h3>
                        <p style={{
                            color: '#666',
                            marginBottom: '30px',
                            lineHeight: '1.6'
                        }}>
                            Visualisez vos sets LEGO favoris sous tous les angles avant d'acheter.
                            Notre visionneuse interactive vous permet de découvrir chaque détail.
                        </p>
                        <button style={{
                            padding: '12px 30px',
                            background: 'white',
                            color: '#4ecdc4',
                            border: '2px solid #4ecdc4',
                            borderRadius: '50px',
                            fontSize: '1rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            alignSelf: 'flex-start'
                        }}>
                            Lancer la Visionneuse
                        </button>
                    </div>
                    <div style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: '300px',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            position: 'relative',
                            width: '200px',
                            height: '200px'
                        }}>
                            {[...Array(3)].map((_, i) => (
                                <div key={i} style={{
                                    position: 'absolute',
                                    width: '40px',
                                    height: '20px',
                                    background: i === 0 ? '#ff6b6b' : i === 1 ? '#4ecdc4' : '#45b7d1',
                                    borderRadius: '4px',
                                    animation: `float 3s ease-in-out ${i * 0.5}s infinite`,
                                    top: `${50 + i * 40}px`,
                                    left: `${50 + i * 20}px`
                                }} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0) rotate(0deg); }
                    50% { transform: translateY(-20px) rotate(5deg); }
                }
                
                @media (max-width: 1024px) {
                    section:nth-child(1) {
                        grid-template-columns: 1fr;
                        text-align: center;
                    }
                    
                    section:nth-child(1) > div:first-child {
                        padding-right: 0;
                    }
                    
                    section:nth-child(2) {
                        grid-template-columns: 1fr;
                    }
                    
                    section:nth-child(4) > div:last-child {
                        grid-template-columns: 1fr;
                    }
                }
                
                @media (max-width: 768px) {
                    h1 {
                        font-size: 2.5rem;
                    }
                    
                    .section-title {
                        font-size: 2rem;
                    }
                }
            `}</style>
        </div>
    );
}

export default Home;