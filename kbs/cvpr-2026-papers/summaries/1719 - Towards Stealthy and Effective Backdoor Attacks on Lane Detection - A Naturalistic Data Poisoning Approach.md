---
doc_type: short
full_text: sources/1719 - Towards Stealthy and Effective Backdoor Attacks on Lane Detection - A Naturalistic Data Poisoning Approach.md
---

# 1719. Towards Stealthy and Effective Backdoor Attacks on Lane Detection: A Naturalistic Data Poisoning Approach

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Stealthy and Effective Backdoor Attacks on Lane Detection: A Naturalistic Data Poisoning Approach
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liao_Towards_Stealthy_and_Effective_Backdoor_Attacks_on_Lane_Detection_A_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liao_Towards_Stealthy_and_Effective_Backdoor_Attacks_on_Lane_Detection_A_CVPR_2026_paper.pdf

## Abstract-backed summary

Deep learning-based lane detection (LD) plays a critical role in autonomous driving and advanced
driver assistance systems. However, its vulnerability to backdoor attacks presents a significant
security concern. Existing backdoor attack methods on LD often exhibit limited practical utility due
to the artificial and conspicuous nature of their triggers. To address this limitation and
investigate the impact of more ecologically valid backdoor attacks on lane detection models, we
examine the common data poisoning attack and introduce DBALD, a novel diffusion-based data poisoning
framework for generating naturalistic backdoor triggers. DBALD comprises two key components: optimal
trigger position finding and stealthy trigger generation. Given the insight that attack performance
varies depending on the trigger position, we propose a heatmap-based method to identify the optimal
trigger location, with gradient analysis to generate attack-specific heatmaps. A region-based
editing diffusion process is then applied to synthesize visually plausible triggers within the most
susceptible regions identified previously. Furthermore, to ensure scene integrity and a stealthy
attack, we introduce two loss strategies: one for preserving lane structure and another for
maintaining the consistency of the driving scene. Consequently, compared to existing attack methods,
DBALD achieves both a high attack success rate and superior stealthiness. Extensive experiments on 4
mainstream lane detection models show that DBALD exceeds state-of-the-art methods, with an average
success rate improvement of +10.87% and significantly enhanced stealthiness. The experimental
results highlight significant practical challenges in ensuring model robustness against real-world
backdoor threats in lane detection. Our data and demos are available at
https://sites.google.com/view/dbald.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/backdoor-attacks|Backdoor Attacks]]

## Source note

- [[sources/1719 - Towards Stealthy and Effective Backdoor Attacks on Lane Detection - A Naturalistic Data Poisoning Approach]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liao, Yifan, Cao, Yuxin, Zhang, Yedi, He, Wentao, Xiao, Yan, Du, Xianglong, Huang, Zhiyong, Dong, Jin Song

