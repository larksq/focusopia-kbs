---
doc_type: short
full_text: sources/3474 - Learning Mutual View Information Graph for Adaptive Adversarial Collaborative Perception.md
---

# 3474. Learning Mutual View Information Graph for Adaptive Adversarial Collaborative Perception

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning Mutual View Information Graph for Adaptive Adversarial Collaborative Perception
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tao_Learning_Mutual_View_Information_Graph_for_Adaptive_Adversarial_Collaborative_Perception_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tao_Learning_Mutual_View_Information_Graph_for_Adaptive_Adversarial_Collaborative_Perception_CVPR_2026_paper.pdf

## Abstract-backed summary

Collaborative perception (CP) enables data sharing among connected and autonomous vehicles (CAVs) to
enhance driving safety. However, CP systems are vulnerable to adversarial attacks where malicious
agents forge false objects via feature-level perturbations. Current defensive systems use
threshold-based consensus verification by comparing collaborative and ego detection results. Yet,
these defenses remain vulnerable to more sophisticated attack strategies that could exploit two
critical weaknesses: (i) lack of robustness against attacks with systematic timing and target region
optimization, and (ii) inadvertent disclosure of vulnerability knowledge through implicit confidence
information in shared collaboration data. In this paper, we propose MVIG attack, a novel adaptive
adversarial CP framework learning to capture vulnerability knowledge disclosed by different
defensive CP systems from a unified mutual view information graph (MVIG) representation. Our
approach combines MVIG representation with temporal graph learning to generate evolving fabrication
risk maps and employs entropy-aware vulnerability search to optimize attack location, timing and
persistence, enabling adaptive attacks with generalizability across various defensive
configurations. Extensive evaluations on OPV2V and Adv-OPV2V datasets demonstrate that MVIG attack
reduces defense success rates by up to 62% against state-of-the-art defenses while achieving 47%
lower detection for persistent attacks at 29.9 FPS, exposing critical security gaps in CP systems.
Code will be released at https://github.com/yihangtao/MVIG.git.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/collaborative-perception|Collaborative Perception]]

## Source note

- [[sources/3474 - Learning Mutual View Information Graph for Adaptive Adversarial Collaborative Perception]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tao, Yihang, Hu, Senkang, An, Haonan, Fang, Zhengru, Cao, Hangcheng, Fang, Yuguang

