---
doc_type: short
full_text: sources/0001 - Generalizable Structure-Aware Keypoint Correspondence for Category-Unified 3D Single Object Tracking.md
---

# 0001. Generalizable Structure-Aware Keypoint Correspondence for Category-Unified 3D Single Object Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** Generalizable Structure-Aware Keypoint Correspondence for Category-Unified 3D Single Object Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiao_Generalizable_Structure-Aware_Keypoint_Correspondence_for_Category-Unified_3D_Single_Object_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiao_Generalizable_Structure-Aware_Keypoint_Correspondence_for_Category-Unified_3D_Single_Object_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

3D single object tracking (SOT) in point clouds is essential for real-world 3D perception, yet it
remains challenging due to data sparsity and large variations in scale and structure across diverse
object categories. Most existing methods rely on a category-specific paradigm that trains separate
models for each class, severely limiting scalability and generalization in real deployment.
Extending these methods to a single model capable of tracking diverse object categories proves
inadequate, as the significant variations across categories make it difficult to establish reliable
geometric correspondences without category-specific priors. To overcome these limitations, we
propose a Unified Structural KeyPoint Tracker (UniKPT), a novel structure-aware and generalizable
framework for category-unified 3D point cloud tracking. UniKPT comprises three key modules: (1) an
adaptive keypoint extractor that produces scale-aware and semantically meaningful keypoints; (2) a
progressive correspondence aligner that establishes robust cross-frame geometric associations; and
(3) a confidence-aware structural localization module that suppresses unreliable matches and
leverages fine-grained structural relationships for precise 3D localization. Extensive experiments
on the nuScenes and KITTI benchmarks show that UniKPT achieves new state-of-the-art performance in
category-unified 3D SOT. On the challenging nuScenes dataset, our unified model further surpasses
category-specific state-of-the-art trackers by 4.37% in Success and 5.16% in Precision.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/point-tracking|Point Tracking]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]

## Source note

- [[sources/0001 - Generalizable Structure-Aware Keypoint Correspondence for Category-Unified 3D Single Object Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiao, Jie, Ma, Yinchao, Tang, Yuyang, Yang, Dengqing, Yang, Jianpeng, Zhou, Xu, Li, Qiao, Yang, Wenfei, Zhang, Tianzhu

