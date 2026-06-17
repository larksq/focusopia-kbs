---
doc_type: short
full_text: sources/1279 - VisualAD - Language-Free Zero-Shot Anomaly Detection via Vision Transformer.md
---

# 1279. VisualAD: Language-Free Zero-Shot Anomaly Detection via Vision Transformer

**Source type:** CVPR 2026 accepted paper
**Paper title:** VisualAD: Language-Free Zero-Shot Anomaly Detection via Vision Transformer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hou_VisualAD_Language-Free_Zero-Shot_Anomaly_Detection_via_Vision_Transformer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hou_VisualAD_Language-Free_Zero-Shot_Anomaly_Detection_via_Vision_Transformer_CVPR_2026_paper.pdf

## Abstract-backed summary

Zero-shot anomaly detection (ZSAD) requires detecting and localizing anomalies without access to
target-class anomaly samples. Mainstream methods rely on vision-language models (VLMs) such as CLIP:
they build hand-crafted or learned prompt sets for normal and abnormal semantics, then compute
image-text similarities for open-set discrimination. While effective, this paradigm depends on a
text encoder and cross-modal alignment, which can lead to training instability and parameter
redundancy. This work revisits the necessity of the text branch in ZSAD and presents VisualAD, a
purely visual framework built on Vision Transformers. We introduce two learnable tokens within a
frozen backbone to directly encode normality and abnormality. Through multi-layer self-attention,
these tokens interact with patch tokens, gradually acquiring high-level notions of normality and
anomaly while guiding patches to highlight anomaly-related cues. Additionally, we incorporate a
Spatial-Aware Cross-Attention (SCA) module and a lightweight Self-Alignment Function (SAF): SCA
injects fine-grained spatial information into the tokens, and SAF recalibrates patch features before
anomaly scoring. VisualAD achieves state-of-the-art performance on 13 zero-shot anomaly detection
benchmarks spanning industrial and medical domains, and adapts seamlessly to pretrained vision
backbones such as the CLIP image encoder and DINOv2. Our code is publicly available at
https://github.com/7HHHHH/VisualAD.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]
- [[concepts/zero-shot-anomaly-detection|Zero-Shot Anomaly Detection]]

## Source note

- [[sources/1279 - VisualAD - Language-Free Zero-Shot Anomaly Detection via Vision Transformer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hou, Yanning, Li, Peiyuan, Liu, Zirui, Wang, Yitong, Ruan, Yanran, Qiu, Jianfeng, Xu, Ke

