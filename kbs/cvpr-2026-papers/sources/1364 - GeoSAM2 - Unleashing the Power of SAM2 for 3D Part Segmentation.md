---
doc_type: source
venue: CVPR 2026
paper_index: 1364
---

# 1364. GeoSAM2: Unleashing the Power of SAM2 for 3D Part Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Deng_GeoSAM2_Unleashing_the_Power_of_SAM2_for_3D_Part_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Deng_GeoSAM2_Unleashing_the_Power_of_SAM2_for_3D_Part_Segmentation_CVPR_2026_paper.pdf
- Authors: Deng, Ken, Yang, Yunhan, Sun, Jingxiang, Liu, Xihui, Liu, Yebin, Liang, Ding, Cao, Yan-Pei
- Local PDF: not downloaded

## Linked summary

- [[summaries/1364 - GeoSAM2 - Unleashing the Power of SAM2 for 3D Part Segmentation]]

## Concepts

- [[concepts/3d-scene-segmentation|3D Scene Segmentation]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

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

