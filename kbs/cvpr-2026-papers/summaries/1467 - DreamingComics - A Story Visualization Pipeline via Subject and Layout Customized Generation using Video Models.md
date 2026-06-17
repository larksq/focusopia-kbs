---
doc_type: short
full_text: sources/1467 - DreamingComics - A Story Visualization Pipeline via Subject and Layout Customized Generation using Video Models.md
---

# 1467. DreamingComics: A Story Visualization Pipeline via Subject and Layout Customized Generation using Video Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** DreamingComics: A Story Visualization Pipeline via Subject and Layout Customized Generation using Video Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kwon_DreamingComics_A_Story_Visualization_Pipeline_via_Subject_and_Layout_Customized_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kwon_DreamingComics_A_Story_Visualization_Pipeline_via_Subject_and_Layout_Customized_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1467 - DreamingComics - A Story Visualization Pipeline via Subject and Layout Customized Generation using Video Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kwon, Patrick, Chen, Chen

