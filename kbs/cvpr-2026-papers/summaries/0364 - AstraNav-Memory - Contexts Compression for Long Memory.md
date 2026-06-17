---
doc_type: short
full_text: sources/0364 - AstraNav-Memory - Contexts Compression for Long Memory.md
---

# 0364. AstraNav-Memory: Contexts Compression for Long Memory

**Source type:** CVPR 2026 accepted paper
**Paper title:** AstraNav-Memory: Contexts Compression for Long Memory
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_AstraNav-Memory_Contexts_Compression_for_Long_Memory_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_AstraNav-Memory_Contexts_Compression_for_Long_Memory_CVPR_2026_paper.pdf

## Abstract-backed summary

Lifelong embodied navigation requires agents to accumulate, retain, and exploit spatial-semantic
experience across tasks, enabling efficient exploration in novel environments and rapid goal
reaching in familiar ones. While object-centric memory is interpretable, it depends on detection and
reconstruction pipelines that limit robustness and scalability. We propose an image-centric memory
framework that achieves long-term implicit memory via an efficient visual context compression module
end-to-end coupled with a Qwen2.5-VL-based navigation policy. Built atop a ViT backbone with frozen
DINOv3 features and lightweight PixelUnshuffle+Conv blocks, our visual tokenizer reduces native
vision tokens by roughly 10-20x, representing each image with about 30 tokens and allowing the agent
to maintain hundreds of historical frames within a single context. Experimental results on
GOAT-Bench and HM3D-OVON show that our method achieves state-of-the-art navigation performance,
improving exploration in unfamiliar environments and shortening paths in familiar ones. Ablation
studies further reveal that moderate compression provides the best balance between efficiency and
accuracy. These findings position compressed image-centric memory as a practical and scalable
interface for lifelong embodied agents, enabling them to reason over long visual histories and
navigate with human-inspired efficiency.

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-tokenization|Visual Tokenization]]

## Source note

- [[sources/0364 - AstraNav-Memory - Contexts Compression for Long Memory]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, Junjun, Xue, Xinda, Ren, Botao, Luo, Minghua, Chen, Jintao, Bai, Haochen, You, Liangliang, Xu, Mu

