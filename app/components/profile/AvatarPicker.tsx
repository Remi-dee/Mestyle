"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Avatar from "@/app/components/ui/Avatar";
import { useUpdateAvatarSeedMutation } from "@/app/redux/features/user/user.api";

interface AvatarPickerProps {
  isOpen: boolean;
  onClose: () => void;
  /** The seed currently in use (avatarSeed || username || email). */
  currentSeed: string;
  /** Display name, for the fallback face / alt text. */
  name?: string;
}

const COUNT = 8;

function randomSeed(): string {
  return `ms-${Math.random().toString(36).slice(2, 10)}`;
}

function freshCandidates(): string[] {
  return Array.from({ length: COUNT }, randomSeed);
}

export default function AvatarPicker({
  isOpen,
  onClose,
  currentSeed,
  name,
}: AvatarPickerProps): JSX.Element | null {
  // The current seed is always the first option so the user can keep it.
  const [candidates, setCandidates] = useState<string[]>(() => [
    currentSeed,
    ...freshCandidates(),
  ]);
  const [selected, setSelected] = useState<string>(currentSeed);
  const [updateAvatarSeed, { isLoading }] = useUpdateAvatarSeedMutation();
  const [error, setError] = useState<string | null>(null);

  const shuffle = useCallback(() => {
    // Keep whatever is selected pinned first, refresh the rest.
    setCandidates([selected, ...freshCandidates()]);
  }, [selected]);

  const save = useCallback(async () => {
    setError(null);
    try {
      await updateAvatarSeed({ avatarSeed: selected }).unwrap();
      onClose();
    } catch {
      setError("Couldn't save your avatar. Please try again.");
    }
  }, [selected, updateAvatarSeed, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[400] flex items-center justify-center bg-black/70 p-4 font-lexend"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="w-full max-w-md rounded-2xl border border-white/10 bg-grayDark p-6"
          initial={{ scale: 0.95, y: 10 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 10 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mb-1 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Choose your avatar</h2>
            <button
              onClick={onClose}
              aria-label="Close"
              className="rounded-full p-1 text-white/60 hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>
          <p className="mb-5 text-sm text-white/60">
            Pick an anonymous face. It&apos;s yours across Mestyle — no photos, by design.
          </p>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {candidates.map((seed) => {
              const isActive = seed === selected;
              return (
                <button
                  key={seed}
                  onClick={() => setSelected(seed)}
                  aria-label="Select this avatar"
                  aria-pressed={isActive}
                  className={`grid place-items-center rounded-xl p-1 transition-all ${
                    isActive
                      ? "ring-2 ring-burgundy-500 bg-white/5"
                      : "ring-1 ring-white/10 hover:ring-white/30"
                  }`}
                >
                  <Avatar seed={seed} name={name} size={56} />
                </button>
              );
            })}
          </div>

          {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              onClick={shuffle}
              disabled={isLoading}
              className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 transition-colors hover:bg-white/10 disabled:opacity-50"
            >
              ↻ Shuffle
            </button>
            <div className="flex gap-2">
              <button
                onClick={onClose}
                disabled={isLoading}
                className="rounded-full px-4 py-2 text-sm text-white/60 hover:text-white disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={save}
                disabled={isLoading}
                className="rounded-full bg-burgundy-600 px-5 py-2 text-sm text-white transition-colors hover:bg-burgundy-700 disabled:opacity-60"
              >
                {isLoading ? "Saving…" : "Save"}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
