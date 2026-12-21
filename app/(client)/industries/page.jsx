import { redirect } from "next/navigation";
import { getIndustriesPageCMSAction } from "@/actions/cms";

export const dynamic = "force-dynamic";

export default async function IndustriesPage() {
  let targetSlug = "financial-services";
  try {
    const cmsRes = await getIndustriesPageCMSAction();
    if (cmsRes?.success && cmsRes?.data) {
      const slugs = Object.keys(cmsRes.data);
      if (slugs.length > 0) {
        targetSlug = slugs[0];
      }
    }
  } catch (err) {
    console.error("Error fetching industries for main redirect:", err);
  }

  redirect(`/industries/${targetSlug}`);
  return null;
}
