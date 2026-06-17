---
doc_type: short
full_text: sources/1859 - VIRST - Video-Instructed Reasoning Assistant for SpatioTemporal Segmentation.md
---

# 1859. VIRST: Video-Instructed Reasoning Assistant for SpatioTemporal Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** VIRST: Video-Instructed Reasoning Assistant for SpatioTemporal Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hong_VIRST_Video-Instructed_Reasoning_Assistant_for_SpatioTemporal_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hong_VIRST_Video-Instructed_Reasoning_Assistant_for_SpatioTemporal_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Referring Video Object Segmentation (RVOS) aims to segment target objects in videos based on natural
language descriptions. However, fixed keyframe-based approaches that couple a vision language model
with a separate propagation module often fail to capture rapidly changing spatiotemporal dynamics
and to handle queries requiring multi-step reasoning, leading to sharp performance drops on
motion-intensive and reasoning-oriented videos beyond static RVOS benchmarks. To address these
limitations, we propose VIRST (Video-Instructed Reasoning Assistant for Spatio-Temporal
Segmentation), an end-to-end framework that unifies global video reasoning and pixel-level mask
prediction within a single model. VIRST bridges semantic and segmentation representations through
the Spatio-Temporal Fusion (STF), which fuses segmentation-aware video features into the
vision-language backbone, and employs the Temporal Dynamic Anchor Updater to maintain temporally
adjacent anchor frames that provide stable temporal cues under large motion, occlusion, and
reappearance. This unified design achieves state-of-the-art results across diverse RVOS benchmarks
under realistic and challenging conditions, demonstrating strong generalization to both referring
and reasoning oriented settings.

## Key concepts

- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1859 - VIRST - Video-Instructed Reasoning Assistant for SpatioTemporal Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hong, Jihwan, Do, Jaeyoung

