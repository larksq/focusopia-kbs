---
doc_type: short
full_text: sources/3950 - Scan Clusters, Not Pixels - A Cluster-Centric Paradigm for Efficient Ultra-high-definition Image Restoration.md
---

# 3950. Scan Clusters, Not Pixels: A Cluster-Centric Paradigm for Efficient Ultra-high-definition Image Restoration

**Source type:** CVPR 2026 accepted paper
**Paper title:** Scan Clusters, Not Pixels: A Cluster-Centric Paradigm for Efficient Ultra-high-definition Image Restoration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Scan_Clusters_Not_Pixels_A_Cluster-Centric_Paradigm_for_Efficient_Ultra-high-definition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Scan_Clusters_Not_Pixels_A_Cluster-Centric_Paradigm_for_Efficient_Ultra-high-definition_CVPR_2026_paper.pdf

## Abstract-backed summary

Ultra-High-Definition (UHD) image restoration is trapped in a scalability crisis: existing models,
bound to pixel-wise operations, demand unsustainable computation. While state space models (SSMs)
like Mamba promise linear complexity, their pixel-serial scanning remains a fundamental bottleneck
for the millions of pixels in UHD content. We ask: must we process every pixel to understand the
image? This paper introduces C^2SSM, a visual state space model that breaks this taboo by shifting
from pixel-serial to cluster-serial scanning. Our core discovery is that the rich feature
distribution of a UHD image can be distilled into a sparse set of semantic centroids via a
neural-parameterized mixture model. C^2SSM leverages this to reformulate global modeling into a
novel dual-path process: it scans and reasons over a handful of cluster centers, then diffuses the
global context back to all pixels through a principled similarity distribution, all while a
lightweight modulator preserves fine details. This cluster-centric paradigm achieves a decisive leap
in efficiency, slashing computational costs while establishing new state-of-the-art results across
five UHD restoration tasks. More than a solution, C^2SSM charts a new course for efficient
large-scale vision: scan clusters, not pixels. The code is available at
https://github.com/5chen/C2SSM.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/3950 - Scan Clusters, Not Pixels - A Cluster-Centric Paradigm for Efficient Ultra-high-definition Image Restoration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Chen, Wang, Ling, Zheng, Zhuoran, Cui, Yuning, Yang, Zhixiong, Chen, Xiangyu, Zhang, Yue, Jiang, Weidong, Xia, Jingyuan

