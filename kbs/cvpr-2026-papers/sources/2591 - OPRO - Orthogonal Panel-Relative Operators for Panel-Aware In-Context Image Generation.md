---
doc_type: source
venue: CVPR 2026
paper_index: 2591
---

# 2591. OPRO: Orthogonal Panel-Relative Operators for Panel-Aware In-Context Image Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_OPRO_Orthogonal_Panel-Relative_Operators_for_Panel-Aware_In-Context_Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_OPRO_Orthogonal_Panel-Relative_Operators_for_Panel-Aware_In-Context_Image_Generation_CVPR_2026_paper.pdf
- Authors: Lee, Sanghyeon, Lee, Minwoo, Shin, Euijin, Kim, Kangyeol, Choi, Seunghwan, Choo, Jaegul
- Local PDF: not downloaded

## Linked summary

- [[summaries/2591 - OPRO - Orthogonal Panel-Relative Operators for Panel-Aware In-Context Image Generation]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

We introduce a parameter-efficient adaptation method for panel-aware in-context image generation
with pre-trained diffusion transformers. The key idea is to compose learnable, panel-specific
orthogonal operators onto the backbone's frozen positional encodings. This design provides two
desirable properties: (1) isometry, which preserves the geometry of internal features, and (2)
same-panel invariance, which maintains the model's pre-trained intra-panel synthesis behavior.
Through controlled experiments, we demonstrate that the effectiveness of our adaptation method is
not tied to a specific positional encoding design but generalizes across diverse positional encoding
regimes. By enabling effective panel-relative conditioning, the proposed method consistently
improves in-context image-based instructional editing pipelines, including state-of-the-art
approaches.

