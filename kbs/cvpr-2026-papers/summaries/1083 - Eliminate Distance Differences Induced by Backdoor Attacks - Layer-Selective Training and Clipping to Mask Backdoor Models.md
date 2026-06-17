---
doc_type: short
full_text: sources/1083 - Eliminate Distance Differences Induced by Backdoor Attacks - Layer-Selective Training and Clipping to Mask Backdoor Models.md
---

# 1083. Eliminate Distance Differences Induced by Backdoor Attacks: Layer-Selective Training and Clipping to Mask Backdoor Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Eliminate Distance Differences Induced by Backdoor Attacks: Layer-Selective Training and Clipping to Mask Backdoor Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Eliminate_Distance_Differences_Induced_by_Backdoor_Attacks_Layer-Selective_Training_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Eliminate_Distance_Differences_Induced_by_Backdoor_Attacks_Layer-Selective_Training_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Federated learning (FL) enables a central server to collaboratively train a global model with
multiple clients while preserving data privacy. However, the distributed nature of FL makes the
paradigm vulnerable to backdoor attacks, as proved by numerous recent studies. Although existing
studies improve the effectiveness of backdoor attacks through optimized triggers, they have two
limitations: (1) they ignore the heterogeneous contribution of individual model layers to the
success of a backdoor; (2) they induce conspicuous differences between backdoor and clean models in
the early stages of poisoning. The limitations cause backdoor models to exhibit significant
discrepancies from clean models, making them easily detectable. To fill these gaps, we propose
LaySelFL, a novel layer-selective method to eliminate distance differences induced by the backdoor
to conceal attacks in FL. Our central insight is that different layers contribute unequally to
backdoor attacks, by localizing poisoning to layers that are most sensitive to backdoor objectives,
an attacker can reduce the model differences substantially between the backdoor and clean models.
Concretely, LaySelFL identifies sensitive layers via both dynamic and static evaluations of
parameter differences between backdoor and benign models, and then applies a targeted training
protocol and a regularized loss that constrains differences from the global model in each round.
Finally, LaySelFL performs clipping on non-poisoning layers to further mask residual differences
introduced by the attack. This strategy yields a more covert and resilient backdoor attack.
Extensive experiments show that LaySelFL increases the effectiveness of attacks by 25% and reduces
the effectiveness of defense methods to 4%.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/backdoor-attacks|Backdoor Attacks]]
- [[concepts/federated-learning|Federated Learning]]

## Source note

- [[sources/1083 - Eliminate Distance Differences Induced by Backdoor Attacks - Layer-Selective Training and Clipping to Mask Backdoor Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Xuzeng, Zhang, Tao, Tang, Xiangyun, Wang, Jiacheng, Wang, Jian, Kang, Jiawen, Liu, Jiqiang, Han, Zhen, Niyato, Dusit, Kim, Dong In

