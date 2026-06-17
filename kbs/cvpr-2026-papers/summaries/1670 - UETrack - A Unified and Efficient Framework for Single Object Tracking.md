---
doc_type: short
full_text: sources/1670 - UETrack - A Unified and Efficient Framework for Single Object Tracking.md
---

# 1670. UETrack: A Unified and Efficient Framework for Single Object Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** UETrack: A Unified and Efficient Framework for Single Object Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kang_UETrack_A_Unified_and_Efficient_Framework_for_Single_Object_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kang_UETrack_A_Unified_and_Efficient_Framework_for_Single_Object_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

With growing real-world demands, efficient tracking has received increasing attention. However, most
existing methods are limited to RGB inputs and struggle in multi-modal scenarios. Moreover, current
multi-modal tracking approaches typically use complex designs, making them too heavy and slow for
resource-constrained deployment. To tackle these limitations, we propose UETrack, a unified and
efficient framework for single object tracking. UETrack demonstrates high practicality and
versatility, efficiently handling multiple modalities including RGB, Depth, Thermal, Event, and
Language, and addresses the gap in efficient multi-modal tracking. It introduces two key components:
a Token-Pooling-based Mixture-of-Experts mechanism that enhances modeling capacity through feature
aggregation and expert specialization, and a Target-aware Adaptive Distillation strategy that
selectively performs distillation based on sample characteristics, reducing redundant supervision
and improving performance. Extensive experiments on 12 benchmarks across 3 hardware platforms show
that UETrack achieves a superior speed-accuracy trade-off compared to pervious methods. For
instance, UETrack-B achieves 69.2% AUC on LaSOT and runs at 163/56/60 FPS on GPU/CPU/AGX,
demonstrating strong practicality and versatility. Code is available at
https://github.com/kangben258/UETrack.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]
- [[concepts/visual-tracking|Visual Tracking]]

## Source note

- [[sources/1670 - UETrack - A Unified and Efficient Framework for Single Object Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kang, Ben, Zhao, Jie, Chen, Xin, Geng, Wanting, Zhang, Bin, Zhang, Lu, Wang, Dong, Lu, Huchuan

