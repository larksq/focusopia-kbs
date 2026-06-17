---
doc_type: short
full_text: sources/3476 - Memory-Efficient Fine-Tuning Diffusion Transformers via Dynamic Patch Sampling and Block Skipping.md
---

# 3476. Memory-Efficient Fine-Tuning Diffusion Transformers via Dynamic Patch Sampling and Block Skipping

**Source type:** CVPR 2026 accepted paper
**Paper title:** Memory-Efficient Fine-Tuning Diffusion Transformers via Dynamic Patch Sampling and Block Skipping
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_Memory-Efficient_Fine-Tuning_Diffusion_Transformers_via_Dynamic_Patch_Sampling_and_Block_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_Memory-Efficient_Fine-Tuning_Diffusion_Transformers_via_Dynamic_Patch_Sampling_and_Block_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion Transformers (DiTs) have significantly enhanced text-to-image (T2I) generation quality,
enabling high-quality personalized content creation. However, fine-tuning these models requires
substantial computational complexity and memory, limiting practical deployment under resource
constraints. To tackle these challenges, we propose a memory-efficient fine-tuning framework called
DiT-BlockSkip, integrating timestep-aware dynamic patch sampling and block skipping by precomputing
residual features. Our dynamic patch sampling strategy adjusts patch sizes based on the diffusion
timestep, then resizes the cropped patches to a fixed lower resolution. This approach reduces
forward & backward memory usage while allowing the model to capture global structures at higher
timesteps and fine-grained details at lower timesteps. The block skipping mechanism selectively
fine-tunes essential transformer blocks and precomputes residual features for the skipped blocks,
significantly reducing training memory. To identify vital blocks for personalization, we introduce a
block selection strategy based on cross-attention masking. Evaluations demonstrate that our approach
achieves competitive personalization performance qualitatively and quantitatively, while reducing
memory usage substantially, moving toward on-device feasibility (e.g., smartphones, IoT devices) for
large-scale diffusion transformers.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3476 - Memory-Efficient Fine-Tuning Diffusion Transformers via Dynamic Patch Sampling and Block Skipping]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Park, Sunghyun, Kim, Jeongho, Park, Hyoungwoo, Das, Debasmit, Yun, Sungrack, Hayat, Munawar, Choo, Jaegul, Porikli, Fatih, Choi, Seokeon

