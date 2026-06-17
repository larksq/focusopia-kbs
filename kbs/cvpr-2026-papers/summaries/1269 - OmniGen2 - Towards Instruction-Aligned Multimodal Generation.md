---
doc_type: short
full_text: sources/1269 - OmniGen2 - Towards Instruction-Aligned Multimodal Generation.md
---

# 1269. OmniGen2: Towards Instruction-Aligned Multimodal Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** OmniGen2: Towards Instruction-Aligned Multimodal Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_OmniGen2_Towards_Instruction-Aligned_Multimodal_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_OmniGen2_Towards_Instruction-Aligned_Multimodal_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal generative models can process instructions in various modalities and demonstrate
outstanding performance across a wide range of image generation tasks. However, their robustness in
complex real-world scenarios remains limited due to insufficient generalized instruction alignment.
We introduce OmniGen2, a unified multimodal generator designed to follow complex, fine-grained
instructions. Our core contribution is a two-stage design that first builds a strong,
world-knowledge-grounded foundation model and then aligns it using a progressive, multi-task
instruction tuning strategy. The foundation model features a streamlined architecture with decoupled
decoding for versatile multimodal generation and a novel positional encoding scheme to improve
learning efficiency. We ground this model in real-world knowledge using large-scale data
construction pipelines. Building on this foundation, we propose a progressive, reinforcement-based
alignment process. This phase carefully schedules training tasks and reward signals to foster
cross-task knowledge transfer, significantly improving the model's instruction-following
capabilities. Our models demonstrate competitive performance on standard benchmarks and our
dedicated in-context generation benchmark, OmniContext. We have released our models, code,
benchmark, and training datasets at https://github.com/VectorSpaceLab/OmniGen2.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1269 - OmniGen2 - Towards Instruction-Aligned Multimodal Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Chenyuan, Wang, Jiahao, Zheng, Pengfei, Yan, Ruiran, Xiao, Shitao, Luo, Xin, Wang, Yueze, Li, Wanli, Jiang, Xiyan, Liu, Yexin, Zhou, Junjie, Xia, Ziyi, Liu, Ze, Li, Chaofan, Deng, Haoge, Luo, Kun, Zhang, Bo, Zhang, Jiajun, Liu, Dong, Lian, Defu, Wang, Xinlong, Wang, Zhongyuan, Huang, Tiejun, Liu, Zheng

