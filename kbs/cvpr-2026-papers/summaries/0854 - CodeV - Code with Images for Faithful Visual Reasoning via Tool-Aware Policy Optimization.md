---
doc_type: short
full_text: sources/0854 - CodeV - Code with Images for Faithful Visual Reasoning via Tool-Aware Policy Optimization.md
---

# 0854. CodeV: Code with Images for Faithful Visual Reasoning via Tool-Aware Policy Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** CodeV: Code with Images for Faithful Visual Reasoning via Tool-Aware Policy Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hou_CodeV_Code_with_Images_for_Faithful_Visual_Reasoning_via_Tool-Aware_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hou_CodeV_Code_with_Images_for_Faithful_Visual_Reasoning_via_Tool-Aware_CVPR_2026_paper.pdf

## Abstract-backed summary

Agentic vision-language models are increasingly trained to "think with images" by calling image
operations. However, we show that high final-answer accuracy often hides unfaithful visual
reasoning: models may invoke tools on irrelevant regions or ignore tool outputs entirely, yet still
guess the correct answer. In this work, we first propose a faithfulness evaluation protocol that
measures whether intermediate visual tool outputs (e.g., crops) actually contain the queried
evidence. This reveals that recent visual agents achieve high final-answer accuracy but exhibit low
rates of faithful tool-use on visual search benchmarks. We then introduce CodeV, a code-based visual
agent trained with Tool-Aware Policy Optimization (TAPO). TAPO is a process-level RL framework that
augments GRPO with dense rewards defined directly on visual tool inputs and outputs, rather than on
chain-of-thought tokens, making supervision easier to verify and less susceptible to reward hacking.
CodeV represents visual tools as executable Python code, and TAPO assigns step-wise rewards based
solely on the question and tool output, encouraging both necessary and evidence-consistent tool use.
In a two-stage SFT+RL pipeline, CodeV achieves competitive or superior accuracy while substantially
increasing faithful tool-use rates on related visual search benchmarks. Beyond visual search, CodeV
attains strong performance on a range of multimodal reasoning and math benchmarks, suggesting that
explicitly supervising intermediate tool behavior is crucial for building trustworthy, agentic
visual reasoning systems.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/0854 - CodeV - Code with Images for Faithful Visual Reasoning via Tool-Aware Policy Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hou, Xinhai, Xu, Shaoyuan, Biyani, Manan, Li, Moyan, Liu, Jia, Hollon, Todd C, Wang, Bryan

