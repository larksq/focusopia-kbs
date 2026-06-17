---
doc_type: short
full_text: sources/1232 - CoWTracker - Tracking by Warping instead of Correlation.md
---

# 1232. CoWTracker: Tracking by Warping instead of Correlation

**Source type:** CVPR 2026 accepted paper
**Paper title:** CoWTracker: Tracking by Warping instead of Correlation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lai_CoWTracker_Tracking_by_Warping_instead_of_Correlation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lai_CoWTracker_Tracking_by_Warping_instead_of_Correlation_CVPR_2026_paper.pdf

## Abstract-backed summary

State-of-the-art point trackers typically rely on cost volumes to match features across frames, but
this approach incurs quadratic complexity in spatial resolution, limiting scalability and
efficiency. In this paper, we propose CoWTracker, a novel dense point tracker that eschews cost
volumes in favor of warping. Inspired by recent advances in optical flow, our approach iteratively
refines track estimates by warping features from the target frame to the query frame based on the
current track estimate. Combined with a transformer that performs joint spatiotemporal reasoning
across all tracks, our design establishes long-range correspondences without computing feature
correlations. Our model is simple and achieves state-of-the-art performance on standard dense point
tracking benchmarks, including TAP-Vid-DAVIS, TAP-Vid-Kinetics, and Robo-TAP. Remarkably, the model
also excels at optical flow, sometimes outperforming specialized methods on the Sintel, KITTI, and
Spring benchmarks. These results suggest that warping-based architectures can unify dense point
tracking and optical flow estimation.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/point-tracking|Point Tracking]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/slam|SLAM]]

## Source note

- [[sources/1232 - CoWTracker - Tracking by Warping instead of Correlation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lai, Zihang, Insafutdinov, Eldar, Sucar, Edgar, Vedaldi, Andrea

