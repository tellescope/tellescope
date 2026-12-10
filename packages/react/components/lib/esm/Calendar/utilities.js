import { sorted_records } from "@tellescope/utilities";
export const event_is_upcoming = (e) => (e.startTimeInMS > (Date.now() - 1000 * 60 * 60 * 12) // 12 hours of leeway by default
);
export const upcoming_events_sorted = (es) => (sorted_records(es.filter(event_is_upcoming), { key: 'startTimeInMS' }));
//# sourceMappingURL=utilities.js.map