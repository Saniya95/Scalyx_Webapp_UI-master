"use client";
import LikedProductsDialog from '@/customers/components/database/LikedProductsDialog';
import { useState } from 'react';

export default function CustomersLikedProductsBridge() {
  const [open, setOpen] = useState(true);
  return (
    <div>
      {/* Bridge page that just opens the dialog; users can navigate back */}
      <LikedProductsDialog open={open} onClose={() => history.back()} />
    </div>
  );
}
