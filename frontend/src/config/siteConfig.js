/**
 * Centralized public site configuration backed by Vite environment variables.
 */
export const siteConfig = {
  siteName: import.meta.env.VITE_SITE_NAME || "YouWe Group",
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || "918826661445",
  contactPhone: import.meta.env.VITE_CONTACT_PHONE || "+91-8826661445",
  contactPhoneDisplay:
    import.meta.env.VITE_CONTACT_PHONE_DISPLAY || "+91 88266 61445",
  contactEmail:
    import.meta.env.VITE_CONTACT_EMAIL || "youwegroupofficial@gmail.com",
  social: {
    facebook:
      import.meta.env.VITE_FACEBOOK_URL ||
      "https://www.facebook.com/share/1CfsBdGvxq/",
    instagram:
      import.meta.env.VITE_INSTAGRAM_URL ||
      "https://www.instagram.com/youwe_official?hvrq=MXZjMnExaGd6YnV3MA==",
    linkedin:
      import.meta.env.VITE_LINKEDIN_URL ||
      "https://www.linkedin.com/company/youwe-groupofficial/",
    youtube:
      import.meta.env.VITE_YOUTUBE_URL ||
      "https://youtube.com/@youwegroupofficial?si=aEWe9A725r_vCumQ",
    twitter:
      import.meta.env.VITE_TWITTER_URL || "https://x.com/YouWeOfficial",
  },
};
