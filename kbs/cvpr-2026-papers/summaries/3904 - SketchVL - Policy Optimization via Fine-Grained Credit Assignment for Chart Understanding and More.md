---
doc_type: short
full_text: sources/3904 - SketchVL - Policy Optimization via Fine-Grained Credit Assignment for Chart Understanding and More.md
---

# 3904. SketchVL: Policy Optimization via Fine-Grained Credit Assignment for Chart Understanding and More

**Source type:** CVPR 2026 accepted paper
**Paper title:** SketchVL: Policy Optimization via Fine-Grained Credit Assignment for Chart Understanding and More
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_SketchVL_Policy_Optimization_via_Fine-Grained_Credit_Assignment_for_Chart_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_SketchVL_Policy_Optimization_via_Fine-Grained_Credit_Assignment_for_Chart_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Charts are high-density visual carriers of complex data and medium for information extraction and
analysis. Due to the need for precise and complex visual reasoning, automated chart understanding
poses a significant challenge to existing Multimodal Large Language Models (MLLMs). Many MLLMs
trained with reinforcement learning (RL) face the challenge of credit assignment. Their advantage
estimation, typically performed at the trajectory level, cannot distinguish between correct and
incorrect reasoning steps within a single generated response. To address this limitation, we
introduce SketchVL, a novel MLLM that optimized with FinePO, a new RL algorithm designed for
fine-grained credit assignment within each trajectory. SketchVL's methodology involves drawing its
intermediate reasoning steps as markers on the image and feeding the annotated image back to itself,
creating a robust, multi-step reasoning process. During training, the FinePO algorithm leverages a
Fine-grained Process Reward Model (FinePRM) to score each drawing action within a trajectory,
thereby precisely assigning credit for each step. This mechanism allows FinePO to more strongly
reward correct tokens when a trajectory is globally successful, and more heavily penalize incorrect
tokens when the trajectory is globally suboptimal, thus achieving fine-grained reinforcement
signals. Experiments show that SketchVL learns to align its step-level behavior with the FinePRM,
achieving an average performance gain of 7.23% over its base model across chart datasets, natural
image datasets, and mathematics, providing a promising new direction for training powerful reasoning
models.

## Key concepts

- [[concepts/chart-understanding|Chart Understanding]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/3904 - SketchVL - Policy Optimization via Fine-Grained Credit Assignment for Chart Understanding and More]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Muye, Zhang, Lingling, Li, Yifei, Wu, Yaqiang, Liu, Jun

