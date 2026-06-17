---
doc_type: short
full_text: sources/1225 - R$^2$TUA - Reconstruction-residual Based Targeted and Untargeted Attack Against Text-Image Person Re-Identification.md
---

# 1225. R$^2$TUA: Reconstruction-residual Based Targeted and Untargeted Attack Against Text-Image Person Re-Identification

**Source type:** CVPR 2026 accepted paper
**Paper title:** R$^2$TUA: Reconstruction-residual Based Targeted and Untargeted Attack Against Text-Image Person Re-Identification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_R2TUA_Reconstruction-residual_Based_Targeted_and_Untargeted_Attack_Against_Text-Image_Person_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_R2TUA_Reconstruction-residual_Based_Targeted_and_Untargeted_Attack_Against_Text-Image_Person_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-Image Person Re-Identification (TI-ReID) is widely deployed in intelligent surveillance. Built
on deep neural networks and vision-language models, TI-ReID models inherit vulnerabilities to
adversarial attacks, posing security risks. Yet its security remains less explored than retrieval
accuracy, and its robustness to adversarial attacks is largely unexplored. To fill this gap, we
propose Reconstruction-residual based Targeted and Untargeted Attack (R^2TUA), which generates
perturbations from an image and adversarial prompt that mislead TI-ReID into matching the perturbed
image with the adversarial identity. To precisely inject identity attributes into perturbations and
achieve fine-grained targeted attack, R^2TUA proposes Transformer-based Gradual Multimodal Fusion
(TGMF) that fuses image and adversarial prompt progressively across layers with tunable cross-modal
weight. In addition, we propose a fully differentiable Soft Clamp Function (SCF), ensuring
perturbations remain inconspicuous while avoiding local gradient vanishing effects that would trap
training into suboptimal local minima. To further align perturbed images with the adversarial text
descriptions while leading them to mismatch their original descriptions, R^2TUA employs (PPLs) and
matching losses during training. Extensive evaluations across multiple datasets and models
demonstrate the superior untargeted attack and targeted attack performance of R^2TUA. It also
exhibits strong adaptability and transferability against black-box models, outperforming all related
attacks across multiple tasks.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/person-re-identification|Person Re-Identification]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1225 - R$^2$TUA - Reconstruction-residual Based Targeted and Untargeted Attack Against Text-Image Person Re-Identification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yubo, Lu, Yan, Liu, Bin, Li, Xulin, Niu, Jixiang

