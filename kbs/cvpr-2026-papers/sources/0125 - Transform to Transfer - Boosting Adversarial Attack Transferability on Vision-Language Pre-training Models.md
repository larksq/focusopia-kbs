---
doc_type: source
venue: CVPR 2026
paper_index: 125
---

# 0125. Transform to Transfer: Boosting Adversarial Attack Transferability on Vision-Language Pre-training Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Transform_to_Transfer_Boosting_Adversarial_Attack_Transferability_on_Vision-Language_Pre-training_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Transform_to_Transfer_Boosting_Adversarial_Attack_Transferability_on_Vision-Language_Pre-training_CVPR_2026_paper.pdf
- Authors: Li, Yang, Yin, Jia-Li, Lin, Luojun, Lin, Wei
- Local PDF: not downloaded

## Linked summary

- [[summaries/0125 - Transform to Transfer - Boosting Adversarial Attack Transferability on Vision-Language Pre-training Models]]

## Concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Vision-Language Pre-training (VLP) models, while achieving state-of-the-art performance on various
multimodal tasks, exhibit significant vulnerability to multimodal adversarial examples. In black-box
attack scenarios of VLP models, a key challenge lies in the limited transferability of these
adversarial examples. Existing methods to enhance transferability often suffer from an excessive
dependence on the source model and a reliance on limited and fixed transformation techniques. To
overcome these limitations, we propose a novel Transform to Transfer Attack (TTA) method. Our
approach introduces a learnable transformation mechanism that adaptively selects optimal
combinations of transformations to maximize input diversity, and incorporates integrated gradients
to mitigate over-reliance on the source model, thereby refining the attack optimization process.
Extensive experiments demonstrate that TTA achieves outstanding attack performance in downstream
tasks, outperforming current state-of-the-art attack methods across different VLP architectures.

