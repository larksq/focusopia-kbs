---
doc_type: short
full_text: sources/3819 - Meta-CoT - Enhancing Granularity and Generalization in Image Editing.md
---

# 3819. Meta-CoT: Enhancing Granularity and Generalization in Image Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Meta-CoT: Enhancing Granularity and Generalization in Image Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Meta-CoT_Enhancing_Granularity_and_Generalization_in_Image_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Meta-CoT_Enhancing_Granularity_and_Generalization_in_Image_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

Unified multi-modal understanding/generative models have shown improved image editing performance by
incorporating fine-grained understanding into their Chain-of-Thought (CoT) process. However, a
critical question remains underexplored: what forms of CoT and training strategy can jointly enhance
both the understanding granularity and generalization? To address this, we propose Meta-CoT, a
paradigm that performs a two-level decomposition of any single-image editing operation with two key
properties: (1) Decomposability. We observe that any editing intention can be represented as a
triplet -- (task, target, required understanding ability). Inspired by this, Meta-CoT decomposes
both the editing task and the target, generating task-specific CoT and traversing editing operations
on all targets. This decomposition enhances the model's understanding granularity of editing
operations and guides it to learn each element of the triplet during training, substantially
improving the editing capability.(2) Generalizability. In the second decomposition level, we further
break down editing tasks into five fundamental meta-tasks. We find that training on these five
meta-tasks, together with the other two elements of the triplet, is sufficient to achieve strong
generalization across diverse, unseen editing tasks.To further align the model's editing behavior
with its CoT reasoning, we introduce the CoT-Editing Consistency Reward, which encourages more
accurate and effective utilization of CoT information during editing. Experiments demonstrate that
our method achieves an overall 15.8% improvement across 21 editing tasks, and generalizes
effectively to unseen editing tasks when trained on only a small set of meta-tasks. Our code,
benchmark, and model will be released publicly.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]

## Source note

- [[sources/3819 - Meta-CoT - Enhancing Granularity and Generalization in Image Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Shiyi, Cheng, Yiji, Hang, Tiankai, Yin, Zijin, He, Runze, Xu, Yu, Dai, Wenxun, Lin, Yunlong, Wang, Chunyu, Lu, Qinglin, Tang, Yansong

