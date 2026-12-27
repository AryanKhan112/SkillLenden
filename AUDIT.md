# SkillLenden design audit

| Area | Finding | Implemented change |
| --- | --- | --- |
| First impression | The abstract artwork gave little sense of who would teach. | Four new student portraits, skill pairings, editorial type and scene-specific actions make the exchange concrete. |
| Motion | Continuous movement competed with reading. | Slides pause during interaction. The hero responds to pointer movement, supports swipe and keyboard input, and respects reduced motion. Dashboard autoplay starts off. |
| How it works | Repeated cards made the steps hard to remember. | The scroll sequence follows one travel app from sketch through a partner match, practice and presentation. |
| Navigation and signup | Long lists and competing actions hid the quickest route to the product. | Grouped sidebar, mobile navigation, a guided tour and a sample dashboard available without registration. |
| Dashboard and analytics | Equal-weight panels and unlabeled bars made progress hard to interpret. | Resume a lesson first, compare with last week and inspect individual dates in bar or line view. |
| Learning and discovery | The selected lesson could change as soon as it was marked complete. | Completion holds the lesson open. Users can review notes or choose Next lesson. Course rails hide unnecessary arrows. |
| Community and exchange | A flat feed and isolated counters felt empty. | Project previews, sample discussions, topic filters, post shortcuts, match explanations and participant details. |
| Messaging and tutor | On a phone the tutor covered Send. The conversation search pushed contacts off screen. | Tutor access moved into the toolbar. Search sits above a horizontal contact list. |
| Calendar and sessions | A filtered calendar could hide a newly scheduled session. | Scheduling selects the correct day and month. Local reminders and calendar downloads remain available. |
| Profile, rewards and settings | Repetitive panels blurred identity, progress and preferences. | Portfolio cover, earned badges, clearer ranking and grouped account controls. |

## Checks

Reviewed landing, dashboard and community layouts in browser viewports at 390, 768, 1440 and 1920 CSS pixels. Checked the slide controls, scroll chapters and chart selection visually. Inspected mobile messaging, discovery, matching, profile, lessons, settings, calendar, tutor and analytics. The main workflows were also exercised with isolated DOM integration tests.

Physical phone, cross-browser, assistive technology and camera permission testing remain outstanding. The public demo keeps changes in each visitor’s browser. The tutor, peer replies and practice rooms are simulations. See README.md for deployment and integration details.
