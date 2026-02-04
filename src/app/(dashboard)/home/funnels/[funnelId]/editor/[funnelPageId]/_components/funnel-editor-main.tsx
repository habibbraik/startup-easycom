"use client"
import EditorProvider from "@/providers/editor/editor-provider"
import FunnelEditorNavigation from "./funnel-editor-navigation"
import FunnelEditorSidebar from "./funnel-editor-sidebar"
import FunnelEditor from "./funnel-editor"
import { FunnelPage } from "@prisma/client"

interface FunnelEditorMainProps {
  funnelPageDetails: FunnelPage
  funnelId: string
  funnelPageId: string
}


const FunnelEditorMain = ({funnelPageDetails,funnelId,funnelPageId}:FunnelEditorMainProps) => {
  return (
    <div className="fixed  top-0 bottom-0 left-0 right-0 z-[20] bg-background overflow-hidden">
      <EditorProvider
        funnelId={funnelId}
        pageDetails={funnelPageDetails}
      >
        <FunnelEditorNavigation
          funnelId={funnelId}
          funnelPageDetails={funnelPageDetails}
        />
        <div className="h-full flex justify-center">
          <FunnelEditor funnelPageId={funnelPageId} />
        </div>

        <FunnelEditorSidebar />
      </EditorProvider>
    </div>
  )
}

export default FunnelEditorMain