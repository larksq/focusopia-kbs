---
doc_type: short
full_text: sources/1119 - Attack for Defense - Adversarial Agents for Point Prompt Optimization Empowering Segment Anything Model.md
---

# 1119. Attack for Defense: Adversarial Agents for Point Prompt Optimization Empowering Segment Anything Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** Attack for Defense: Adversarial Agents for Point Prompt Optimization Empowering Segment Anything Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Attack_for_Defense_Adversarial_Agents_for_Point_Prompt_Optimization_Empowering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Attack_for_Defense_Adversarial_Agents_for_Point_Prompt_Optimization_Empowering_CVPR_2026_paper.pdf

## Abstract-backed summary

Prompt quality plays a critical role in the performance of the Segment Anything Model (SAM), yet
existing approaches often rely on heuristic or manually crafted prompts, limiting scalability and
generalization. In this paper, we propose Point Prompt Defender, an adversarial reinforcement
learning framework that adopts an attack-for-defense paradigm to automatically optimize point
prompts. We construct a task-agnostic point prompt environment by representing image patches as
nodes in a dual-space graph, where edges encode both physical and semantic distances. Within this
environment, an attacker agent learns to activate a subset of prompts that maximally degrade SAM's
segmentation performance, while a defender agent learns to suppress these disruptive prompts and
restore accuracy. Both agents are trained using Deep Q-Networks with a reward signal based on
segmentation quality variation. During inference, only the defender is deployed to refine arbitrary
coarse prompt sets, enabling enhanced SAM segmentation performance across diverse tasks without
retraining. Extensive experiments show that Point Prompt Defender effectively improves SAM's
robustness and generalization, establishing a flexible, interpretable, and plug-and-play framework
for prompt-based segmentation.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/backdoor-attacks|Backdoor Attacks]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1119 - Attack for Defense - Adversarial Agents for Point Prompt Optimization Empowering Segment Anything Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Xueyu, Zhang, Xiaoyi, Liu, Meilin, Shi, Guangze, Shen, Jia, Wang, Yujie, Zhao, Cai, He, Ziyuan, Wu, Yongfei, Wei, Mingqiang, Chen, Yongle

