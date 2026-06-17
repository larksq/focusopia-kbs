---
doc_type: source
venue: ICRA 2026
paper_index: 1027
---

# 1027. AutoFocus-IL: VLM-Based Saliency Maps for Data-Efficient Visual Imitation Learning without Extra Human Annotations

## Provenance

- arXiv: http://arxiv.org/abs/2511.18617v2
- PDF: https://arxiv.org/pdf/2511.18617v2
- Authors: Litian Gong, Fatemeh Bahrani, Yutai Zhou, Amin Banayeeanzade, Jiachen Li, Erdem Bıyık
- Local PDF: not downloaded

## Linked summary

- [[summaries/1027 - AutoFocus-IL - VLM-Based Saliency Maps for Data-Efficient Visual Imitation Learning without Extra Human Annotations]]

## Concepts

- [[concepts/approaches-typically|Approaches Typically]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Abstract

AutoFocus-IL is a simple yet effective method to improve data efficiency and generalization in
visual imitation learning by guiding policies to attend to task-relevant features rather than
distractors and spurious correlations. Although saliency regularization has emerged as a promising
way to achieve this, existing approaches typically require costly supervision such as human gaze
data or manual saliency annotations. In contrast, AutoFocus-IL leverages vision-language models
(VLMs) to automatically identify and track key objects in demonstrations, generating temporal
saliency maps that highlight causal visual signals while suppressing distractors. These maps are
then used to regularize behavior cloning policies, yielding stronger alignment between visual
attention and task-relevant cues. Experiments in both the CARLA simulator and real-robot
manipulation tasks demonstrate that AutoFocus-IL not only outperforms standard behavior cloning but
also surpasses state-of-the-art baselines that assume privileged access to human supervision, such
as gaze data. Code, datasets, and trained policy videos are available at
https://AutoFocus-IL.github.io/.

