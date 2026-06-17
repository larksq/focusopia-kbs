---
doc_type: short
full_text: sources/1260 - Safe Navigation under State Uncertainty - Online Adaptation for Robust Control Barrier Functions.md
---

# 1260. Safe Navigation under State Uncertainty: Online Adaptation for Robust Control Barrier Functions

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Safe Navigation under State Uncertainty: Online Adaptation for Robust Control Barrier Functions
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2508.19159v2
- PDF: https://arxiv.org/pdf/2508.19159v2

## Abstract-backed summary

Measurements and state estimates are often imperfect in control practice, posing challenges for
safety-critical applications, where safety guarantees rely on accurate state information. In the
presence of estimation errors, several prior robust control barrier function (R-CBF) formulations
have imposed strict conditions on the input. These methods can be overly conservative and can
introduce issues such as infeasibility, high control effort, etc. This work proposes a systematic
method to improve R-CBFs, and demonstrates its advantages on a tracked vehicle that navigates among
multiple obstacles. A primary contribution is a new optimization-based online parameter adaptation
scheme that reduces the conservativeness of existing R-CBFs. In order to reduce the complexity of
the parameter optimization, we merge several safety constraints into one unified numerical CBF via
Poisson's equation. We further address the dual relative degree issue that typically causes
difficulty in vehicle tracking. Experimental trials demonstrate the overall performance improvement
of our approach over existing formulations.

## Key concepts

- [[concepts/barrier-functions|Barrier Functions]]
- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/1260 - Safe Navigation under State Uncertainty - Online Adaptation for Robust Control Barrier Functions]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ersin Das, Rahal Nanayakkara, Xiao Tan, Ryan M. Bena, Joel W. Burdick, Paulo Tabuada, Aaron D. Ames

