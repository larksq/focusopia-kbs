---
doc_type: source
venue: CVPR 2026
paper_index: 4069
---

# 4069. E3AD: An Emotion-Aware Vision-Language-Action Model for Human-Centric End-to-End Autonomous Driving

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_E3AD_An_Emotion-Aware_Vision-Language-Action_Model_for_Human-Centric_End-to-End_Autonomous_Driving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_E3AD_An_Emotion-Aware_Vision-Language-Action_Model_for_Human-Centric_End-to-End_Autonomous_Driving_CVPR_2026_paper.pdf
- Authors: Tang, Yihong, Liao, Haicheng, Nie, Tong, He, Junlin, Qu, Ao, Chen, Kehua, Ma, Wei, Li, Zhenning, Sun, Lijun, Xu, Chengzhong
- Local PDF: not downloaded

## Linked summary

- [[summaries/4069 - E3AD - An Emotion-Aware Vision-Language-Action Model for Human-Centric End-to-End Autonomous Driving]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

End-to-end autonomous driving (AD) systems increasingly adopt vision-language-action (VLA) models,
yet they ignore the passenger's emotional state, which is central to comfort and AD acceptance. We
introduce Open-Domain End-to-End (OD-E2E) AD, where an autonomous vehicle must interpret free-form
natural-language commands, infer the emotion, and plan a physically feasible trajectory. We propose
E3AD, an emotion-aware VLA framework that augments semantic understanding with two cognitively
inspired components: a continuous Valence-Arousal-Dominance (VAD) emotion model that captures tone
and urgency from language, and a dual-pathway spatial reasoning module that fuses egocentric and
allocentric views for human-like spatial cognition. A consistency-oriented training scheme,
combining modality pretraining with preference-based alignment, further enforces coherence between
emotional intent and driving actions. Across real-world datasets, E3AD improves visual grounding and
waypoint planning and achieves state-of-the-art (SOTA) VAD correlation for emotion estimation. These
results show that injecting emotion into VLA-style driving yields more human-aligned grounding,
planning, and feedback.

