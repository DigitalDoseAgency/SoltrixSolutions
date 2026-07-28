"use server";

import * as cmsActions from "./cms";

export async function getCMSDataAction(...args) {
  return cmsActions.getCMSDataAction(...args);
}

export async function getHomePageCMSAction(...args) {
  return cmsActions.getHomePageCMSAction(...args);
}

export async function getAboutPageCMSAction(...args) {
  return cmsActions.getAboutPageCMSAction(...args);
}

export async function getServicesPageCMSAction(...args) {
  return cmsActions.getServicesPageCMSAction(...args);
}

export async function getSolutionsPageCMSAction(...args) {
  return cmsActions.getSolutionsPageCMSAction(...args);
}

export async function getIndustriesPageCMSAction(...args) {
  return cmsActions.getIndustriesPageCMSAction(...args);
}

export async function uploadCMSImageAction(...args) {
  return cmsActions.uploadCMSImageAction(...args);
}

export async function saveCMSAction(...args) {
  return cmsActions.saveCMSAction(...args);
}
