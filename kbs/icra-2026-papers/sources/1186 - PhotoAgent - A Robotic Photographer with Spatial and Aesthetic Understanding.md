---
doc_type: source
venue: ICRA 2026
paper_index: 1186
---

# 1186. PhotoAgent: A Robotic Photographer with Spatial and Aesthetic Understanding

## Provenance

- arXiv: http://arxiv.org/abs/2603.22796v1
- PDF: https://arxiv.org/pdf/2603.22796v1
- Authors: Lirong Che, Zhenfeng Gan, Yanbo Chen, Junbo Tan, Xueqian Wang
- Local PDF: not downloaded

## Linked summary

- [[summaries/1186 - PhotoAgent - A Robotic Photographer with Spatial and Aesthetic Understanding]]

## Concepts

- [[concepts/control-robotic|Control Robotic]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/high-level|High Level]]
- [[concepts/semantic-understanding|Semantic Understanding]]

## Abstract

Embodied agents for creative tasks like photography must bridge the semantic gap between high-level
language commands and geometric control. We introduce PhotoAgent, an agent that achieves this by
integrating Large Multimodal Models (LMMs) reasoning with a novel control paradigm. PhotoAgent first
translates subjective aesthetic goals into solvable geometric constraints via LMM-driven,
chain-of-thought (CoT) reasoning, allowing an analytical solver to compute a high-quality initial
viewpoint. This initial pose is then iteratively refined through visual reflection within a
photorealistic internal world model built with 3D Gaussian Splatting (3DGS). This ``mental
simulation'' replaces costly and slow physical trial-and-error, enabling rapid convergence to
aesthetically superior results. Evaluations confirm that PhotoAgent excels in spatial reasoning and
achieves superior final image quality.

