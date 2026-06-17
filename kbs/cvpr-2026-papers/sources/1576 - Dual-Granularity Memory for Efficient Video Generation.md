---
doc_type: source
venue: CVPR 2026
paper_index: 1576
---

# 1576. Dual-Granularity Memory for Efficient Video Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Dual-Granularity_Memory_for_Efficient_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Dual-Granularity_Memory_for_Efficient_Video_Generation_CVPR_2026_paper.pdf
- Authors: Wang, Hongjun, Liu, Lin, Li, Jianguo, Lin, Tao
- Local PDF: not downloaded

## Linked summary

- [[summaries/1576 - Dual-Granularity Memory for Efficient Video Generation]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Video generation using recurrent architectures offers compelling efficiency advantages over
attention-based transformers, particularly for long-sequence generation. However, chunked processing
in recurrent models creates temporal discontinuities that harm long-range consistency. We introduce
two complementary memory mechanisms to address this challenge at different granularities: (1)
Context Memory maintains persistent global context within attention chunks through learnable sink
columns and boundary buffers, adding only 150K parameters (\textless 0.1% overhead); (2) Latent
Context-as-Memory (LCaM) extends memory across video segments by storing and retrieving historical
latent embeddings, enabling cross-segment consistency without requiring camera annotations or frame
reconstruction. Applied to Generalized Spatial-temporal Propagation Networks (GSTPN), our
dual-memory approach achieves 1.54xfaster inference than attention-based transformers, while
excelling in visual quality metrics. Our approach is particularly effective for knowledge
distillation scenarios where only pre-extracted latent embeddings are available. This work
demonstrates compelling efficiency-quality trade-offs for practical long video generation.

