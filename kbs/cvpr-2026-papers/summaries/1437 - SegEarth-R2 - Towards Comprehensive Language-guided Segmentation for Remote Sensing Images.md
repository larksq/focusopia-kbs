---
doc_type: short
full_text: sources/1437 - SegEarth-R2 - Towards Comprehensive Language-guided Segmentation for Remote Sensing Images.md
---

# 1437. SegEarth-R2: Towards Comprehensive Language-guided Segmentation for Remote Sensing Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** SegEarth-R2: Towards Comprehensive Language-guided Segmentation for Remote Sensing Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xin_SegEarth-R2_Towards_Comprehensive_Language-guided_Segmentation_for_Remote_Sensing_Images_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xin_SegEarth-R2_Towards_Comprehensive_Language-guided_Segmentation_for_Remote_Sensing_Images_CVPR_2026_paper.pdf

## Abstract-backed summary

Effectively grounding complex language to pixels in remote sensing (RS) images is a critical
challenge for applications like disaster response and environmental monitoring. Current models can
parse simple, single-target commands but fail when presented with complex geospatial scenarios,
e.g., segmenting objects at various granularities, executing multi-target instructions, and
interpreting implicit user intent. To drive progress against these failures, we present LaSeRS, the
first large-scale dataset built for comprehensive training and evaluation across four critical
dimensions of language-guided segmentation: hierarchical granularity, target multiplicity, reasoning
requirements, and linguistic variability. By capturing these dimensions, LaSeRS moves beyond simple
commands, providing a benchmark for complex geospatial reasoning. This addresses a critical gap:
existing datasets oversimplify, leading to sensitivity-prone real-world models. We also propose
SegEarth-R2, an MLLM architecture designed for comprehensive language-guided segmentation in RS,
which directly confronts these challenges. The model's effectiveness stems from two key
improvements: (1) a spatial attention supervision mechanism specifically handles the localization of
small objects and their components, and (2) a flexible and efficient segmentation query mechanism
that handles both single-target and multi-target scenarios. Experimental results demonstrate that
our SegEarth-R2 achieves outstanding performance on LaSeRS and other benchmarks, establishing a
powerful baseline for the next generation of geospatial segmentation. All data and code will be
released.

## Key concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/1437 - SegEarth-R2 - Towards Comprehensive Language-guided Segmentation for Remote Sensing Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xin, Zepeng, Li, Kaiyu, Chen, Luodi, Li, Wanchen, Yuchen, Xiao, Qiao, Hui, Zhang, Weizhan, Meng, Deyu, Cao, Xiangyong

