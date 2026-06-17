---
doc_type: short
full_text: sources/0141 - Beyond Sequential Tools - A Unified VLM Agent System for Photographic Post-Processing via Dynamic Multi-Expert Fusion.md
---

# 0141. Beyond Sequential Tools: A Unified VLM Agent System for Photographic Post-Processing via Dynamic Multi-Expert Fusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Sequential Tools: A Unified VLM Agent System for Photographic Post-Processing via Dynamic Multi-Expert Fusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiong_Beyond_Sequential_Tools_A_Unified_VLM_Agent_System_for_Photographic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiong_Beyond_Sequential_Tools_A_Unified_VLM_Agent_System_for_Photographic_CVPR_2026_paper.pdf

## Abstract-backed summary

Real-world image restoration is challenged by complex, coupled degradations. Existing "all-in-one"
models often lack generalization, while agentic systems suffer from inefficient sequential tool
invocation. We propose a VLM-guided one-shot framework for universal photographic post-processing.
Our system employs a Vision-Language Model (VLM) as an orchestrator to perform nuanced intent
understanding and degradation analysis, dynamically allocating weights to a suite of specialized
expert LoRA modules. To ensure superior composability, these experts adapt only Key (K) and Value
(V) matrices and are simultaneously merged into a pretrained diffusion backbone for synergistic,
single-pass restoration. Furthermore, we introduce a lightweight branch trained via Direct
Preference Optimization (DPO) to ensure perceptually optimal weight allocation. Our method achieves
state-of-the-art performance across diverse synthetic and real-world datasets. Crucially, it
demonstrates remarkable zero-shot generalization on authentic real-world data without additional
fine-tuning.

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0141 - Beyond Sequential Tools - A Unified VLM Agent System for Photographic Post-Processing via Dynamic Multi-Expert Fusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiong, Honglin, Zhu, Chenjie, Ding, Jianbiao, Ni, Zixuan, Li, Wei, Mi, Zhenpeng, Wang, Qian

