---
doc_type: short
full_text: sources/1499 - Generative Adversarial Perturbations with Cross-paradigm Transferability on Localized Crowd Counting.md
---

# 1499. Generative Adversarial Perturbations with Cross-paradigm Transferability on Localized Crowd Counting

**Source type:** CVPR 2026 accepted paper
**Paper title:** Generative Adversarial Perturbations with Cross-paradigm Transferability on Localized Crowd Counting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Anisha_Generative_Adversarial_Perturbations_with_Cross-paradigm_Transferability_on_Localized_Crowd_Counting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Anisha_Generative_Adversarial_Perturbations_with_Cross-paradigm_Transferability_on_Localized_Crowd_Counting_CVPR_2026_paper.pdf

## Abstract-backed summary

State-of-the-art crowd counting and localization are primarily modeled using two paradigms: density
maps and point regression. Given the field's security ramifications, there is active interest in
model robustness against adversarial attacks. Recent studies have demonstrated transferability
across density-map-based approaches via adversarial patches, but cross-paradigm attacks (i.e.,
across both density map-based models and point regression-based models) remain unexplored. We
introduce a novel adversarial framework that compromises both density map and point regression
architectural paradigms through a comprehensive multi-task loss optimization. For point-regression
models, we employ scene-density-specific high-confidence logit suppression; for density-map
approaches, we use peak-targeted density map suppression. Both are combined with model-agnostic
perceptual constraints to ensure that perturbations are effective and imperceptible to the human
eye. Extensive experiments demonstrate the effectiveness of our attack, achieving on average a 7X
increase in Mean Absolute Error compared to clean images while maintaining competitive visual
quality, and successfully transferring across seven state-of-the-art crowd models with transfer
ratios ranging from 0.55 to 1.69. Our approach strikes a balance between attack effectiveness and
imperceptibility compared to state-of-the-art transferable attack strategies. The source code is
available at https://github.com/simurgh7/CrowdGen

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]

## Source note

- [[sources/1499 - Generative Adversarial Perturbations with Cross-paradigm Transferability on Localized Crowd Counting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Anisha, Alabi Mehzabin, Wang, Guangjing, Chellappan, Sriram

