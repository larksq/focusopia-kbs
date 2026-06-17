---
doc_type: short
full_text: sources/0809 - HE-VPR - Height Estimation Enabled Aerial Visual Place Recognition against Scale Variance.md
---

# 0809. HE-VPR: Height Estimation Enabled Aerial Visual Place Recognition against Scale Variance

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** HE-VPR: Height Estimation Enabled Aerial Visual Place Recognition against Scale Variance
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.04050v1
- PDF: https://arxiv.org/pdf/2603.04050v1

## Abstract-backed summary

In this work, we propose HE-VPR, a visual place recognition (VPR) framework that incorporates height
estimation. Our system decouples height inference from place recognition, allowing both modules to
share a frozen DINOv2 backbone. Two lightweight bypass adapter branches are integrated into our
system. The first estimates the height partition of the query image via retrieval from a compact
height database, and the second performs VPR within the corresponding height-specific sub-database.
The adaptation design reduces training cost and significantly decreases the search space of the
database. We also adopt a center-weighted masking strategy to further enhance the robustness against
scale differences. Experiments on two self-collected challenging multi-altitude datasets demonstrate
that HE-VPR achieves up to 6.1\% Recall@1 improvement over state-of-the-art ViT-based baselines and
reduces memory usage by up to 90\%. These results indicate that HE-VPR offers a scalable and
efficient solution for height-aware aerial VPR, enabling practical deployment in GNSS-denied
environments. All the code and datasets for this work have been released on
https://github.com/hmf21/HE-VPR.

## Key concepts

- [[concepts/aerial-robot|Aerial Robot]]
- [[concepts/have-been|Have Been]]
- [[concepts/have-enabled|Have Enabled]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/0809 - HE-VPR - Height Estimation Enabled Aerial Visual Place Recognition against Scale Variance]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Mengfan He, Xingyu Shao, Chunyu Li, Chao Chen, Liangzheng Sun, Ziyang Meng, Yuanqing Wu

