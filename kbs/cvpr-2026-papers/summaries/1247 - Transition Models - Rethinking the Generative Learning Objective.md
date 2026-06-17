---
doc_type: short
full_text: sources/1247 - Transition Models - Rethinking the Generative Learning Objective.md
---

# 1247. Transition Models: Rethinking the Generative Learning Objective

**Source type:** CVPR 2026 accepted paper
**Paper title:** Transition Models: Rethinking the Generative Learning Objective
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Transition_Models_Rethinking_the_Generative_Learning_Objective_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Transition_Models_Rethinking_the_Generative_Learning_Objective_CVPR_2026_paper.pdf

## Abstract-backed summary

A fundamental dilemma in generative modeling persists: iterative diffusion models achieve
outstanding fidelity, but at a significant computational cost, while efficient few-step alternatives
are constrained by a hard quality ceiling. This conflict between generation steps and output quality
arises from restrictive training objectives that focus exclusively on either infinitesimal dynamics
(PF-ODEs) or direct endpoint prediction. We address this challenge by introducing an exact,
continuous-time dynamics equation that analytically defines state transitions across any finite time
interval (\Delta t). This leads to a novel generative paradigm, Transition Models (TiM), which adapt
to arbitrary-step transitions, seamlessly traversing the generative trajectory from single leaps to
fine-grained refinement with more steps.Despite having only 865M parameters, TiM achieves
state-of-the-art performance, surpassing leading models such as SD3.5 (8B parameters) and FLUX.1
(12B parameters) across all evaluated step counts. Importantly, unlike previous few-step generators,
TiM demonstrates monotonic quality improvement as the sampling budget increases. Additionally, when
employing our native-resolution strategy, TiM delivers exceptional fidelity at resolutions up to
(4096x4096).

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]

## Source note

- [[sources/1247 - Transition Models - Rethinking the Generative Learning Objective]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Zidong, Zhang, Yiyuan, Yue, Xiaoyu, Yue, Xiangyu, Li, Yangguang, Ouyang, Wanli, Bai, Lei

