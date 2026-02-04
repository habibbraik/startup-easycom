// SidebarWrapper.tsx
'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import LeftBar from '@/components/leftBar/LeftBar';

export default function SidebarWrapper() {
  const pathname = usePathname();

  // Determine if the current page is an editor page.
  // Adjust the conditions to match your route patterns.
  const isEditorPage = pathname.includes('/home/funnels/')  

  // If it's an editor page, render nothing
  if (isEditorPage) return null;

  // Otherwise, render the LeftBar
  return <LeftBar />;
}
