---
doc_type: short
full_text: sources/0608 - UAST - Unified Active Search and Tracking for Arbitrary Targets with UAVs.md
---

# 0608. UAST: Unified Active Search and Tracking for Arbitrary Targets with UAVs

**Source type:** CVPR 2026 accepted paper
**Paper title:** UAST: Unified Active Search and Tracking for Arbitrary Targets with UAVs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qin_UAST_Unified_Active_Search_and_Tracking_for_Arbitrary_Targets_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qin_UAST_Unified_Active_Search_and_Tracking_for_Arbitrary_Targets_with_CVPR_2026_paper.pdf

## Abstract-backed summary

Active search and tracking of arbitrary targets by Unmanned Aerial Vehicles (UAVs) in cluttered
environments remains a highly challenging problem. Existing methods either construct complex modular
pipelines, leading to substantial computational costs, or adopt end-to-end controllers that often
fail to generalize across different targets and scenes. Moreover, search and tracking are typically
treated separately despite their strong interdependence. In this paper, we present UAST, a simple
yet effective mapping-free framework that unifies active search and persistent tracking using only
RGB-D observations. The proposed system couples a dual-branch perception module with a Rule-Based
Point Search Policy that adaptively switches between tracking and search-based recovery. A
lightweight control network generates dynamically feasible trajectories directly from fused
perception and UAV states. Furthermore, we introduce a training strategy with an elaborated
tracking-aware visibility loss and a tailored data construction. Extensive experiments in both
simulated and real-world environments show that our approach achieves higher success rates, more
stable long-term tracking, and faster target search compared with existing methods, while
maintaining high efficiency. The code is available at https://github.com/qinliangql/UAST.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/slam|SLAM]]

## Source note

- [[sources/0608 - UAST - Unified Active Search and Tracking for Arbitrary Targets with UAVs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qin, Liang, Wang, Min, Lu, Xingyu, Qiu, Aowen, Zhou, Wengang, Li, Houqiang

