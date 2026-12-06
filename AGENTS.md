# CourseCode course project

This folder is a CourseCode Framework course factory. `course/` is a symlink to the active course (`plantilla/course` or `cursos/<slug>/course`); see `CLAUDE.md` before creating or switching courses. Slides are JavaScript files in `course/slides/`, course settings are in `course/course-config.js`, and branding is in `course/theme.css`.

## Tools

The `coursecode` MCP server is configured for this folder. Run `npm install` first if `node_modules/` is missing.

- If the `coursecode_*` tools are not available, the AI tool has not loaded this folder's settings yet. Tell the author to quit and restart it in this folder (or start a new session here). Claude Code then asks once to approve the `coursecode` server; Codex reads the settings after the folder is trusted.
- Call `coursecode_workflow_status` at the start of a session. It reports the authoring stage and what to do next.
- Start the preview once, as a background process: `npx coursecode preview` (http://localhost:4173). Runtime tools such as `coursecode_screenshot` and `coursecode_interact` need it.
- After editing slides, run `coursecode_lint`, then check the slide with `coursecode_screenshot`.

## Workflow

1. Put source documents in `course/references/` and run `npx coursecode convert`.
2. Write `course/COURSE_OUTLINE.md` following `framework/docs/COURSE_OUTLINE_GUIDE.md` and `framework/docs/COURSE_OUTLINE_TEMPLATE.md`. Get the author's approval before building slides.
3. Build slides following `framework/docs/COURSE_AUTHORING_GUIDE.md`. Use the component, interaction, CSS, and icon catalog tools instead of guessing class or component names.
4. Review every slide at desktop and mobile sizes (`coursecode_viewport`) and answer each interaction with `coursecode_interact`.
5. Export with `npx coursecode build --format scorm1.2` (or `scorm2004`, `cmi5`, `lti`). Deploying to CourseCode Cloud is optional and only on request.

Steps 2 to 5 each have a detailed skill: `coursecode-outline`, `coursecode-build-slides`, `coursecode-review`, and `coursecode-publish` in `.claude/skills/` and `.agents/skills/`, or `outline`, `build-slides`, `review`, and `publish` from the CourseCode plugin. Use them when they apply.

## Rules

- Edit files in `course/`. Do not edit `framework/`, `schemas/`, or `node_modules/`.
- Never ask for passwords or API keys in chat. Narration and Cloud sign-in use the author's own configuration.
