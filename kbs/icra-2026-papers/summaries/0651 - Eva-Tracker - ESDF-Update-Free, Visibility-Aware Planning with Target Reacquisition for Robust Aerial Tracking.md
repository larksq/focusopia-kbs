---
doc_type: short
full_text: sources/0651 - Eva-Tracker - ESDF-Update-Free, Visibility-Aware Planning with Target Reacquisition for Robust Aerial Tracking.md
---

# 0651. Eva-Tracker: ESDF-Update-Free, Visibility-Aware Planning with Target Reacquisition for Robust Aerial Tracking

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Eva-Tracker: ESDF-Update-Free, Visibility-Aware Planning with Target Reacquisition for Robust Aerial Tracking
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.12549v1
- PDF: https://arxiv.org/pdf/2602.12549v1

## Abstract-backed summary

The Euclidean Signed Distance Field (ESDF) is widely used in visibility evaluation to prevent
occlusions and collisions during tracking. However, frequent ESDF updates introduce considerable
computational overhead. To address this issue, we propose Eva-Tracker, a visibility-aware trajectory
planning framework for aerial tracking that eliminates ESDF updates and incorporates a
recovery-capable path generation method for target reacquisition. First, we design a target
trajectory prediction method and a visibility-aware initial path generation algorithm that maintain
an appropriate observation distance, avoid occlusions, and enable rapid replanning to reacquire the
target when it is lost. Then, we propose the Field of View ESDF (FoV-ESDF), a precomputed ESDF
tailored to the tracker's field of view, enabling rapid visibility evaluation without requiring
updates. Finally, we optimize the trajectory using differentiable FoV-ESDF-based objectives to
ensure continuous visibility throughout the tracking process. Extensive simulations and real-world
experiments demonstrate that our approach delivers more robust tracking results with lower
computational effort than existing state-of-the-art methods. The source code is available at
https://github.com/Yue-0/Eva-Tracker.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/path-planning|Path Planning]]
- [[concepts/planning-that|Planning That]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Source note

- [[sources/0651 - Eva-Tracker - ESDF-Update-Free, Visibility-Aware Planning with Target Reacquisition for Robust Aerial Tracking]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yue Lin, Yang Liu, Dong Wang, Huchuan Lu

