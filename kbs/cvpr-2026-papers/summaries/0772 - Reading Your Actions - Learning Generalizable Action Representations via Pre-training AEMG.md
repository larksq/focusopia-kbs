---
doc_type: short
full_text: sources/0772 - Reading Your Actions - Learning Generalizable Action Representations via Pre-training AEMG.md
---

# 0772. Reading Your Actions: Learning Generalizable Action Representations via Pre-training AEMG

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reading Your Actions: Learning Generalizable Action Representations via Pre-training AEMG
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Reading_Your_Actions_Learning_Generalizable_Action_Representations_via_Pre-training_AEMG_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Reading_Your_Actions_Learning_Generalizable_Action_Representations_via_Pre-training_AEMG_CVPR_2026_paper.pdf

## Abstract-backed summary

A fundamental role in decoding human motor intent and enabling intuitive human-computer interaction
is played by electromyography (EMG). However, its generalization capability across subjects,
devices, and tasks remains substantially limited by data heterogeneity, label scarcity, and the lack
of a unified representational framework. To bridge this gap, we propose Any Electromyography (AEMG),
the first large-scale, self-supervised representation learning framework for EMG. AEMG
reconceptualizes neuromuscular dynamics linguistically, utilizing a novel Neuromuscular Contraction
Tokenizer (NCT) to translate discrete muscle contractions into structural words and temporal
activation patterns into coherent sentences. Furthermore, we compile the largest cross-device EMG
signal vocabulary to date, enabling seamless transfer across arbitrary channel topologies and
sampling rates. Experiments demonstrate that AEMG improves the zero-shot leave-one-subject-out
(LOSO) accuracy by 5.79--9.25% compared to six state-of-the-art baselines, and achieves more than
90% few-shot adaptation performance with only 5% of target user data. Our work has proposed the
concept of EMG signals as a cross-device physiological language, learned their grammar from massive
amounts of data, and laid the groundwork for a single-training, universally applicable EMG
foundation model. Our code, demos, and more resources are available at
https://github.com/AEMG-series/AEMG.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0772 - Reading Your Actions - Learning Generalizable Action Representations via Pre-training AEMG]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Zhenghao, Yao, Huilin, Wang, Kaikai, Shu, Lin

