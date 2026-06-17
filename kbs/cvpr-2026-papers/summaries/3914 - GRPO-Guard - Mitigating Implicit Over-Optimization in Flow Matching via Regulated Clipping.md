---
doc_type: short
full_text: sources/3914 - GRPO-Guard - Mitigating Implicit Over-Optimization in Flow Matching via Regulated Clipping.md
---

# 3914. GRPO-Guard: Mitigating Implicit Over-Optimization in Flow Matching via Regulated Clipping

**Source type:** CVPR 2026 accepted paper
**Paper title:** GRPO-Guard: Mitigating Implicit Over-Optimization in Flow Matching via Regulated Clipping
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_GRPO-Guard_Mitigating_Implicit_Over-Optimization_in_Flow_Matching_via_Regulated_Clipping_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_GRPO-Guard_Mitigating_Implicit_Over-Optimization_in_Flow_Matching_via_Regulated_Clipping_CVPR_2026_paper.pdf

## Abstract-backed summary

Recently, GRPO-based reinforcement learning has shown remarkable progress in optimizing
flow-matching models, effectively improving their alignment with task-specific rewards. Within these
frameworks, the policy update relies on importance-ratio clipping to constrain overconfident
positive and negative gradients. However, in practice, we observe a systematic shift in the
importance-ratio distribution--its mean falls below 1 and its variance differs substantially across
timesteps. This left-shifted and inconsistent distribution prevents positive-advantage samples from
entering the clipped region, causing the mechanism to fail in constraining overconfident positive
updates. As a result, the policy model inevitably enters an **implicit over-optimization
stage**--while the proxy reward continues to increase, essential metrics such as image quality and
text-prompt alignment deteriorate sharply, ultimately making the learned policy impractical for
real-world use. To address this issue, we introduce **GRPO-Guard**, a simple yet effective
enhancement to existing GRPO frameworks. Our method incorporates ratio normalization, which restores
a balanced and step-consistent importance ratio, ensuring that PPO clipping properly constrains
harmful updates across denoising timesteps. In addition, a gradient reweighting strategy equalizes
policy gradients over noise conditions, preventing excessive updates from particular timestep
regions. Together, these designs act as a regulated clipping mechanism, stabilizing optimization and
substantially mitigating implicit over-optimization without relying on heavy KL regularization.
Extensive experiments on multiple diffusion backbones (e.g., SD3.5M, Flux.1-dev) and diverse proxy
tasks demonstrate that GRPO-Guard significantly reduces over-optimization while maintaining or even
improving generation quality. We provide detailed demonstrations of the over-optimization process
and corresponding visualizations in https://jingw193.github.io/GRPO-Guard/.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]

## Source note

- [[sources/3914 - GRPO-Guard - Mitigating Implicit Over-Optimization in Flow Matching via Regulated Clipping]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Jing, Liang, Jiajun, Liu, Jie, Liu, Henglin, Liu, Gongye, Zheng, Jun, Pang, Wanyuan, Ma, Ao, Xie, Zhenyu, Wang, Xintao, Wang, Meng, Wan, Pengfei, Liang, Xiaodan

