---
doc_type: short
full_text: sources/1160 - When Visualizing is the First Step to Reasoning - MIRA, a Benchmark for Visual Chain-of-Thought.md
---

# 1160. When Visualizing is the First Step to Reasoning: MIRA, a Benchmark for Visual Chain-of-Thought

**Source type:** CVPR 2026 accepted paper
**Paper title:** When Visualizing is the First Step to Reasoning: MIRA, a Benchmark for Visual Chain-of-Thought
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_When_Visualizing_is_the_First_Step_to_Reasoning_MIRA_a_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_When_Visualizing_is_the_First_Step_to_Reasoning_MIRA_a_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose MIRA (Multimodal Imagination for Reasoning Assessment), a new benchmark designed to
evaluate models in scenarios where generating intermediate visual images is essential for successful
reasoning. Unlike traditional Chain-of-thought (CoT) methods that rely solely on text, tasks in MIRA
require models to generate and utilize intermediate images --- such as sketches, structural
diagrams, or path drawings --- to guide their reasoning process. This setup closely mirrors how
humans solve complex problems through "drawing to think". To solve this, MIRA focuses on tasks that
are intrinsically challenging and involve complex structures, spatial relationships, or reasoning
steps that are difficult to express through language alone (e.g., tracking a die's movement on a
board and summing the face-down values after each roll). To ensure that our evaluation data is of
high-quality, we include 546 multimodal problems, annotated with intermediate visual images and
final answers. We also propose a unified evaluation protocol for MIRA that spans three levels of
evaluation input: direct input with image and question only, text-only CoT (Text-CoT) input with
image and thinking prompts, and Visual-CoT input with both annotated image clues and textual
thinking prompts. To probe the upper bound of model capacity on our benchmark, we also report pass@k
and majority voting accuracies under different k settings. Experimental results show that existing
multimodal large language models (MLLMs), including strongest private models (e.g., GPT-5, o3,
Gemini 2.5 Pro) as well as strong open-weight models (e.g., Qwen2.5-VL, GLM 4.5V), perform poorly
when relying solely on textual prompts. However, when intermediate visual cues are provided, model
performance improves consistently, yielding an average relative gain of 33.7% across all models and
tasks. We also probe the upper bound by expanding the search space and designing textual prompts
aligned with Visual-CoT, but both yield only limited improvements compared to our Visual-CoT
setting. These results underscore the critical role of imagined visual information in enabling
successful reasoning on MIRA.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1160 - When Visualizing is the First Step to Reasoning - MIRA, a Benchmark for Visual Chain-of-Thought]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Yiyang, Tu, Haoqin, Wang, Zijun, Wang, Zeyu, Muennighoff, Niklas, Nie, Fan, Deng, Chaorui, Yan, Shen, Fan, Haoqi, Choi, Yejin, Zou, James, Xie, Cihang, Yao, Huaxiu, Ye, Qinghao

