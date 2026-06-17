---
doc_type: short
full_text: sources/2688 - ChordEdit - One-Step Low-Energy Transport for Image Editing.md
---

# 2688. ChordEdit: One-Step Low-Energy Transport for Image Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** ChordEdit: One-Step Low-Energy Transport for Image Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_ChordEdit_One-Step_Low-Energy_Transport_for_Image_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_ChordEdit_One-Step_Low-Energy_Transport_for_Image_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

The advent of one-step text-to-image (T2I) models offers unprecedented synthesis speed. However,
their application to text-guided image editing remains severely hampered, as forcing existing
training-free editors into a single inference step fails. This failure manifests as severe object
distortion and a critical loss of consistency in non-edited regions, resulting from the high-energy,
erratic trajectories produced by naive vector arithmetic on the models' structured fields. To
address this problem, we introduce ChordEdit, a model agnostic, training-free, and inversion-free
method that facilitates high-fidelity one-step editing. We recast editing as a transport problem
between the source and target distributions defined by the source and target text prompts.
Leveraging dynamic optimal transport theory, we derive a principled, low-energy control strategy.
This strategy yields a smoothed, variance-reduced editing field that is inherently stable,
facilitating the field to be traversed in a single, large integration step. A theoretically grounded
and experimentally validated approach allows ChordEdit to deliver fast, lightweight and precise
edits, finally achieving true real-time editing on these challenging models.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2688 - ChordEdit - One-Step Low-Energy Transport for Image Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Liangsi, Chen, Xuhang, Guo, Minzhe, Li, Shichu, Wang, Jingchao, Shi, Yang

