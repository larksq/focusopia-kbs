---
doc_type: short
full_text: sources/2801 - Learning Straight Flows - Variational Flow Matching for Efficient Generation.md
---

# 2801. Learning Straight Flows: Variational Flow Matching for Efficient Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning Straight Flows: Variational Flow Matching for Efficient Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_Learning_Straight_Flows_Variational_Flow_Matching_for_Efficient_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_Learning_Straight_Flows_Variational_Flow_Matching_for_Efficient_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Flow Matching has limited ability in achieving one-step generation due to its reliance on learned
curved trajectories. Previous studies have attempted to address this limitation by either modifying
the coupling distribution to prevent interpolant intersections or introducing consistency and
mean-velocity modeling to promote straight trajectory learning. However, these approaches often
suffer from discrete approximation errors, training instability, and convergence difficulties. To
tackle these issues, in the present work, we propose Straight Variational Flow Matching (S-VFM),
which integrates a variational latent code representing the "generation overview" into the Flow
Matching framework. S-VFM explicitly enforces trajectory straightness, ideally producing linear
generation paths. The proposed method achieves competitive performance across three challenge
benchmarks and demonstrates advantages in both training and inference efficiency compared with
existing methods.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2801 - Learning Straight Flows - Variational Flow Matching for Efficient Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Chenrui, Xiao, Xi, Wang, Tianyang, Wang, Xiao, Shen, Yanning

