# January 2027 GitHub plan audit

Source of truth: the user's approved `Bloom — Hot Girl Project 2027 Финальный план на январь` attachment. Checked on 2027-01-02 against the private `irenically/hot-girl-project` repository and Project 1. This file records coverage, not private outcomes.

| Approved plan section | Existing GitHub issues | Coverage |
| --- | --- | --- |
| Nutrition: baseline, calorie/protein estimate, meals and desserts, preparation, trial, review | #2–7, #30–31 | Covered. #3 holds the private baseline action; #4 includes 5/7/7 meals and desserts; #5–7 cover preparation and trial. |
| Fitness: membership, trainer, own program, weekly sessions, review | #8–11, #30–31 | Covered. The already chosen gym is context, not a new task. Purchases and bookings are not marked completed. |
| Face consultation and care | #12–14, #17, #30–31 | Covered, conditional on consultation. No new system of products is bought in advance. |
| Face hair removal | #15–16, #30 | Covered, with treatment conditional on professional advice. |
| Hairdresser and manageable hairstyle | #18–21, #31 | Covered. Existing candidate and referral are in #19. |
| Body care, manicure and pedicure | #22–25, #30–31 | Covered. Existing manicure continues; pedicure is only evaluated. |
| Wardrobe and underwear | #26–29, #31 | Covered. January clothing refresh budget remains €0. |
| Makeup inventory | #32 | Covered independently from underwear, in Face & Makeup with Low priority. No purchase or technique learning is planned. |
| 13 recurring habits and measures | #30 plus Bloom trackers | All 13 are enumerated in #30. Actual logs belong in Bloom; setup of the individual trackers is still outstanding. |
| Deferred directions and month-end review | #31 | Covered as review decisions, not January execution tasks. |

The 30 existing issues #2–31 were updated in place. One new issue #32 was created after splitting the combined underwear/makeup task #29 into two independently completable plan sections. There are six parent goals (#2, #8, #12, #18, #22, #26), 22 linked native sub-issues, and three standalone issues (#30–32). All 31 are in the private Project with Category, Priority, native Type, and relevant January start/due dates. The UI read-back confirmed every parent-child link. No duplicate issue remains. Issue #1 was already deleted before this audit (GitHub returned 410).

The issue bodies state concrete completion criteria and keep factual measurements, photos, medical details, visit outcomes, and spending in Bloom. Project dates for external visits are planning windows, not confirmed bookings. Estimated cost is left blank because the approved plan has no estimates. All statuses remain Todo/Backlog until the user actually reports progress.

## Remaining verification

- Native issue types Goal, Task, Research, Purchase, and Review were assigned to all 31 issues. The Roadmap view was renamed from `View 4`, its empty `type:Goal` filter was removed, and its date range uses the existing Start date and Due date fields. The view showed all 30 original issues after saving; #32 was auto-added subsequently. `Next 30 days` and workflow rules still need a final review.
- A secure server-side GitHub integration is needed to show private live issues inside Bloom and to update them from Bloom. The deployed static frontend currently opens GitHub directly.
- Bloom still needs the individual recurring trackers from #30. The current generic habit and metric screens can store records but have not been seeded or verified against all 13 items.
