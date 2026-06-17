---
doc_type: short
full_text: sources/0188 - PointThinker - Point-Incentivized Parallel Thinking for Multimodal Large Language Model.md
---

# 0188. PointThinker: Point-Incentivized Parallel Thinking for Multimodal Large Language Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** PointThinker: Point-Incentivized Parallel Thinking for Multimodal Large Language Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_PointThinker_Point-Incentivized_Parallel_Thinking_for_Multimodal_Large_Language_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_PointThinker_Point-Incentivized_Parallel_Thinking_for_Multimodal_Large_Language_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper explores parallel thinking for Multi-modal Large Language Models (MLLMs), aiming to
improve Chain-of-Thought (CoT) through multiple diverse reasoning paths. We guide the model to list
multiple visual key points and develop an independent reasoning path for each. Therefore, we term
this method PointThinker, which is characterized by starting each thinking path with a point.
PointThinker offers two key advantages. (1) It amplifies the benefits of parallel thinking. While
parallel thinking naturally benefits from multiple reasoning paths, explicitly listing key points
further amplifies these benefits by eliminating redundancy and promoting path diversity, enabling
the model to explore problems from more varied perspectives. (2) It uses a novel dense (point-wise)
reward for reinforcement learning. We observe that during parallel thinking, some points are helpful
while others are invalid, yet popular methods assign them the same rewards. Therefore, we propose
allocating differentiated rewards to different points within the same chain-of-thought. This is
implemented via a self-verification mechanism called Group Points Policy Optimization (GPPO), which
combines rollout-level and point-level validation for reward assignment. On challenging benchmarks
such as HallusionBench, PointThinker achieves 58.7% accuracy, improving reasoning quality and answer
accuracy. Experimental results demonstrate that parallel thinking with point improves performance,
and GPPO further contributes non-trivial gains.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0188 - PointThinker - Point-Incentivized Parallel Thinking for Multimodal Large Language Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, Zhengdong, Wang, Chao, Rao, Fengyun, LYU, Jing, Fan, Hehe, Yang, Yi

