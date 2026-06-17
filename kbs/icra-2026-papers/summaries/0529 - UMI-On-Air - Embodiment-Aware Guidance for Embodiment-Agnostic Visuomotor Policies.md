---
doc_type: short
full_text: sources/0529 - UMI-On-Air - Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies.md
---

# 0529. UMI-On-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** UMI-On-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.02614v3
- PDF: https://arxiv.org/pdf/2510.02614v3

## Abstract-backed summary

We introduce UMI-on-Air, a framework for embodiment-aware deployment of embodiment-agnostic
manipulation policies. Our approach leverages diverse, unconstrained human demonstrations collected
with a handheld gripper (UMI) to train generalizable visuomotor policies. A central challenge in
transferring these policies to constrained robotic embodiments-such as aerial manipulators-is the
mismatch in control and robot dynamics, which often leads to out-of-distribution behaviors and poor
execution. To address this, we propose Embodiment-Aware Diffusion Policy (EADP), which couples a
high-level UMI policy with a low-level embodiment-specific controller at inference time. By
integrating gradient feedback from the controller's tracking cost into the diffusion sampling
process, our method steers trajectory generation towards dynamically feasible modes tailored to the
deployment embodiment. This enables plug-and-play, embodiment-aware trajectory adaptation at test
time. We validate our approach on multiple long-horizon and high-precision aerial manipulation
tasks, showing improved success rates, efficiency, and robustness under disturbances compared to
unguided diffusion baselines. Finally, we demonstrate deployment in previously unseen environments,
using UMI demonstrations collected in the wild, highlighting a practical pathway for scaling
generalizable manipulation skills across diverse-and even highly constrained-embodiments. All code,
data, checkpoints, and result videos can be found at umi-on-air.github.io.

## Key concepts

- [[concepts/agnostic-manipulation|Agnostic Manipulation]]
- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/aware-control|Aware Control]]
- [[concepts/manipulation-policies|Manipulation Policies]]

## Source note

- [[sources/0529 - UMI-On-Air - Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Harsh Gupta, Xiaofeng Guo, Huy Ha, Chuer Pan, Muqing Cao, Dongjae Lee, Sebastian Scherer, Shuran Song, Guanya Shi

