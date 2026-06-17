---
doc_type: short
full_text: sources/1217 - Do VLMs Perceive or Recall? Probing Visual Perception vs. Memory with Classic Visual Illusions.md
---

# 1217. Do VLMs Perceive or Recall? Probing Visual Perception vs. Memory with Classic Visual Illusions

**Source type:** CVPR 2026 accepted paper
**Paper title:** Do VLMs Perceive or Recall? Probing Visual Perception vs. Memory with Classic Visual Illusions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Do_VLMs_Perceive_or_Recall_Probing_Visual_Perception_vs._Memory_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Do_VLMs_Perceive_or_Recall_Probing_Visual_Perception_vs._Memory_CVPR_2026_paper.pdf

## Abstract-backed summary

Large Vision-Language Models (VLMs) often answer classic visual illusions "correctly" on original
images, yet persist with the same responses when illusion factors are inverted, even though the
visual change is obvious to humans. This raises a fundamental question: do VLMs perceive visual
changes or merely recall memorized patterns? While several studies have noted this phenomenon, the
underlying causes remain unclear. To move from observations to systematic understanding, this paper
introduces VI-Probe, a controllable visual-illusion framework with graded perturbations and matched
visual controls (without illusion inducer) that disentangles visually grounded perception from
language-driven recall. Unlike prior work that focuses on averaged accuracy, we measure stability
and sensitivity using Polarity-Flip Consistency, Template Fixation Index, and an illusion multiplier
normalized against matched controls. Experiments across different families reveal that response
persistence arises from heterogeneous causes rather than a single mechanism. For instance, GPT-5
exhibits memory override, Claude-Opus-4.1 shows perception-memory competition, while Qwen variants
suggest visual-processing limits. Our findings challenge single-cause views and motivate
probing-based evaluation that measures both knowledge and sensitivity to controlled visual change.
Data and code are available at https://sites.google.com/view/vi-probe/.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1217 - Do VLMs Perceive or Recall? Probing Visual Perception vs. Memory with Classic Visual Illusions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Xiaoxiao, Li, Mingyang, Yuan, Kun, Sun, Min Woo, Endo, Mark, Wu, Shengguang, Li, Changlin, Zhang, Yuhui, Wang, Zeyu, Yeung-Levy, Serena

