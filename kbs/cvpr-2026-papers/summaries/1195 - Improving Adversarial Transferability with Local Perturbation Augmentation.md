---
doc_type: short
full_text: sources/1195 - Improving Adversarial Transferability with Local Perturbation Augmentation.md
---

# 1195. Improving Adversarial Transferability with Local Perturbation Augmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Improving Adversarial Transferability with Local Perturbation Augmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mi_Improving_Adversarial_Transferability_with_Local_Perturbation_Augmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mi_Improving_Adversarial_Transferability_with_Local_Perturbation_Augmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Adversarial examples expose fundamental vulnerabilities within deep neural networks, and their
transferability highlights shared weaknesses across diverse models. Existing mainstream attack
methods often rely on iterative processes with various strategies to improve transferability, but
the limited knowledge of the target model restricts the success of these approaches. In this paper,
we reveal that the iterative optimization process tends to over-specialize adversarial perturbations
to the local gradient characteristics of the surrogate model, thereby hindering their
transferability to other models. To address this limitation, we propose a novel attack method called
Local Perturbation Augmentation Attack (LPAA). The key innovation of our approach lies in
constructing multiple augmented local subspaces during each iteration, which steers perturbation
updates towards a more generalizable direction, reducing over-reliance on the surrogate model.
Additionally, to improve the initial performance and overcome sensitivity to initial perturbation,
we introduce a dedicated perturbation initialization strategy that ensures the optimization process
starts from a direction with greater transferability. Compared with existing random neighborhood
sampling strategies, LPAA serves as an effective approach that leverages the characteristics of
perturbations to overcome their limitations. Extensive experiments on CNNs and ViTs demonstrate that
LPAA consistently generates highly transferable adversarial examples, significantly surpassing the
performance of state-of-the-art methods.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]

## Source note

- [[sources/1195 - Improving Adversarial Transferability with Local Perturbation Augmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mi, Jian-Xun, Zhong, Xuanhui, Li, Weisheng

