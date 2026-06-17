---
doc_type: short
full_text: sources/0374 - Spectral Decomposition of Inverse Dynamics for Fast Exploration in Model-Based Manipulation.md
---

# 0374. Spectral Decomposition of Inverse Dynamics for Fast Exploration in Model-Based Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Spectral Decomposition of Inverse Dynamics for Fast Exploration in Model-Based Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.27796v1
- PDF: https://arxiv.org/pdf/2603.27796v1

## Abstract-backed summary

Planning long duration robotic manipulation sequences is challenging because of the complexity of
exploring feasible trajectories through nonlinear contact dynamics and many contact modes. Moreover,
this complexity grows with the problem's horizon length. We propose a search tree method that
generates trajectories using the spectral decomposition of the inverse dynamics equation. This
equation maps actuator displacement to object displacement, and its spectrum is efficient for
exploration because its components are orthogonal and they approximate the reachable set of the
object while remaining dynamically feasible. These trajectories can be combined with any search
based method, such as Rapidly-Exploring Random Trees (RRT), for long-horizon planning. Our method
performs similarly to recent work in model-based planning for short-horizon tasks, and
differentiates itself with its ability to solve long-horizon tasks: whereas existing methods fail,
ours can generate 45 second duration, 10+ contact mode plans using 15 seconds of computation,
demonstrating real-time capability in highly complex domains.

## Key concepts

- [[concepts/complex-dynamics|Complex Dynamics]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/long-horizon-tasks|Long Horizon Tasks]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0374 - Spectral Decomposition of Inverse Dynamics for Fast Exploration in Model-Based Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Solvin Sigurdson, Benjamin Riviere, Joel Burdick

