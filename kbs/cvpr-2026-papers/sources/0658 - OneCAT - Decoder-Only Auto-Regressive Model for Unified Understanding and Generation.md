---
doc_type: source
venue: CVPR 2026
paper_index: 658
---

# 0658. OneCAT: Decoder-Only Auto-Regressive Model for Unified Understanding and Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_OneCAT_Decoder-Only_Auto-Regressive_Model_for_Unified_Understanding_and_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_OneCAT_Decoder-Only_Auto-Regressive_Model_for_Unified_Understanding_and_Generation_CVPR_2026_paper.pdf
- Authors: Li, Han, Peng, Xinyu, Wang, Yaoming, Peng, Zelin, Chen, Xin, Weng, Rongxiang, Wang, Jingang, Cai, Xunliang, Dai, Wenrui, Xiong, Hongkai
- Local PDF: not downloaded

## Linked summary

- [[summaries/0658 - OneCAT - Decoder-Only Auto-Regressive Model for Unified Understanding and Generation]]

## Concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

We introduce OneCAT, a unified multimodal model that seamlessly integrates understanding,
generation, and editing within a single decoder-only transformer architecture. OneCAT uniquely
eliminates the need for external components such as Vision Transformers (ViT) or vision tokenizer
during inference, leading to significant efficiency gains, especially for high-resolution image
inputs and outputs. This is achieved through a modality-specific Mixture-of-Experts (MoE) design
trained with a unified autoregressive (AR) objective, which also natively supports dynamic
resolutions. Furthermore, we pioneer to achieve multi-scale visual autoregressive mechanism within
the Large Language Model (LLM) with proposed scale-aware adapter (SAA) that drastically reduces
decoding latency compared to diffusion-based methods while maintaining state-of-the-art performance.
Our findings demonstrate the powerful potential of pure autoregressive modeling as an elegant
foundation for unified multimodal intelligence. As a result, OneCAT outperforms existing unified
models across benchmarks for multimodal understanding, generation, and editing.

