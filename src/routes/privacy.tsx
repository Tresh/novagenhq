import { createFileRoute } from "@tanstack/react-router";

import { PrivacyPage } from "@/components/site/privacy";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Nova Gen" },
      {
        name: "description",
        content:
          "How Nova Gen collects, uses, protects, and handles personal information across our community.",
      },
      { property: "og:title", content: "Privacy Policy | Nova Gen" },
      {
        property: "og:description",
        content:
          "Read the Nova Gen Privacy Policy covering membership forms, community spaces, partnerships, and your privacy rights.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});
