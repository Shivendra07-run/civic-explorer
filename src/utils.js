import { twMerge as twMergeClassnames } from 'tailwind-merge';
import clsx from 'clsx';

// Utility to merge class names with Tailwind's conflict resolution
export function cn(...inputs) {
  return twMergeClassnames(clsx(inputs));
}
