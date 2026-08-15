import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useProduct } from '../hooks/useProduct';
import { useNavigate } from 'react-router';

const Home = () => {
    const products = useSelector(state => state.product.products);
    const { handleGetAllProducts } = useProduct();

    const navigate = useNavigate();

    useEffect(() => {
        handleGetAllProducts();
    }, []);

    return (
        <>
            {/* Google Fonts */}
            <link
                href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500;600&display=swap"
                rel="stylesheet"
            />

            <div
                className="min-h-screen selection:bg-[#C9A96E]/30"
                style={{
                    backgroundColor: '#fbf9f6',
                    fontFamily: "'Inter', sans-serif",
                    color: '#1b1c1a'
                }}
            >

                {/* ================= HERO ================= */}
                <section
                    className="relative overflow-hidden"
                    style={{
                        background: `
                            radial-gradient(
                                circle at 50% 20%,
                                rgba(201, 169, 110, 0.20) 0%,
                                rgba(201, 169, 110, 0.10) 22%,
                                rgba(251, 249, 246, 0.6) 48%,
                                #fbf9f6 75%
                            )
                        `
                    }}
                >

                    {/* Very subtle decorative glow */}
                    <div
                        className="absolute top-[-180px] left-1/2 -translate-x-1/2 
                        w-[700px] h-[500px] rounded-full 
                        bg-[#C9A96E]/5 blur-[100px] 
                        pointer-events-none"
                    />

                    <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 xl:px-24">

                        <div className="min-h-[620px] flex flex-col justify-center items-center text-center">

                            {/* Eyebrow */}
                            <div className="flex items-center gap-4 mb-8">

                                <span className="h-px w-10 bg-[#C9A96E]" />

                                <span className="text-[10px] sm:text-xs uppercase tracking-[0.35em] font-medium text-[#C9A96E]">
                                    The Collection
                                </span>

                                <span className="h-px w-10 bg-[#C9A96E]" />

                            </div>


                            {/* Main Heading */}
                            <h1
                                className="text-6xl sm:text-7xl md:text-8xl lg:text-[105px] font-light leading-[0.85] tracking-[-0.03em]"
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif"
                                }}
                            >
                                Curated
                                <br />

                                <span className="italic text-[#C9A96E]">
                                    Archive
                                </span>
                            </h1>


                            {/* Description */}
                            <p className="mt-10 max-w-xl text-sm sm:text-base leading-7 text-[#7A6E63] font-light">
                                Discover a refined collection of contemporary essentials,
                                thoughtfully designed for effortless elegance and
                                enduring quality.
                            </p>


                            {/* CTA */}
                            <button
                                onClick={() => {
                                    document
                                        .getElementById('collection')
                                        ?.scrollIntoView({
                                            behavior: 'smooth'
                                        });
                                }}
                                className="group mt-10 flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-medium text-[#1b1c1a]"
                            >

                                <span>
                                    Explore Collection
                                </span>

                                <span
                                    className="flex items-center justify-center 
                                    w-10 h-10 border border-[#d8d2ca] 
                                    rounded-full transition-all duration-300 
                                    group-hover:border-[#C9A96E] 
                                    group-hover:bg-[#C9A96E] 
                                    group-hover:text-white"
                                >
                                    ↓
                                </span>

                            </button>

                        </div>

                    </div>
                </section>


                {/* ================= COLLECTION ================= */}
                <section
                    id="collection"
                    className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 xl:px-24"
                >

                    {/* Collection Header */}
                    <div className="flex items-end justify-between border-b border-[#e4e2df] pb-6 mb-12">

                        <div>

                            <span className="block text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] mb-3">
                                01 — Selection
                            </span>

                            <h2
                                className="text-4xl sm:text-5xl font-light"
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif"
                                }}
                            >
                                Latest Pieces
                            </h2>

                        </div>


                        <span className="hidden sm:block text-xs text-[#9a9188]">
                            {products?.length || 0} Pieces
                        </span>

                    </div>


                    {/* ================= PRODUCTS ================= */}
                    {products && products.length > 0 ? (

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-7 gap-y-14 pb-28">

                            {products.map((product, index) => {

                                const imageUrl =
                                    product.images &&
                                        product.images.length > 0
                                        ? product.images[0].url
                                        : '/snitch_editorial_warm.png';

                                return (

                                    <article
                                        key={product._id}
                                        onClick={() =>
                                            navigate(`/product/${product._id}`)
                                        }
                                        className="group cursor-pointer"
                                    >

                                        {/* Product Image */}
                                        <div className="relative aspect-[4/5] overflow-hidden bg-[#f3f0eb]">

                                            <img
                                                src={imageUrl}
                                                alt={product.title}
                                                className="w-full h-full object-cover 
                                                transition-transform duration-[900ms] 
                                                ease-out group-hover:scale-[1.07]"
                                            />


                                            {/* Image Overlay */}
                                            <div
                                                className="absolute inset-0 
                                                bg-gradient-to-t 
                                                from-black/20 via-transparent to-transparent 
                                                opacity-0 group-hover:opacity-100 
                                                transition-opacity duration-500"
                                            />


                                            {/* Product Number */}
                                            <div className="absolute top-4 left-4">

                                                <span
                                                    className="flex items-center justify-center 
                                                    w-8 h-8 rounded-full 
                                                    bg-[#fbf9f6]/90 backdrop-blur-sm 
                                                    text-[9px] tracking-widest 
                                                    text-[#7A6E63]"
                                                >
                                                    {String(index + 1).padStart(2, '0')}
                                                </span>

                                            </div>


                                            {/* Wishlist */}
                                            <button
                                                onClick={(e) =>
                                                    e.stopPropagation()
                                                }
                                                className="absolute top-4 right-4 
                                                w-9 h-9 flex items-center justify-center 
                                                rounded-full bg-[#fbf9f6]/90 
                                                backdrop-blur-sm text-[#1b1c1a] 
                                                opacity-0 translate-y-2 
                                                group-hover:opacity-100 
                                                group-hover:translate-y-0 
                                                transition-all duration-300 
                                                hover:bg-[#C9A96E] 
                                                hover:text-white"
                                                aria-label="Add to wishlist"
                                            >
                                                ♡
                                            </button>


                                            {/* View Product */}
                                            <div
                                                className="absolute bottom-5 left-5 right-5 
                                                translate-y-4 opacity-0 
                                                group-hover:translate-y-0 
                                                group-hover:opacity-100 
                                                transition-all duration-500"
                                            >

                                                <div
                                                    className="w-full py-3 
                                                    bg-[#fbf9f6]/95 
                                                    backdrop-blur-sm 
                                                    text-center 
                                                    text-[10px] uppercase 
                                                    tracking-[0.25em] font-medium"
                                                >
                                                    View Piece
                                                </div>

                                            </div>

                                        </div>


                                        {/* Product Details */}
                                        <div className="pt-5">

                                            {/* Category + Currency */}
                                            <div className="flex items-center justify-between mb-2">

                                                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C9A96E]">
                                                    New Arrival
                                                </span>

                                                {product.price?.amount && (
                                                    <span className="text-[11px] text-[#9a9188]">
                                                        {product.price?.currency}
                                                    </span>
                                                )}

                                            </div>


                                            {/* Title */}
                                            <h3
                                                className="text-[23px] leading-tight 
                                                font-normal transition-colors 
                                                duration-300 group-hover:text-[#C9A96E]"
                                                style={{
                                                    fontFamily: "'Cormorant Garamond', serif"
                                                }}
                                            >
                                                {product.title}
                                            </h3>


                                            {/* Description */}
                                            {product.description && (
                                                <p className="mt-2 text-[12px] leading-5 text-[#8a8178] line-clamp-2 font-light">
                                                    {product.description}
                                                </p>
                                            )}


                                            {/* Price */}
                                            <div className="mt-4 flex items-center justify-between">

                                                <span className="text-xs font-medium tracking-wide text-[#1b1c1a]">
                                                    {product.price?.currency}{' '}
                                                    {product.price?.amount?.toLocaleString()}
                                                </span>

                                                <span className="text-[#C9A96E] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                    →
                                                </span>

                                            </div>

                                        </div>

                                    </article>

                                );

                            })}

                        </div>

                    ) : (

                        /* ================= EMPTY STATE ================= */
                        <div className="py-32 text-center">

                            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C9A96E]">
                                Coming Soon
                            </span>

                            <h2
                                className="text-4xl sm:text-5xl mt-5 mb-5 font-light"
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif"
                                }}
                            >
                                Nothing here yet.
                            </h2>

                            <p className="max-w-md mx-auto text-sm leading-6 text-[#7A6E63]">
                                We are carefully preparing our next collection.
                                Please check back soon for new pieces.
                            </p>

                        </div>

                    )}

                </section>


                {/* ================= EDITORIAL SECTION ================= */}
                <section className="border-y border-[#e4e2df]">

                    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 xl:px-24">

                        <div className="py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">

                            {/* Left */}
                            <div>

                                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C9A96E]">
                                    Our Philosophy
                                </span>

                                <h2
                                    className="mt-5 text-5xl md:text-6xl font-light leading-[0.95]"
                                    style={{
                                        fontFamily: "'Cormorant Garamond', serif"
                                    }}
                                >
                                    Less,
                                    <br />

                                    <span className="italic">
                                        but better.
                                    </span>

                                </h2>

                            </div>


                            {/* Right */}
                            <div>

                                <p className="text-sm md:text-base leading-7 text-[#7A6E63] max-w-lg">
                                    We believe true style doesn't need to be loud.
                                    Every piece in our collection is selected with
                                    intention — balancing timeless design, modern
                                    silhouettes and everyday functionality.
                                </p>


                                <div className="mt-8 flex items-center gap-4">

                                    <div className="w-12 h-px bg-[#C9A96E]" />

                                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#1b1c1a]">
                                        Designed with intention
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>


                {/* ================= FOOTER ================= */}
                <footer>

                    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 xl:px-24">

                        <div className="py-16 flex flex-col sm:flex-row items-center justify-between gap-6">

                            {/* Brand */}
                            <div>

                                <h3
                                    className="text-3xl"
                                    style={{
                                        fontFamily: "'Cormorant Garamond', serif"
                                    }}
                                >
                                    Snitch
                                    <span className="text-[#C9A96E]">
                                        .
                                    </span>
                                </h3>

                                <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#9a9188]">
                                    Contemporary essentials
                                </p>

                            </div>


                            {/* Links */}
                            <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-[#7A6E63]">

                                <button className="hover:text-[#C9A96E] transition-colors">
                                    Instagram
                                </button>

                                <button className="hover:text-[#C9A96E] transition-colors">
                                    Contact
                                </button>

                            </div>

                        </div>


                        {/* Copyright */}
                        <div className="border-t border-[#e4e2df] py-6 flex flex-col sm:flex-row justify-between gap-3">

                            <span className="text-[9px] uppercase tracking-[0.25em] text-[#aaa39c]">
                                © {new Date().getFullYear()} Snitch
                            </span>

                            <span className="text-[9px] uppercase tracking-[0.25em] text-[#aaa39c]">
                                Crafted for everyday elegance
                            </span>

                        </div>

                    </div>

                </footer>

            </div>
        </>
    );
};

export default Home;

