# TrekOffice sales presentation

Standalone HTML sales presentation for Khumbu Trek. Open `index.html` in your browser. No application install, database access, or build is required.

## Controls

Use navigation buttons or arrow keys to change slides. N toggles presenter notes. Read all displays the full story. More context expands explanations. Browser print includes all slides.

## Add your screenshots

All 11 screenshots are shown directly on the relevant slides, including both billing captures. Click any screenshot to enlarge it. If a file is missing, a labeled placeholder appears. Save your PNG images in `screenshots/` using the filenames below, then reload the presentation. Matching images replace placeholders automatically. Main screenshots can be clicked to enlarge; Escape closes them. This is a folder-based workflow, not an upload to a server.

| Filename | Image to add |
| --- | --- |
| `03-mailroom.png` | Client inquiry in Mailroom |
| `04-tour-template.png` | Tour template or itinerary editor |
| `05-client-portal.png` | Client portal with sample documents |
| `06-create-trip.png` | Trip dates, team, assignee, task template |
| `07-trip-list.png` | Trip list with internal assignees |
| `08-task-detail.png` | Task due date, notes, and audio controls |
| `09-communication.png` | Trip correspondence |
| `10-feedback.png` | Client feedback form or saved guide review |
| `10-invoice.png` | Invoice creation screen |
| `10-invoice-tax.png` | Invoice tax breakdown and totals |
| `11-completed-trip.png` | Completed trip history |

Use fictional demo records for public screenshots and crop out browser tabs, private contact details, document numbers, and access links. Screenshot filenames are stable identifiers, not slide numbers.

## Content

12 slides follow the inquiry, proposal, client information, trip setup, staff oversight, tasks, correspondence, feedback, billing, and trip history. Billing and client feedback each have a brief slide. The story and diagrams are fictional examples, not application dashboards or customer testimonials.

Responsibility belongs to the trip assignee; the deck does not claim individual task assignment. Incoming trip Communication is distinct from outgoing email. Internal task notes and recordings are not part of the client trip email. Invoice tax is applied at invoice level after discount. Finalizing and emailing are separate actions, and payments require a finalized invoice. Verify tour-template effects on linked trips before live editing.

## Files and publishing

Edit slide content and presenter notes in `slides.js`, appearance in `styles.css`, and the page shell in `index.html`. All assets are local and URLs are relative, suitable for a standalone GitHub Pages repository. Publish this folder as its own static site using your chosen GitHub Pages configuration. It has not been published automatically.
