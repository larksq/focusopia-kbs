---
doc_type: short
full_text: sources/3299 - Personalized Longitudinal Medical Report Generation via Temporally-Aware Federated Adaptation.md
---

# 3299. Personalized Longitudinal Medical Report Generation via Temporally-Aware Federated Adaptation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Personalized Longitudinal Medical Report Generation via Temporally-Aware Federated Adaptation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Personalized_Longitudinal_Medical_Report_Generation_via_Temporally-Aware_Federated_Adaptation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Personalized_Longitudinal_Medical_Report_Generation_via_Temporally-Aware_Federated_Adaptation_CVPR_2026_paper.pdf

## Abstract-backed summary

Automatic medical report generation from multimodal longitudinal imaging is crucial for clinical
diagnosis but remains challenging due to privacy constraints and evolving disease dynamics. While
federated learning (FL) enables decentralized model training without data sharing, its extension to
longitudinal medical modeling remains underexplored. Existing FL approaches overlook temporal
non-stationarity across visits and patient-specific heterogeneity, causing unstable optimization and
degraded report quality.We introduce Federated Temporal Adaptation (FTA), a new FL setting for
longitudinal medical report generation, and propose FedTAR, a framework combining
parameter-efficient personalization and meta-learned temporal aggregation. FedTAR employs a
metadata-conditioned LoRA module that generates patient-specific adapters from Gaussian-mixture
embeddings and a residual temporal aggregation scheme that adaptively weights client updates via
first-order MAML, ensuring stable and efficient optimization under temporal
heterogeneity.Experiments on J-MID (1M exams) and MIMIC-CXR demonstrate consistent improvements in
linguistic accuracy, temporal coherence, and cross-site generalization, establishing FedTAR as a
robust, privacy-preserving paradigm for federated multimodal longitudinal modeling.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3299 - Personalized Longitudinal Medical Report Generation via Temporally-Aware Federated Adaptation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, He, Togo, Ren, Ogawa, Takahiro, Hirata, Kenji, Tang, Minghui, Yoshimura, Takaaki, Sugimori, Hiroyuki, Nishioka, Noriko, Shimizu, Yukie, Kudo, Kohsuke, Haseyama, Miki

