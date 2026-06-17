---
doc_type: short
full_text: sources/1042 - Beyond Success - Refining Elegant Robot Manipulation from Mixed-Quality Data via Just-in-Time Intervention.md
---

# 1042. Beyond Success: Refining Elegant Robot Manipulation from Mixed-Quality Data via Just-in-Time Intervention

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Success: Refining Elegant Robot Manipulation from Mixed-Quality Data via Just-in-Time Intervention
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mao_Beyond_Success_Refining_Elegant_Robot_Manipulation_from_Mixed-Quality_Data_via_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mao_Beyond_Success_Refining_Elegant_Robot_Manipulation_from_Mixed-Quality_Data_via_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action (VLA) models have enabled notable progress in general-purpose robotic
manipulation, yet their learned policies often exhibit variable execution quality. We attribute this
variability to the mixed-quality nature of human demonstrations, where the implicit principles that
govern how actions should be carried out are only partially satisfied. To address this challenge, we
introduce the LIBERO-Elegant benchmark with explicit criteria for evaluating execution quality.
Using these criteria, we develop a decoupled refinement framework that improves execution quality
without modifying or retraining the base VLA policy. We formalize Elegant Execution as the
satisfaction of Implicit Task Constraints (ITCs) and train an Elegance Critic via offline Calibrated
Q-Learning to estimate the expected quality of candidate actions. At inference time, a Just-in-Time
Intervention (JITI) mechanism monitors critic confidence and intervenes only at decision-critical
moments, providing selective, on-demand refinement. Experiments on LIBERO-Elegant and real-world
manipulation tasks show that the learned Elegance Critic substantially improves execution quality,
even on unseen tasks. The proposed model enables robotic control that values not only whether tasks
succeed, but also how they are performed.

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1042 - Beyond Success - Refining Elegant Robot Manipulation from Mixed-Quality Data via Just-in-Time Intervention]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mao, Yanbo, Fu, Jianlong, Zhang, Ruoxuan, Xie, Hongxia, Yao, Meibao

