---
doc_type: short
full_text: sources/1364 - GeoSAM2 - Unleashing the Power of SAM2 for 3D Part Segmentation.md
---

# 1364. GeoSAM2: Unleashing the Power of SAM2 for 3D Part Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** GeoSAM2: Unleashing the Power of SAM2 for 3D Part Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Deng_GeoSAM2_Unleashing_the_Power_of_SAM2_for_3D_Part_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Deng_GeoSAM2_Unleashing_the_Power_of_SAM2_for_3D_Part_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce GeoSAM2, a prompt-controllable framework for 3D part segmentation that casts the task
as multi-view 2D mask prediction. Given a textureless object, we render normal and point maps from
predefined viewpoints and accept simple 2D prompts--clicks or boxes--to guide part selection. These
prompts are processed by a shared SAM2 backbone augmented with LoRA and residual geometry fusion,
enabling view-specific reasoning while preserving pretrained priors. The predicted masks are
back-projected to the object, aggregated across views.Our method enables fine-grained, part-specific
control without requiring text prompts, per-shape optimization, or full 3D labels. In contrast to
global clustering or scale-based methods, prompts are explicit, spatially grounded, and
interpretable. We achieve state-of-the-art class-agnostic performance on PartObjaverse-Tiny and
PartNetE, outperforming both slow optimization-based pipelines and fast but coarse feedforward
approaches. Our results highlight a new paradigm: aligning the paradigm of 3D segmentation with
SAM2, leveraging interactive 2D inputs to unlock controllability and precision in object-level part
understanding.

## Key concepts

- [[concepts/3d-scene-segmentation|3D Scene Segmentation]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1364 - GeoSAM2 - Unleashing the Power of SAM2 for 3D Part Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Deng, Ken, Yang, Yunhan, Sun, Jingxiang, Liu, Xihui, Liu, Yebin, Liang, Ding, Cao, Yan-Pei

