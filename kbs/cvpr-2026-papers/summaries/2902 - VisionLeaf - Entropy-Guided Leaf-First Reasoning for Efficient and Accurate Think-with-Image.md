---
doc_type: short
full_text: sources/2902 - VisionLeaf - Entropy-Guided Leaf-First Reasoning for Efficient and Accurate Think-with-Image.md
---

# 2902. VisionLeaf: Entropy-Guided Leaf-First Reasoning for Efficient and Accurate Think-with-Image

**Source type:** CVPR 2026 accepted paper
**Paper title:** VisionLeaf: Entropy-Guided Leaf-First Reasoning for Efficient and Accurate Think-with-Image
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gui_VisionLeaf_Entropy-Guided_Leaf-First_Reasoning_for_Efficient_and_Accurate_Think-with-Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gui_VisionLeaf_Entropy-Guided_Leaf-First_Reasoning_for_Efficient_and_Accurate_Think-with-Image_CVPR_2026_paper.pdf

## Abstract-backed summary

The "think-with-image" paradigm has recently gained traction for complex visual reasoning tasks.
However, existing approaches often struggle with inference inefficiency due to a fixed number of
redundant reasoning steps, as well as training instability. This challenge primarily arises from the
direct use of standard reinforcement learning policies, which do not incorporate improvements for
the think-with-image multi-turn conversational scenario. To address this challenge, we propose
VisionLeaf, an entropy-guided, tree-based reasoning framework. Unlike conventional GRPO, where all
nodes expand from the root and each leaf has only a single branch, our method grows the reasoning
tree from the leaf nodes and selects the most valuable nodes based on entropy for thorough rollout
exploration. This leaf-first expansion naturally aligns with the hierarchical nature of multi-step
image analysis. Without modifying any model or training data, our VisionLeaf achieves a 4.2%
performance improvement on benchmarks such as VSTAR and HRBench, while reducing the number of
inference rounds by nearly half--demonstrating significant gains in both accuracy and speed. All our
code will be released.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/2902 - VisionLeaf - Entropy-Guided Leaf-First Reasoning for Efficient and Accurate Think-with-Image]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gui, Haokun, Yang, Senqiao, Zhu, Mingkang, Chu, Meng, Wu, Sitong, Lu, Changsheng, Wang, Zihao, Tian, Zhuotao, Jia, Jiaya

