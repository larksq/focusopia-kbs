---
doc_type: short
full_text: sources/2351 - CARI4D - Category Agnostic 4D Reconstruction of Human-Object Interaction.md
---

# 2351. CARI4D: Category Agnostic 4D Reconstruction of Human-Object Interaction

**Source type:** CVPR 2026 accepted paper
**Paper title:** CARI4D: Category Agnostic 4D Reconstruction of Human-Object Interaction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_CARI4D_Category_Agnostic_4D_Reconstruction_of_Human-Object_Interaction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_CARI4D_Category_Agnostic_4D_Reconstruction_of_Human-Object_Interaction_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate capture of human-object interaction from ubiquitous sensors like RGB cameras is important
for applications in human understanding, gaming, and robot learning. However, inferring 4D
interactions from a single RGB view is highly challenging due to the unknown object and human
information, depth ambiguity, occlusion, and complex motion, which hinder consistent 3D and temporal
reconstruction. Previous methods simplify the setup by assuming ground truth object template or
constraining to a limited set of object categories. We present CARI4D, the first category-agnostic
method that reconstructs spatially and temporarily consistent 4D human-object interaction at metric
scale from monocular RGB videos. To this end, we propose a pose hypothesis selection algorithm that
robustly integrates the individual predictions from foundation models, jointly refine them through a
learned render-and-compare paradigm to ensure spatial, temporal and pixel alignment, and finally
reasoning about intricate contacts for further refinement satisfying physical constraints.
Experiments show that our method outperforms prior art by 35% on in-distribution dataset and 36% on
unseen dataset in terms of reconstruction error. Our model generalizes beyond the training
categories and thus can be applied zero-shot to in-the-wild internet videos. Our code and pretrained
models will be publicly released.

## Key concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/human-object-interaction|Human-Object Interaction]]

## Source note

- [[sources/2351 - CARI4D - Category Agnostic 4D Reconstruction of Human-Object Interaction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xie, Xianghui, Wen, Bowen, Chang, Yan, Rabeti, Hesam, Li, Jiefeng, Yuan, Ye, Pons-Moll, Gerard, Birchfield, Stan

