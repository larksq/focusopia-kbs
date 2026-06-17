---
doc_type: short
full_text: sources/0907 - AToken - A Unified Tokenizer for Vision.md
---

# 0907. AToken: A Unified Tokenizer for Vision

**Source type:** CVPR 2026 accepted paper
**Paper title:** AToken: A Unified Tokenizer for Vision
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_AToken_A_Unified_Tokenizer_for_Vision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_AToken_A_Unified_Tokenizer_for_Vision_CVPR_2026_paper.pdf

## Abstract-backed summary

We present AToken, the first unified visual tokenizer that achieves both high-fidelity
reconstruction and semantic understanding across images, videos, and 3D assets. Unlike existing
tokenizers that specialize in either reconstruction or understanding for single modalities, AToken
encodes these diverse visual inputs into a shared 4D latent space, unifying both tasks and
modalities in a single framework. Specifically, we introduce a pure transformer architecture with 4D
rotary position embeddings to process visual inputs of arbitrary resolutions and temporal durations.
To ensure stable training, we introduce an adversarial-free training objective that combines
perceptual and Gram matrix losses, achieving state-of-the-art reconstruction quality. By employing a
progressive training curriculum, AToken gradually expands from single images, videos, and 3D, and
supports both continuous and discrete latent tokens. AToken achieves 0.21 rFID with 82.2% ImageNet
accuracy for images, 3.01 rFVD with 40.2% MSRVTT retrieval for videos, and 28.28 PSNR with 90.9%
classification accuracy for 3D.. In downstream applications, AToken enables both visual generation
tasks (e.g., image generation with continuous and discrete tokens, text-to-video generation,
image-to-3D synthesis) and understanding tasks (e.g., multimodal LLMs), achieving competitive
performance across all benchmarks. These results shed light on the next-generation multimodal AI
systems built upon unified visual tokenization.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-tokenization|Visual Tokenization]]

## Source note

- [[sources/0907 - AToken - A Unified Tokenizer for Vision]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Jiasen, Song, Liangchen, Xu, Mingze, Ahn, Byeongjoo, Wang, Yanjun, Chen, Chen, Dehghan, Afshin, Yang, Yinfei

