---
doc_type: short
full_text: sources/1004 - Designing Latent Safety Filters Using Pre-Trained Vision Models.md
---

# 1004. Designing Latent Safety Filters Using Pre-Trained Vision Models

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Designing Latent Safety Filters Using Pre-Trained Vision Models
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.14758v1
- PDF: https://arxiv.org/pdf/2509.14758v1

## Abstract-backed summary

Ensuring safety of vision-based control systems remains a major challenge hindering their deployment
in critical settings. Safety filters have gained increased interest as effective tools for ensuring
the safety of classical control systems, but their applications in vision-based control settings
have so far been limited. Pre-trained vision models (PVRs) have been shown to be effective
perception backbones for control in various robotics domains. In this paper, we are interested in
examining their effectiveness when used for designing vision-based safety filters. We use them as
backbones for classifiers defining failure sets, for Hamilton-Jacobi (HJ) reachability-based safety
filters, and for latent world models. We discuss the trade-offs between training from scratch,
fine-tuning, and freezing the PVRs when training the models they are backbones for. We also evaluate
whether one of the PVRs is superior across all tasks, evaluate whether learned world models or
Q-functions are better for switching decisions to safe policies, and discuss practical
considerations for deploying these PVRs on resource-constrained devices.

## Key concepts

- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/have-been|Have Been]]
- [[concepts/pre-trained|Pre Trained]]
- [[concepts/safety-critical|Safety Critical]]

## Source note

- [[sources/1004 - Designing Latent Safety Filters Using Pre-Trained Vision Models]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ihab Tabbara, Yuxuan Yang, Ahmad Hamzeh, Maxwell Astafyev, Hussein Sibai

