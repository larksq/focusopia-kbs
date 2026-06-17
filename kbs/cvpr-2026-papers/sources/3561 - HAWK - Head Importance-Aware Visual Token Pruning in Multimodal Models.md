---
doc_type: source
venue: CVPR 2026
paper_index: 3561
---

# 3561. HAWK: Head Importance-Aware Visual Token Pruning in Multimodal Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_HAWK_Head_Importance-Aware_Visual_Token_Pruning_in_Multimodal_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_HAWK_Head_Importance-Aware_Visual_Token_Pruning_in_Multimodal_Models_CVPR_2026_paper.pdf
- Authors: Zhu, Qihui, Zhang, Tao, Wang, Yuchen, Chen, Shuangwu, Tan, Xiaobin, Yang, Jian, Liu, Yang, Pan, Yinfei
- Local PDF: not downloaded

## Linked summary

- [[summaries/3561 - HAWK - Head Importance-Aware Visual Token Pruning in Multimodal Models]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Abstract

In multimodal large language models (MLLMs), the surge of visual tokens significantly increases the
inference time and computational overhead, making them impractical for real-time or
resource-constrained applications.Visual token pruning is a promising strategy for reducing the cost
of MLLM inference by removing redundant visual tokens.Existing researches usually assume that all
attention heads contribute equally to the visual interpretation.However, our study reveals that
different heads may capture distinct visual semantics and inherently play distinct roles in visual
processing.In light of this observation, we propose HAWK, a head importance-aware visual token
pruning method that perceives the varying importance of attention heads in visual tasks to maximize
the retention of crucial tokens.By leveraging head importance weights and text-guided attention to
assess visual token significance, HAWK effectively retains task-relevant visual tokens while
removing redundant ones.The proposed HAWK is entirely training-free and can be seamlessly applied to
various MLLMs.Extensive experiments on multiple mainstream vision-language benchmarks demonstrate
that HAWK achieves state-of-the-art accuracy. When applied to Qwen2.5-VL, HAWK retains 96.0% of the
original accuracy after pruning 80.2% of the visual tokens. Additionally, it reduces end-to-end
latency to 74.4% of the original and further decreases GPU memory usage across the tested models.

