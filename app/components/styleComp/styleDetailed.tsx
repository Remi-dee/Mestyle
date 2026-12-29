import { useRouter } from "next/navigation";
import Image from "next/image";
import Avatar from "@/app/components/ui/Avatar";
import Heart from "@/public/icons/like.svg";
import arrowBack from "@/public/icons/arrowBack.png";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "@/app/redux/features/cart/cartSlice";

interface Owner {
  name?: string;
  username?: string;
  profileImage?: string;
  avatarSeed?: string;
  sellerType?: string;
  businessName?: string;
  location?: string;
}

interface StyleDetailCardProps {
  id: string;
  coverImage: string;
  additionalImages: string[];
  description: string;
  owner: Owner;
  title?: string;
  price?: number;
  currency?: string;
  fulfilment?: string;
  sizes?: string[];
  inStock?: boolean;
}

const FALLBACK = "/images/medium-shot-woman-with-yellow-suit-2.png";

const formatPrice = (p?: number, c = "NGN") => {
  if (typeof p !== "number") return null;
  if (c === "NGN") return `₦${p.toLocaleString("en-NG")}`;
  return `${c} ${p.toLocaleString()}`;
};

const StyleDetailCard: React.FC<StyleDetailCardProps> = ({
  id,
  coverImage,
  additionalImages,
  description,
  owner,
  title,
  price,
  currency = "NGN",
  fulfilment,
  sizes = [],
  inStock = true,
}) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const [isSaved, setIsSaved] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    sizes[0],
  );
  const [added, setAdded] = useState(false);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [orderSent, setOrderSent] = useState(false);

  const madeToOrder = fulfilment === "made-to-order";
  const sellerLabel = owner?.businessName || owner?.username || "Creator";
  const priceLabel = formatPrice(price, currency);
  const safeCover =
    coverImage && !coverImage.includes("example") ? coverImage : FALLBACK;

  const cartLine = () => ({
    id,
    title: title || description || "Look",
    image: safeCover,
    price: price ?? 0,
    currency,
    sellerName: sellerLabel,
    size: selectedSize,
    qty: 1,
  });

  const handleAddToCart = () => {
    dispatch(addToCart(cartLine()));
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    dispatch(addToCart(cartLine()));
    router.push("/checkout");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="relative flex flex-col lg:flex-row max-w-7xl mx-auto min-h-screen bg-grayDark shadow-xl rounded-lg overflow-hidden font-lexend"
    >
      {/* Left — image gallery */}
      <div className="w-full lg:w-1/2 flex flex-col">
        <div className="relative w-full h-[50vh] lg:h-[70vh]">
          <Image
            src={hoveredImage || selectedImage || safeCover}
            alt={description}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover rounded-t-lg lg:rounded-l-lg lg:rounded-tr-none transition-opacity duration-300"
            priority
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => router.back()}
            className="absolute top-4 left-4 bg-black/40 backdrop-blur-sm w-10 h-10 z-20 flex items-center justify-center rounded-full shadow-lg hover:bg-black/60 transition-colors"
            aria-label="Go back"
          >
            <Image width={10} height={25} alt="Back" src={arrowBack} />
          </motion.button>
          {madeToOrder && (
            <span className="absolute top-4 right-4 z-20 rounded-full bg-grayDark/80 backdrop-blur-sm border border-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white/90">
              Made to order
            </span>
          )}
        </div>

        {additionalImages && additionalImages.length > 0 && (
          <div className="w-full p-4 bg-grayDark border-t border-white/10">
            <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
              {[safeCover, ...additionalImages].map((image, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedImage(image)}
                  onMouseEnter={() => setHoveredImage(image)}
                  onMouseLeave={() => setHoveredImage(null)}
                  className={`relative flex-shrink-0 w-20 h-20 lg:w-24 lg:h-24 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${
                    (hoveredImage || selectedImage || safeCover) === image
                      ? "ring-2 ring-burgundy-600"
                      : ""
                  }`}
                >
                  <Image
                    src={image}
                    alt={`View ${index + 1}`}
                    fill
                    sizes="96px"
                    className="object-cover hover:opacity-90 transition-opacity"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right — product details */}
      <div className="w-full lg:w-1/2 p-4 sm:p-6 lg:p-8 flex flex-col justify-between bg-grayDark">
        <div className="space-y-5 sm:space-y-6">
          {/* Title + price */}
          <div>
            <div className="flex justify-between items-start gap-3">
              <h1 className="text-xl sm:text-2xl font-bold text-white">
                {title || "Untitled look"}
              </h1>
              <button
                onClick={() => setIsSaved(!isSaved)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  isSaved
                    ? "bg-burgundy-600 text-white"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {isSaved ? "Saved" : "Save"}
              </button>
            </div>
            {priceLabel && (
              <p className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                {priceLabel}
              </p>
            )}
            {!inStock && (
              <p className="mt-1 text-sm text-red-400">Currently unavailable</p>
            )}
          </div>

          {/* Storefront */}
          <div className="flex items-center p-3 sm:p-4 bg-white/[0.04] border border-white/10 rounded-xl">
            <button
              type="button"
              onClick={() =>
                owner?.username && router.push(`/seller/${owner.username}`)
              }
              className="flex items-center min-w-0 flex-grow text-left"
            >
              <Avatar
                seed={owner?.avatarSeed || owner?.username}
                name={sellerLabel}
                size={44}
                className="flex-shrink-0"
              />
              <div className="ml-3 flex-grow min-w-0">
                <p className="truncate text-sm sm:text-base font-semibold text-white hover:underline">
                  {sellerLabel}
                </p>
                <p className="truncate text-xs text-white/50">
                  {[
                    owner?.sellerType === "tailor"
                      ? "Custom tailor"
                      : owner?.sellerType === "personal"
                        ? "Personal seller"
                        : owner?.sellerType === "ready-to-wear"
                          ? "Ready-to-wear"
                          : null,
                    owner?.location,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
            </button>
            <button
              onClick={() => setIsFollowing(!isFollowing)}
              className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                isFollowing
                  ? "bg-white/10 text-white hover:bg-white/20"
                  : "bg-burgundy-600 text-white hover:bg-burgundy-700"
              }`}
            >
              {isFollowing ? "Following" : "Follow"}
            </button>
          </div>

          {/* Description */}
          <p className="text-sm sm:text-base text-white/70 leading-relaxed">
            {description}
          </p>

          {/* Size selector */}
          {sizes.length > 0 && (
            <div>
              <p className="text-xs uppercase tracking-wide text-white/50 mb-2">
                {madeToOrder ? "Size (or request custom)" : "Select size"}
              </p>
              <div className="flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`min-w-[44px] px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${
                      selectedSize === s
                        ? "border-burgundy-500 bg-burgundy-600/20 text-white"
                        : "border-white/15 text-white/70 hover:border-white/40"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* CTAs */}
        <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/10 space-y-3">
          {madeToOrder ? (
            <button
              onClick={() => {
                setOrderSent(false);
                setOrderModalOpen(true);
              }}
              className="w-full py-3 rounded-full bg-burgundy-600 hover:bg-burgundy-700 text-white font-semibold transition-colors"
            >
              Order / Contact seller
            </button>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                disabled={!inStock}
                className="flex-1 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {added ? "Added ✓" : "Add to cart"}
              </button>
              <button
                onClick={handleBuyNow}
                disabled={!inStock}
                className="flex-1 py-3 rounded-full bg-burgundy-600 hover:bg-burgundy-700 text-white font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Buy now
              </button>
            </div>
          )}

          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`p-2 rounded-full transition-colors ${
                isLiked
                  ? "bg-red-900/30 text-red-400"
                  : "bg-white/10 text-white/70 hover:bg-white/20"
              }`}
              aria-label={isLiked ? "Unlike" : "Like"}
            >
              <Image src={Heart} alt="Like" width={18} height={18} />
            </button>
            <span className="text-xs text-white/50">
              {isLiked ? "Liked" : "Save to your likes"}
            </span>
          </div>
        </div>
      </div>

      {/* Fullscreen image viewer */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative w-full h-full max-w-7xl max-h-[90vh] m-4"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt="Full size"
                fill
                sizes="100vw"
                className="object-contain rounded-lg"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-black/40 backdrop-blur-sm w-10 h-10 flex items-center justify-center rounded-full shadow-lg hover:bg-black/60 transition-colors"
                aria-label="Close"
              >
                <span className="text-2xl text-white">×</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Made-to-order request modal (simulated) */}
      <AnimatePresence>
        {orderModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => setOrderModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-grayDark border border-white/10 rounded-2xl p-6 text-center"
            >
              {orderSent ? (
                <>
                  <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 text-2xl">
                    ✓
                  </div>
                  <h3 className="text-white text-lg font-semibold mb-2">
                    Request sent to {sellerLabel}
                  </h3>
                  <p className="text-white/60 text-sm mb-5">
                    They&apos;ll reach out to agree measurements, fabric and
                    price. (Demo — no message was actually sent.)
                  </p>
                  <button
                    onClick={() => setOrderModalOpen(false)}
                    className="px-5 py-2.5 bg-burgundy-600 hover:bg-burgundy-700 text-white rounded-full text-sm"
                  >
                    Done
                  </button>
                </>
              ) : (
                <>
                  <h3 className="text-white text-lg font-semibold mb-2">
                    Order “{title}” from {sellerLabel}
                  </h3>
                  <p className="text-white/60 text-sm mb-5">
                    This is a made-to-order piece. Send {sellerLabel} a request
                    and they&apos;ll follow up to agree details.
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setOrderModalOpen(false)}
                      className="flex-1 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => setOrderSent(true)}
                      className="flex-1 py-2.5 rounded-full bg-burgundy-600 hover:bg-burgundy-700 text-white text-sm font-semibold"
                    >
                      Send request
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default StyleDetailCard;
