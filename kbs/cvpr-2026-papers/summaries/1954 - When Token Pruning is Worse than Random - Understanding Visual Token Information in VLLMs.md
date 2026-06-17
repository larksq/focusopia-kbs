---
doc_type: short
full_text: sources/1954 - When Token Pruning is Worse than Random - Understanding Visual Token Information in VLLMs.md
---

# 1954. When Token Pruning is Worse than Random: Understanding Visual Token Information in VLLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** When Token Pruning is Worse than Random: Understanding Visual Token Information in VLLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_When_Token_Pruning_is_Worse_than_Random_Understanding_Visual_Token_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_When_Token_Pruning_is_Worse_than_Random_Understanding_Visual_Token_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision Large Language Models (VLLMs) incur high computational costs due to their reliance on
hundreds of visual tokens to represent images. While token pruning offers a promising solution for
accelerating inference, this paper, however, identifies a key observation: in deeper layers (e.g.,
beyond the 20th), existing training-free pruning methods perform no better than random pruning. We
hypothesize that this degradation is caused by "vanishing token information", where visual tokens
progressively lose their salience with increasing network depth. To validate this hypothesis, we
quantify a token's information content by measuring the change in the model output probabilities
upon its removal. Using this proposed metric, our analysis of the information of visual tokens
across layers reveals three key findings: (1) As layers deepen, the information of visual tokens
gradually becomes uniform and eventually vanishes at an intermediate layer, which we term as
"information horizon", beyond which the visual tokens become redundant;(2) The position of this
horizon is not static; it extends deeper for visually intensive tasks, such as Optical Character
Recognition (OCR), compared to more general tasks like Visual Question Answering (VQA);(3) This
horizon is also strongly correlated with model capacity, as stronger VLLMs (e.g., Qwen2.5-VL) employ
deeper visual tokens than weaker models (e.g., LLaVA-1.5).Based on our findings, we show that simple
random pruning in deep layers efficiently balances performance and efficiency. Moreover, integrating
random pruning consistently enhances existing methods. Using DivPrune with random pruning achieves
state-of-the-art results, maintaining 96.9% of Qwen-2.5-VL-7B performance while pruning 50% of
visual tokens. The code is available at https://github.com/YahongWang1/Information-Horizon.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-token-compression|Visual Token Compression]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/1954 - When Token Pruning is Worse than Random - Understanding Visual Token Information in VLLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yahong, Wu, Juncheng, Ni, Zhangkai, Yang, Longzhen, Liu, Yihang, Yang, Chengmei, Wen, Ying, He, Lianghua, Tang, Xianfeng, Liu, Hui, Zhou, Yuyin

