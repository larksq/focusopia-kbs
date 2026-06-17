---
doc_type: short
full_text: sources/3351 - TAMER - A Tri-Modal Contrastive Alignment and Multi-Scale Embedding Refinement Framework for Zero-Shot ECG Diagnosis.md
---

# 3351. TAMER: A Tri-Modal Contrastive Alignment and Multi-Scale Embedding Refinement Framework for Zero-Shot ECG Diagnosis

**Source type:** CVPR 2026 accepted paper
**Paper title:** TAMER: A Tri-Modal Contrastive Alignment and Multi-Scale Embedding Refinement Framework for Zero-Shot ECG Diagnosis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_TAMER_A_Tri-Modal_Contrastive_Alignment_and_Multi-Scale_Embedding_Refinement_Framework_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_TAMER_A_Tri-Modal_Contrastive_Alignment_and_Multi-Scale_Embedding_Refinement_Framework_CVPR_2026_paper.pdf

## Abstract-backed summary

Cardiovascular disease (CVD) diagnosis relies heavily on electrocardiograms (ECGs). However, most
existing self-supervised uni-modal methods suffer from limited representational capacity, while
multi-modal frameworks are hindered by coarse-grained semantic alignment across modalities, thus
restricting their generalizability in clinical settings. To address these limitations, we propose
TAMER, a Tri-modal contrastive Alignment and Multi-scale Embedding Refinement framework that jointly
models ECG recordings, spectrograms, and diagnostic reports. TAMER is composed of three key
components: First, the tri-modal feature encoding and projection (TFEP) module employs
modality-specific encoders to extract global and local features from ECG recordings, spectrograms,
and diagnostic reports, and projects them into latent spaces. Then, the global-local
temporal-spectral alignment (GLTSA) module captures complementary rhythm- and wave-level
characteristics via contrastive alignment and attentive interaction between temporal and spectral
modalities. Finally, the report-aware alignment and refinement (RAAR) module performs
diagnostic-level alignment and wave-level refinement with clinical reports, enabling semantic
enrichment of ECG representations.Extensive experiments on three public ECG datasets demonstrate
that TAMER achieves state-of-the-art zero-shot classification performance (AUC: 81.2%) and strong
cross-domain generalization (AUC: 83.1%), outperforming existing uni-modal and multi-modal baselines
methods.The source code is available at https://github.com/zhouxw12345/TAMER.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/temporal-action-localization|Temporal Action Localization]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/3351 - TAMER - A Tri-Modal Contrastive Alignment and Multi-Scale Embedding Refinement Framework for Zero-Shot ECG Diagnosis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Xuewei, Meng, Yajie, Zeng, Pan, Tang, Xianfang, Cui, Feifei, Jin, Qiangguo, Yang, Jialiang, Xu, Junlin

