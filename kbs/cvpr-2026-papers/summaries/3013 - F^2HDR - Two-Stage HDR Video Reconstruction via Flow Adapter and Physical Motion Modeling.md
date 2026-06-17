---
doc_type: short
full_text: sources/3013 - F^2HDR - Two-Stage HDR Video Reconstruction via Flow Adapter and Physical Motion Modeling.md
---

# 3013. F^2HDR: Two-Stage HDR Video Reconstruction via Flow Adapter and Physical Motion Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** F^2HDR: Two-Stage HDR Video Reconstruction via Flow Adapter and Physical Motion Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yue_F2HDR_Two-Stage_HDR_Video_Reconstruction_via_Flow_Adapter_and_Physical_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yue_F2HDR_Two-Stage_HDR_Video_Reconstruction_via_Flow_Adapter_and_Physical_CVPR_2026_paper.pdf

## Abstract-backed summary

Reconstructing High Dynamic Range (HDR) videos from sequences of alternating-exposure Low Dynamic
Range (LDR) frames remains highly challenging, especially under dynamic scenes where cross-exposure
inconsistencies and complex motion make inter-frame alignment difficult, leading to ghosting and
detail loss. Existing methods often suffer from inaccurate alignment, suboptimal feature
aggregation, and degraded reconstruction quality in motion-dominated regions. To address these
challenges, we propose F^2HDR, a two-stage HDR video reconstruction framework that robustly
perceives inter-frame motion and restores fine details in complex dynamic scenarios. The proposed
framework integrates a flow adapter that adapts generic optical flow for robust cross-exposure
alignment, a physical motion modeling to identify salient motion regions, and a motion-aware
refinement network that aggregates complementary information while removing ghosting and noise.
Extensive experiments demonstrate that F^2HDR achieves state-of-the-art performance on real-world
HDR video benchmarks, producing ghost-free and high-fidelity results under large motion and exposure
variations. Our code is available at https://github.com/wei1895/F2HDR.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/hdr-imaging|HDR Imaging]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/3013 - F^2HDR - Two-Stage HDR Video Reconstruction via Flow Adapter and Physical Motion Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yue, Huanjing, Li, Dawei, Tu, Shaoxiong, Yang, Jingyu

