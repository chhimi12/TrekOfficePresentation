'use strict';

// All content is local and editorial. Workflow illustrations are not product screenshots.
const node = (label, title, text = '', accent = false) => `<div class="node${accent ? ' accent' : ''}"><small>${label}</small><strong>${title}</strong>${text ? `<p>${text}</p>` : ''}</div>`;
const flow = (...nodes) => `<div class="flow">${nodes.join('<span class="arrow" aria-hidden="true">→</span>')}</div>`;
const caption = (text = 'Workflow illustration · Fictional Khumbu Trek example') => `<p class="diagram-caption">${text}</p>`;
const capture = (file, title) => `<figure class="inline-screen"><div data-capture="${file}" data-enlarge="true"><div class="capture"><div><small>YOUR SCREENSHOT HERE</small><strong>${title}</strong><small>Add screenshots/${file}.png</small></div></div></div><figcaption>${title}</figcaption></figure>`;
const productScreen = (file, title, points, note) => `<div class="product-layout"><figure class="product-shot"><div data-capture="${file}" data-enlarge="true"><div class="capture"><div><small>YOUR SCREENSHOT HERE</small><strong>${title}</strong><small>Add screenshots/${file}.png</small></div></div></div><figcaption>${note}</figcaption></figure><div class="product-points">${points.map(([heading, text]) => `<div><h2>${heading}</h2><p>${text}</p></div>`).join('')}</div></div>`;
const slides = [
  {
    section: 'What TrekOffice gives your agency', title: 'An independent team. A clear view. A lasting memory.',
    intro: 'New inquiries, itinerary changes, allergies, arrival flights. When details live in inboxes, WhatsApp, and memory, every question comes back to you.',
    visual: `<div class="diagram"><div class="cards"><div class="card"><span class="number">01 / TEAM INDEPENDENCE</span><h2>Let your team move work forward.</h2><p>Shared trip information means fewer small questions for you, and more time to find clients and grow the agency.</p></div><div class="card green"><span class="number">02 / OWNER OVERSIGHT</span><h2>See what still needs attention.</h2><p>Review each trip's tasks, due dates, completion records, and saved correspondence to help catch missed details.</p></div><div class="card"><span class="number">03 / AGENCY MEMORY</span><h2>Keep the knowledge when people leave.</h2><p>Look back at who handled a trip, what was completed, and the correspondence and notes saved with the work.</p></div></div>${caption('Three benefits, illustrated through a fictional Khumbu Trek client journey')}</div>`,
    payoff: 'Your team can act. You can keep track. Your agency keeps its history.',
    detail: 'TrekOffice is a shared workspace for trekking agencies in Nepal, before, during, and after each trip. Scattered information means time spent searching, repeated interruptions for the owner, and a risk of missed preparation details. Save incoming emails with the relevant trip, review tasks and responsibility, and keep recorded work available for returning clients and staff handovers. The history depends on information being saved; it does not imply automatic capture of WhatsApp, outgoing messages, or every action.',
    notes: 'Opening pitch, about one minute: Imagine a normal morning at your trekking agency. A new inquiry arrives, a client requests an itinerary change, and another mentions a food allergy. Then your staff asks whether the flight details arrived. Different trips, but every question comes back to you because information is scattered across inboxes, WhatsApp, and memory. TrekOffice gives your team a shared workspace to find trip information and move work forward independently, freeing you to find new clients and grow the agency. You can review who handles each trip, which tasks are complete, and the correspondence saved there, helping catch forgotten arrangements. And the recorded work stays with your agency: months later, or after a staff member leaves, you can still look back at the trip history. An independent team. Clear oversight. A lasting agency memory.'
  },
  {
    section: '01 / First contact', title: 'Maya discovers your Annapurna trek.',
    intro: 'She emails Khumbu Trek about a trip for six people. Capture that first conversation.',
    visual: `<div class="diagram">${flow(node('Discovery', 'Your website', 'Maya sees a trek she likes.'), node('Inquiry', 'A client email', 'Dates, group size, and questions.'), node('Capture', 'Forward to Mailroom', 'Save the inquiry in TrekOffice.', true))}${caption()}${capture('03-mailroom', 'The inquiry in Mailroom')}</div>`,
    payoff: 'Capture the inquiry without copying it into a separate tracking spreadsheet.',
    detail: 'Forward the client’s email to the agency’s receiving address. Once the trip exists, move the saved message from Mailroom to the trip’s Communication view.',
    notes: '60 seconds. Use a prepared inquiry; do not wait for email delivery during the presentation. Explain that the message starts in Mailroom because the trip has not been created yet.'
  },
  {
    section: '02 / The proposal', title: 'A familiar trek. A faster proposal.',
    intro: 'Start with an existing tour template, then handle Maya’s requested adjustment.',
    visual: `<div class="diagram">${flow(node('Reuse', 'Annapurna itinerary', 'Start with the tour you already offer.'), node('Adjust', 'One extra day', 'Maya asks for more acclimatization time.'), node('Present', 'A consistent proposal', 'Share the itinerary in a standard format.', true))}${caption()}${capture('04-tour-template', 'Tour template and proposal')}</div>`,
    payoff: 'Save the effort of rebuilding and formatting the same itinerary for each inquiry.',
    detail: 'Reusable templates reduce repeated preparation. When demonstrating a change, check its effect on the reusable tour and linked trips; do not imply that editing a shared template creates a private client version.',
    notes: '60 seconds. Show a screenshot of the tour template and proposal. Explain one small requested change. Verify the current template synchronization behavior before a live edit; avoid altering a shared production tour.'
  },
  {
    section: '03 / Traveler information', title: 'Let Maya provide the details.',
    intro: 'Collect the information needed for the trip through the client form and portal.',
    visual: `<div class="diagram">${flow(node('Agency', 'Send client form', 'Clients → Add Client → Send Client Form'), node('Client', 'Maya’s portal', 'She submits her details and documents.', true), node('Preparation', 'Information ready', 'Passport, insurance, and traveler information.'))}${caption()}${capture('05-client-portal', 'Client portal with sample documents')}</div>`,
    payoff: 'Reduce document chasing and repeated entry from messages into spreadsheets.',
    detail: 'Use fictional traveler information and sample documents. Show the client perspective briefly so the audience understands who supplies the information.',
    notes: '45 seconds. Use a completed sample portal. Do not type a long form or display an actual passport. Explain that the client supplies the information, rather than the agency retyping it.'
  },
  {
    section: '04 / Trip preparation', title: 'Turn the booking into assigned work.',
    intro: 'Set the dates, choose the team, and give the trip a clear internal owner.',
    visual: `<div class="diagram"><div class="tree">${node('Scheduled trip', 'Maya · Annapurna · 6 travelers', '12–25 October · Khumbu Trek', true)}<div class="stem"></div><div class="branches">${node('On the trek', 'Lead guide + team', 'The people supporting the travelers.')}${node('Inside the agency', 'Nina · Trip assignee', 'Responsible for coordinating the trip.')} </div></div><div class="pills"><span class="pill">Task template → trip checklist</span><span class="pill">Accommodation</span><span class="pill">Transport</span><span class="pill">Documents</span></div>${caption()}${capture('06-create-trip', 'Trip dates, team, assignee, and task template')}</div>`,
    payoff: 'Make responsibility clear and reuse the preparation checklist.',
    detail: 'The trip has one internal assignee, separate from its guide team. A task template creates independent trip tasks; their due dates and completion belong to that trip. Trip details can be emailed to the client; internal task notes are not presented as part of that client email.',
    notes: '60 seconds. Explain the difference between lead guide and internal trip assignee. Show the trip creation screenshot. Mention sending client-facing trip details without implying that internal tasks or recordings are shared in that email.'
  },
  {
    section: '05 / The owner’s perspective', title: 'Now multiply that by several trips.',
    intro: 'Which trip needs attention—and who should you follow up with?',
    visual: `<div class="diagram"><div class="trip-grid"><div class="node"><small>12–25 October</small><strong>Annapurna</strong><div class="staff">Nina<span>Internal trip assignee</span></div><div class="task-line">Confirm rooms <span class="status late">Due tomorrow</span></div><div class="task-line">Check documents <span class="status">Complete</span></div></div><div class="node"><small>15–28 October</small><strong>Everest</strong><div class="staff">Raj<span>Internal trip assignee</span></div><div class="task-line">Arrange permits <span class="status late">Overdue</span></div><div class="task-line">Confirm flights <span class="status">Due Friday</span></div></div><div class="node"><small>20–27 October</small><strong>Langtang</strong><div class="staff">Nina<span>Internal trip assignee</span></div><div class="task-line">Book transport <span class="status">Due Monday</span></div><div class="task-line">Check documents <span class="status">Complete</span></div></div></div>${caption('Assignment overview illustration · Not a TrekOffice dashboard')}<button class="reveal-trigger" aria-expanded="false" aria-controls="followup">Where would you follow up first?</button><div class="reveal-panel" id="followup" hidden><p class="diagram-caption">Start with Raj’s overdue permit task, then Nina’s accommodation deadline. Check the context before requesting an update.</p></div>${capture('07-trip-list', 'Actual trip list showing assignees')}</div>`,
    payoff: 'Use clear trip ownership to direct follow-up to the right person.',
    detail: 'This diagram explains responsibility across trips. It is not a promise of a combined task dashboard or individual task assignment. Use the actual trip list and trip task views to show the supported workflow.',
    notes: '60 seconds. Ask where the owner should follow up first, then reveal the answer. Nina owns two example trips; Raj owns one. Do not claim task counts measure effort or show automatic escalation.'
  },
  {
    section: '06 / Follow-up with context', title: 'Keep the instructions with the task.', live: true,
    intro: 'A due date, completion record, and audio note make the next conversation more useful.',
    visual: `<div class="diagram"><div class="task-card"><small class="label">Annapurna · Trip assignee: Nina</small><h2>Confirm accommodation</h2><div class="task-meta"><div><small class="label">Due</small><span>11 October</span></div><div><small class="label">Completion</small><span>Not complete</span></div><div><small class="label">Context</small><span>Task notes + files</span></div></div><div class="audio-note"><span class="audio-icon" aria-hidden="true">≋</span><div><small>EXAMPLE AUDIO NOTE · TRANSCRIPT</small><p>“Please confirm rooms near the trail departure and note the final arrangement here.”</p></div></div></div>${caption('Task detail illustration · No audio playback or recording in this presentation')}${capture('08-task-detail', 'Task due date, completion, and audio note')}</div>`,
    payoff: 'Leave instructions where the work happens instead of repeating them in separate calls.',
    detail: 'Responsibility is assigned to the trip. Trip tasks track due dates and completion, including who marked them complete. Staff can add text, supported attachments, or a standalone audio recording under a task.',
    notes: '2 minutes including live demo. Open a prepared trip task; point to due date and completion. Show a short pre-recorded sample or record one if practical. Return to the deck. Audio notes are internal; do not imply the client receives them. Task assignee is not a separate field.'
  },
  {
    section: '07 / Correspondence', title: 'The conversation belongs with the trip.', live: true,
    intro: 'When someone needs Maya’s original request, they know where to look.',
    visual: `<div class="diagram">${flow(node('Earlier', 'Mailroom inquiry', 'Move the original saved email into the trip.'), node('Together', 'Trip Communication', 'Read incoming messages associated with this trip.', true), node('Next time', 'Trip receiving address', 'Send or forward future emails directly here.'))}${caption()}${capture('09-communication', 'Trip Communication with the original inquiry')}</div>`,
    payoff: 'Find the client’s requests without searching inboxes or asking for the history.',
    detail: 'Mailroom and trip Communication display incoming email. Moving a message changes its destination; it does not duplicate it. The trip receiving address is for incoming mail. This is not a claim that all outgoing correspondence is automatically collected or that replies can be sent from this view.',
    notes: '90 seconds including live demo. Move a prepared inquiry from Mailroom to the trip, open Communication, and show the receiving address. Keep a screenshot ready as a fallback. Avoid promising a full two-way email client.'
  },
  {
    section: '08 / Client feedback', title: 'The trek ends. The learning stays.',
    intro: 'Ask Maya about her experience, then keep her feedback in the system.',
    visual: `<div class="diagram">${flow(node('Completed trip', 'Request feedback', 'Select the clients to receive a private feedback link.'), node('Client experience', 'Maya shares a review', 'She describes her experience with the lead guide.', true), node('Agency record', 'Review the response', 'Keep the guide feedback available for future reference.'))}${caption('Workflow illustration · Feedback requests are available for completed trips')}</div>`,
    payoff: 'Review guide feedback without collecting comments across emails and a separate spreadsheet.',
    detail: 'Each selected client receives a separate email with a private, single-use feedback link. The request preview explains how feedback helps the agency recognize guides and improve future trips. No invitation was sent and no client response was created for this presentation.',
    notes: '40 seconds. “Maya is home. We ask how the trek went, and the response becomes useful feedback about the guide.” This is a process diagram, not a client testimonial. Add a feedback screenshot with sample data before presenting.'
  },
  {
    section: '09 / Billing', title: 'A clear bill. A clear payment record.',
    intro: 'Prepare the charges, check tax, send the invoice, and record payment.',
    visual: productScreen('10-invoice-tax', 'TrekOffice invoice tax fields, notes, and totals', [['Prepare the bill', 'Add charges and link the trip when relevant.'], ['Check the total', 'Review the invoice tax name and rate before finalizing.'], ['Track payment', 'Email the finalized invoice and record what has been paid.']], 'Add an invoice screenshot showing tax and totals; use sample data.'),
    payoff: 'Keep the invoice and payment record together instead of reconciling separate spreadsheets.',
    detail: 'The current invoice uses an invoice-level tax name and percentage applied to the subtotal after discount. Finalizing locks invoice details; emailing is separate. Payments are recorded against a finalized invoice. Billing can happen before or after the trip according to your agency’s workflow.',
    notes: '50 seconds. Add a sample invoice screenshot before presenting. Describe sending and recording payment without claiming those actions are pictured. No invoice was created, finalized, emailed, or paid during capture.'
  },
  {
    section: '10 / Lasting value', title: 'Next year, Maya books again.',
    intro: 'The previous trip gives your team a place to recover the context.',
    visual: `<div class="diagram">${node('Completed trip', 'Maya’s Annapurna trek', 'A record your agency can return to.', true)}<div class="memory">${node('Plan', 'Itinerary + team')}${node('Conversation', 'Incoming emails')}${node('Preparation', 'Tasks + notes')}${node('Experience', 'Guide feedback')}${node('Billing', 'Invoice + payments')}${node('Next booking', 'Useful context')}</div>${caption('Related records may be in different sections of TrekOffice')}${capture('11-completed-trip', 'The completed trip and its historical details')}</div>`,
    payoff: 'Recover past trip details without relying on old files or someone’s memory.',
    detail: 'A completed trip and its related records give staff context for later questions or a returning client. This does not imply automatic preferences, rebooking, or a single screen containing every record.',
    notes: '45 seconds. Return to the original interruption: “What did we arrange last time?” Explain where the team can look back. Keep the claim about finding records, not automatic personalization.'
  },
  {
    section: 'TrekOffice · Questions', title: 'Fewer interruptions. Clearer responsibility.',
    intro: 'Give your team the information to act—and yourself visibility into the work.',
    visual: `<div class="diagram"><div class="closing">Your team knows <span>where to look.</span><br>You know <span>who owns the trip.</span><br>Preparation takes <span>less repeated work.</span></div><div class="pills"><span class="pill">Information together</span><span class="pill">Clear trip ownership</span><span class="pill">Reusable preparation</span></div></div>`,
    payoff: 'Plan ahead. Run every trip better.',
    detail: 'Think back to the first slide: which questions could your team answer from the trip record, and which still need a conversation? TrekOffice provides context for those conversations.',
    notes: '30 seconds, then questions. Return to the opening pain point. No onboarding or scheduling call to action in this presentation.'
  }
];

// Screenshot placeholders are replaced when matching files are added locally.
slides[2].visual = productScreen('04-tour-template', 'TrekOffice itinerary template with day-by-day locations, descriptions, altitude, and duration', [['Reuse the structure', 'Start from a tour itinerary your agency already maintains.'], ['Keep it practical', 'Locations, descriptions, altitude, and duration stay in a consistent format.'], ['Handle adjustments', 'Make the agreed change through the supported template workflow.']], 'Tour template and itinerary editor.');
slides[6].visual = productScreen('08-task-detail', 'TrekOffice Book a Hotel task showing due date, notes, attachments, and microphone control', [['Check the deadline', 'The due date is visible on the task.'], ['Keep the context', 'Notes and attachments sit under the specific task.'], ['Explain by voice', 'The microphone control starts an audio note.']], 'Task deadline, notes, and recording controls.');

slides[8].visual = slides[8].visual.slice(0, -6) + capture('10-feedback', 'Client feedback form or saved guide review') + '</div>';

slides[9].visual = '<div class="diagram"><div class="screenshot-pair">' + capture('10-invoice', 'Prepare the invoice') + capture('10-invoice-tax', 'Review tax and totals') + '</div><div class="pills"><span class="pill">Prepare charges</span><span class="pill">Review tax</span><span class="pill">Finalize and send</span><span class="pill">Record payment</span></div></div>';
slides[8].notes = '40 seconds. Explain the feedback request and saved review using the screenshot. Keep the distinction between a workflow example and an actual client testimonial clear.';
slides[9].notes = '50 seconds. Show invoice creation, then the tax breakdown. Briefly explain finalizing, sending, and recording payment. Keep the example tax rate separate from tax guidance.';

const deck = document.querySelector('#deck');
deck.innerHTML = slides.map((slide, i) => `<section class="slide" id="slide-${i + 1}" aria-labelledby="title-${i + 1}" hidden><p class="eyebrow">${slide.section}</p><div class="heading"><h1 id="title-${i + 1}">${slide.title}</h1>${slide.live ? '<span class="live">LIVE DEMO</span>' : ''}</div><p class="intro">${slide.intro}</p><div class="scene">${slide.visual}</div><div class="payoff">${slide.payoff}</div><details class="more"><summary>More context</summary><p>${slide.detail}</p></details><aside class="speaker" aria-label="Presenter notes"><strong>Presenter notes</strong>${slide.notes}</aside></section>`).join('');
const sections = [...deck.querySelectorAll('.slide')];
const imageDialog = document.createElement('dialog');
imageDialog.className = 'image-dialog';
imageDialog.innerHTML = '<form method="dialog"><button aria-label="Close enlarged screenshot">Close ×</button></form><img alt=""><p></p>';
document.body.append(imageDialog);
document.addEventListener('click', event => {
  const button = event.target.closest('.zoom-shot');
  if (!button) return;
  imageDialog.querySelector('img').src = `screenshots/${button.dataset.image}.png`;
  imageDialog.querySelector('img').alt = button.dataset.title;
  imageDialog.querySelector('p').textContent = button.dataset.title;
  imageDialog.showModal();
});
const picker = document.querySelector('#slide-picker');
slides.forEach((slide, i) => { const option = document.createElement('option'); option.value = i + 1; option.textContent = `${String(i + 1).padStart(2, '0')} · ${slide.title}`; picker.append(option); });
let current = 1;
let reading = false;
function fromHash() { const value = Number(location.hash.slice(1)); return Number.isInteger(value) && value >= 1 && value <= slides.length ? value : 1; }
function render(focus = false) {
  current = fromHash();
  sections.forEach((section, i) => { section.hidden = !reading && i !== current - 1; });
  picker.value = String(current);
  document.querySelector('#counter').textContent = `${String(current).padStart(2, '0')} / ${slides.length}`;
  document.querySelector('#progress-fill').style.width = `${current / slides.length * 100}%`;
  document.querySelector('#previous').disabled = current === 1;
  document.querySelector('#next').disabled = current === slides.length;
  document.title = `${current}. ${slides[current - 1].title} — TrekOffice`;
  if (reading && focus) sections[current - 1].scrollIntoView({ block: 'start' });
  if (focus && !reading) { deck.focus({ preventScroll: true }); window.scrollTo(0, 0); }
}
function go(value) { const next = Math.max(1, Math.min(slides.length, value)); if (next === current) return; location.hash = String(next); }
document.querySelector('#previous').addEventListener('click', () => go(current - 1));
document.querySelector('#next').addEventListener('click', () => go(current + 1));
picker.addEventListener('change', () => go(Number(picker.value)));
const notesToggle = document.querySelector('#notes-toggle');
function toggleNotes() { const shown = document.body.classList.toggle('show-notes'); notesToggle.setAttribute('aria-pressed', String(shown)); }
notesToggle.addEventListener('click', toggleNotes);
document.querySelector('#view-toggle').addEventListener('click', (event) => {
  reading = !reading;
  document.body.classList.toggle('read-all', reading);
  event.currentTarget.setAttribute('aria-pressed', String(reading));
  event.currentTarget.textContent = reading ? 'Slide view' : 'Read all';
  render(true);
});
document.querySelectorAll('.reveal-trigger').forEach(button => button.addEventListener('click', () => {
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  panel.hidden = !panel.hidden;
  button.setAttribute('aria-expanded', String(!panel.hidden));
}));
document.addEventListener('keydown', event => {
  if (imageDialog.open) return;
  if (event.altKey || event.ctrlKey || event.metaKey || /INPUT|TEXTAREA|SELECT|BUTTON|SUMMARY|A/.test(document.activeElement.tagName) || document.activeElement.isContentEditable) return;
  if (event.key.toLowerCase() === 'n') { toggleNotes(); return; }
  if (reading) return;
  if (['ArrowRight', 'PageDown', ' '].includes(event.key)) { event.preventDefault(); go(current + 1); }
  if (['ArrowLeft', 'PageUp'].includes(event.key)) { event.preventDefault(); go(current - 1); }
  if (event.key === 'Home') { event.preventDefault(); go(1); }
  if (event.key === 'End') { event.preventDefault(); go(slides.length); }
});
window.addEventListener('hashchange', () => render(true));
// Optional local screenshots replace placeholders automatically; missing files remain labeled.
document.querySelectorAll('[data-capture]').forEach(container => {
  const img = new Image();
  img.alt = container.querySelector('strong').textContent;
  img.className = 'screen';
  img.addEventListener('load', () => {
    if (!container.dataset.enlarge) { container.replaceChildren(img); return; }
    const button = document.createElement('button');
    button.className = 'zoom-shot';
    button.dataset.image = container.dataset.capture;
    button.dataset.title = img.alt;
    button.setAttribute('aria-label', `Enlarge screenshot: ${img.alt}`);
    const label = document.createElement('span');
    label.textContent = 'Enlarge screenshot ?';
    button.append(img, label);
    container.replaceChildren(button);
  });
  img.src = `screenshots/${container.dataset.capture}.png`;
});
render();
