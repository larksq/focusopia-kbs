---
doc_type: source
venue: CVPR 2026
paper_index: 181
---

# 0181. UniGeoSeg: Towards Unified Open-World Segmentation for Geospatial Scenes

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ni_UniGeoSeg_Towards_Unified_Open-World_Segmentation_for_Geospatial_Scenes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ni_UniGeoSeg_Towards_Unified_Open-World_Segmentation_for_Geospatial_Scenes_CVPR_2026_paper.pdf
- Authors: Ni, Shuo, Wang, Di, Chen, He, Guo, Haonan, Zhang, Ning, Zhang, Jing
- Local PDF: not downloaded

## Linked summary

- [[summaries/0181 - UniGeoSeg - Towards Unified Open-World Segmentation for Geospatial Scenes]]

## Concepts

- [[concepts/3d-semantic-segmentation|3D Semantic Segmentation]]
- [[concepts/geospatial-understanding|Geospatial Understanding]]
- [[concepts/reasoning-segmentation|Reasoning Segmentation]]
- [[concepts/remote-sensing|Remote Sensing]]

## Abstract

Instruction-driven segmentation in remote sensing generates masks from guidance, offering great
potential for accessible and generalizable applications. However, existing methods suffer from
fragmented task formulations and limited instruction data, hindering effective understanding and
generalization. To address these issues, we introduce GeoSeg-1M, the first million-scale dataset for
remote sensing instruction-driven segmentation, constructed via an automatic mask filtering and
instruction generation pipeline that synthesizes referring, interactive, and reasoning segmentation
instructions from multiple public datasets. GeoSeg-1M contains 590K images, 117 categories, and 1.1M
image-mask-instruction triplets. Building upon this foundation, we further curate GeoSeg-Bench, a
challenging benchmark designed to evaluate contextual understanding and reasoning capabilities
across diverse instruction-driven tasks and complex geospatial scenes. Furthermore, we present
UniGeoSeg, a unified framework that serves as a strong baseline, incorporating task-aware text
enhancement, latent knowledge memory, and a progressive training strategy to facilitate multi-task
learning. Extensive experiments demonstrate the state-of-the-art performance of UniGeoSeg across
GeoSeg-Bench and diverse public benchmarks, while exhibiting strong zero-shot generalization. The
datasets and source code will be publicly released.

