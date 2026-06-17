---
doc_type: short
full_text: sources/0709 - Guaranteed Robust Nonlinear MPC Via Disturbance Feedback.md
---

# 0709. Guaranteed Robust Nonlinear MPC Via Disturbance Feedback

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Guaranteed Robust Nonlinear MPC Via Disturbance Feedback
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.18760v1
- PDF: https://arxiv.org/pdf/2509.18760v1

## Abstract-backed summary

Robots must satisfy safety-critical state and input constraints despite disturbances and model
mismatch. We introduce a robust model predictive control (RMPC) formulation that is fast, scalable,
and compatible with real-time implementation. Our formulation guarantees robust constraint
satisfaction, input-to-state stability (ISS) and recursive feasibility. The key idea is to decompose
the uncertain nonlinear system into (i) a nominal nonlinear dynamic model, (ii) disturbance-feedback
controllers, and (iii) bounds on the model error. These components are optimized jointly using
sequential convex programming. The resulting convex subproblems are solved efficiently using a
recent disturbance-feedback MPC solver. The approach is validated across multiple dynamics,
including a rocket-landing problem with steerable thrust. An open-source implementation is available
at https://github.com/antoineleeman/robust-nonlinear-mpc.

## Key concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/robots-must|Robots Must]]

## Source note

- [[sources/0709 - Guaranteed Robust Nonlinear MPC Via Disturbance Feedback]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Antoine P. Leeman, Johannes Köhler, Melanie N. Zeilinger

