---
doc_type: short
full_text: sources/3497 - Superman - Unifying Skeleton and Vision for Human Motion Perception and Generation.md
---

# 3497. Superman: Unifying Skeleton and Vision for Human Motion Perception and Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Superman: Unifying Skeleton and Vision for Human Motion Perception and Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Superman_Unifying_Skeleton_and_Vision_for_Human_Motion_Perception_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Superman_Unifying_Skeleton_and_Vision_for_Human_Motion_Perception_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Human motion analysis tasks, such as temporal 3D pose estimation, motion prediction, and motion
in-betweening, play an essential role in computer vision. However, current paradigms suffer from
severe fragmentation. First, the field is split between "perception" models that understand motion
from video but only output text, and "generation" models that cannot perceive from raw visual input.
Second, generative MLLMs are often limited to single-frame, static poses using dense, parametric
SMPL models, failing to handle temporal motion. Third, existing motion vocabularies are built from
skeleton data alone, severing the link to the visual domain. To address these challenges, we
introduce Superman, a unified framework that bridges visual perception with temporal, skeleton-based
motion generation. Our solution is twofold. First, to overcome the modality disconnect, we propose a
Vision-Guided Motion Tokenizer. Leveraging the natural geometric alignment between 3D skeletons and
visual data, this module pioneers robust joint learning from both modalities, creating a unified,
cross-modal motion vocabulary. Second, grounded in this motion language, a single, unified MLLM
architecture is trained to handle all tasks. This module flexibly processes diverse, temporal
inputs, unifying 3D skeleton pose estimation from video (perception) with skeleton-based motion
prediction and in-betweening (generation). Extensive experiments on standard benchmarks, including
Human3.6M, demonstrate that our unified method achieves state-of-the-art or competitive performance
across all motion tasks. This showcases a more efficient and scalable path for generative motion
analysis using skeletons.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3497 - Superman - Unifying Skeleton and Vision for Human Motion Perception and Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xinshun, Li, Peiming, Wang, Ziyi, Fang, Zhongbin, Deng, Zhichao, Wu, Songtao, Li, Jason, Liu, Mengyuan

