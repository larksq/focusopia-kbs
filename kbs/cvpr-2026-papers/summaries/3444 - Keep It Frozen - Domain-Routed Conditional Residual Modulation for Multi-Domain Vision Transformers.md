---
doc_type: short
full_text: sources/3444 - Keep It Frozen - Domain-Routed Conditional Residual Modulation for Multi-Domain Vision Transformers.md
---

# 3444. Keep It Frozen: Domain-Routed Conditional Residual Modulation for Multi-Domain Vision Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Keep It Frozen: Domain-Routed Conditional Residual Modulation for Multi-Domain Vision Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Khan_Keep_It_Frozen_Domain-Routed_Conditional_Residual_Modulation_for_Multi-Domain_Vision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Khan_Keep_It_Frozen_Domain-Routed_Conditional_Residual_Modulation_for_Multi-Domain_Vision_CVPR_2026_paper.pdf

## Abstract-backed summary

Medical imaging remains challenging due to acoustic shadows, motion blur, and indistinct boundaries,
while adapting vision models to such domains often requires heavy task-specific fine-tuning and can
degrade general-image capability. We propose DCRM-ViT, a domain-conditioned residual modulation
framework for Vision Transformers that preserves general-vision knowledge while adapting to diverse
medical and natural domains. DCRM-ViT keeps the backbone frozen and augments each block with
lightweight Residual Modulation Blocks (RMBs), whose parameters are synthesized per sample by a
Domain Router (DR) and a Parameter Synthesizer Network (PSN). The DR predicts soft domain weights
from input features, and the PSN maps them to low-rank residuals that modulate selected projections
and optionally add a domain-aware attention bias. We train the model with a bi-level optimization
scheme, where an inner loop adapts RMBs to task supervision and an outer loop updates DR, PSN, and
RMB initialization to improve cross-domain generalization. Across fine-grained classification
(Food101, SUN397, Stanford Cars) and medical segmentation (ultrasound, CT, MRI), DCRM-ViT
consistently outperforms strong baselines with modest trainable compute. Ablation studies confirm
the contribution of the proposed components. Overall, DCRM-ViT achieves strong cross-domain
performance with low overhead, requiring only 4.7 GFLOPs and 0.3 min/epoch.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/medical-imaging|Medical Imaging]]

## Source note

- [[sources/3444 - Keep It Frozen - Domain-Routed Conditional Residual Modulation for Multi-Domain Vision Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Khan, Ufaq, Nawaz, Umair, Caputo, Massimo, Bilal, Muhammad, Qadir, Junaid, Khan, Muhammad Haris

