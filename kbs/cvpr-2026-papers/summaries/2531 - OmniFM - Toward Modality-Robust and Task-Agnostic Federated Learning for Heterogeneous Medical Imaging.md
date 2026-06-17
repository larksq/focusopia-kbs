---
doc_type: short
full_text: sources/2531 - OmniFM - Toward Modality-Robust and Task-Agnostic Federated Learning for Heterogeneous Medical Imaging.md
---

# 2531. OmniFM: Toward Modality-Robust and Task-Agnostic Federated Learning for Heterogeneous Medical Imaging

**Source type:** CVPR 2026 accepted paper
**Paper title:** OmniFM: Toward Modality-Robust and Task-Agnostic Federated Learning for Heterogeneous Medical Imaging
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_OmniFM_Toward_Modality-Robust_and_Task-Agnostic_Federated_Learning_for_Heterogeneous_Medical_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_OmniFM_Toward_Modality-Robust_and_Task-Agnostic_Federated_Learning_for_Heterogeneous_Medical_CVPR_2026_paper.pdf

## Abstract-backed summary

Federated learning (FL) has become a promising paradigm for collaborative medical image analysis,
yet existing frameworks remain tightly coupled to task-specific backbones and are fragile under
heterogeneous imaging modalities. Such constraints hinder real-world deployment, where institutions
vary widely in modality distributions and must support diverse downstream tasks. To address this
limitation, we propose OmniFM,a modality- and task-agnostic FL framework that unifies training
across classification,segmentation, super-resolution, visual question answering,and multimodal
fusion without re-engineering the optimization pipeline. OmniFM builds on a key frequency-domain
insight: low-frequency spectral components exhibit strong cross-modality consistency and encode
modality-invariant anatomical structures. Accordingly, OmniFM integrates(i) Global Spectral
Knowledge Retrieval to inject global frequency priors, (ii) Embedding-wise Cross-Attention Fusion to
align representations, and (iii) Prefix-Suffix Spectral Prompting to jointly condition global and
personalized cues, together regularized by a Spectral-Proximal Alignment objective that stabilizes
aggregation. Experiments on real-world datasets show that OmniFM consistently surpasses
state-of-the-art FL baselines across intra- and cross-modality heterogeneity, achieving superior
results under both fine-tuning and training-from-scratch setups.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]

## Source note

- [[sources/2531 - OmniFM - Toward Modality-Robust and Task-Agnostic Federated Learning for Heterogeneous Medical Imaging]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Meilin, Wang, Jiaying, Shan, Jing

