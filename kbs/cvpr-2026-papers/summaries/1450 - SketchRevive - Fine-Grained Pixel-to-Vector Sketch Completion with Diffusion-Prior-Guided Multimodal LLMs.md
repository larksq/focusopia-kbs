---
doc_type: short
full_text: sources/1450 - SketchRevive - Fine-Grained Pixel-to-Vector Sketch Completion with Diffusion-Prior-Guided Multimodal LLMs.md
---

# 1450. SketchRevive: Fine-Grained Pixel-to-Vector Sketch Completion with Diffusion-Prior-Guided Multimodal LLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** SketchRevive: Fine-Grained Pixel-to-Vector Sketch Completion with Diffusion-Prior-Guided Multimodal LLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zuo_SketchRevive_Fine-Grained_Pixel-to-Vector_Sketch_Completion_with_Diffusion-Prior-Guided_Multimodal_LLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zuo_SketchRevive_Fine-Grained_Pixel-to-Vector_Sketch_Completion_with_Diffusion-Prior-Guided_Multimodal_LLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Transforming sparse, partial pixel sketches from diverse media into complete, editable vector
drawings is essential yet underexplored in digital creation. Prior methods either generate from
scratch or inpaint local gaps without predicting global structure, leading to coarse contours and
limited detail. To address this, we introduce SketchRevive, a two-stage framework for fine-grained
pixel-to-vector sketch completion that couples diffusion-based pixel completion with MLLM-driven
refinement and vectorization to produce coherent, detail-faithful SVG results. Specifically, we
first construct a practical benchmark by augmenting stroke-annotated sketches from paper and
whiteboards. Stage I trains a diffusion model with a line-distribution head to predict per-pixel
stroke presence, producing structurally and visually consistent completions. Stage II fine-tunes an
MLLM for structure-aware SVG vectorization with iterative refinement, optimized by instance-level
stroke attribute similarities. To align key clues, e.g., spatial structure, appearance details
across both stages, we introduce a diffusion-prior aggregated encoding module by injecting
multi-scale UNet features from Stage I into the MLLM's visual embeddings and using line prediction
logits for token compression to prioritize informative tokens. Experiments indicate that
SketchRevive completes topology-coherent vector outputs with high fidelity and recognizability while
preserving user intent, suitable for interactive creation and artistic design.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Source note

- [[sources/1450 - SketchRevive - Fine-Grained Pixel-to-Vector Sketch Completion with Diffusion-Prior-Guided Multimodal LLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zuo, Ran, Hu, Haoxiang, Pei, Chenxi, Liu, Yanxuan, Qiang, Wenwen, Liu, Fang, Deng, Xiaoming, Ma, Cuixia, Liu, Yong-Jin

