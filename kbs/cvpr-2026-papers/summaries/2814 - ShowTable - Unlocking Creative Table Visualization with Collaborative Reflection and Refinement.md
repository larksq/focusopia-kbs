---
doc_type: short
full_text: sources/2814 - ShowTable - Unlocking Creative Table Visualization with Collaborative Reflection and Refinement.md
---

# 2814. ShowTable: Unlocking Creative Table Visualization with Collaborative Reflection and Refinement

**Source type:** CVPR 2026 accepted paper
**Paper title:** ShowTable: Unlocking Creative Table Visualization with Collaborative Reflection and Refinement
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_ShowTable_Unlocking_Creative_Table_Visualization_with_Collaborative_Reflection_and_Refinement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_ShowTable_Unlocking_Creative_Table_Visualization_with_Collaborative_Reflection_and_Refinement_CVPR_2026_paper.pdf

## Abstract-backed summary

While existing generation and unified models excel at general image generation, they struggle with
tasks requiring deep reasoning, planning, and precise data-to-visual mapping abilities beyond
general scenarios. To push beyond the existing limitations, we introduce a new and challenging task:
creative table visualization, requiring the model to generate an infographic that faithfully and
aesthetically visualizes the data from a given table. To address this challenge, we propose
ShowTable, a pipeline that synergizes MLLMs with diffusion models via a progressive self-correcting
process. The MLLM acts as the central orchestrator for reasoning the visual plan and judging visual
errors to provide refined instructions, the diffusion execute the commands from MLLM, achieving
high-fidelity results. To support this task and our pipeline, we introduce three automated data
construction pipelines for training different modules. Furthermore, we introduce TableVisBench, a
new benchmark with 800 challenging instances across 5 evaluation dimensions, to assess performance
on this task. Experiments demonstrate that our pipeline, instantiated with different models,
significantly outperforms baselines, highlighting its effective multi-modal reasoning, generation,
and error correction capabilities.

## Key concepts

- [[concepts/chart-understanding|Chart Understanding]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/2814 - ShowTable - Unlocking Creative Table Visualization with Collaborative Reflection and Refinement]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Zhihang, Bao, Xiaoyi, Li, Pandeng, Zhou, Junjie, Liao, Zhaohe, He, Yefei, Jiang, Kaixun, Xie, Chen-Wei, Zheng, Yun, Xie, Hongtao

