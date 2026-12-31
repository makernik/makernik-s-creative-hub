# Projects Intake (source of truth)

Use this template when adding or updating projects. This file acts as
the canonical list and feeds into `src/data/projects.ts`.

## Template
```
Title:
Slug: (URL segment for /projects/<slug>)
One-sentence description:
Category: digital | physical
Tags (3-6):
External link:
Image (URL or file path):
Status: live | in-progress | paused
Longer line (Sheet): (optional)
Details: (optional, longer write-up, one paragraph per line; the detail page leaves the section out until filled)
Notes (optional):
```

## Current projects
```
Title: MazeMaker
Slug: mazemaker
One-sentence description: Make and Print mazes at home!
Category: digital
Tags (3-6): Web App
External link: https://maze.makernik.com
GitHub: https://github.com/makernik/MazeMaker
Image (URL or file path): /placeholder.svg
Status: live
Notes (optional): Featured on the homepage. Longer line, from the MazeMaker README: A small web app that generates printable PDF maze packs. The homepage draws a maze preview instead of using the placeholder image.

Title: Hidelog
Slug: hidelog
One-sentence description: A hide tanning logbook with step-by-step guidelines.
Category: digital
Tags (3-6): Web App
External link: https://hidelog.lovable.app
Image (URL or file path): /placeholder.svg
Status: live
Notes (optional): Replace image with real screenshot when available.

Title: MECE Taxonomy
Slug: mece-taxonomy
One-sentence description: A free Agent Skill that turns a messy dropdown or picklist into a list people can actually pick from.
Category: digital
Tags (3-6): Agent Skill, Claude, Cursor, Business Analysis
External link: https://github.com/makernik/mece-taxonomy/releases/latest
GitHub: https://github.com/makernik/mece-taxonomy
Image (URL or file path): /placeholder.svg
Status: live
Longer line (Sheet): Paste a dropdown, or describe the field, and the agent returns two or three options, a MECE checklist, a plain-language usability check, and a decision note you can paste into a requirements document.
Notes (optional): Longer line taken from the repo README. Version 1.0.0, Apache 2.0. Installs on Claude.ai, Claude Code and Cursor. Sibling skill mece-context ships in the same repo as beta and is not listed separately. Details and a screenshot (for example a worked reply from evals/outputs/servicenow-category.md) still to come.

Title: Mapped Together
Slug: mapped-together
One-sentence description: Custom illustrated maps of the places you've been together, made for photo books and prints.
Category: digital
Tags (3-6): Custom Maps
External link: https://mappedtogether.com
Image (URL or file path): /images/projects/mapped-together.jpg
Status: live
Notes (optional): Summary, details, and a GitHub source link if the code is public still to come. mappedtogether.com currently redirects to a placeholder until Nik adds the custom domain.

Title: Wax seal spoon
Slug: wax-seal-spoon
One-sentence description: A hand-hammered copper spoon for melting sealing wax, with a riveted joint, a wooden handle and a wooden stand that holds it over a tea light.
Category: physical
Tags (3-6): Copper, Woodworking
Image (URL or file path): /images/projects/wax-seal-spoon.jpg
Status: live
Notes (optional): Finished physical build. Summary and details still to come.
```
