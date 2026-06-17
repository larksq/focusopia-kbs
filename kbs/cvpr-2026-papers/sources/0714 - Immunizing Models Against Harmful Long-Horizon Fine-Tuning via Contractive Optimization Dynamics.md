---
doc_type: source
venue: CVPR 2026
paper_index: 714
---

# 0714. Immunizing Models Against Harmful Long-Horizon Fine-Tuning via Contractive Optimization Dynamics

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sarker_Immunizing_Models_Against_Harmful_Long-Horizon_Fine-Tuning_via_Contractive_Optimization_Dynamics_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sarker_Immunizing_Models_Against_Harmful_Long-Horizon_Fine-Tuning_via_Contractive_Optimization_Dynamics_CVPR_2026_paper.pdf
- Authors: Sarker, Najibul Haque, Ibn Abdul Hakim, Zaber, Asgarov, Ali, Tang, Chia-Wei, Ishmam, Alvi Md, Thomas, Chris
- Local PDF: not downloaded

## Linked summary

- [[summaries/0714 - Immunizing Models Against Harmful Long-Horizon Fine-Tuning via Contractive Optimization Dynamics]]

## Concepts

- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

Fine-tuning has become the default way to adapt powerful foundation models, but this also enables
low-cost repurposing for harmful objectives. Existing immunization methods try to optimize local
geometry or simulate short attacker horizons, and penalize observed loss drops. However, in
practice, downstream tuners run thousands of updates and overcome these short-horizon defenses.In
this paper, we propose CLAMP (Contractive Long-horizon Attacker Mitigation via Progress-bounding),
an immunization method that traps harmful fine-tuning by shaping the attacker's optimization
dynamics rather than only the initial landscape. Our key idea is to make harmful training locally
contractive, making each update smaller than the last. This yields a closed-form bound on the
attacker's training beyond the attacker's simulated training steps. We also introduce a Hessian-free
directional curvature penalty, to create adversarial landscapes along harmful descent directions.
Our bi-level objective minimizes the attacker's predicted improvement from train step zero to
infinity. Experiments show our method withstands long-horizon fine-tuning across classification,
generative, and autoregressive settings, substantially reduces harmful task adaptation, while
preserving benign utility and fine-tuneability.

