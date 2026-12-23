# Redesign report

Date: 24 December 2026. Only this repository was changed.

## In short

- The site has a new design in dark green, white and grey, replacing indigo and lavender.
- The introduction now says what I build and which role I am looking for.
- Five projects are new on the site, and there are now eight in total.
- The IEEE paper has its own section with the full citation.

## What the research showed

| Finding | What the site does |
| --- | --- |
| Reviewers spend very little time on a first look | Name, focus and target role are visible without scrolling |
| Case studies are more convincing than screenshots alone | Main projects explain problem, approach, result and limits |
| A few strong projects work better than a long list | Four main projects, with smaller ones in a short list |
| UK careers services advise a short, specific profile with a career aim, and warn against exaggeration | Short introduction, no slogans or skill percentages, honest limits |
| UK employers do not usually expect a photo | No photo |

Sources: [Scrimba](https://scrimba.com/articles/how-to-build-a-web-developer-portfolio-that-gets-you-hired), [StudentJob UK](https://www.studentjob.co.uk/blog/6901), [Prospects](https://www.prospects.ac.uk/careers-advice/cvs-and-cover-letters/how-to-write-a-cv), [LSE Careers](https://info.lse.ac.uk/current-students/careers/information-and-resources/cvs-and-applications/cvs), [Edge Hill University](https://www.edgehill.ac.uk/?p=22412). The portfolio of [Brittany Chiang](https://brittanychiang.com/) and the site of [Jake Archibald](https://jakearchibald.com/) were also reviewed for structure and tone.

## Page by section

| Section | Before | Now |
| --- | --- | --- |
| Introduction | General description | Clear statement, background, target role and a working demo |
| Projects | 3 short descriptions | 4 case studies and 4 smaller projects |
| Publication | One link inside a project | Title, all seven authors, conference, dates and DOI |
| Skills | Groups of "pills" | A plain table by area |
| About | Separate section | Merged into the introduction and Education |
| Contact | Email, GitHub, LinkedIn | The same, plus location and time zone |

### Projects

| Project | Status |
| --- | --- |
| SurfShield (Phishing_detection) | Rewritten as a case study |
| Blockchain document verification | Rewritten as a case study |
| Doomsday Ready | New case study |
| Rules Browser | New case study |
| Hospital Management System | Moved to "Other projects" |
| Machine Learning Notes | New in "Other projects" |
| REST API Examples (Api_Details) | New in "Other projects" |
| Age Calculator | New in "Other projects" |

Project facts come from each repository's README, reports and code. Publication details come from the paper's IEEE Xplore page.

### The demo

The panel at the top calculates a SHA-256 hash of the text and compares it with the original, which is the idea behind the paper. It runs in the browser and sends nothing. If a browser cannot run it, the panel stays hidden.

## Checks

| Check | Result |
| --- | --- |
| Layout at 1440, 1000, 768, 375 and 320 pixels wide | No overflow |
| Automated accessibility test (axe-core) at each width | No problems found |
| Script errors, missing files, third-party requests | None |
| Links to GitHub repositories and page sections | All work |
| Demo: change the text, then restore it | Works |
| Page with JavaScript turned off | All content is readable |

Automated tests do not find every accessibility problem. The LinkedIn link is unchanged and was not tested, because LinkedIn blocks automatic checks.

## To review

- [ ] Read all the text once and confirm that it describes my work correctly.
- [ ] Embedded skills (STM32, FreeRTOS) are listed, but no public repository shows them yet.
- [ ] Rules Browser has no screenshot. Adding one would improve its case study.
- [ ] Consider adding a graduation year, grade and a downloadable CV.

## How to undo the redesign

The previous version is commit `5eae5da`. To return to it without losing history:

```bash
git revert --no-edit <redesign commit>
git push
```

`git log --oneline` shows the redesign commit.
