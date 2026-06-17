---
doc_type: short
full_text: sources/1621 - ARM-Thinker - Reinforcing Multimodal Generative Reward Models with Agentic Tool Use and Visual Reasoning.md
---

# 1621. ARM-Thinker: Reinforcing Multimodal Generative Reward Models with Agentic Tool Use and Visual Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** ARM-Thinker: Reinforcing Multimodal Generative Reward Models with Agentic Tool Use and Visual Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ding_ARM-Thinker_Reinforcing_Multimodal_Generative_Reward_Models_with_Agentic_Tool_Use_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ding_ARM-Thinker_Reinforcing_Multimodal_Generative_Reward_Models_with_Agentic_Tool_Use_CVPR_2026_paper.pdf

## Abstract-backed summary

Reward models are critical for aligning vision-language systems with human preferences, yet current
approaches suffer from hallucination, weak visual grounding, and an inability to use tools for
verification, limiting their reliability on complex multimodal reasoning tasks.We present
**ARM-Thinker**, an **A**gentic multimodal **R**eward **M**odel that autonomously invokes external
tools (e.g., image cropping, doc page retrieval) to ground judgments in verifiable evidence,
replacing static, non-interactive reward scoring.This enables the model to verify fine-grained
visual details, cross-reference multi-page evidence, and validate reasoning claims, which are
capabilities absent in existing reward models.We train ARM-Thinker with multi-stage reinforcement
learning, jointly optimizing tool-calling decisions and judgment accuracy.To evaluate agentic reward
modeling, we introduce **ARMBench-VL**, comprising three benchmarks that assess fine-grained visual
grounding (image-level tools), multi-page document understanding (retrieval tools), and instruction
following (text-level verification).ARM-Thinker achieves +16.2% average improvement on reward
modeling benchmarks, +9.6% on tool-use tasks, and outperforms baselines on multimodal math and
logical reasoning benchmarks.Our results demonstrate that agentic capabilities significantly enhance
both accuracy and interpretability of reward models.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/1621 - ARM-Thinker - Reinforcing Multimodal Generative Reward Models with Agentic Tool Use and Visual Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ding, Shengyuan, Fang, Xinyu, Liu, Ziyu, Zang, Yuhang, Cao, Yuhang, Zhao, Xiangyu, Duan, Haodong, Dong, Xiaoyi, Liang, Jianze, Wang, Bin, He, Conghui, Lin, Dahua, Wang, Jiaqi

