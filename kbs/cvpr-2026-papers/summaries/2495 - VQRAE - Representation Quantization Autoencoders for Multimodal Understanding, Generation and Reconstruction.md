---
doc_type: short
full_text: sources/2495 - VQRAE - Representation Quantization Autoencoders for Multimodal Understanding, Generation and Reconstruction.md
---

# 2495. VQRAE: Representation Quantization Autoencoders for Multimodal Understanding, Generation and Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** VQRAE: Representation Quantization Autoencoders for Multimodal Understanding, Generation and Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Du_VQRAE_Representation_Quantization_Autoencoders_for_Multimodal_Understanding_Generation_and_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Du_VQRAE_Representation_Quantization_Autoencoders_for_Multimodal_Understanding_Generation_and_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

Unifying multimodal understanding, generation and reconstruction representation in a single
tokenizer remains a key challenge in building unified models. Previous research predominantly
attempts to address this in a dual encoder paradigm, e.g., utilizing the separate encoders for
understanding and generation respectively or balancing semantic representations and low-level
features with contrastive loss. In this paper, we propose VQRAE, a Vector Quantization version of
Representation AutoEncoders, which pioneers the first exploration in unified representation to
produce Continuous semantic features for image understanding and Discrete tokens for visual
generation within a unified tokenizer. Specifically, we build upon pretrained vision foundation
models with a symmetric ViT decoder and adopt a two-stage training strategy: first, it freezes the
encoder and learns a high-dimensional semantic VQ codebook with pixel reconstruction objective; then
jointly optimizes the encoder with self-distillation constraints. This design enables negligible
semantic information for maintaining the ability of multimodal understanding, discrete tokens that
are compatible for generation and fine-grained reconstruction. Besides, we identify the intriguing
property in quantizing semantic encoders that rely on high-dimensional codebook in contrast to the
previous common practice of low-dimensional codebook in image reconstruction. The semantic VQ
codebook can achieve a 100% utilization ratio at a dimension of 1536. VQRAE presents competitive
performance on several benchmarks of visual understanding, generation and reconstruction with
promising scaling property in the autoregressive paradigm for its discrete merits.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/2495 - VQRAE - Representation Quantization Autoencoders for Multimodal Understanding, Generation and Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Du, Sinan, Guo, Jiahao, Li, Bo, Cui, Shuhao, Xu, Zhengzhuo, Luo, Yifu, Wei, Yongxian, Gai, Kun, Wang, Xinggang, Wu, Kai, Yuan, Chun

