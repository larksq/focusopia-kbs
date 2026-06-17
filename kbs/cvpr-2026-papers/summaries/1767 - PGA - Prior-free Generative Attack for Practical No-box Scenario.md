---
doc_type: short
full_text: sources/1767 - PGA - Prior-free Generative Attack for Practical No-box Scenario.md
---

# 1767. PGA: Prior-free Generative Attack for Practical No-box Scenario

**Source type:** CVPR 2026 accepted paper
**Paper title:** PGA: Prior-free Generative Attack for Practical No-box Scenario
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_PGA_Prior-free_Generative_Attack_for_Practical_No-box_Scenario_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_PGA_Prior-free_Generative_Attack_for_Practical_No-box_Scenario_CVPR_2026_paper.pdf

## Abstract-backed summary

The unrealistic reliance on abundant prior information in traditional transferable attacks has
spurred the Practical No-box Scenario (PNS), where attackers can access only limited unlabeled
images. However, existing methods rely on iterative optimization to produce adversarial examples
with inherently limited inference speed and transferability. Conversely, faster generative attacks
fundamentally conflict with the PNS due to their critical dependence on abundant prior information
that is explicitly absent in this scenario. To bridge this gap, we propose Prior-free Generative
Attack (PGA), the first generative attack tailored for the PNS. Specifically, we introduce the
Curriculum-Guided Micro-Robust Optimization that progressively incorporates more challenging
discriminative tasks to mitigate the degenerate solutions common in self-supervised learning with
limited data, yielding robust and transferable surrogates for downstream attacks. Furthermore, the
Region-Aware Consistent Perturbation Learning guides the generator to produce fine-grained and
spatially coherent perturbations, mitigating the common pitfall of generative attacks falling into
local optima under insufficient supervision. Extensive experiments demonstrate that our PGA achieves
remarkable transferability across various settings with high inference speed. This work provides a
more practical benchmark for future research on transferable attacks, revealing the great potential
of generative attacks under the PNS.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/backdoor-attacks|Backdoor Attacks]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/1767 - PGA - Prior-free Generative Attack for Practical No-box Scenario]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Peng, Hongyu, Yuan, Xiang, Cheng, Gong

