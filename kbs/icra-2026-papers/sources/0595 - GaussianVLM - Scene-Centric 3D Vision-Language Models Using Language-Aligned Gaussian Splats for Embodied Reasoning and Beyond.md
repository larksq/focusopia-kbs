---
doc_type: source
venue: ICRA 2026
paper_index: 595
---

# 0595. GaussianVLM: Scene-Centric 3D Vision-Language Models Using Language-Aligned Gaussian Splats for Embodied Reasoning and Beyond

## Provenance

- arXiv: http://arxiv.org/abs/2507.00886v1
- PDF: https://arxiv.org/pdf/2507.00886v1
- Authors: Anna-Maria Halacheva, Jan-Nico Zaech, Xi Wang, Danda Pani Paudel, Luc Van Gool
- Local PDF: not downloaded

## Linked summary

- [[summaries/0595 - GaussianVLM - Scene-Centric 3D Vision-Language Models Using Language-Aligned Gaussian Splats for Embodied Reasoning and Beyond]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/language-action|Language Action]]

## Abstract

As multimodal language models advance, their application to 3D scene understanding is a fast-growing
frontier, driving the development of 3D Vision-Language Models (VLMs). Current methods show strong
dependence on object detectors, introducing processing bottlenecks and limitations in taxonomic
flexibility. To address these limitations, we propose a scene-centric 3D VLM for 3D Gaussian splat
scenes that employs language- and task-aware scene representations. Our approach directly embeds
rich linguistic features into the 3D scene representation by associating language with each Gaussian
primitive, achieving early modality alignment. To process the resulting dense representations, we
introduce a dual sparsifier that distills them into compact, task-relevant tokens via task-guided
and location-guided pathways, producing sparse, task-aware global and local scene tokens. Notably,
we present the first Gaussian splatting-based VLM, leveraging photorealistic 3D representations
derived from standard RGB images, demonstrating strong generalization: it improves performance of
prior 3D VLM five folds, in out-of-the-domain settings.

