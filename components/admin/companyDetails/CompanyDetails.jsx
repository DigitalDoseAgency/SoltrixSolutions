"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Building2, Share2, MapPin } from "lucide-react";

export default function CompanyDetailsCMS({
  supportEmail,
  setSupportEmail,
  phoneNumber,
  setPhoneNumber,
  address1,
  setAddress1,
  address2,
  setAddress2,
  linkedinUrl,
  setLinkedinUrl,
  twitterUrl,
  setTwitterUrl,
  facebookUrl,
  setFacebookUrl,
  instagramUrl,
  setInstagramUrl,
  youtubeUrl,
  setYoutubeUrl,
}) {
  return (
    <div className="space-y-6">
      {/* Basic Contact Info & Addresses */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-bold text-zinc-900 dark:text-white leading-none flex items-center gap-2">
            <Building2 className="h-5 w-5 text-orange-500" />
            <span>Company Contact Info & Addresses</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5 w-full">
              <label
                htmlFor="supportEmail"
                className="font-medium  text-zinc-700 dark:text-zinc-300"
              >
                Support / Contact Email
              </label>
              <Input
                id="supportEmail"
                type="email"
                value={supportEmail}
                onChange={(e) => setSupportEmail(e.target.value)}
                placeholder="e.g. info@soltrix.net"
              />
            </div>

            <div className="flex flex-col gap-1.5 w-full">
              <label
                htmlFor="phoneNumber"
                className="font-medium  text-zinc-700 dark:text-zinc-300"
              >
                Phone Number
              </label>
              <Input
                id="phoneNumber"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="e.g. +1 (774) 293-1293"
              />
            </div>
          </div>

          {/* Address Line 1 & Address Line 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5 w-full">
              <label
                htmlFor="address1"
                className="font-medium  text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5"
              >
                <MapPin className="h-3.5 w-3.5 text-orange-500" />
                <span>Address Line 1 (Primary Location)</span>
              </label>
              <Input
                id="address1"
                value={address1}
                onChange={(e) => setAddress1(e.target.value)}
                placeholder="e.g. 100 Enterprise Way, Suite 400, Boston, MA"
              />
            </div>

            <div className="flex flex-col gap-1.5 w-full">
              <label
                htmlFor="address2"
                className="font-medium  text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5"
              >
                <MapPin className="h-3.5 w-3.5 text-amber-500" />
                <span>Address Line 2 (Secondary Location / Suite)</span>
              </label>
              <Input
                id="address2"
                value={address2}
                onChange={(e) => setAddress2(e.target.value)}
                placeholder="e.g. Level 12, Innovation Tower, London, UK"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Social Media Links */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-bold text-zinc-900 dark:text-white leading-none flex items-center gap-2">
            <Share2 className="h-5 w-5 text-orange-500" />
            <span>Social Media Handles & Links</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5 w-full">
              <label
                htmlFor="linkedinUrl"
                className="font-medium  text-zinc-700 dark:text-zinc-300"
              >
                LinkedIn Profile URL
              </label>
              <Input
                id="linkedinUrl"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="https://linkedin.com/company/soltrix"
              />
            </div>

            <div className="flex flex-col gap-1.5 w-full">
              <label
                htmlFor="twitterUrl"
                className="font-medium  text-zinc-700 dark:text-zinc-300"
              >
                Twitter / X Profile URL
              </label>
              <Input
                id="twitterUrl"
                value={twitterUrl}
                onChange={(e) => setTwitterUrl(e.target.value)}
                placeholder="https://x.com/soltrix"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5 w-full">
              <label
                htmlFor="facebookUrl"
                className="font-medium  text-zinc-700 dark:text-zinc-300"
              >
                Facebook Page URL
              </label>
              <Input
                id="facebookUrl"
                value={facebookUrl}
                onChange={(e) => setFacebookUrl(e.target.value)}
                placeholder="https://facebook.com/soltrix"
              />
            </div>

            <div className="flex flex-col gap-1.5 w-full">
              <label
                htmlFor="instagramUrl"
                className="font-medium  text-zinc-700 dark:text-zinc-300"
              >
                Instagram Profile URL
              </label>
              <Input
                id="instagramUrl"
                value={instagramUrl}
                onChange={(e) => setInstagramUrl(e.target.value)}
                placeholder="https://instagram.com/soltrix"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 w-full">
            <label
              htmlFor="youtubeUrl"
              className="font-medium  text-zinc-700 dark:text-zinc-300"
            >
              YouTube Channel URL
            </label>
            <Input
              id="youtubeUrl"
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              placeholder="https://youtube.com/@soltrix"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
