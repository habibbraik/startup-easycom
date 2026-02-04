import React from "react";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query'
import { PrefetchUserAutnomations, PrefetchUserProfile } from '@/react-query/prefetch';
import ProductsAi from "./_components/ProductsAi";


const Products= async () => {
    const query = new QueryClient()
    await PrefetchUserProfile(query)
    await PrefetchUserAutnomations(query)
  return (
        <HydrationBoundary state={dehydrate(query)}>
    <div>
      <ProductsAi />
    </div>
    </HydrationBoundary>
  );
};

export default Products;
