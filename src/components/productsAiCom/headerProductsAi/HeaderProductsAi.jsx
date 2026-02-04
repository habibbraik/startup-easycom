"use client";
import React, { useMemo } from 'react'
import { Button } from '@/components/ui/button'
import Link from "next/link";
import styles from "./headerProductsAi.module.css";
import { useCreateAutomation } from '@/hooks/use-automations'
import { v4 } from 'uuid'

const HeaderProductsAi = () => {
    const mutationId = useMemo(() => v4(), [])

    console.log(mutationId)
    const { isPending, mutate } = useCreateAutomation(mutationId)
  return (
    <div className={styles.headerProductsAi}>
      <h1>Products AI</h1>
      <div className={styles.searchHeaderProductsAi}>
       
        <input
          type="text"
          placeholder="Search"
          className={`${styles.searchProductAi} ${styles.searchInput}`}
        />
        <Link href="/home/productsAi">
          <Button className={styles.addButton}
          disabled={isPending}
            onClick={() =>
              mutate({
                name: 'Untitled',
                id: mutationId,
                createdAt: new Date(),
                keywords: [],
              })
            }
          >Add Product</Button>
        </Link>
      </div>
    </div>
  );
};

export default HeaderProductsAi;
