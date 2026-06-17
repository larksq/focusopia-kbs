---
doc_type: short
full_text: sources/0967 - Energy Waveify and Redistribution for Test-Time Adaptation - A Control System Perspective.md
---

# 0967. Energy Waveify and Redistribution for Test-Time Adaptation: A Control System Perspective

**Source type:** CVPR 2026 accepted paper
**Paper title:** Energy Waveify and Redistribution for Test-Time Adaptation: A Control System Perspective
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Energy_Waveify_and_Redistribution_for_Test-Time_Adaptation_A_Control_System_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Energy_Waveify_and_Redistribution_for_Test-Time_Adaptation_A_Control_System_CVPR_2026_paper.pdf

## Abstract-backed summary

This work tackles a key challenge in test-time energy adaptation: prohibitive time overhead arising
from recent state-of-the-art test-time adaptation (TTA) methods, which are built on energy models
relying on iterative Monte Carlo or Langevin dynamics sampling with multiple stochastic updates per
test instance to approximate energy gradients. We tackle the problem from an innovative control
system perspective by i) describing the energy as a complex-valued wave, where the amplitude encodes
energy uncertainty and the phase characterizes its evolution, and ii) maintaining a time-dependent
wave equation that interprets TTA as a control system evolution process. By enforcing the control
system law of probability current conservation, our method directs probability current away from
high-energy (error-prone) regions toward low-energy (accurate) ones, achieving adaptive energy
redistribution without additional stochastic sampling while preserving the overall normalization of
the energy landscape. Experimentally, the proposed method significantly outperforms baseline methods
across several public benchmark datasets, with adaptive time being only 1/3 1/7 of that required by
the compared Top-1 to Top-3 baselines. Code is available at https://github.com/wongzbb/APT.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/0967 - Energy Waveify and Redistribution for Test-Time Adaptation - A Control System Perspective]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Zhenbin, Zhang, Lei, Wang, Lituan, Zhang, Zhenwei, Qian, Guangwu, Wang, Yan, Huang, Wei

