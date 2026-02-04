import FunnelEditor from '@/app/(dashboard)/home/funnels/[funnelId]/editor/[funnelPageId]/_components/funnel-editor'
import { getDomainContent } from '@/actions/funnels'
import EditorProvider from '@/providers/editor/editor-provider'
import { notFound, redirect } from 'next/navigation'
import React from 'react'
import page from '@/app/(dashboard)/home/addAutomation/page'
import { currentUser } from '@/lib/auth'

export default async function Page({ params }: { params: Promise<{ domain: string; path: string }> }) {

  const resolvedParams = await params;

  if (resolvedParams.path.endsWith('.svg') || resolvedParams.path.includes('.')) {
    return notFound();
  }

  const domainData = await getDomainContent(resolvedParams.domain.slice(0, -1));

  const pageData = domainData?.FunnelPages.find(
    (page) => page.pathName === resolvedParams.path
  );
console.log(params)

  if (!pageData || !domainData) return notFound()

  return (
    <EditorProvider
      pageDetails={pageData}
      funnelId={domainData.id}
    >
      <FunnelEditor
        funnelPageId={pageData.id}
        liveMode={true}

      />
    </EditorProvider>
  )
}
