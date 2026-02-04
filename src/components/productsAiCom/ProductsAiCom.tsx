'use client';
import React, { useMemo } from 'react';
import HeaderProductsAi from './headerProductsAi/HeaderProductsAi';
import SingleProductAiCard from './singleProductAiCard/SingleProductAiCard';
import styles from './productsAiCom.module.css';
import { useQueryProducts } from '@/hooks/user-queries';
import { useMutationDataState } from '@/hooks/use-mutation-data';
import CreateProduct from '../global/create-product';

type Props = {};

const ProductsAiCom: React.FC<Props> = (props) => {
  const { data, isLoading } = useQueryProducts();
  const { latestVariable } = useMutationDataState(['create-product']);

  const optimisticUiData = useMemo(() => {
    // Base list from server
    const serverList = data?.data || [];

    // If there's a new created item, merge without duplicates
    if (latestVariable?.variables) {
      const newItem = latestVariable.variables;
      const exists = serverList.some(item => item.id === newItem.id);
      return { data: exists ? serverList : [newItem, ...serverList] };
    }

    return { data: serverList };
  }, [latestVariable, data]);

  if (isLoading) {
    return (
      <div className="h-[70vh] flex justify-center items-center">
        <p className="text-lg text-gray-400">Loading...</p>
      </div>
    );
  }

  if (data?.status !== 200 || optimisticUiData.data.length === 0) {
    return (
      <div className="h-[70vh] flex justify-center items-center flex-col gap-y-3">
        <h3 className="text-lg text-gray-400">No Products</h3>
        <CreateProduct />
      </div>
    );
  }

  return (
    <div className={styles.productsAiCom}>
      <HeaderProductsAi />
      <div className={styles.productsAiComAllCards}>
        {optimisticUiData.data.map((product) => (
          <SingleProductAiCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductsAiCom;
