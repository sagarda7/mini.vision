import "server-only";
import { fallbackActivities, type Activity } from "@/content/activities";
import type { Lang } from "@/content";

type GraphPost = {
  id: string;
  message?: string;
  created_time: string;
  full_picture?: string;
  permalink_url?: string;
};

export type ActivitiesResult = { source: "facebook" | "fallback"; items: Activity[] };

/**
 * Loads recent posts from the Facebook Graph API.
 * Facebook does not allow reading a personal profile's posts publicly, so this
 * needs a Facebook Page ID and a long-lived Page access token in the environment.
 * Results are cached and refreshed every 30 minutes.
 */
export async function getActivities(lang: Lang, limit = 6): Promise<ActivitiesResult> {
  const pageId = process.env.FACEBOOK_PAGE_ID;
  const token = process.env.FACEBOOK_ACCESS_TOKEN;

  if (!pageId || !token) {
    return { source: "fallback", items: fallbackActivities(lang).slice(0, limit) };
  }

  try {
    const url = new URL(`https://graph.facebook.com/v21.0/${pageId}/posts`);
    url.searchParams.set("fields", "id,message,created_time,full_picture,permalink_url");
    url.searchParams.set("limit", String(limit * 2));
    url.searchParams.set("access_token", token);

    const res = await fetch(url, { next: { revalidate: 1800 } });
    if (!res.ok) throw new Error(`Graph API ${res.status}`);
    const json = (await res.json()) as { data?: GraphPost[] };

    const items: Activity[] = (json.data ?? [])
      .filter((p) => p.message)
      .slice(0, limit)
      .map((p) => ({
        id: p.id,
        message: p.message!,
        date: p.created_time,
        image: p.full_picture,
        url: p.permalink_url ?? `https://www.facebook.com/${p.id}`,
      }));

    if (items.length === 0) throw new Error("No posts returned");
    return { source: "facebook", items };
  } catch (err) {
    console.error("[facebook] falling back to local activities:", err);
    return { source: "fallback", items: fallbackActivities(lang).slice(0, limit) };
  }
}
