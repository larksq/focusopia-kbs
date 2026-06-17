---
doc_type: source
venue: CVPR 2026
paper_index: 2881
---

# 2881. VidEoMT: Your ViT is Secretly Also a Video Segmentation Model

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Norouzi_VidEoMT_Your_ViT_is_Secretly_Also_a_Video_Segmentation_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Norouzi_VidEoMT_Your_ViT_is_Secretly_Also_a_Video_Segmentation_Model_CVPR_2026_paper.pdf
- Authors: Norouzi, Narges, Zulfikar, Idil Esen, Cavagnero, Niccolò, Kerssies, Tommie, Leibe, Bastian, Dubbelman, Gijs, de Geus, Daan
- Local PDF: not downloaded

## Linked summary

- [[summaries/2881 - VidEoMT - Your ViT is Secretly Also a Video Segmentation Model]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Existing online video segmentation models typically combine a per-frame segmenter with complex
specialized tracking modules. While effective, these modules introduce significant architectural
complexity and computational overhead. Recent studies suggest that plain Vision Transformer (ViT)
encoders, when scaled with sufficient capacity and large-scale pre-training, can conduct accurate
image segmentation without requiring specialized modules. Motivated by this observation, we propose
the Video Encoder-only Mask Transformer (VidEoMT), a simple encoder-only video segmentation model
that eliminates the need for dedicated tracking modules. To enable temporal modeling in an
encoder-only ViT, VidEoMT introduces a lightweight query propagation mechanism that carries
information across frames by reusing queries from the previous frame. To balance this with
adaptability to new content, it employs a query fusion strategy that combines the propagated queries
with a set of temporally-agnostic learned queries. As a result, VidEoMT attains the benefits of a
tracker without added complexity, achieving competitive accuracy while being 5x-10x faster, running
at up to 160 FPS with a ViT-L backbone. Code: \href https://www.tue-mps.org/videomt/
https://www.tue-mps.org/videomt/ .

