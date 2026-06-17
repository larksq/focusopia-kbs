---
doc_type: short
full_text: sources/1491 - PowerCLIP - Powerset Alignment for Contrastive Pre-Training.md
---

# 1491. PowerCLIP: Powerset Alignment for Contrastive Pre-Training

**Source type:** CVPR 2026 accepted paper
**Paper title:** PowerCLIP: Powerset Alignment for Contrastive Pre-Training
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kawamura_PowerCLIP_Powerset_Alignment_for_Contrastive_Pre-Training_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kawamura_PowerCLIP_Powerset_Alignment_for_Contrastive_Pre-Training_CVPR_2026_paper.pdf

## Abstract-backed summary

Contrastive pre-training frameworks such as CLIP have demonstrated impressive zero-shot performance
across a range of vision-language tasks. Recent studies have shown that aligning individual text
tokens with specific image patches or regions enhances fine-grained compositional understanding.
However, it remains challenging to capture compositional semantics spanning multiple image
regions.To address this limitation, we propose PowerCLIP, a novelcontrastive pre-training framework
enhanced by powerset alignment, which exhaustively optimizes region-to-phrase alignments by
minimizing the loss defined between powersets of image regions and textual parse trees.As this
approach increases computational complexity exponentially due to the combinatorial explosion in the
number of region subsets, we introduce efficient non-linear aggregators (NLAs) that reduce
complexity from \mathit \mathcal O (2^ M ) to \mathit \mathcal O (M) with respect to the number of
regions M, provably approximating the exact loss value with arbitrary precision.Our extensive
experiments demonstrate that PowerCLIPoutperforms state-of-the-art methodsin zero-shot
classification and retrieval tasks, underscoring compositionality and robustness of our approach.
Our code will be made publicly available.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/1491 - PowerCLIP - Powerset Alignment for Contrastive Pre-Training]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kawamura, Masaki, Inoue, Nakamasa, Yanagi, Rintaro, Kataoka, Hirokatsu, Yokota, Rio

