'use client';

import PageError from '@/components/PageError';

export default function CommissionError({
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
      title="Commissions"
      message="The commission sheet did not load. Please try again in a moment, or reach me on the contact page in the meantime."
    />
  );
}
