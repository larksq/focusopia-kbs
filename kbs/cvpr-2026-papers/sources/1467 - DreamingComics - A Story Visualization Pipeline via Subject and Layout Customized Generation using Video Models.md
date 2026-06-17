---
doc_type: source
venue: CVPR 2026
paper_index: 1467
---

# 1467. DreamingComics: A Story Visualization Pipeline via Subject and Layout Customized Generation using Video Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kwon_DreamingComics_A_Story_Visualization_Pipeline_via_Subject_and_Layout_Customized_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kwon_DreamingComics_A_Story_Visualization_Pipeline_via_Subject_and_Layout_Customized_CVPR_2026_paper.pdf
- Authors: Kwon, Patrick, Chen, Chen
- Local PDF: not downloaded

## Linked summary

- [[summaries/1467 - DreamingComics - A Story Visualization Pipeline via Subject and Layout Customized Generation using Video Models]]

## Concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Current story visualization methods tend to position subjects solely by text and face challenges in
maintaining artistic consistency. To address these limitations, we introduce DreamingComics, a
layout-aware story visualization framework. We build upon a pretrained video diffusion-transformer
(DiT) model, leveraging its spatiotemporal priors to enhance identity and style consistency. For
layout-based position control, we propose RegionalRoPE, a region-aware positional encoding scheme
that re-indexes embeddings based on the target layout. Additionally, we introduce a masked condition
loss to further constrain each subject's visual features to their designated region. To infer
layouts from natural language scripts, we integrate an LLM-based layout generator trained to produce
comic-style layouts, enabling flexible and controllable layout conditioning. We present a
comprehensive evaluation of our approach, showing a 29.2% increase in character consistency and
36.2% increase in style similarity compared to previous methods, while displaying high spatial
accuracy.

