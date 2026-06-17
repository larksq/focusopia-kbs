---
doc_type: short
full_text: sources/0190 - Safe and Stable Neural Network Dynamical Systems for Robot Motion Planning.md
---

# 0190. Safe and Stable Neural Network Dynamical Systems for Robot Motion Planning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Safe and Stable Neural Network Dynamical Systems for Robot Motion Planning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.20593v2
- PDF: https://arxiv.org/pdf/2511.20593v2

## Abstract-backed summary

Learning safe and stable robot motions from demonstrations remains a challenge, especially in
complex, nonlinear tasks involving dynamic, obstacle-rich environments. In this paper, we propose
Safe and Stable Neural Network Dynamical Systems S$^2$-NNDS, a learning-from-demonstration framework
that simultaneously learns expressive neural dynamical systems alongside neural Lyapunov stability
and barrier safety certificates. Unlike traditional approaches with restrictive polynomial
parameterizations, S$^2$-NNDS leverages neural networks to capture complex robot motions, providing
probabilistic guarantees through split conformal prediction in learned certificates. Experimental
results in various 2D and 3D datasets -- including LASA handwriting and demonstrations recorded
kinesthetically from the Franka Emika Panda robot -- validate the effectiveness of S$^2$-NNDS in
learning robust, safe, and stable motions from potentially unsafe demonstrations. The source code,
supplementary material and experiment videos can be accessed via
https://github.com/allemmbinn/S2NNDS

## Key concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/neural-network|Neural Network]]
- [[concepts/robot-systems|Robot Systems]]

## Source note

- [[sources/0190 - Safe and Stable Neural Network Dynamical Systems for Robot Motion Planning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Allen Emmanuel Binny, Mahathi Anand, Hugo T. M. Kussaba, Lingyun Chen, Shreenabh Agrawal, Fares J. Abu-Dakka, Abdalla Swikir

