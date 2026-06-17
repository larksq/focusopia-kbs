---
doc_type: short
full_text: sources/1206 - Head-wise Adaptive Rotary Positional Encoding for Fine-Grained Image Generation.md
---

# 1206. Head-wise Adaptive Rotary Positional Encoding for Fine-Grained Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Head-wise Adaptive Rotary Positional Encoding for Fine-Grained Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Head-wise_Adaptive_Rotary_Positional_Encoding_for_Fine-Grained_Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Head-wise_Adaptive_Rotary_Positional_Encoding_for_Fine-Grained_Image_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Transformers rely on explicit positional encoding to model structure in data. WhileRotary Position
Embedding (RoPE) excels in 1D domains, its application to image generation reveals significant
limitations such as fine-grained spatial relationmodeling, color cues, and object counting. This
paper identifies key limitationsof standard multi-dimensional RoPE--rigid frequency allocation,
axis-wise independence, and uniform head treatment--in capturing the complex structural
biasesrequired for fine-grained image generation. We propose HARoPE, a head-wiseadaptive extension
that inserts a learnable linear transformation parameterized viasingular value decomposition (SVD)
before the rotary mapping. This lightweightmodification enables dynamic frequency reallocation,
semantic alignment of rotaryplanes, and head-specific positional receptive fields while rigorously
preservingRoPE's relative-position property. Extensive experiments on class-conditional ImageNet and
text-to-image generation (Flux and MMDiT) demonstrate that HARoPEconsistently improves performance
over strong RoPE baselines and other extensions. The method serves as an effective drop-in
replacement, offering a principledand adaptable solution for enhancing positional awareness in
transformer-basedimage generative models.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1206 - Head-wise Adaptive Rotary Positional Encoding for Fine-Grained Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Jiaye, Chen, Baoyou, Li, Hui, Dong, Zilong, Wang, Jingdong, Zhu, Siyu

