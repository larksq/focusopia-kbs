---
doc_type: short
full_text: sources/1394 - MultiModalPFN - Extending Prior-Data Fitted Networks for Multimodal Tabular Learning.md
---

# 1394. MultiModalPFN: Extending Prior-Data Fitted Networks for Multimodal Tabular Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** MultiModalPFN: Extending Prior-Data Fitted Networks for Multimodal Tabular Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_MultiModalPFN_Extending_Prior-Data_Fitted_Networks_for_Multimodal_Tabular_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_MultiModalPFN_Extending_Prior-Data_Fitted_Networks_for_Multimodal_Tabular_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Recently, TabPFN has gained attention as a foundation model for tabular data. However, it struggles
to integrate heterogeneous modalities such as images and text, which are common in domains like
healthcare and marketing, thereby limiting its applicability. To address this, we present the
Multi-Modal Prior-data Fitted Network (MMPFN), which extends TabPFN to handle tabular and
non-tabular modalities in a unified manner. MMPFN comprises per-modality encoders, modality
projectors, and pre-trained foundation models. The modality projectors serve as the critical bridge,
transforming non-tabular embeddings into tabular-compatible tokens for unified processing. To this
end, we introduce a multi-head gated MLP and a cross-attention sampler that extract richer context
from non-tabular inputs while mitigates attention imbalance issue in multimodal learning. Extensive
experiments on medical and general-purpose multimodal datasets demonstrate that MMPFN consistently
outperforms competitive state-of-the-art methods and effectively exploits non-tabular modalities
alongside tabular features. These results highlight the promise of extending prior-data fitted
networks to the multimodal setting, offering a scalable and effective framework for heterogeneous
data learning.

## Key concepts

- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1394 - MultiModalPFN - Extending Prior-Data Fitted Networks for Multimodal Tabular Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Wall, Song, Chaeyoung, Kim, Hanul

