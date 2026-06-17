---
doc_type: short
full_text: sources/0669 - TreeLoc - 6-DoF LiDAR Global Localization in Forests Via Inter-Tree Geometric Matching.md
---

# 0669. TreeLoc: 6-DoF LiDAR Global Localization in Forests Via Inter-Tree Geometric Matching

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** TreeLoc: 6-DoF LiDAR Global Localization in Forests Via Inter-Tree Geometric Matching
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.01501v3
- PDF: https://arxiv.org/pdf/2602.01501v3

## Abstract-backed summary

Reliable localization is crucial for navigation in forests, where GPS is often degraded and LiDAR
measurements are repetitive, occluded, and structurally complex. These conditions weaken the
assumptions of traditional urban-centric localization methods, which assume that consistent features
arise from unique structural patterns, necessitating forest-centric solutions to achieve robustness
in these environments. To address these challenges, we propose TreeLoc, a LiDAR-based global
localization framework for forests that handles place recognition and 6-DoF pose estimation. We
represent scenes using tree stems and their Diameter at Breast Height (DBH), which are aligned to a
common reference frame via their axes and summarized using the tree distribution histogram (TDH) for
coarse matching, followed by fine matching with a 2D triangle descriptor. Finally, pose estimation
is achieved through a two-step geometric verification. On diverse forest benchmarks, TreeLoc
outperforms baselines, achieving precise localization. Ablation studies validate the contribution of
each component. We also propose applications for long-term forest management using descriptors from
a compact global tree database. TreeLoc is open-sourced for the robotics community at
https://github.com/minwoo0611/TreeLoc.

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/long-term|Long Term]]
- [[concepts/pose-estimation|Pose Estimation]]

## Source note

- [[sources/0669 - TreeLoc - 6-DoF LiDAR Global Localization in Forests Via Inter-Tree Geometric Matching]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Minwoo Jung, Nived Chebrolu, Lucas Carvalho de Lima, Haedam Oh, Maurice Fallon, Ayoung Kim

