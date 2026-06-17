---
doc_type: short
full_text: sources/0566 - MotionEdit - Benchmarking and Learning Motion-Centric Image Editing.md
---

# 0566. MotionEdit: Benchmarking and Learning Motion-Centric Image Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** MotionEdit: Benchmarking and Learning Motion-Centric Image Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wan_MotionEdit_Benchmarking_and_Learning_Motion-Centric_Image_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wan_MotionEdit_Benchmarking_and_Learning_Motion-Centric_Image_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce **MotionEdit**, a novel dataset for motion-centric image editing--the task of modifying
subject actions and interactions while preserving identity, structure, and physical
plausibility.Unlike existing image editing datasets that focus on static appearance changes or
contain only sparse, low-quality motion edits, MotionEdit provides high-fidelity image pairs
depicting realistic motion transformations extracted and verified from continuous videos. This new
task is not only scientifically challenging but also practically significant, powering downstream
applications such as frame-controlled video synthesis and animation.To evaluate model performance on
the novel task, we introduce **MotionEdit-Bench**, a benchmark that challenges models on
motion-centric edits and measures model performance with generative, discriminative, and
preference-based metrics.Benchmark results reveal that motion editing remains highly challenging for
existing state-of-the-art diffusion-based editing models.To address this gap, we propose
**MotionNFT** (Motion-guided Negative-aware FineTuning), a post-training framework that computes
motion alignment rewards based on how well the motion flow between input and model-edited images
matches the ground-truth motion, guiding models toward accurate motion transformations.Extensive
experiments on FLUX.1 Kontext and Qwen-Image-Edit show that MotionNFT consistently improves editing
quality and motion fidelity of both base models on the motion editing task without sacrificing
general editing ability, demonstrating its effectiveness.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0566 - MotionEdit - Benchmarking and Learning Motion-Centric Image Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wan, Yixin, Ke, Lei, Yu, Wenhao, Chang, Kai-Wei, Yu, Dong

