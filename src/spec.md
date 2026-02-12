# Specification

## Summary
**Goal:** Ensure the downloadable project ZIP includes the production frontend build output so `frontend/dist` exists with deployable static assets.

**Planned changes:**
- Run the production frontend build as part of the build packaging process so the downloadable ZIP contains `frontend/dist/`.
- Verify the packaged `frontend/dist/` includes `index.html` and bundled JS/CSS asset files (e.g., under `assets/`).
- Ensure the newly generated downloadable ZIP is the latest build/version (not the original source-only ZIP).

**User-visible outcome:** Downloading the latest project ZIP provides a ready-to-deploy static frontend in `frontend/dist/` (including `index.html` and bundled assets) without requiring the user to build locally.
