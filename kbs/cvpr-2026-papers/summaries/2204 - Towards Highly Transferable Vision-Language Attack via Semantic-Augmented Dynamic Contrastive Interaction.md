---
doc_type: short
full_text: sources/2204 - Towards Highly Transferable Vision-Language Attack via Semantic-Augmented Dynamic Contrastive Interaction.md
---

# 2204. Towards Highly Transferable Vision-Language Attack via Semantic-Augmented Dynamic Contrastive Interaction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Highly Transferable Vision-Language Attack via Semantic-Augmented Dynamic Contrastive Interaction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Towards_Highly_Transferable_Vision-Language_Attack_via_Semantic-Augmented_Dynamic_Contrastive_Interaction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Towards_Highly_Transferable_Vision-Language_Attack_via_Semantic-Augmented_Dynamic_Contrastive_Interaction_CVPR_2026_paper.pdf

## Abstract-backed summary

With the rapid advancement and widespread application of vision-language pre-training (VLP) models,
their vulnerability to adversarial attacks has become a critical concern. In general, the
adversarial examples can typically be designed to exhibit transferable power, attacking not only
different models but also across diverse tasks. However, existing attacks on language-vision models
mainly rely on static cross-modal interactions and focus solely on disrupting positive image-text
pairs, resulting in limited cross-modal disruption and poor transferability. To address this issue,
we propose a Semantic-Augmented Dynamic Contrastive Attack (SADCA) that enhances adversarial
transferability through progressive and semantically guided perturbation. SADCA progressively
disrupts cross-modal alignment through dynamic interactions between adversarial images and texts.
This is accomplished by SADCA establishing a contrastive learning mechanism involving adversarial,
positive and negative samples, to reinforce the semantic inconsistency of the obtained
perturbations. Moreover, we empirically find that input transformations commonly used in traditional
transfer-based attacks also benefit VLPs, which motivates a semantic augmentation module that
increases the diversity and generalization of adversarial examples. Extensive experiments on
multiple datasets and models demonstrate that SADCA significantly improves adversarial
transferability and consistently surpasses state-of-the-art methods. The code is released at
https://github.com/LiYuanBoJNU/SADCA.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2204 - Towards Highly Transferable Vision-Language Attack via Semantic-Augmented Dynamic Contrastive Interaction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yuanbo, Xu, Tianyang, Hu, Cong, Zhou, Tao, Wu, Xiaojun, Kittler, Josef

