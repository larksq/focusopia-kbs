---
doc_type: short
full_text: sources/0299 - Linking Perception, Confidence and Accuracy in MLLMs.md
---

# 0299. Linking Perception, Confidence and Accuracy in MLLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** Linking Perception, Confidence and Accuracy in MLLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Du_Linking_Perception_Confidence_and_Accuracy_in_MLLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Du_Linking_Perception_Confidence_and_Accuracy_in_MLLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in Multi-modal Large Language Models (MLLMs) have predominantly focused on enhancing
visual \perception to improve \accuracy. However, a critical question remains unexplored: Do models
know when they do not know? Through a probing experiment, we reveal a severe \confidence
miscalibration problem in MLLMs. To address this, we propose Confidence-Driven Reinforcement
Learning (CDRL), which uses original-noise image pairs and a novel confidence-based reward to
enhance perceptual sensitivity and robustly calibrate the model's confidence. Beyond training
benefits, calibrated confidence enables more effective test-time scaling as a free lunch. We further
propose Confidence-Aware Test-Time Scaling (CA-TTS), which dynamically coordinates Self-Consistency,
Self-Reflection, and Visual Self-Check modules guided by confidence signals. An Expert Model acts in
multiple roles (e.g., Planner, Critic, Voter) to schedule these modules and provide external
verification. Our integrated framework establishes new state-of-the-art results with consistent 8.8%
gains across four benchmarks. More ablation studies demonstrate the effectiveness of each module and
scaling superiority. Our code will be released after the acception.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Source note

- [[sources/0299 - Linking Perception, Confidence and Accuracy in MLLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Du, Yuetian, Wang, Yucheng, Zhang, Rongyu, Xu, Zhijie, Yang, Boyu, Kong, Ming, Liu, Jie, Zhu, Qiang

