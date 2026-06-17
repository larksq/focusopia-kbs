---
doc_type: short
full_text: sources/0424 - IBISAgent - Reinforcing Pixel-Level Visual Reasoning in MLLMs for Universal Biomedical Object Referring and Segmentation.md
---

# 0424. IBISAgent: Reinforcing Pixel-Level Visual Reasoning in MLLMs for Universal Biomedical Object Referring and Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** IBISAgent: Reinforcing Pixel-Level Visual Reasoning in MLLMs for Universal Biomedical Object Referring and Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_IBISAgent_Reinforcing_Pixel-Level_Visual_Reasoning_in_MLLMs_for_Universal_Biomedical_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_IBISAgent_Reinforcing_Pixel-Level_Visual_Reasoning_in_MLLMs_for_Universal_Biomedical_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent research on medical MLLMs has shifted its focus from image-level understanding to
fine-grained, pixel-level comprehension. Although segmentation serves as the foundation for
pixel-level understanding, existing approaches face two major challenges. First, they introduce
implicit segmentation tokens and require joint fine-tuning of the MLLM and external pixel decoders,
increasing the risk of catastrophic forgetting and limiting out-of-domain generalization. Second,
most methods rely on single-pass reasoning and lack the ability to iteratively refine segmentation
results. To overcome these limitations, we propose IBISAgent--a novel agentic MLLM that reformulates
segmentation as a vision-centric, multi-step decision-making process. IBISAgent enables MLLMs to
generate interleaved reasoning and text-based click actions, invoke segmentation tools, and produce
high-quality masks without architectural modifications. We also design a two-stage training
framework consisting of cold-start SFT and agentic RL with tailored, fine-grained rewards. Through
iterative multi-turn visual reasoning, IBISAgent naturally facilitates mask refinement and enhances
robustness in complex medical referring and reasoning segmentation tasks. Extensive experiments
demonstrate that IBISAgent consistently outperforms both closed-source and open-source SOTA methods.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/reasoning-segmentation|Reasoning Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/0424 - IBISAgent - Reinforcing Pixel-Level Visual Reasoning in MLLMs for Universal Biomedical Object Referring and Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Yankai, Li, Qiaoru, Xu, Binlu, Sun, Haoran, Ding, Chao, Dong, Junting, Cai, Yuxiang, Zhang, Xuhong, Yin, Jianwei

