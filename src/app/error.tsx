'use client';

import PageError from '@/components/PageError';

export default function RootError({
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
      title="Something went wrong"
      message="This page did not load. Please try again in a moment."
    />
  );
}
