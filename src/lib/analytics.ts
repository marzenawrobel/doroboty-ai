import posthog from "posthog-js";

const projectKey = import.meta.env.VITE_POSTHOG_KEY?.trim();

if (projectKey) {
  posthog.init(projectKey, {
    api_host: "https://eu.i.posthog.com",
    person_profiles: "never",
    autocapture: {
      dom_event_allowlist: ["click"],
      element_allowlist: ["button", "a"],
      capture_copied_text: false,
      capture_value_css_selector_allowlist: [],
      element_attribute_ignorelist: ["aria-label", "alt", "placeholder", "title", "value"],
      css_selector_ignorelist: [
        ".ph-no-autocapture",
        "[data-ph-no-autocapture]",
        ".ph-private",
        "[data-ph-private]",
        ".ph-no-capture",
        "[data-ph-no-capture]",
      ],
    },
    capture_pageview: false,
    capture_pageleave: false,
    disable_session_recording: false,
    session_recording: {
      maskAllInputs: true,
      maskTextSelector: "*",
      blockSelector: ".ph-private",
    },
    cookieless_mode: "always",
    before_send: (event) => {
      if (!event) return null;

      // Ingestion requires these fields. Preserve them while stripping other
      // properties that may contain user-entered data.
      const requiredProperties = {
        ...(typeof event.properties?.token === "string" ? { token: event.properties.token } : {}),
        ...(typeof event.properties?.distinct_id === "string"
          ? { distinct_id: event.properties.distinct_id }
          : {}),
      };

      if (event.event === "public_page_view") {
        const pageName = event.properties?.page_name;
        if (typeof pageName !== "string") return null;
        event.properties = { ...requiredProperties, page_name: pageName };
        return event;
      }

      if (event.event === "home_all_jobs_clicked") {
        event.properties = { ...requiredProperties, page_name: "home" };
        return event;
      }

      if (event.event !== "$autocapture" || event.properties?.$event_type !== "click") return null;
      const path = window.location.hash.slice(1).split(/[?#]/, 1)[0] || "/";
      const pageName = publicPageName(path);
      if (!pageName) return null;

      const action = event.properties?.action;
      event.properties = {
        ...requiredProperties,
        page_name: pageName,
        interaction_type: "click",
        ...(action === "home_browse_jobs" || action === "home_all_jobs" ? { action } : {}),
      };
      return event;
    },
  });
}

const publicPageName = (pathname: string): string | null => {
  if (pathname === "/") return "home";
  if (pathname === "/oferty") return "job_list";
  if (pathname.startsWith("/oferty/") && pathname.split("/").length === 3) return "job_detail";
  if (pathname.startsWith("/firmy/") && pathname.split("/").length === 3) return "company_detail";
  if (pathname === "/metodologia") return "methodology";
  if (pathname === "/polityka-prywatnosci") return "privacy";
  return null;
};

export function capturePublicPageView(pathname: string) {
  const pageName = publicPageName(pathname);
  if (projectKey && pageName) {
    posthog.capture("public_page_view", { page_name: pageName });
  }
}

export function captureHomeAllJobsClick() {
  if (!projectKey) return;
  posthog.capture(
    "home_all_jobs_clicked",
    { page_name: "home" },
    { send_instantly: true },
  );
}
