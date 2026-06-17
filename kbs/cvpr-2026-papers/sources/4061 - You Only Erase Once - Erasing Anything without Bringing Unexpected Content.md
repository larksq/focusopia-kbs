---
doc_type: source
venue: CVPR 2026
paper_index: 4061
---

# 4061. You Only Erase Once: Erasing Anything without Bringing Unexpected Content

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_You_Only_Erase_Once_Erasing_Anything_without_Bringing_Unexpected_Content_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_You_Only_Erase_Once_Erasing_Anything_without_Bringing_Unexpected_Content_CVPR_2026_paper.pdf
- Authors: Zhu, Yixing, Zhang, Qing, Xu, Wenju, Zheng, Wei-Shi
- Local PDF: not downloaded

## Linked summary

- [[summaries/4061 - You Only Erase Once - Erasing Anything without Bringing Unexpected Content]]

## Concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]

## Abstract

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

