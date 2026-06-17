---
doc_type: short
full_text: sources/0632 - Push Anything - Single and Multi-Object Pushing from First Sight with Contact-Implicit MPC.md
---

# 0632. Push Anything: Single and Multi-Object Pushing from First Sight with Contact-Implicit MPC

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Push Anything: Single and Multi-Object Pushing from First Sight with Contact-Implicit MPC
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.19974v2
- PDF: https://arxiv.org/pdf/2510.19974v2

## Abstract-backed summary

Non-prehensile manipulation of diverse objects remains a core challenge in robotics, driven by
unknown physical properties and the complexity of contact-rich interactions. Recent advances in
contact-implicit model predictive control (CI-MPC), with contact reasoning embedded directly in the
trajectory optimization, have shown promise in tackling the task efficiently and robustly. However,
demonstrations have been limited to narrowly curated examples. In this work, we showcase the broader
capabilities of CI-MPC through precise planar pushing tasks over a wide range of object geometries,
including multi-object domains. These scenarios demand reasoning over numerous inter-object and
object-environment contacts to strategically manipulate and de-clutter the environment, challenges
that were intractable for prior CI-MPC methods. To achieve this, we introduce Consensus
Complementarity Control Plus (C3+), an enhanced CI-MPC algorithm integrated into a complete pipeline
spanning object scanning, mesh reconstruction, and hardware execution. Compared to its predecessor
C3, C3+ achieves substantially faster solve times, enabling real-time performance even in
multi-object pushing tasks. On hardware, our system achieves overall 98% success rate across 33
objects, reaching pose goals within tight tolerances. The average time-to-goal is approximately 0.5,
1.6, 3.2, and 5.3 minutes for 1-, 2-, 3-, and 4-object tasks, respectively. Project page:
https://dairlab.github.io/push-anything.

## Key concepts

- [[concepts/contact-rich|Contact Rich]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/contact-rich-tasks|Contact Rich Tasks]]

## Source note

- [[sources/0632 - Push Anything - Single and Multi-Object Pushing from First Sight with Contact-Implicit MPC]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Hien Bui, Yufeiyang Gao, Haoran Yang, Eric Cui, Siddhant Mody, Brian Acosta, Thomas Stephen Felix, Bibit Bianchini, Michael Posa

