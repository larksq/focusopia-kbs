---
doc_type: short
full_text: sources/0407 - Paper2Figure - A Multi-Agent Collaborative System for Figure Generation Towards Academic Research Paper.md
---

# 0407. Paper2Figure: A Multi-Agent Collaborative System for Figure Generation Towards Academic Research Paper

**Source type:** CVPR 2026 accepted paper
**Paper title:** Paper2Figure: A Multi-Agent Collaborative System for Figure Generation Towards Academic Research Paper
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_Paper2Figure_A_Multi-Agent_Collaborative_System_for_Figure_Generation_Towards_Academic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_Paper2Figure_A_Multi-Agent_Collaborative_System_for_Figure_Generation_Towards_Academic_CVPR_2026_paper.pdf

## Abstract-backed summary

Automatically generating clear and accurate figures for research papers remains challenging, as it
requires semantic understanding, precise structure, and visual aesthetics. Existing approaches
struggle to balance fidelity and quality: large language model (LLM) code-based methods (e.g., SVG,
Mermaid) are structured but inflexible, while image-generation models (e.g., GPT-Image-1, Nano
Banana) produce hard-to-edit and often inaccurate figures. We present Paper2Figure, a dual
multi-agent system with an interactive web platform for paper-to-figure generation. Generation
Agents convert text into our designed FigScript language, encoding figure semantics, styles and
layout. The web system renders the FigScript into an initial image, which Refinement Agents
iteratively analyze to locate issues and revise the FigScript for improved logic, alignment,
aesthetics and text accuracy. Crucially, users can further refine results through an intuitive web
interface, ensuring full control over the final output. To evaluate Paper2Figure, we introduce
Paper2Figure Bench, a benchmark comprising 100 academic figures with paired descriptions.
Experiments demonstrate that Paper2Figure markedly improves accuracy by 12%, beauty by 13.5%, and
completeness by 17.0% over state-of-the-art baselines in fully automatic generation without human
adjustment. By combining automated generation with interactive edit, Paper2Figure bridges the gap
between AI assistance and researcher control, offering a practical solution for high-quality
academic figure creation.

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0407 - Paper2Figure - A Multi-Agent Collaborative System for Figure Generation Towards Academic Research Paper]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Siwei, Ji, Haonian, Xin, Siyang, Shi, Juanquan, Qiu, Shi, Ye, Xinyu, Xia, Peng, Liu, Jiaqi, Chen, Zhaorun, Zhou, Yiyang, Li, Linjie, Wang, Lijuan, Yao, Huaxiu

