'use client';

import PageError from '@/components/PageError';

export default function GalleryError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <PageError
      error={error}
      retry={unstable_retry}
      title="Art Gallery"
      message="The gallery did not load. Please try again in a moment."
    />
  );
}
