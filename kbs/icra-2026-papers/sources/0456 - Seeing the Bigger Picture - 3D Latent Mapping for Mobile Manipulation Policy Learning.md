---
doc_type: source
venue: ICRA 2026
paper_index: 456
---

# 0456. Seeing the Bigger Picture: 3D Latent Mapping for Mobile Manipulation Policy Learning

## Provenance

- arXiv: http://arxiv.org/abs/2510.03885v3
- PDF: https://arxiv.org/pdf/2510.03885v3
- Authors: Sunghwan Kim, Woojeh Chung, Zhirui Dai, Dwait Bhatt, Arth Shukla, Hao Su, Yulun Tian, Nikolay Atanasov
- Local PDF: not downloaded

## Linked summary

- [[summaries/0456 - Seeing the Bigger Picture - 3D Latent Mapping for Mobile Manipulation Policy Learning]]

## Concepts

- [[concepts/agnostic-manipulation|Agnostic Manipulation]]
- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]

## Abstract

In this paper, we demonstrate that mobile manipulation policies utilizing a 3D latent map achieve
stronger spatial and temporal reasoning than policies relying solely on images. We introduce Seeing
the Bigger Picture (SBP), an end-to-end policy learning approach that operates directly on a 3D map
of latent features. In SBP, the map extends perception beyond the robot's current field of view and
aggregates observations over long horizons. Our mapping approach incrementally fuses multiview
observations into a grid of scene-specific latent features. A pre-trained, scene-agnostic decoder
reconstructs target embeddings from these features and enables online optimization of the map
features during task execution. A policy, trainable with behavior cloning or reinforcement learning,
treats the latent map as a state variable and uses global context from the map obtained via a 3D
feature aggregator. We evaluate SBP on scene-level mobile manipulation and sequential tabletop
manipulation tasks. Our experiments demonstrate that SBP (i) reasons globally over the scene, (ii)
leverages the map as long-horizon memory, and (iii) outperforms image-based policies in both
in-distribution and novel scenes, e.g., improving the success rate by 15% for the sequential
manipulation task.

