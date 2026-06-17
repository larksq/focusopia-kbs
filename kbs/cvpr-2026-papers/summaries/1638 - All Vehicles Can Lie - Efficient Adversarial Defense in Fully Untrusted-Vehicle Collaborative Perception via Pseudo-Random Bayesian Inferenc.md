---
doc_type: short
full_text: sources/1638 - All Vehicles Can Lie - Efficient Adversarial Defense in Fully Untrusted-Vehicle Collaborative Perception via Pseudo-Random Bayesian Inferenc.md
---

# 1638. All Vehicles Can Lie: Efficient Adversarial Defense in Fully Untrusted-Vehicle Collaborative Perception via Pseudo-Random Bayesian Inference

**Source type:** CVPR 2026 accepted paper
**Paper title:** All Vehicles Can Lie: Efficient Adversarial Defense in Fully Untrusted-Vehicle Collaborative Perception via Pseudo-Random Bayesian Inference
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_All_Vehicles_Can_Lie_Efficient_Adversarial_Defense_in_Fully_Untrusted-Vehicle_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_All_Vehicles_Can_Lie_Efficient_Adversarial_Defense_in_Fully_Untrusted-Vehicle_CVPR_2026_paper.pdf

## Abstract-backed summary

Collaborative perception (CP) enables multiple vehicles to augment their individual perception
capacities through the exchange of feature-level sensory data. However, this fusion mechanism is
inherently vulnerable to adversarial attacks, especially in fully untrusted-vehicle environments.
Existing defense approaches often assume a trusted ego vehicle as a reference or incorporate
additional binary classifiers. These assumptions limit their practicality in real-world deployments
due to the questionable trustworthiness of ego vehicles, the requirement for real-time detection,
and the need for generalizability across diverse scenarios. To address these challenges, we propose
a novel Pseudo-Random Bayesian Inference (PRBI) framework, a first efficient defense method tailored
for fully untrusted-vehicle CP. PRBI detects adversarial behavior by leveraging temporal perceptual
discrepancies, using the reliable perception from the preceding frame as a dynamic reference.
Additionally, it employs a pseudo-random grouping strategy that requires only two verifications per
frame, while applying Bayesian inference to estimate both the number and identities of malicious
vehicles. Theoretical analysis has proven the convergence and stability of the proposed PRBI
framework. Extensive experiments show that PRBI requires only 2.5 verifications per frame on
average, outperforming existing methods significantly, and restores detection precision to between
79.4% and 86.9% of pre-attack levels.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/collaborative-perception|Collaborative Perception]]

## Source note

- [[sources/1638 - All Vehicles Can Lie - Efficient Adversarial Defense in Fully Untrusted-Vehicle Collaborative Perception via Pseudo-Random Bayesian Inferenc]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Yi, Wu, Libing, Zhang, Zhuangzhuang, Qiu, Jing, Huo, Lijuan, Feng, Jiaqi

