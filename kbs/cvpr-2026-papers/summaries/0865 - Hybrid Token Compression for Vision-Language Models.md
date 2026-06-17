---
doc_type: short
full_text: sources/0865 - Hybrid Token Compression for Vision-Language Models.md
---

# 0865. Hybrid Token Compression for Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Hybrid Token Compression for Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Hybrid_Token_Compression_for_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Hybrid_Token_Compression_for_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-language models (VLMs) have transformed multimodal reasoning, but feeding hundreds of visual
patch tokens to LLMs incurs quadratic computational costs, straining memory and context windows.
Traditional approaches face a trade-off: continuous compression dilutes high-level semantics like
object identities, while discrete quantization loses granular details such as textures. We challenge
this by introducing **HTC-VLM**, a hybrid framework that disentangles semantics and appearance
through dual channels, i.e., a continuous pathway for fine-grained details via ViT patches and a
discrete pathway for symbolic anchors using MGVQ quantization projected to four tokens. These are
fused into a 580-token hybrid sequence and compressed to one token via a disentanglement attention
mask and a `<voco>` bottleneck, ensuring efficient, grounded representations.HTC-VLM achieves an
average performance retention of **87.2%** across seven benchmarks (GQA, VQAv2, MMBench, MME, POPE,
SEED-Bench, ScienceQA-Image), outperforming the leading continuous baseline at **81.0%** with a
580-to-1 compression ratio. Attention analyses show the compressed token prioritizes the discrete
anchor, validating its semantic guidance. Our work demonstrates that a minimalist hybrid can resolve
the efficiency-fidelity dilemma, advancing scalable VLMs.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Source note

- [[sources/0865 - Hybrid Token Compression for Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Jusheng, Guo, Xiaoyang, Cai, Kaitong, Lv, Qinhan, Fan, Yijia, Chai, Wenhao, Wang, Jian, Wang, Keze

