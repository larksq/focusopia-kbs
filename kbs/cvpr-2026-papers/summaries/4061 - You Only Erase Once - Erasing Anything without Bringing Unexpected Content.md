---
doc_type: short
full_text: sources/4061 - You Only Erase Once - Erasing Anything without Bringing Unexpected Content.md
---

# 4061. You Only Erase Once: Erasing Anything without Bringing Unexpected Content

**Source type:** CVPR 2026 accepted paper
**Paper title:** You Only Erase Once: Erasing Anything without Bringing Unexpected Content
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_You_Only_Erase_Once_Erasing_Anything_without_Bringing_Unexpected_Content_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_You_Only_Erase_Once_Erasing_Anything_without_Bringing_Unexpected_Content_CVPR_2026_paper.pdf

## Abstract-backed summary

We present YOEO, an approach for object erasure. Unlike recent diffusion-based methods which
struggle to erase target objects without generating unexpected content within the masked regions due
to lack of sufficient paired training data and explicit constraint on content generation, our method
allows to produce high-quality object erasure results free of unwanted objects or artifacts while
faithfully preserving the overall context coherence to the surrounding content. We achieve this goal
by training an object erasure diffusion model on unpaired data containing only large-scale
real-world images, under the supervision of a sundries detector and a context coherence loss that
are built upon an entity segmentation model. To enable more efficient training and inference, a
diffusion distillation strategy is employed to train for a few-step erasure diffusion model.
Extensive experiments show that our method outperforms the state-of-the-art object erasure methods.
Our code is available at https://zyxunh.github.io/YOEO-ProjectPage/.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]

## Source note

- [[sources/4061 - You Only Erase Once - Erasing Anything without Bringing Unexpected Content]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Yixing, Zhang, Qing, Xu, Wenju, Zheng, Wei-Shi

