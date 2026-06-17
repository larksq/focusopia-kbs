---
doc_type: source
venue: CVPR 2026
paper_index: 2434
---

# 2434. ReMoT: Reinforcement Learning with Motion Contrast Triplets

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wan_ReMoT_Reinforcement_Learning_with_Motion_Contrast_Triplets_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wan_ReMoT_Reinforcement_Learning_with_Motion_Contrast_Triplets_CVPR_2026_paper.pdf
- Authors: Wan, Cong, Guo, Zeyu, Li, Jiangyang, Dong, Songlin, Bai, Yifan, Peng, Lin, Ma, Zhiheng, Gong, Yihong
- Local PDF: not downloaded

## Linked summary

- [[summaries/2434 - ReMoT - Reinforcement Learning with Motion Contrast Triplets]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

We present ReMoT, a unified training paradigm to systematically address the fundamental shortcomings
of VLMs in spatio-temporal consistency--a critical failure point in navigation, robotics, and
autonomous driving. ReMoT integrates two core components: (i) A rule-based automatic framework that
generates ReMoT-16K, a large-scale (16.5K triplets) motion-contrast dataset derived from video
meta-annotations, surpassing costly manual or model-based generation. (ii) Group Relative Policy
Optimization, which we empirically validate, yields optimal performance and data efficiency for
learning this contrastive reasoning, far exceeding standard Supervised Fine-Tuning. We also
construct the first benchmark for fine-grained motion contrast triplets to measure a VLM's
discrimination of subtle motion attributes (e.g., opposing directions). The resulting model achieves
SOTA performance on our new benchmark and multiple standard VLM benchmarks, culminating in a
remarkable 25.1 performance leap on spatio-temporal reasoning tasks.

