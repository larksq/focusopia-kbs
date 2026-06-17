---
doc_type: source
venue: CVPR 2026
paper_index: 159
---

# 0159. Rethinking Token Reduction for Large Vision-Language Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Rethinking_Token_Reduction_for_Large_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Rethinking_Token_Reduction_for_Large_Vision-Language_Models_CVPR_2026_paper.pdf
- Authors: Wang, Yi, Zhang, Haofei, Huang, Qihan, Cao, Anda, Fang, Gongfan, Wang, Wei, Jin, Xuan, Song, Jie, Song, Mingli, Wang, Xinchao
- Local PDF: not downloaded

## Linked summary

- [[summaries/0159 - Rethinking Token Reduction for Large Vision-Language Models]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Large Vision-Language Models (LVLMs) excel in visual understanding and reasoning, but the excessive
visual tokens lead to high inference costs. Although recent token reduction methods mitigate this
issue, they mainly target single-turn Visual Question Answering (VQA), leaving the more practical
multi-turn VQA (MT-VQA) scenario largely unexplored. MT-VQA introduces additional challenges, as
subsequent questions are unknown beforehand and may refer to arbitrary image regions, making
existing reduction strategies ineffective. Specifically, current approaches fall into two
categories: prompt-dependent methods, which bias toward the initial text prompt and discard
information useful for subsequent turns; prompt-agnostic ones, which, though technically applicable
to multi-turn settings, rely on heuristic reduction metrics such as attention scores, leading to
suboptimal performance. In this paper, we propose a learning-based prompt-agnostic method, termed
MetaCompress, overcoming the limitations of heuristic designs. We begin by formulating token
reduction as a learnable compression mapping, unifying existing formats such as pruning and merging
into a single learning objective. Upon this formulation, we introduce a data-efficient training
paradigm capable of learning optimal compression mappings with limited computational costs.
Extensive experiments on MT-VQA benchmarks and across multiple LVLM architectures demonstrate that
MetaCompress achieves superior efficiency-accuracy trade-offs while maintaining strong
generalization across dialogue turns. Our code is available at
https://github.com/MArSha1147/MetaCompress.

