"use strict";
/**
 * AI credit units and the low-balance alert default — shared because the SERVER decides when to
 * email and the WEBAPP decides when to show the nav-bar banner, and the two must agree on both
 * the threshold and the figure they quote.
 *
 * Kept here, in a leaf package, rather than duplicated as a literal on each side: a drifting copy
 * would show a banner at one balance and send an email at another, which is invisible until a
 * customer reports it.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.format_ai_credits_as_usd = exports.AI_CREDIT_ALERT_CHECK_INTERVAL_MINUTES = exports.MAX_AI_CREDIT_ALERT_RECIPIENTS = exports.DEFAULT_AI_CREDIT_ALERT_THRESHOLD = exports.AI_CREDITS_PER_USD = void 0;
/** $1 = 1,000,000 credits. The inverse of TELLESCOPE_COST_PER_1000_CREDITS ($0.001/1000). */
exports.AI_CREDITS_PER_USD = 1000000;
/**
 * The alert threshold an organization that has not set one gets: 10,000,000 credits = $10.
 *
 * A DEFAULT, not a migration. Nothing is written to any existing organization; both sides resolve
 * it at read time, so organizations created before and after the feature behave identically until
 * an admin sets a threshold.
 */
exports.DEFAULT_AI_CREDIT_ALERT_THRESHOLD = 10 * exports.AI_CREDITS_PER_USD;
/**
 * The most addresses an organization's alert can go to.
 *
 * Every alert is one email per address, sent from Tellescope's own notifications address to
 * addresses an organization admin typed in and nobody verified, at no cost to the organization.
 * Without a ceiling that is a way to mail any number of third parties under Tellescope's name,
 * out of the send budget patient messages share. Enforced twice on the server — when the list is
 * saved and again when an alert is sent — and quoted by the settings page.
 */
exports.MAX_AI_CREDIT_ALERT_RECIPIENTS = 10;
/**
 * How often the server checks balances against the threshold, in minutes.
 *
 * Shared for the same reason as the default above: the SERVER schedules the check with it and the
 * WEBAPP's settings page tells the customer how soon an alert follows a low balance. An email is
 * sent at the first check that sees the balance at or under the threshold, so it can trail the
 * balance by up to this long. The nav-bar banner does not wait for it; it reads the balance itself.
 */
exports.AI_CREDIT_ALERT_CHECK_INTERVAL_MINUTES = 15;
/** Credits → `$8.40`. One formatter for the banner and the email, so they can never quote
 *  different figures for the same balance (`toFixed` and `toLocaleString` disagree above $1,000). */
const format_ai_credits_as_usd = (credits) => (`$${(Math.max(0, credits || 0) / exports.AI_CREDITS_PER_USD).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
})}`);
exports.format_ai_credits_as_usd = format_ai_credits_as_usd;
//# sourceMappingURL=ai_credits.js.map