---
doc_type: short
full_text: sources/3266 - VDOT - Efficient Unified Video Creation via Optimal Transport Distillation.md
---

# 3266. VDOT: Efficient Unified Video Creation via Optimal Transport Distillation

**Source type:** CVPR 2026 accepted paper
**Paper title:** VDOT: Efficient Unified Video Creation via Optimal Transport Distillation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_VDOT_Efficient_Unified_Video_Creation_via_Optimal_Transport_Distillation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_VDOT_Efficient_Unified_Video_Creation_via_Optimal_Transport_Distillation_CVPR_2026_paper.pdf

## Abstract-backed summary

The rapid development of generative models has significantly advanced image and video applications.
Among these, video creation, aimed at generating videos under various conditions, has gained
substantial attention. However, existing video creation models either focus solely on a few specific
conditions or suffer from excessively long generation times due to complex model inference, making
them impractical for real-world applications. To mitigate these issues, we propose an efficient
unified video creation model, named VDOT. Concretely, we model the training process with the
distribution matching distillation (DMD) paradigm. Instead of using the Kullback-Leibler (KL)
minimization, we additionally employ a novel computational optimal transport (OT) technique to
optimize the discrepancy between the real and fake score distributions. The OT distance inherently
imposes geometric constraints, mitigating potential zero-forcing or gradient collapse issues that
may arise during KL-based distillation within the few-step generation scenario, and thus, enhances
the efficiency and stability of the distillation process. Further, we integrate a discriminator to
enable the model to perceive real video data, thereby enhancing the quality of generated videos. To
support training unified video creation models, we propose a fully automated pipeline for video data
annotation and filtering that accommodates multiple video creation tasks. Meanwhile, we curate a
unified testing benchmark, UVCBench, to advance the field. Experiments demonstrate that our 4-step
VDOT outperforms or matches the performance of other baselines with 50 denoising steps. Code is
available at https://vdot-page.github.io.

## Key concepts

- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3266 - VDOT - Efficient Unified Video Creation via Optimal Transport Distillation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yutong, Zhang, Haiyu, Xue, Tianfan, Qiao, Yu, Wang, Yaohui, Xu, Chang, Chen, Xinyuan

