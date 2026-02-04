'use client'

import React, { useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import { onOAuth } from '@/actions/integrations'
import { onUserInfo } from '@/actions/user'
import styles from './addStoreAi.module.css'

export type IntegrationStrategy = 'INSTAGRAM' | 'FACEBOOK'

export interface IntegrationCardProps {
  title: string
  description?: string
  icon?: React.ReactNode
  strategy: IntegrationStrategy
}

const IntegrationCardComponent = ({ strategy, title }: IntegrationCardProps) => {
  // Fetch user integrations
  const { data, isLoading } = useQuery({
    queryKey: ['user-profile'],
    queryFn: onUserInfo,
  })

  const integrated = data?.data?.integrations.find(
    (integration) => integration.name === strategy
  )

  // Memoize OAuth handler
  const handleOAuth = useCallback(() => onOAuth(strategy), [strategy])

  return (
    <div className={styles.socialMediaConnectionAccount}>
      <h3>Connect with {title}</h3>
      <Button
        type="button"
        onClick={handleOAuth}
        disabled={ integrated?.name === strategy}
      >
        {isLoading ? 'Loading…' : integrated ? 'Connected' : 'Connect'}
      </Button>
    </div>
  )
}

export const IntegrationCard = React.memo(IntegrationCardComponent)
export default IntegrationCard