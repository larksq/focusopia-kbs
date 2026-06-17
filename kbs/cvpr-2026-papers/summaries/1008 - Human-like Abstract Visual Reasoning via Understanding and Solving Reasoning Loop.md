---
doc_type: short
full_text: sources/1008 - Human-like Abstract Visual Reasoning via Understanding and Solving Reasoning Loop.md
---

# 1008. Human-like Abstract Visual Reasoning via Understanding and Solving Reasoning Loop

**Source type:** CVPR 2026 accepted paper
**Paper title:** Human-like Abstract Visual Reasoning via Understanding and Solving Reasoning Loop
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Human-like_Abstract_Visual_Reasoning_via_Understanding_and_Solving_Reasoning_Loop_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Human-like_Abstract_Visual_Reasoning_via_Understanding_and_Solving_Reasoning_Loop_CVPR_2026_paper.pdf

## Abstract-backed summary

Abstract visual reasoning benchmarks such as ARC-AGI evaluate the ability to infer generalizable
transformation rules from few graphical demonstrations, a capability where current deep learning
models severely underperform. Mainstream LLMs achieve only 15.8% (DeepSeek-R1) and 34.5%
(o3-mini-high) accuracy. The core reason lies in their static processing of task examples: unlike
humans, who iteratively refine their understanding of examples while solving problems, these models
lack mechanisms for dynamically aligning understanding and solving. We address this gap with the
Understanding and Solving Reasoning Loop (USRL) framework. The architecture comprises two explicitly
interacting modules: an Understanding Module (UM) that encodes and refines rule representations of
examples, and a Solving Module (SM) that generates a draft solution informed by these evolving rule
representations. Through recurrent interaction, the model iteratively aligns its draft solution with
its understanding about task examples continuously. Furthermore, we introduce an adaptive reasoning
halting mechanism that autonomously terminates the reasoning loop based on the consistency between
the generated draft solution and the examples. With 7M parameters, our model achieves 47.2% accuracy
on ARC-AGI-1.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/1008 - Human-like Abstract Visual Reasoning via Understanding and Solving Reasoning Loop]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Xinwang, Li, Xiuxing, Li, Qing, Zhuang, Ziyue, Wu, Yutong, Li, Ziyu, Wang, Zhuo, Li, Kai, Hao, Jianye, Wu, Xia

