---
doc_type: short
full_text: sources/0464 - Minimal Intervention Shared Control with Guaranteed Safety under Non-Convex Constraints.md
---

# 0464. Minimal Intervention Shared Control with Guaranteed Safety under Non-Convex Constraints

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Minimal Intervention Shared Control with Guaranteed Safety under Non-Convex Constraints
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2507.02438v2
- PDF: https://arxiv.org/pdf/2507.02438v2

## Abstract-backed summary

Shared control combines human intention with autonomous decision-making. At the low level, the
primary goal is to maintain safety regardless of the user's input to the system. However, existing
shared control methods-based on, e.g., Model Predictive Control, Control Barrier Functions, or
learning-based control-often face challenges with feasibility, scalability, and mixed constraints.
To address these challenges, we propose a Constraint-Aware Assistive Controller that computes
control actions online while ensuring recursive feasibility, strict constraint satisfaction, and
minimal deviation from the user's intent. It also accommodates a structured class of non-convex
constraints common in real-world settings. We leverage Robust Controlled Invariant Sets for
recursive feasibility and a Mixed-Integer Quadratic Programming formulation to handle non-convex
constraints. We validate the approach through a large-scale user study with 66 participants-one of
the most extensive in shared control research-using a simulated environment to assess task load,
trust, and perceived control, in addition to performance. The results show consistent improvements
across all these aspects without compromising safety and user intent. Additionally, a real-world
experiment on a robotic manipulator demonstrates the framework's applicability under bounded
disturbances, ensuring safety and collision-free operation.

## Key concepts

- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/predictive-control|Predictive Control]]

## Source note

- [[sources/0464 - Minimal Intervention Shared Control with Guaranteed Safety under Non-Convex Constraints]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Shivam Chaubey, Francesco Verdoja, Shankar Deka, Ville Kyrki

