---
id: radio
name: Radio
version: 0.2.1
format: 2
lifecycle: active
tier: core
composition: basic
category: forms
status:
  requirements: complete
  design_specs: complete
  implementation: in_progress
  docs_guidance: in_progress
figma: https://www.figma.com/design/PR0j1DlwhYtWChqtq0xjn9/?node-id=2023-691
docs_site:
related_crds:
  dependency: []
  precedent: []
last_updated: 2026-12-11
---

# CRD: Radio

---

# 1 · Requirements

## Purpose

Lets someone pick exactly one option from a short list, with every option visible so they can
compare them before choosing.

## Scope

**In scope:** the whole question, meaning the group label, its options and its error message,
on web and iOS.

**Out of scope:**

* Several picks allowed → Checkbox
* Long lists → Select (planned)
* A single yes/no that applies straight away → Switch (planned)
* A single yes/no in a form → Checkbox
* Switching what the page shows → Tabs (planned)

## Anatomy

* **Group label**: the question being asked
* **Hint**: extra help below the group label. Optional
* **Option**: one choice, made of a circle, a dot, an option label and an optional option
  description
* **Circle**: the round control
* **Dot**: fills the circle of the selected option
* **Option label**: the text naming the choice
* **Option description**: a secondary line below the option label. Optional
* **Error message**: says what's wrong and how to fix it. Shown only in the error state
* **Error icon**: the warning icon before the error message

## Functional requirements

* F1: Radio has a group label.
* F2: Radio has two or more options.
* F3: Each option has a circle and an option label.
* F4: An option can have an option description, shown below its option label.
* F5: Radio can have a hint, shown below the group label.
* F6: Options stack vertically, one per row.
* F7: The circle sits beside the first line of its option label.
* F8: At most one option is selected at a time.
* F9: Selecting an option deselects the option selected before it.
* F10: The dot shows only in the circle of the selected option.
* F11: Radio can start with no option selected or with one option selected. The consumer sets which.
* F12: Once an option is selected, nothing returns Radio to having no option selected.
* F13: Radio has one size.
* F14: On iOS, Radio uses the same circle and dot as on web.

## States

* S1: Each option is either selected or unselected.
* S2: Each option has a hover state, whether selected or unselected.
* S3: Each option has a pressed state, whether selected or unselected.
* S4: Each option has a focus state, shown around its circle.
* S5: A single option can be disabled.
* S6: A disabled option can't be selected.
* S7: Radio as a whole can be disabled. No option in it can then be selected.
* S8: Radio has an error state.
* S9: The error message shows only in the error state.
* S10: In the error state, every circle's border shows the error colour.
* S11: The consumer sets the error state and supplies the error message. Radio doesn't
  decide when it's invalid.

## Behaviour

* B1: Tab moves focus into Radio once, landing on the selected option.
* B2: With no option selected, Tab lands on the first enabled option.
* B3: Arrow keys move focus to the next or previous option and select it.
* B4: Arrow keys skip disabled options.
* B5: Arrow keys wrap from the last option to the first, and from the first to the last.
* B6: Radio doesn't move focus when the error message appears.

## Content

* C1: Option labels wrap onto as many lines as they need and never truncate.
* C2: The group label, hint, option descriptions and error message wrap and never truncate.
* C3: Wrapped lines of an option label align with the start of its first line, not with the
  circle.

## Accessibility

* A1: Each option announces its option label, whether it's selected, and its position, e.g.
  "1 of 3".
* A2: On iOS, VoiceOver announces each option as A1 describes.
* A3: When focus enters Radio, the group label is announced, then the hint, then the error
  message when shown.
* A4: The circle, dot and error icon are hidden from assistive technology.
* A5: Radio doesn't announce its error message when it appears. The consumer's error summary
  does.

## Integration

**Composition rules:**

* I1: The error icon is always the alert icon and can't be swapped.

**Children:** the alert icon (`icon/alert`), fixed, as the error icon.

**Used in:** nothing yet.

## Ruled out

* Horizontal layout: breaks with long or translated labels, on narrow screens and with option
  descriptions.
* A second size: no evidenced need yet.
* Read-only state: a review page shows the answer as plain text instead.
* Truncating text: loses words at 200% text size, with no way to reveal them on touch.
* A hard limit on the number of options: it would block legitimate cases. Section 4 gives the
  limit as advice.
* Always starting empty, or always preselecting the first option: the right start depends on the
  question (F11).
* Arrow keys that move without selecting: breaks native behaviour and what screen reader users
  expect.
* Radio moving focus to itself on error: with several errors on a page, fields fight over focus.
* Radio announcing its error without moving focus: the person hears the problem but has to find it.
* Radio announcing its own error as it appears: with several errors, fields announce at once.
* An iOS checkmark list: a different anatomy, so in effect a second component.
* An error colour that changes per state: no need yet, so every status token points at the same
  error border.
* A red fill for a selected option in the error state: Radio would stop matching Checkbox.
* A heading for the group label: it would outweigh the form around it.
* Material-style ring selection and halo hover, press and focus: needs new tokens and breaks the
  match with Checkbox.
* An error setting on each option: an option added in Figma would stay unmarked.
* A disabled mode like the error one: about twice the tokens, with no need yet.

## Open questions

None.

## Notes

---

# 2 · Design specifications

## Properties in Figma

| Property | Type | Default | Options | Description |
|---|---|---|---|---|
| state | Variant | default | default, disabled, error | Set on Radio (S7, S8). Error reaches every option, including ones added later, through a variable mode |
| Group label | Text | Group label | | |
| Show hint | Boolean | false | | |
| Hint | Text | Hint | | |
| Error message | Text | Error message | | Shows only in the error state (S9) |
| Options | Slot | three options | forms/radio-option | Holds two or more options (F2) |
| Option: value | Variant | unselected | unselected, selected | At most one option selected (F8). Figma can't enforce it; the code does |
| Option: state | Variant | default | default, hover, pressed, focus, disabled | Set disabled by hand on an option added to a disabled Radio; Figma can't pass it down |
| Option: Option label | Text | Option label | | |
| Option: Show description | Boolean | false | | |
| Option: Option description | Text | Option description | | |

## Design decisions

* 2026-12-09: One component covers the group and its options, because single selection, the
  keyboard and the error state only work, and can only be tested, at group level.
* 2026-12-09: For a single yes/no, the out-of-scope route depends on when it takes effect:
  Switch if straight away, Checkbox in a form. A Switch in a form implies an immediate effect
  that doesn't happen.
* 2026-12-09: The option description is part of the anatomy, so option labels stay short and
  skimmable.
* 2026-12-09: iOS uses the same circle and dot as web (F14): one design and one Figma set keep
  the brand consistent. A2 makes up for iOS having no native radio.
* 2026-12-09: The error colour is the existing Semantic error colour, so errors look identical
  across fields.
* 2026-12-09: The form, not Radio, moves focus on error (B6), so focus behaves the same across
  every field type.
* 2026-12-09: The guidance on option count is set at about 5 options, tighter than the usual 7,
  by the designer's choice.
* 2026-12-09: The consumer decides when Radio is invalid (S11), the same atom-versus-consumer
  split as B6.
* 2026-12-09: A selected option in the error state keeps its selected fill and gets a heavier
  error border, because it matches Checkbox better.
* 2026-12-09: Radio's look follows Checkbox, so the two controls read as one family.
* 2026-12-09: Figma holds Radio as two sets, the group and its option, so every option state can
  be designed and checked on its own.
* 2026-12-09: Options sit in a slot, so designers can add or remove options (F2).
* 2026-12-09: The dot's size comes from the existing spacing scale, so it needs no new size
  token.
* 2026-12-11: Radio's error state sets an error mode on a new Component-tier status collection,
  so options added in Figma turn red on their own.
* 2026-12-11: The error announcement belongs to the consumer's error summary (A5), so several
  errors are heard once, together, matching B6.
* 2026-12-09: The group label is set a step heavier than the option labels.

---

# 3 · Implementation

## Implementation decisions

* 2026-12-11: Native radio inputs inside a fieldset whose legend is the group label, so the
  browser supplies B1 to B5 and the A1 announcement rather than custom key handling.
* 2026-12-11: Each option is named by its option label only, and its option description is
  attached as a description, so the description isn't read twice.
* 2026-12-11: The error state switches the fieldset to the control status error scope, the code
  twin of the Figma Error mode, so every option inside follows (S10).
* 2026-12-11: Options are passed as a list, each with a value, label, optional description and
  disabled flag.

## Dev notes & deviations

* F2 is a development warning, not an error: Radio still renders with fewer than two options.
* A2 and F14 aren't built yet: this is the web build only.
* A3 relies on the fieldset's description reaching screen readers, and support varies. Check
  with VoiceOver and NVDA.
* The B1 to B5 tests run on simulated keyboard input. Confirm them in real browsers.
* F6, F7, C1 and C3 are checked by eye in the demo, not by unit tests.

---

# 4 · Documentation guidance

## Usage

**When to use:**

* Someone must pick exactly one option from a short list, and seeing every option helps them
  compare.

**When not to use:**

* Several picks allowed → Checkbox
* More than about 5 options → Select (planned)
* A single yes/no in a form → Checkbox
* A single yes/no setting that applies straight away → Switch (planned)
* Switching what the page shows → Tabs (planned)

**Patterns:**

* Preselect a safe, common choice, such as standard delivery. Start empty when there's no fair
  default: surveys, consent, anything with a cost.
* If "none" is a valid answer, add it as an option ("No preference"), because a selection can't
  be cleared (F12).
* Prefer hiding options people can't pick. If an option must stay visible, disable it and say why
  in its option description, e.g. "Sold out today" (S5).
* Disable the whole Radio only when something on the same screen will turn it on, and say what
  unlocks it in the hint, e.g. "Enter your postcode to see delivery options". Otherwise hide it
  (S7).

**Content:**

* Name what's being chosen in the group label ("Delivery speed", "Payment method"). Use a
  question when the answer is about the person ("How did you hear about us?").
* Keep option labels short, ideally one line. Put detail in the option description.
* With nothing selected, the error message says what to choose: "Choose a delivery speed", not
  "Invalid". With an option selected, it says what's wrong with that option and what to do
  instead: "Next day isn't available for your postcode. Choose another speed."

## Gotchas

* A screen that acts on every pick, such as updating a price, acts on each option the person
  arrows past. Act on submit instead (B3).
* When Radio's error appears, the form must move focus to an error summary or to the first field
  with an error (B6).

---
