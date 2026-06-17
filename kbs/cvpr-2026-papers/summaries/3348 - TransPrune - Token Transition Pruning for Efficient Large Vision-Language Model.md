---
doc_type: short
full_text: sources/3348 - TransPrune - Token Transition Pruning for Efficient Large Vision-Language Model.md
---

# 3348. TransPrune: Token Transition Pruning for Efficient Large Vision-Language Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** TransPrune: Token Transition Pruning for Efficient Large Vision-Language Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_TransPrune_Token_Transition_Pruning_for_Efficient_Large_Vision-Language_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_TransPrune_Token_Transition_Pruning_for_Efficient_Large_Vision-Language_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

Large Vision-Language Models (LVLMs) have advanced multimodal learning but face high computational
cost issues due to the input of large number of visual tokens, motivating token pruning to improve
inference efficiency.The key challenge lies in identifying which tokens are truly important.Most
existing approaches rely on attention- or similarity-based criteria to estimate token
importance.However, they inherently suffer from certain limitations, such as being task-agnostic and
exhibiting positional bias.In this work, we explore a new perspective on token importance assignment
based on token transitions in LVLMs, where token transitions are defined as the changes in token
representations occurring as they propagate through the model's modules.We observe that the
transition of token representations provides a meaningful signal of semantic information.Based on
this insight, we propose TransPrune, a training-free and efficient token pruning
method.Specifically, TransPrune progressively prunes tokens by assessing their importance through a
combination of Token Transition Variation (TTV), which measures changes in both the magnitude and
direction of token representations; as well as Instruction-Guided Attention (IGA), which measures
how strongly the instruction attends to visual tokens via attention.Extensive experiments on various
LVLM architectures, such as LLaVA-v1.5, LLaVA-Next and Qwen2.5-VL, demonstrate that TransPrune
maintains comparable multimodal performance while reducing inference TFLOPs by more than half. The
code is available at https://github.com/liaolea/TransPrune.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/3348 - TransPrune - Token Transition Pruning for Efficient Large Vision-Language Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Ao, Duan, Yuxiang, Zhang, Jinghui, Ma, Congbo, Xie, Yutong, Carneiro, Gustavo, Yaqub, Mohammad, Wang, Hu

