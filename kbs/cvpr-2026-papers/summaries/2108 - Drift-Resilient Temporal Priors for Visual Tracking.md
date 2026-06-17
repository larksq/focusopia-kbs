---
doc_type: short
full_text: sources/2108 - Drift-Resilient Temporal Priors for Visual Tracking.md
---

# 2108. Drift-Resilient Temporal Priors for Visual Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** Drift-Resilient Temporal Priors for Visual Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Drift-Resilient_Temporal_Priors_for_Visual_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Drift-Resilient_Temporal_Priors_for_Visual_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

Temporal information is crucial for visual tracking, but existing multi-frame trackers are
vulnerable to model drift caused by naively aggregating noisy historical predictions. In this paper,
we introduce DTPTrack, a lightweight and generalizable module designed to be seamlessly integrated
into existing trackers to suppress drift. Our framework consists of two core components: (1) a
Temporal Reliability Calibrator (TRC) mechanism that learns to assign a per-frame reliability score
to historical states, filtering out noise while anchoring on the ground-truth template; and (2) a
Temporal Guidance Synthesizer (TGS) module that synthesizes this calibrated history into a compact
set of dynamic temporal priors to provide predictive guidance. To demonstrate its versatility, we
integrate DTPTrack into three diverse tracking architectures--OSTrack, ODTrack, and LoRAT--and show
consistent, significant performance gains across all baselines. Our best-performing model, built
upon an extended LoRATv2 backbone, sets a new state-of-the-art on several benchmarks, achieving a
77.5% Success rate on LaSOT and an 80.3% AO on GOT-10k. The source code is available at
https://github.com/NorahGreen/DTPTrack.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/slam|SLAM]]
- [[concepts/visual-tracking|Visual Tracking]]

## Source note

- [[sources/2108 - Drift-Resilient Temporal Priors for Visual Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Yuqing, Lin, Liting, Zhuang, Weijun, He, Zhenyu, Li, Xin

