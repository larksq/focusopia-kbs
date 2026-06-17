---
doc_type: short
full_text: sources/1197 - FM-Steer - Enhance Generalist Policies with Value-Guided Cascaded Denoising.md
---

# 1197. FM-Steer: Enhance Generalist Policies with Value-Guided Cascaded Denoising

**Source type:** CVPR 2026 accepted paper
**Paper title:** FM-Steer: Enhance Generalist Policies with Value-Guided Cascaded Denoising
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Song_FM-Steer_Enhance_Generalist_Policies_with_Value-Guided_Cascaded_Denoising_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Song_FM-Steer_Enhance_Generalist_Policies_with_Value-Guided_Cascaded_Denoising_CVPR_2026_paper.pdf

## Abstract-backed summary

Humans naturally allocate more time before acting when handling complex tasks in the physical world.
This paradigm has recently led to remarkable advances in boosting Large Language Models (LLMs) on
complex tasks in digital domains. However, the potential of test-time computing remains largely
unexplored for robotic foundation models that interact with the physical world. In this work, we
propose FM-Steer, a test-time computing framework that augments flow-based Vision-Language-Action
(VLA) generalist policies with value-guided sampling and cascaded action denoising, enabling
stronger control performance and real-time action rates for dexterous robot manipulation. FM-Steer
first introduces an intermediate flow verifier to estimate state-action values for candidate
actions. At test time, the policy iteratively samples multiple noisy action proposals and retains
the one with the highest predicted value, yielding value-aligned, high-quality actions without
retraining. To satisfy the stringent frequency demands of robot control, FM-Steer further introduces
cascaded action denoising, decoupling expensive value-guided sampling from fast action refinement. A
lightweight Lite-Flow denoiser asynchronously takes the selected high-value noisy action and rapidly
denoises it to produce the final control signal, enabling fluid, high-rate execution. During
deployment, the intermediate verifier operates at a low frequency to provide value-guided sampling,
while the Lite-Flow denoiser continually processes selected candidates to maintain real-time
control. Extensive experiments demonstrate that FM-Steer scales flow-based VLA models effectively at
test time and achieves state-of-the-art performance across diverse simulation benchmarks and
real-world dexterous robotic tasks. The source code is available on the project page:
https://hume-vla.github.io.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1197 - FM-Steer - Enhance Generalist Policies with Value-Guided Cascaded Denoising]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Song, Haoming, Qu, Delin, Yao, Yuanqi, Chen, Qizhi, Li, Jiarui, Lv, Qi, Tang, Yiwen, Kang, Li, Zhou, Heng, Gao, Xianqiang, Tang, Yuhang, Li, Xiaofan, Shi, Modi, Ren, Guanghui, Yao, Maoqing, Zhao, Bin, Wang, Dong, Li, Xuelong

