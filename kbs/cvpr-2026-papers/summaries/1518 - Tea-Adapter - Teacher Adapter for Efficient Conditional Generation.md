---
doc_type: short
full_text: sources/1518 - Tea-Adapter - Teacher Adapter for Efficient Conditional Generation.md
---

# 1518. Tea-Adapter: Teacher Adapter for Efficient Conditional Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Tea-Adapter: Teacher Adapter for Efficient Conditional Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Tea-Adapter_Teacher_Adapter_for_Efficient_Conditional_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Tea-Adapter_Teacher_Adapter_for_Efficient_Conditional_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose Tea-Adapter, a plug-and-play adapter designed to efficiently integrate conditional
knowledge from a smaller teacher model into a larger student video diffusion model. Existing
controllable video DiT methods face critical challenges: full fine-tuning of billion-parameter
models is extremely expensive. At the same time, ControlNets introduce substantial parameter
overhead and exhibit limited flexibility for novel multi-condition compositions. To overcome these
issues, Tea-Adapter introduces a novel reverse distillation method that enables large video
diffusion models to inherit precise control capabilities from smaller, efficiently tuned teacher
diffusion models, eliminating the need for full fine-tuning. Moreover, recognizing the intrinsic
relationships between different conditions, we replace the cascaded ControlNet design with a Mixture
of Condition Experts (MCE) layer. This structure dynamically routes diverse conditional inputs
within a unified architecture, supporting both single-condition control and multiple condition
combinations without additional training cost. To achieve cross-scale knowledge transfer, we further
develop a Feature Propagation Module to ensure efficient and temporally consistent feature
propagation across video frames. Experiments demonstrate that Tea-Adapter enables high-fidelity,
multi-condition video synthesis, making advanced, controllable video generation feasible on
low-resource hardware.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1518 - Tea-Adapter - Teacher Adapter for Efficient Conditional Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yinhan, Ma, Yue, Yi, Fangqiu, Qi, Chenyang, Zhang, Chi, Feng, Kunyu, Wang, Zeyu

