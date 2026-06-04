import { Suspense } from 'react';
import TrackContent from './TrackContent';

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="container mx-auto p-8">Loading...</div>}>
      <TrackContent />
    </Suspense>
  );
}
