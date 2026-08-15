import React from 'react'
import { useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../../auth/hook/useAuth'
import { useSearch } from '../../search/hooks/hooks'

const Nav = () => {
    const navigate = useNavigate()

    const user = useSelector((state) => state.auth.user)
    const cartItems = useSelector((state) => state.cart?.items)

    const { handleLogout } = useAuth()

    const {
        query,
        setQuery,
        results = [],
        loading
    } = useSearch()

    const handleSignOut = async () => {
        await handleLogout()
        navigate('/login')
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (query.trim()) {
            navigate(`/search?q=${encodeURIComponent(query)}`)
        }

        setQuery('')
    }

    const handleProductClick = (productId) => {
        setQuery('')
        navigate(`/product/${productId}`)
    }
    console.log(results)
    return (
        <nav className="relative z-50 px-6 sm:px-8 lg:px-16 xl:px-24 pt-8 pb-6 border-b border-[#e4e2df] bg-white">

            <div className="flex items-center justify-between gap-6">

                {/* ================= LOGO ================= */}
                <Link
                    to="/"
                    className="shrink-0 text-xl sm:text-2xl font-semibold tracking-[0.22em] uppercase transition-opacity hover:opacity-70"
                    style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        color: '#C9A96E'
                    }}
                >
                    Snitch.
                </Link>


                {/* ================= SEARCH ================= */}
                <form
                    onSubmit={handleSubmit}
                    className="relative hidden md:flex items-center w-full max-w-md"
                >

                    <div
                        className="
                            flex items-center
                            w-full
                            h-11
                            rounded-full
                            border border-[#dedbd5]
                            bg-[#faf9f7]
                            px-4
                            transition-all
                            duration-200
                            focus-within:border-[#C9A96E]
                            focus-within:ring-2
                            focus-within:ring-[#C9A96E]/10
                            focus-within:bg-white
                        "
                    >

                        {/* Search Icon */}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="shrink-0 text-[#77736d]"
                        >
                            <circle cx="11" cy="11" r="7" />
                            <path d="m20 20-4-4" />
                        </svg>


                        {/* Input */}
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="
                                flex-1
                                bg-transparent
                                outline-none
                                px-3
                                text-sm
                                font-medium
                                text-[#2b2b2b]
                                placeholder:text-[#9a9690]
                            "
                        />


                        {/* Clear Button */}
                        {query && (
                            <button
                                type="button"
                                onClick={() => setQuery('')}
                                className="
                                    mr-1
                                    flex
                                    h-6
                                    w-6
                                    items-center
                                    justify-center
                                    rounded-full
                                    text-[#8b8882]
                                    hover:bg-[#ebe8e2]
                                    hover:text-[#2b2b2b]
                                    transition
                                "
                                aria-label="Clear search"
                            >
                                ×
                            </button>
                        )}


                        {/* Search Button */}
                        <button
                            type="submit"
                            className="
                                flex
                                h-8
                                w-8
                                items-center
                                justify-center
                                rounded-full
                                bg-[#C9A96E]
                                text-white
                                transition-all
                                duration-200
                                hover:bg-[#b9955b]
                                hover:scale-105
                            "
                            aria-label="Search"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="15"
                                height="15"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="11" cy="11" r="7" />
                                <path d="m20 20-4-4" />
                            </svg>
                        </button>

                    </div>


                    {/* ================= SEARCH DROPDOWN ================= */}
                    {query && (
                        <div
                            className="
                                absolute
                                top-[52px]
                                left-0
                                w-full
                                overflow-hidden
                                rounded-2xl
                                border
                                border-[#e8e4dd]
                                bg-white
                                shadow-[0_15px_45px_rgba(0,0,0,0.10)]
                            "
                        >

                            {/* Loading */}
                            {loading && (
                                <div className="flex items-center gap-3 px-5 py-4">

                                    <div
                                        className="
                                            h-4
                                            w-4
                                            animate-spin
                                            rounded-full
                                            border-2
                                            border-[#e5dfd4]
                                            border-t-[#C9A96E]
                                        "
                                    />

                                    <span className="text-sm text-[#77736d]">
                                        Searching products...
                                    </span>

                                </div>
                            )}


                            {/* No Results */}
                            {!loading && (results?.length ?? 0) === 0 && (
                                <div className="px-5 py-6 text-center">

                                    <div className="mb-2 text-2xl">
                                        ⌕
                                    </div>

                                    <p className="text-sm font-medium text-[#3a3835]">
                                        No products found
                                    </p>

                                    <p className="mt-1 text-xs text-[#99958e]">
                                        Try searching for something else
                                    </p>

                                </div>
                            )}
                  

                            {/* Results */}
                            {!loading && results?.length > 0 && (
                                <div>

                                    <div className="border-b border-[#eeeae4] px-5 py-3">
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#99958e]">
                                            Search Results
                                        </p>
                                    </div>


                                    <div className="max-h-72 overflow-y-auto py-2">

                                        {results.map((item) => (
                                            <button
                                                type="button"
                                                key={item._id}
                                                onClick={() =>
                                                    handleProductClick(item._id)
                                                }
                                                className="
                                                    group
                                                    flex
                                                    w-full
                                                    items-center
                                                    gap-4
                                                    px-5
                                                    py-3
                                                    text-left
                                                    transition
                                                    hover:bg-[#faf8f4]
                                                "
                                            >

                                                {/* Product Image */}
                                                <div
                                                    className="
                                                        h-12
                                                        w-12
                                                        shrink-0
                                                        overflow-hidden
                                                        rounded-lg
                                                        bg-[#f3f1ed]
                                                    "
                                                >
                                                    {item.images?.[0] ? (
                                                        <img
                                                            src={item.images?.[0]?.url}
                                                            alt={item.name}
                                                            className="
                                                                h-full
                                                                w-full
                                                                object-cover
                                                                transition
                                                                duration-300
                                                                group-hover:scale-105
                                                            "
                                                        />
                                                    ) : (
                                                        <div className="flex h-full w-full items-center justify-center text-xs text-[#aaa49b]">
                                                            —
                                                        </div>
                                                    )}
                                                </div>


                                                {/* Product Details */}
                                                <div className="min-w-0 flex-1">

                                                    <p
                                                        className="
                                                            truncate
                                                            text-sm
                                                            font-semibold
                                                            text-[#292725]
                                                            transition
                                                            group-hover:text-[#B18B50]
                                                        "
                                                    >
                                                        {item.title}
                                                    </p>

                                                    {item.category && (
                                                        <p className="mt-1 truncate text-xs text-[#96918a]">
                                                            {item.category}
                                                        </p>
                                                    )}

                                                </div>


                                                {/* Arrow */}
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="16"
                                                    height="16"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.7"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    className="
                                                        shrink-0
                                                        text-[#aaa49b]
                                                        transition
                                                        group-hover:translate-x-1
                                                        group-hover:text-[#C9A96E]
                                                    "
                                                >
                                                    <path d="m9 18 6-6-6-6" />
                                                </svg>

                                            </button>
                                        ))}

                                    </div>

                                </div>
                            )}

                        </div>
                    )}

                </form>


                {/* ================= RIGHT SIDE ================= */}
                <div className="flex shrink-0 items-center gap-4 sm:gap-6">

                    {user ? (
                        <>

                            {/* User Name */}
                            <span
                                className="
                                    hidden
                                    lg:block
                                    max-w-[130px]
                                    truncate
                                    text-sm
                                    font-semibold
                                    text-[#2b2b2b]
                                "
                            >
                                {user.fullname}
                            </span>


                            {/* Seller Dashboard */}
                            {user.role === 'seller' && (
                                <Link
                                    to="/seller/dashboard"
                                    className="
                                        hidden
                                        xl:block
                                        text-sm
                                        font-semibold
                                        text-[#2b2b2b]
                                        transition-colors
                                        hover:text-[#C9A96E]
                                    "
                                >
                                    Seller Dashboard
                                </Link>
                            )}


                            {/* Logout */}
                            <button
                                type="button"
                                onClick={handleSignOut}
                                className="
                                    hidden
                                    sm:block
                                    text-sm
                                    font-semibold
                                    text-[#2b2b2b]
                                    transition-colors
                                    hover:text-[#C9A96E]
                                "
                            >
                                Logout
                            </button>


                            {/* ================= CART ================= */}
                            <Link
                                to="/cart"
                                className="
                                    relative
                                    flex
                                    h-10
                                    w-10
                                    items-center
                                    justify-center
                                    rounded-full
                                    transition
                                    hover:bg-[#f6f3ed]
                                "
                                aria-label="Shopping cart"
                            >

                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="22"
                                    height="22"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                                    <line x1="3" y1="6" x2="21" y2="6" />
                                    <path d="M16 10a4 4 0 0 1-8 0" />
                                </svg>


                                {/* Cart Badge */}
                                {cartItems?.length > 0 && (
                                    <span
                                        className="
                                            absolute
                                            -right-0.5
                                            -top-0.5
                                            flex
                                            h-[17px]
                                            min-w-[17px]
                                            items-center
                                            justify-center
                                            rounded-full
                                            bg-[#C9A96E]
                                            px-1
                                            text-[9px]
                                            font-bold
                                            text-white
                                        "
                                    >
                                        {cartItems.length > 9
                                            ? '9+'
                                            : cartItems.length}
                                    </span>
                                )}

                            </Link>

                        </>

                    ) : (

                        <>
                            <Link
                                to="/login"
                                className="
                                    hidden
                                    sm:block
                                    text-sm
                                    font-semibold
                                    text-[#2b2b2b]
                                    transition
                                    hover:text-[#C9A96E]
                                "
                            >
                                Sign In
                            </Link>

                            <Link
                                to="/register"
                                className="
                                    rounded-full
                                    border
                                    border-[#C9A96E]
                                    px-5
                                    py-2
                                    text-sm
                                    font-semibold
                                    text-[#9d783f]
                                    transition
                                    hover:bg-[#C9A96E]
                                    hover:text-white
                                "
                            >
                                Sign Up
                            </Link>
                        </>

                    )}

                </div>

            </div>

        </nav>
    )
}

export default Nav