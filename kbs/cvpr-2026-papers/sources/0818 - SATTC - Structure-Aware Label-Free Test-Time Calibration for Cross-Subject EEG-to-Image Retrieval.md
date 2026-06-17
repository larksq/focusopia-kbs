---
doc_type: source
venue: CVPR 2026
paper_index: 818
---

# 0818. SATTC: Structure-Aware Label-Free Test-Time Calibration for Cross-Subject EEG-to-Image Retrieval

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_SATTC_Structure-Aware_Label-Free_Test-Time_Calibration_for_Cross-Subject_EEG-to-Image_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_SATTC_Structure-Aware_Label-Free_Test-Time_Calibration_for_Cross-Subject_EEG-to-Image_Retrieval_CVPR_2026_paper.pdf
- Authors: Huang, Qunjie, Zhu, Weina
- Local PDF: not downloaded

## Linked summary

- [[summaries/0818 - SATTC - Structure-Aware Label-Free Test-Time Calibration for Cross-Subject EEG-to-Image Retrieval]]

## Concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Abstract

Cross-subject EEG-to-image retrieval for visual decoding is challenged by subject shift and hubness
in the embedding space, which distort similarity geometry and destabilize top-k rankings, making
small-k shortlists unreliable. We introduce SATTC (Structure-Aware Test-Time Calibration), a
label-free calibration head that operates directly on the similarity matrix of frozen EEG and image
encoders. SATTC combines a geometric expert-subject-adaptive whitening of EEG embeddings with an
adaptive variant of Cross-domain Similarity Local Scaling (CSLS)--and a structural expert built from
mutual nearest neighbors, bidirectional top-k ranks, and class popularity, fused via a simple
Product-of-Experts rule. On THINGS-EEG under a strict leave-one-subject-out protocol, standardized
inference with cosine similarities, l2-normalized embeddings, and candidate whitening already yields
a strong cross-subject baseline over the original ATM retrieval setup. Building on this baseline,
SATTC further improves Top-1 and Top-5 accuracy, reduces hubness and per-class imbalance, and
produces more reliable small-k shortlists. These gains transfer across multiple EEG encoders,
supporting SATTC as an encoder-agnostic, label-free test-time calibration layer for cross-subject
neural decoding. Code is available at https://github.com/QunjieHuang/SATTC-CVPR2026

