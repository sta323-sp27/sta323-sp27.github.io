# STA 323 Spring 2027

## GitHub

- Course organization: https://github.com/sta323-sp27
- Website repository: https://github.com/sta323-sp27/sta323-sp27.github.io
- Published site: https://sta323-sp27.github.io/
- The repository root is the course’s `website/` directory. GitHub Actions builds Hugo on pushes to `main` and deploys `public/`. Render slide HTML and PDFs locally and include them alongside the QMD files.

## Architecture Overview

Hugo-based academic course website for Sta 323 "Statistical Computing" (Spring 2027). Combines Hugo SSG for the main site with Quarto revealjs presentations for lecture slides.

**Build pipeline**: QMD → HTML (quarto render) → PDF (renderthis::to_pdf)

## Development Commands

```bash
make check          # Validate course data in memory
make build          # Build HTML slides, PDFs, and Hugo site
make open           # Build and open public/index.html in browser
make push           # Build, commit, and push to git
make clean          # Remove all generated files
```

### Single slide workflow
```bash
quarto render static/slides/Lec01.qmd                    # Render one slide to HTML
Rscript -e "renderthis::to_pdf('static/slides/Lec01.html')"  # Convert HTML to PDF
```

## Slide Development

Slides live in `static/slides/*.qmd` using revealjs format with custom theme (`slides.scss`). Each slide uses knitr engine for R code execution.

**Note:** Sections titled "Example" are live-coded demonstrations done in class and intentionally have no content in the slides.

**Note:** When reviewing slides, do not review or comment on the content of exercises or examples (spelling and grammar checks are fine). These are meant to be external live-coded experiences for students, so the content will usually not be in the slides.

## Key Configuration

- `config.yaml`: Hugo site config, menu structure, course params (assignments, classroom info)
- `data/schedule.yaml`: Course schedule driving the schedule partial. Each entry has: `week`, `day`, `lecture`, `slides` (filename without extension), `readings`, `suppmat`

## R Development Notes

- Use `=` for assignment (not `<-`)
- Prefer `pkg::function()` syntax over importing functions
- Minimize comments (only for "why", not "how")
