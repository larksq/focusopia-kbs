---
doc_type: short
full_text: sources/0925 - Refinery - Active Fine-Tuning and Deployment-Time Optimization for Contact-Rich Policies.md
---

# 0925. Refinery: Active Fine-Tuning and Deployment-Time Optimization for Contact-Rich Policies

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Refinery: Active Fine-Tuning and Deployment-Time Optimization for Contact-Rich Policies
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.11019v1
- PDF: https://arxiv.org/pdf/2510.11019v1

## Abstract-backed summary

Simulation-based learning has enabled policies for precise, contact-rich tasks (e.g., robotic
assembly) to reach high success rates (~80%) under high levels of observation noise and control
error. Although such performance may be sufficient for research applications, it falls short of
industry standards and makes policy chaining exceptionally brittle. A key limitation is the high
variance in individual policy performance across diverse initial conditions. We introduce Refinery,
an effective framework that bridges this performance gap, robustifying policy performance across
initial conditions. We propose Bayesian Optimization-guided fine-tuning to improve individual
policies, and Gaussian Mixture Model-based sampling during deployment to select initializations that
maximize execution success. Using Refinery, we improve mean success rates by 10.98% over
state-of-the-art methods in simulation-based learning for robotic assembly, reaching 91.51% in
simulation and comparable performance in the real world. Furthermore, we demonstrate that these
fine-tuned policies can be chained to accomplish long-horizon, multi-part
assembly$\unicode{x2013}$successfully assembling up to 8 parts without requiring explicit multi-step
training.

## Key concepts

- [[concepts/contact-rich|Contact Rich]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/contact-rich-tasks|Contact Rich Tasks]]
- [[concepts/fine-tuning|Fine Tuning]]

## Source note

- [[sources/0925 - Refinery - Active Fine-Tuning and Deployment-Time Optimization for Contact-Rich Policies]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Bingjie Tang, Iretiayo Akinola, Jie Xu, Bowen Wen, Dieter Fox, Gaurav S. Sukhatme, Fabio Ramos, Abhishek Gupta, Yashraj Narang

