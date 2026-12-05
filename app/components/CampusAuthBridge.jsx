'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import Script from 'next/script';

export default function CampusAuthBridge() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!window.campusSupabase) {
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
      window.campusRecoveryRequested = new URLSearchParams(window.location.hash.slice(1)).get('type') === 'recovery';

      if (url && key) {
        window.campusSupabase = createClient(url, key);
      }
    }
    setReady(true);
  }, []);

  // The existing interaction script must initialize only after the client exists.
  return ready ? <Script src="/legacy-campus.js" strategy="afterInteractive" /> : null;
}
