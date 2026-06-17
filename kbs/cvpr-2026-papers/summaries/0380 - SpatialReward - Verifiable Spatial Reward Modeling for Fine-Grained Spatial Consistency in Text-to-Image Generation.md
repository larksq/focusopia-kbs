---
doc_type: short
full_text: sources/0380 - SpatialReward - Verifiable Spatial Reward Modeling for Fine-Grained Spatial Consistency in Text-to-Image Generation.md
---

# 0380. SpatialReward: Verifiable Spatial Reward Modeling for Fine-Grained Spatial Consistency in Text-to-Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SpatialReward: Verifiable Spatial Reward Modeling for Fine-Grained Spatial Consistency in Text-to-Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_SpatialReward_Verifiable_Spatial_Reward_Modeling_for_Fine-Grained_Spatial_Consistency_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_SpatialReward_Verifiable_Spatial_Reward_Modeling_for_Fine-Grained_Spatial_Consistency_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in text-to-image (T2I) generation via reinforcement learning (RL) have benefited
from reward models that assess semantic alignment and visual quality. However, most existing reward
models pay limited attention to fine-grained spatial relationships, often producing images that
appear plausible overall yet contain inaccuracies in object positioning. In this work, we present
SpatialReward, a verifiable reward model explicitly designed to evaluate spatial layouts in
generated images. SpatialReward adopts a multi-stage pipeline: a Prompt Decomposer extracts
entities, attributes, and spatial metadata from free-form prompts; expert detectors provide accurate
visual grounding of object positions and attributes; and a vision-language model applies
chain-of-thought reasoning over grounded observations to assess complex spatial relations that are
challenging for rule-based methods. To more comprehensively evaluate spatial relationships in
generated images, we introduce SpatRelBench, a benchmark covering object attributes, orientation,
inter-object relations, and rendered text placement. Experiments on Stable Diffusion and FLUX show
that incorporating SpatialReward into RL training consistently improves spatial consistency and
overall generation quality, with results aligned more closely to human judgments. These findings
indicate that verifiable reward models hold considerable potential for enabling more accurate and
controllable optimization in text-to-image generation models.

## Key concepts

- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0380 - SpatialReward - Verifiable Spatial Reward Modeling for Fine-Grained Spatial Consistency in Text-to-Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Sashuai, Zhou, Qiang, Ma, Junpeng, Cao, Yue, Hu, Ruofan, Zhang, Ziang, Yang, Xiaoda, Wang, Zhibin, Song, Jun, Yu, Cheng, Zheng, Bo, Zhao, Zhou

