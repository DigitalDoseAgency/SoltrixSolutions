import { redirect } from "next/navigation";
import { getSolutionsPageCMSAction } from "@/actions/cms";

export const dynamic = "force-dynamic";

export default async function SolutionsPage() {
  let targetSlug = "it-workflows";
  try {
    const cmsRes = await getSolutionsPageCMSAction();
    if (cmsRes?.success && cmsRes?.data) {
      const slugs = Object.keys(cmsRes.data);
      if (slugs.length > 0) {
        targetSlug = slugs[0];
      }
    }
  } catch (err) {
    console.error("Error fetching solutions for main redirect:", err);
  }

  redirect(`/solutions/${targetSlug}`);
  return null;
}
