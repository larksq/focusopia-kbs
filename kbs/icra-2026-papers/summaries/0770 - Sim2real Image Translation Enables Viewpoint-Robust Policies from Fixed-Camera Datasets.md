---
doc_type: short
full_text: sources/0770 - Sim2real Image Translation Enables Viewpoint-Robust Policies from Fixed-Camera Datasets.md
---

# 0770. Sim2real Image Translation Enables Viewpoint-Robust Policies from Fixed-Camera Datasets

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Sim2real Image Translation Enables Viewpoint-Robust Policies from Fixed-Camera Datasets
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2601.09605v3
- PDF: https://arxiv.org/pdf/2601.09605v3

## Abstract-backed summary

Vision-based policies for robot manipulation have achieved significant recent success, but are still
brittle to distribution shifts such as camera viewpoint variations. Robot demonstration data is
scarce and often lacks appropriate variation in camera viewpoints. Simulation offers a way to
collect robot demonstrations at scale with comprehensive coverage of different viewpoints, but
presents a visual sim2real challenge. To bridge this gap, we propose MANGO -- an unpaired image
translation method with a novel segmentation-conditioned InfoNCE loss, a highly-regularized
discriminator design, and a modified PatchNCE loss. We find that these elements are crucial for
maintaining viewpoint consistency during sim2real translation. When training MANGO, we only require
a small amount of fixed-camera data from the real world, but show that our method can generate
diverse unseen viewpoints by translating simulated observations. In this setting, MANGO outperforms
all other image translation methods we tested. In certain real-world tabletop manipulation tasks,
MANGO augmentation increases shifted-view success rates by over 40 percentage points compared to
policies trained without augmentation.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/have-achieved|Have Achieved]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/robot-policies|Robot Policies]]

## Source note

- [[sources/0770 - Sim2real Image Translation Enables Viewpoint-Robust Policies from Fixed-Camera Datasets]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jeremiah Coholich, Justin Wit, Robert Azarcon, Zsolt Kira

