// shouldShowLeftBar.server.ts
import { headers } from "next/headers";

/**
 * Returns true if the current URL indicates that the left sidebar should be shown.
 */
export function shouldShowLeftBar(): boolean {
  const headersList = headers();
  const pathname = headersList.get("x-next-url") || "";
  // For example, if we're in an editor page (contains both "/home/funnels/" and "/editor/"),
  // we want to hide the left bar. Adjust the condition as needed.
  const isEditorPage = pathname.includes("/home/funnels/") && pathname.includes("/editor/");
  return !isEditorPage;
}
