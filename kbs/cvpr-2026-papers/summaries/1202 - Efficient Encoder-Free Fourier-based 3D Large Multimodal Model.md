---
doc_type: short
full_text: sources/1202 - Efficient Encoder-Free Fourier-based 3D Large Multimodal Model.md
---

# 1202. Efficient Encoder-Free Fourier-based 3D Large Multimodal Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** Efficient Encoder-Free Fourier-based 3D Large Multimodal Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mei_Efficient_Encoder-Free_Fourier-based_3D_Large_Multimodal_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mei_Efficient_Encoder-Free_Fourier-based_3D_Large_Multimodal_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

Large Multimodal Models (LMMs) that process 3D data typically rely on heavy, pretrained visual
encoders to extract geometric features. While recent 2D LMMs have begun to eliminate such encoders
for efficiency and scalability, extending this paradigm to 3D remains challenging due to the
unordered and large-scale nature of point clouds. This leaves a critical unanswered question: How
can we design an LMM that tokenizes unordered 3D data effectively and efficiently without a
cumbersome encoder? We propose Fase3D, the first efficient encoder-free Fourier-based 3D scene LMM.
Fase3D tackles the challenges of scalability and permutation invariance with a novel tokenizer that
combines point cloud serialization and the Fast Fourier Transform (FFT) to approximate
self-attention. This design enables an effective and computationally minimal architecture, built
upon three key innovations: First, we represent large scenes compactly via structured superpoints.
Second, our space-filling curve serialization followed by an FFT enables efficient global context
modeling and graph-based token merging. Lastly, our Fourier-augmented LoRA adapters inject global
frequency-aware interactions into LLM backbones at a negligible cost. Fase3D achieves performance
comparable to encoder-based 3D LMMs while being significantly more efficient in computation and
parameters.

## Key concepts

- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/1202 - Efficient Encoder-Free Fourier-based 3D Large Multimodal Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mei, Guofeng, Lin, Wei, Riz, Luigi, Wu, Yujiao, Wang, Yiming, Poiesi, Fabio

