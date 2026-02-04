import BlurPage from '@/components/global/blur-page'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { getFunnel } from '@/actions/funnels'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import React from 'react'
import FunnelSettings from './_components/funnel-settings'
import FunnelSteps from './_components/funnel-steps'

type Props = {
  params: { funnelId: string }
}

const FunnelPage = async (props: Props) => {

  const { funnelId } = props.params;

  const funnelPages = await getFunnel(funnelId);
  if (!funnelPages) {
    return redirect(`/home/funnels`);
  }

  console.log(funnelPages, "pages2");

  return (
    <BlurPage>
      <Link
        href={`/home/funnels`}
        className="flex justify-between gap-4 mb-4 text-muted-foreground"
      >
        Back
      </Link>
      <h1 className="text-3xl mb-8">{funnelPages.name}</h1>
      <Tabs defaultValue="steps" className="w-full">
        <TabsList className="grid grid-cols-2 w-[50%] bg-transparent">
          <TabsTrigger value="steps">Steps</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="steps">
          <FunnelSteps
            funnel={funnelPages}
            pages={funnelPages.FunnelPages}
            funnelId={funnelId}
          />
        </TabsContent>
        <TabsContent value="settings">
          <FunnelSettings defaultData={funnelPages} />
        </TabsContent>
      </Tabs>
    </BlurPage>
  );
}

export default FunnelPage;
