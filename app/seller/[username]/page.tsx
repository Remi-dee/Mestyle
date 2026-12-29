"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import NavBar from "../../components/landingPage/NavBar/NavBar";
import StyleCard from "../../components/styleComp/styleCard";
import Avatar from "@/app/components/ui/Avatar";
import { useGetSellerQuery } from "../../redux/features/styleContent/styleApi";

const FALLBACK = "/images/medium-shot-woman-with-yellow-suit-2.png";

const sellerTypeLabel = (t?: string) =>
  t === "tailor"
    ? "Custom tailor"
    : t === "personal"
      ? "Personal seller"
      : t === "ready-to-wear"
        ? "Ready-to-wear"
        : "Seller";

export default function SellerPage() {
  const router = useRouter();
  const { username } = useParams();
  const { data, isLoading, error } = useGetSellerQuery(username as string);
  const [isFollowing, setIsFollowing] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-grayDark font-lexend">
        <NavBar />
        <div className="flex items-center justify-center py-32">
          <div className="w-10 h-10 border-4 border-burgundy-600 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (error || !data?.seller) {
    return (
      <div className="min-h-screen bg-grayDark font-lexend">
        <NavBar />
        <div className="text-center py-24 px-4">
          <h3 className="text-white text-lg font-semibold mb-2">
            Storefront not found
          </h3>
          <button
            onClick={() => router.push("/explore")}
            className="mt-3 px-5 py-2.5 bg-burgundy-600 hover:bg-burgundy-700 text-white rounded-full text-sm"
          >
            Back to Explore
          </button>
        </div>
      </div>
    );
  }

  const { seller, items = [] } = data;

  return (
    <div className="min-h-screen bg-grayDark font-lexend">
      <NavBar />
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Storefront header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 pb-6 border-b border-white/10">
          <Avatar
            seed={seller.avatarSeed || seller.username}
            name={seller.businessName || seller.username}
            size={80}
            className="flex-shrink-0"
          />
          <div className="flex-grow min-w-0">
            <h1 className="text-2xl font-bold text-white">
              {seller.businessName || seller.username}
            </h1>
            <p className="text-white/50 text-sm mt-0.5">
              {[sellerTypeLabel(seller.sellerType), seller.location]
                .filter(Boolean)
                .join(" · ")}
            </p>
            {seller.bio && (
              <p className="text-white/70 text-sm mt-2 max-w-xl">{seller.bio}</p>
            )}
          </div>
          <button
            onClick={() => setIsFollowing(!isFollowing)}
            className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
              isFollowing
                ? "bg-white/10 text-white hover:bg-white/20"
                : "bg-burgundy-600 text-white hover:bg-burgundy-700"
            }`}
          >
            {isFollowing ? "Following" : "Follow"}
          </button>
        </div>

        {/* Products */}
        <p className="text-white/60 text-sm mt-6 mb-4">
          {items.length} {items.length === 1 ? "piece" : "pieces"}
        </p>

        {items.length === 0 ? (
          <p className="text-white/50 text-sm py-12 text-center">
            No pieces yet — check back soon.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4 lg:gap-6 auto-rows-max">
            {items.map((item: any) => (
              <StyleCard
                key={item._id}
                id={item._id}
                description={item.title || item.description}
                image={
                  !item.coverImage || item.coverImage.includes("example")
                    ? FALLBACK
                    : item.coverImage
                }
                ownerAvatar={seller.profileImage}
                ownerName={seller.username}
                ownerAvatarSeed={seller.avatarSeed}
                businessName={seller.businessName}
                sellerType={seller.sellerType}
                location={seller.location}
                price={item.price}
                currency={item.currency}
                fulfilment={item.fulfilment}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
