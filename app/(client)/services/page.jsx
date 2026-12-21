import { redirect } from "next/navigation";
import { getServicesPageCMSAction } from "@/actions/cms";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  let targetSlug = "consulting-strategy";
  try {
    const cmsRes = await getServicesPageCMSAction();
    if (cmsRes?.success && cmsRes?.data) {
      const slugs = Object.keys(cmsRes.data);
      if (slugs.length > 0) {
        targetSlug = slugs[0];
      }
    }
  } catch (err) {
    console.error("Error fetching services for main redirect:", err);
  }

  redirect(`/services/${targetSlug}`);
  return null;
}
