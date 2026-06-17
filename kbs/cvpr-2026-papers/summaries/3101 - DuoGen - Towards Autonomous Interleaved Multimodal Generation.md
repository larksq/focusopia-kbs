---
doc_type: short
full_text: sources/3101 - DuoGen - Towards Autonomous Interleaved Multimodal Generation.md
---

# 3101. DuoGen: Towards Autonomous Interleaved Multimodal Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** DuoGen: Towards Autonomous Interleaved Multimodal Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_DuoGen_Towards_Autonomous_Interleaved_Multimodal_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_DuoGen_Towards_Autonomous_Interleaved_Multimodal_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Interleaved multimodal generation enables capabilities beyond unimodal generation models, such as
step-by-step instructional guides, visual planning, and generating visual drafts for reasoning.
However, the quality of existing interleaved generation models under general instructions remains
limited by insufficient training data and base model capacity. We present DuoGen, an interleaved
generation framework that systematically addresses data curation, architecture design, and
evaluation. On the data side, we build a large-scale, high-quality instruction-tuning dataset by
combining multimodal conversations rewritten from curated raw websites, and diverse synthetic
examples covering everyday scenarios. Architecturally, DuoGen leverages the strong visual
understanding of a pretrained multimodal LLM and the visual generation capabilities of a diffusion
transformer (DiT) pretrained on video generation, avoiding costly unimodal pretraining and enabling
flexible base model selection. A two-stage decoupled strategy first instruction-tunes the MLLM, then
aligns DiT with it using curated interleaved image-text sequences. Across public and newly proposed
benchmarks, DuoGen outperforms prior open-source models in text quality, image fidelity, and
image-context alignment, and also achieves state-of-the-art performance on text-to-image and image
editing among unified generation models. Data and code are released at
https://research.nvidia.com/labs/dir/duogen/

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3101 - DuoGen - Towards Autonomous Interleaved Multimodal Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shi, Min, Zeng, Xiaohui, Huang, Jiannan, Cui, Yin, Ferroni, Francesco, Li, Jialuo, Li, Zhaoshuo, Balaji, Yogesh, Wang, Haoxiang, Lin, Tsung-Yi, Fu, Xiao, Zhao, Yue, Chen, Chieh-Yun, Liu, Ming-Yu, Shi, Humphrey

