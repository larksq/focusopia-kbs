---
doc_type: short
full_text: sources/2309 - TTAPFormer - Robust Arbitrary Point Tracking via Transient Asynchronous Fusion of Frames and Events.md
---

# 2309. TTAPFormer: Robust Arbitrary Point Tracking via Transient Asynchronous Fusion of Frames and Events

**Source type:** CVPR 2026 accepted paper
**Paper title:** TTAPFormer: Robust Arbitrary Point Tracking via Transient Asynchronous Fusion of Frames and Events
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_TTAPFormer_Robust_Arbitrary_Point_Tracking_via_Transient_Asynchronous_Fusion_of_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_TTAPFormer_Robust_Arbitrary_Point_Tracking_via_Transient_Asynchronous_Fusion_of_CVPR_2026_paper.pdf

## Abstract-backed summary

Tracking any point (TAP) is a fundamental yet challenging task in computer vision, requiring high
precision and long-term motion reasoning. Recent attempts to combine RGB frames and event streams
have shown promise, yet they typically rely on synchronous or non-adaptive fusion, leading to
temporal misalignment and severe degradation when one modality fails. We introduce TAPFormer, a
transformer-based framework that performs asynchronous temporal-consistent fusion of frames and
events for robust and high-frequency arbitrary point tracking.Our key innovation is a Transient
Asynchronous Fusion (TAF) mechanism, which explicitly models the temporal evolution between discrete
frames through continuous event updates--bridging the gap between low-rate frames and high-rate
events. In addition, a Cross-modal Locally Weighted Fusion (CLWF) module adaptively adjusts spatial
attention according to modality reliability, yielding stable and discriminative features even under
blur or low light.To evaluate our approach under realistic conditions, we construct a novel
real-world frame-event TAP dataset under diverse illumination and motion conditions.Our method
outperforms existing point trackers, achieving a 28.2% improvement in average pixel error within
threshold. Moreover, on standard point tracking benchmarks, our tracker consistently achieves the
best performance. We will release the code and dataset upon acceptance to support future research.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/point-tracking|Point Tracking]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Source note

- [[sources/2309 - TTAPFormer - Robust Arbitrary Point Tracking via Transient Asynchronous Fusion of Frames and Events]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Jiaxiong, Tan, Zhen, Zhang, Jinpu, Zhou, Yi, Shen, Hui, Chen, Xieyuanli, Hu, Dewen

