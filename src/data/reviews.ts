/**
 * REVIEWS — real customer reviews only.
 *
 * The rating and count come from the company's Google listing. Update them when
 * the listing changes.
 *
 * To show review cards on the home page, copy REAL reviews from Google into
 * `items`, keeping the customer's own words and name, e.g.
 *   { name: "…", text: "…", rating: 5, date: "December 2026" },
 */
export type Review = { name: string; text: string; rating: 1 | 2 | 3 | 4 | 5; date?: string };

const query = encodeURIComponent("NexLayer Private Limited Eluru");

export const googleRating = {
  score: "5.0",
  count: 47,
  asOf: "December 2026",
  /** Opens the Google Maps listing, where visitors can read and write reviews.
   *  You can replace this with the "Ask for reviews" link from Google Business Profile. */
  url: `https://www.google.com/maps/search/?api=1&query=${query}`,
};

export const reviews: Review[] = [];
