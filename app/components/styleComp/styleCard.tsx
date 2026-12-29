import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Avatar from "@/app/components/ui/Avatar";

import Download from "@/public/icons/download.svg";
import Heart from "@/public/icons/like.svg";
import Link from "next/link";

interface StyleCardProps {
  id: string;
  description: string;
  image: string;

  ownerAvatar: string;
  ownerName: string;
  ownerAvatarSeed?: string;
  businessName?: string;
  sellerType?: string;
  location?: string;
  price?: number;
  currency?: string;
  fulfilment?: string;
  matchScore?: number | null;
  matchReasons?: string[];
}

const formatPrice = (p?: number, c = "NGN") => {
  if (typeof p !== "number") return null;
  if (c === "NGN") return `₦${p.toLocaleString("en-NG")}`;
  return `${c} ${p.toLocaleString()}`;
};

const StyleCard: React.FC<StyleCardProps> = ({
  id,
  description,
  image,
  ownerAvatar,
  ownerName: ownerUsername,
  ownerAvatarSeed,
  businessName,
  sellerType,
  location,
  price,
  currency = "NGN",
  fulfilment,
  matchScore,
  matchReasons = [],
}) => {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);
  const madeToOrder = fulfilment === "made-to-order";
  const sellerLabel = businessName || ownerUsername;
  const priceLabel = formatPrice(price, currency);

  // Card is wrapped in a <Link> to the product, so the storefront link can't be
  // a nested anchor — navigate imperatively and stop the product click.
  const goToSeller = (e: React.MouseEvent) => {
    if (!ownerUsername) return;
    e.preventDefault();
    e.stopPropagation();
    router.push(`/seller/${ownerUsername}`);
  };

  return (
    <div
      className="group relative cursor-pointer transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/content/${id}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden rounded-[12px] sm:rounded-[16px] bg-black/10">
          <Image
            src={image}
            alt={description}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`object-cover transform transition-transform duration-500 ${
              isHovered ? "scale-105" : "scale-100"
            }`}
          />

          {/* Match badge — compact score, the only top overlay so it never
              collides with the reason on narrow mobile cards */}
          {typeof matchScore === "number" && (
            <div className="absolute left-1.5 top-1.5 sm:left-2 sm:top-2 z-10 flex items-center gap-1 rounded-full bg-grayDark/80 backdrop-blur-sm border border-white/15 px-2 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-burgundy-300 text-[10px] sm:text-xs font-bold">
                {matchScore}%
              </span>
              <span className="text-white/70 text-[9px] sm:text-[10px] font-medium">
                match
              </span>
            </div>
          )}

          {/* Made-to-order tag — signals the "order / contact seller" buy model
              for tailors & personal sellers (top-right, no overlap with score) */}
          {madeToOrder && (
            <div className="absolute right-1.5 top-1.5 sm:right-2 sm:top-2 z-10">
              <span className="rounded-full bg-grayDark/80 backdrop-blur-sm border border-white/15 px-2 py-1 text-[8px] sm:text-[10px] font-semibold uppercase tracking-wide text-white/90">
                Made to order
              </span>
            </div>
          )}

          {/* Gradient Overlay */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Action Buttons */}
          <div
            className={`absolute bottom-0 left-0 right-0 p-2 sm:p-3 flex items-center justify-between transition-all duration-300 ${
              isHovered
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
          >
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              className="bg-white/90 hover:bg-white text-black px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-medium transition-colors"
              aria-label="Save style"
            >
              Save
            </button>

            <div className="flex space-x-1 sm:space-x-2">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                className="bg-white/90 hover:bg-white text-black p-1 sm:p-1.5 rounded-full transition-colors"
                aria-label="Like style"
              >
                <Image
                  src={Heart}
                  alt="Like"
                  width={14}
                  height={14}
                  className="opacity-80 sm:w-4 sm:h-4"
                />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                className="bg-white/90 hover:bg-white text-black p-1 sm:p-1.5 rounded-full transition-colors"
                aria-label="Download style"
              >
                <Image
                  src={Download}
                  alt="Download"
                  width={14}
                  height={14}
                  className="opacity-80 sm:w-4 sm:h-4"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Title */}
        <p className="mt-1.5 sm:mt-2 text-white text-[10px] sm:text-xs line-clamp-2 font-medium">
          {description}
        </p>

        {/* Price */}
        {priceLabel && (
          <p className="mt-1 text-white text-[11px] sm:text-sm font-bold">
            {priceLabel}
          </p>
        )}

        {/* Why this matches — caption line, so it has room on mobile instead
            of overlapping the score badge on the image */}
        {matchReasons[0] && (
          <p className="mt-1 flex items-center gap-1 text-burgundy-300 text-[9px] sm:text-[10px] font-semibold truncate">
            <span className="w-1 h-1 rounded-full bg-burgundy-400 flex-shrink-0" />
            <span className="truncate">{matchReasons[0]}</span>
          </p>
        )}

        {/* Storefront row — who's selling + where (links to their shop) */}
        <div className="mt-1.5 sm:mt-2 flex items-center gap-1.5 sm:gap-2">
          <span onClick={goToSeller} className="flex-shrink-0">
            <Avatar
              src={ownerAvatar}
              seed={ownerAvatarSeed || ownerUsername}
              name={sellerLabel}
              size={20}
            />
          </span>
          <button
            type="button"
            onClick={goToSeller}
            className="text-white/70 text-[10px] sm:text-xs font-medium truncate hover:text-white hover:underline"
          >
            {sellerLabel}
          </button>
          {location && (
            <span className="text-white/40 text-[9px] sm:text-[10px] truncate flex-shrink-0">
              · {location}
            </span>
          )}
        </div>
      </Link>
    </div>
  );
};

export default StyleCard;
