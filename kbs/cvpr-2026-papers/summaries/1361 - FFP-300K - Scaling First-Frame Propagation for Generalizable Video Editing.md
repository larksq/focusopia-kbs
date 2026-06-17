---
doc_type: short
full_text: sources/1361 - FFP-300K - Scaling First-Frame Propagation for Generalizable Video Editing.md
---

# 1361. FFP-300K: Scaling First-Frame Propagation for Generalizable Video Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** FFP-300K: Scaling First-Frame Propagation for Generalizable Video Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_FFP-300K_Scaling_First-Frame_Propagation_for_Generalizable_Video_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_FFP-300K_Scaling_First-Frame_Propagation_for_Generalizable_Video_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

First-Frame Propagation (FFP) offers a promising paradigm for controllable video editing, but
existing methods are hampered by a reliance on cumbersome run-time guidance. We identify the root
cause of this limitation as the inadequacy of current training datasets, which are often too short,
low-resolution, and lack the task diversity required to teach robust temporal priors. To address
this foundational data gap, we first introduce FFP-300K, a new large-scale dataset comprising 300K
high-fidelity video pairs at 720p resolution and 81 frames in length, constructed via a principled
two-track pipeline for diverse local and global edits. Building on this dataset, we propose a novel
framework designed for true guidance-free FFP that resolves the critical tension between maintaining
first-frame appearance and preserving source video motion. Architecturally, we introduce Adaptive
Spatio-Temporal RoPE (AST-RoPE), which dynamically remaps positional encodings to disentangle
appearance and motion references. At the objective level, we employ a self-distillation strategy
where an identity propagation task acts as a powerful regularizer, ensuring long-term temporal
stability and preventing semantic drift. Comprehensive experiments on the EditVerseBench benchmark
demonstrate that our method significantly outperforming existing academic and commercial models by
receiving about 0.2 PickScore and 0.3 VLM score improvement against these competitors. The project
is at ffp-300k.github.io.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-editing|Video Editing]]

## Source note

- [[sources/1361 - FFP-300K - Scaling First-Frame Propagation for Generalizable Video Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Xijie, Xu, Chengming, Luo, Donghao, Hu, Xiaobin, Tang, Peng, Peng, Xu, Zhang, Jiangning, Wang, Chengjie, Fu, Yanwei

