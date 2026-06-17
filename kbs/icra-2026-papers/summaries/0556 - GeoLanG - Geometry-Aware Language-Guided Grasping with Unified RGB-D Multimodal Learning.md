---
doc_type: short
full_text: sources/0556 - GeoLanG - Geometry-Aware Language-Guided Grasping with Unified RGB-D Multimodal Learning.md
---

# 0556. GeoLanG: Geometry-Aware Language-Guided Grasping with Unified RGB-D Multimodal Learning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** GeoLanG: Geometry-Aware Language-Guided Grasping with Unified RGB-D Multimodal Learning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.04231v1
- PDF: https://arxiv.org/pdf/2602.04231v1

## Abstract-backed summary

Language-guided grasping has emerged as a promising paradigm for enabling robots to identify and
manipulate target objects through natural language instructions, yet it remains highly challenging
in cluttered or occluded scenes. Existing methods often rely on multi-stage pipelines that separate
object perception and grasping, which leads to limited cross-modal fusion, redundant computation,
and poor generalization in cluttered, occluded, or low-texture scenes. To address these limitations,
we propose GeoLanG, an end-to-end multi-task framework built upon the CLIP architecture that unifies
visual and linguistic inputs into a shared representation space for robust semantic alignment and
improved generalization. To enhance target discrimination under occlusion and low-texture
conditions, we explore a more effective use of depth information through the Depth-guided Geometric
Module (DGGM), which converts depth into explicit geometric priors and injects them into the
attention mechanism without additional computational overhead. In addition, we propose Adaptive
Dense Channel Integration, which adaptively balances the contributions of multi-layer features to
produce more discriminative and generalizable visual representations. Extensive experiments on the
OCID-VLG dataset, as well as in both simulation and real-world hardware, demonstrate that GeoLanG
enables precise and robust language-guided grasping in complex, cluttered environments, paving the
way toward more reliable multimodal robotic manipulation in real-world human-centric settings.

## Key concepts

- [[concepts/geometry-aware|Geometry Aware]]
- [[concepts/language-instructions|Language Instructions]]
- [[concepts/natural-language|Natural Language]]
- [[concepts/natural-language-instructions|Natural Language Instructions]]

## Source note

- [[sources/0556 - GeoLanG - Geometry-Aware Language-Guided Grasping with Unified RGB-D Multimodal Learning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Rui Tang, Guankun Wang, Long Bai, Huxin Gao, Jiewen Lai, Chi Kit Ng, Jiazheng Wang, Fan Zhang, Hongliang Ren

