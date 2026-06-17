---
doc_type: short
full_text: sources/2968 - AT-VLA - Adaptive Tactile Injection for Enhanced Feedback Reaction in Vision-Language-Action Models.md
---

# 2968. AT-VLA: Adaptive Tactile Injection for Enhanced Feedback Reaction in Vision-Language-Action Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** AT-VLA: Adaptive Tactile Injection for Enhanced Feedback Reaction in Vision-Language-Action Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_AT-VLA_Adaptive_Tactile_Injection_for_Enhanced_Feedback_Reaction_in_Vision-Language-Action_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_AT-VLA_Adaptive_Tactile_Injection_for_Enhanced_Feedback_Reaction_in_Vision-Language-Action_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action (VLA) models have significantly advanced robotic agents capable of executing
diverse tasks; however, they remain limited in contact-rich manipulation scenarios that require
precise physical interactions. To address this limitation, recent studies have attempted to
incorporate tactile signals during downstream tasks, enabling pretrained VLAs to interpret tactile
feedback. Nevertheless, introducing new modalities during finetuning, which are rarely present in
the pretrain stage, may disrupt the pretrained capabilities of VLAs. In addition, the inherently
slow inference speed of VLAs hampers real-time responsiveness and limits the effective utilization
of tactile feedback for action adjustment.To overcome these challenges, we propose Adaptive Tactile
Vision-Language-Action (AT-VLA), which introduces a novel Adaptive Tactile Injection mechanism. This
mechanism dynamically determines the appropriate timing and locations for tactile injection,
incorporating only when it significantly contributes to action generation, thereby minimizing
interference with pretrained representations.Furthermore, to enable rapid and accurate tactile
responses, we propose a Tactile Reaction Dual-Stream mechanism, which decouples sensory processing
into a slow visual-language stream for low-frequency perceptual reasoning and a fast tactile control
stream for high-frequency physical interaction understanding, achieving real-time close-loop
responses within 0.04 s.Real-world experiments thoroughly validate the effectiveness of AT-VLA in
contact-rich manipulation tasks.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2968 - AT-VLA - Adaptive Tactile Injection for Enhanced Feedback Reaction in Vision-Language-Action Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Xiaoqi, Cai, Muhe, Xu, Jiadong, Zhu, Juan, Fan, Hongwei, Shen, Yan, Ren, Guangrui, Dong, Hao

