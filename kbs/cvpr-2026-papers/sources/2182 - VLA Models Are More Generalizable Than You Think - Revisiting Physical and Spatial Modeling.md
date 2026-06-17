---
doc_type: source
venue: CVPR 2026
paper_index: 2182
---

# 2182. VLA Models Are More Generalizable Than You Think: Revisiting Physical and Spatial Modeling

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_VLA_Models_Are_More_Generalizable_Than_You_Think_Revisiting_Physical_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_VLA_Models_Are_More_Generalizable_Than_You_Think_Revisiting_Physical_CVPR_2026_paper.pdf
- Authors: Li, Weiqi, Zhang, Quande, Zhai, Ruifeng, Lin, Liang, Wang, Guangrun
- Local PDF: not downloaded

## Linked summary

- [[summaries/2182 - VLA Models Are More Generalizable Than You Think - Revisiting Physical and Spatial Modeling]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Vision-language-action (VLA) models achieve strong in-distribution performance but degrade sharply
under novel camera viewpoints and visual perturbations. We show that this brittleness primarily
arises from misalignment in Spatial Modeling, rather than Physical Modeling. To address this, we
propose a one-shot adaptation framework that recalibrates visual representations through
lightweight, learnable updates. Our first method, Feature Token Modulation (FTM), applies a global
affine transformation to visual tokens and improves Libero viewpoint accuracy from 48.5% to 87.1%
with only 4K parameters. Building on this, Feature Linear Adaptation (FLA) introduces low-rank
updates to the ViT encoder, achieving 90.8% success with 4.7M parameters--matching LoRA-scale
finetuning at far lower cost. Together, these results reveal substantial untapped robustness in
pretrained VLA models and demonstrate that targeted, minimal visual adaptation is sufficient to
restore viewpoint generalization.

