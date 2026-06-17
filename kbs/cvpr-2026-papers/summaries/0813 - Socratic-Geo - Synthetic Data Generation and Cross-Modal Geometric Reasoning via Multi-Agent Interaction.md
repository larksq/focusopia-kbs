---
doc_type: short
full_text: sources/0813 - Socratic-Geo - Synthetic Data Generation and Cross-Modal Geometric Reasoning via Multi-Agent Interaction.md
---

# 0813. Socratic-Geo: Synthetic Data Generation and Cross-Modal Geometric Reasoning via Multi-Agent Interaction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Socratic-Geo: Synthetic Data Generation and Cross-Modal Geometric Reasoning via Multi-Agent Interaction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiao_Socratic-Geo_Synthetic_Data_Generation_and_Cross-Modal_Geometric_Reasoning_via_Multi-Agent_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiao_Socratic-Geo_Synthetic_Data_Generation_and_Cross-Modal_Geometric_Reasoning_via_Multi-Agent_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Large Language Models (MLLMs) have significantly advanced vision-language understanding.
However, even state-of-the-art models struggle with geometric reasoning, revealing a critical
bottleneck: the extreme scarcity of high-quality image-text pairs. Human annotation is prohibitively
expensive, while automated methods fail to ensure both fidelity and training effectiveness. Existing
approaches either passively adapt to available images or employ inefficient random exploration with
post-hoc filtering, decoupling generation from learning needs. We propose Socratic-Geo, a fully
autonomous framework that dynamically couples data synthesis with model learning through multi-agent
interaction. The Teacher agent generates parameterized Python scripts with reflective feedback
(Reflect for solvability, RePI for visual validity), ensuring image-text pair purity. The Solver
agent optimizes reasoning through preference learning, with failure paths guiding Teacher's targeted
augmentation. Independently, the Generator learns image generation capabilities on accumulated
"image-code-instruction" triplets, distilling programmatic drawing intelligence into visual
generation. Starting from only 108 seed problems, Socratic-Solver achieves 49.11 on six geometric
benchmarks using one-quarter of baseline data, surpassing strong baselines by 2.43 points.
Socratic-Generator achieves 42.4% on GenExam, establishing new state-of-the-art for open-source
models, surpassing Seedream-4.0 (39.8%) and approaching Gemini-2.5-Flash-Image (43.1%).

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Source note

- [[sources/0813 - Socratic-Geo - Synthetic Data Generation and Cross-Modal Geometric Reasoning via Multi-Agent Interaction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiao, Zhengbo, Zhang, Zifan, Wang, Shaobo, Wang, Wei, Zhao, Bing, Wei, Hu, Zhang, Linfeng

