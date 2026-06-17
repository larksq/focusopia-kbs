---
doc_type: short
full_text: sources/0467 - Action Motifs - Self-Supervised Hierarchical Representation of Human Body Movements.md
---

# 0467. Action Motifs: Self-Supervised Hierarchical Representation of Human Body Movements

**Source type:** CVPR 2026 accepted paper
**Paper title:** Action Motifs: Self-Supervised Hierarchical Representation of Human Body Movements
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kinoshita_Action_Motifs_Self-Supervised_Hierarchical_Representation_of_Human_Body_Movements_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kinoshita_Action_Motifs_Self-Supervised_Hierarchical_Representation_of_Human_Body_Movements_CVPR_2026_paper.pdf

## Abstract-backed summary

Effective human behavior modeling requires a representation of the human body movement that
capitalizes on its compositionality. We propose a hierarchical representation consisting of Action
Atoms that capture the atomic joint movements and Action Motifs that are formed by their temporal
compositions and encode similar body movements found across different overall human actions. We
derive A4Mer, a nested latent Transformer to learn this hierarchical representation from human pose
data in a fully self-supervised manner. A4Mer splits a 3D pose sequence into variable-length
segments and represents each segment as a single latent token (Action Atoms). Through bottom-up
representation learning, temporal patterns composed of these Action Atoms, which capture meaningful
temporal spans of reusable, semantic segments of body movements, naturally emerge (Action Motifs).
A4Mer achieves this with a unified pretext task of masked token prediction in their respective
latent spaces. We also introduce Action Motif Dataset (AMD), a large-scale dataset of multi-view
human behavior videos with full SMPL annotations. We introduce a novel use of cameras by mounting
them on the feet to achieve their frame-wise annotations despite frequent and heavy body occlusions.
Experimental results demonstrate the effectiveness of A4Mer for extracting meaningful Action Motifs,
which significantly benefit human behavior modeling tasks including action recognition, motion
prediction, and motion interpolation.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0467 - Action Motifs - Self-Supervised Hierarchical Representation of Human Body Movements]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kinoshita, Genki, Nakamura, Shu, Kawahara, Ryo, Nobuhara, Shohei, Kawanishi, Yasutomo, Nishino, Ko

