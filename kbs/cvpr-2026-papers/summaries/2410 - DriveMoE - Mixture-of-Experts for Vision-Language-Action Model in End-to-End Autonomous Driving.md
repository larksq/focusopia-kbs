---
doc_type: short
full_text: sources/2410 - DriveMoE - Mixture-of-Experts for Vision-Language-Action Model in End-to-End Autonomous Driving.md
---

# 2410. DriveMoE: Mixture-of-Experts for Vision-Language-Action Model in End-to-End Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** DriveMoE: Mixture-of-Experts for Vision-Language-Action Model in End-to-End Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_DriveMoE_Mixture-of-Experts_for_Vision-Language-Action_Model_in_End-to-End_Autonomous_Driving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_DriveMoE_Mixture-of-Experts_for_Vision-Language-Action_Model_in_End-to-End_Autonomous_Driving_CVPR_2026_paper.pdf

## Abstract-backed summary

End-to-end autonomous driving (E2E-AD) demands effective processing of multi-view sensor data and
robust handling of diverse and complex driving scenarios, particularly rare maneuvers such as
aggressive turns. The recent success of the Mixture-of-Experts (MoE) architecture in Large Language
Models (LLMs) demonstrates that expert specialization enables strong scalability. In this work, we
propose DriveMoE, a novel MoE-based E2E-AD framework, with a Scene-Specialized Vision MoE and a
Skill-Specialized Action MoE. First, we introduce Drive-p0, a Vision-Language-Action (VLA) baseline
adapted from Embodied AI for autonomous driving, which serves as the foundation model for DriveMoE.
Building on this, we strengthen perception through a carefully designed Vision MoE, where a router
adaptively selects context-relevant camera views. This mechanism is inspired by human driving
cognition, in which attention is directed to key visual cues rather than to all sensory inputs
simultaneously. Beyond perception, we introduce an Action MoE that augments the framework by
training a router to activate specialized expert modules tailored to distinct driving behaviors.
Within the Action MoE, we implement two distinct styles(Token-level Router and Trajectory-level
Router) and extensively explore their applicability in autonomous driving. In Bench2Drive
closed-loop evaluations, DriveMoE demonstrates robust performance across diverse driving scenarios,
alleviates the mode-averaging effect that limits existing models, and achieves state-of-the-art
results with significant improvements over Drive-p0. We will release our code and models of DriveMoE
and Drive-p0.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2410 - DriveMoE - Mixture-of-Experts for Vision-Language-Action Model in End-to-End Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Zhenjie, Chai, Yilin, Jia, Xiaosong, Li, Qifeng, Shao, Yuqian, Zhu, Xuekai, Su, Haisheng, Yan, Junchi

