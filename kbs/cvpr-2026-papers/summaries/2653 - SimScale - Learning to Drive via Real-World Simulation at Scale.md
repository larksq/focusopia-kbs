---
doc_type: short
full_text: sources/2653 - SimScale - Learning to Drive via Real-World Simulation at Scale.md
---

# 2653. SimScale: Learning to Drive via Real-World Simulation at Scale

**Source type:** CVPR 2026 accepted paper
**Paper title:** SimScale: Learning to Drive via Real-World Simulation at Scale
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tian_SimScale_Learning_to_Drive_via_Real-World_Simulation_at_Scale_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tian_SimScale_Learning_to_Drive_via_Real-World_Simulation_at_Scale_CVPR_2026_paper.pdf

## Abstract-backed summary

Achieving fully autonomous driving systems requires learning rational decisions in a wide span of
scenarios, including safety-critical and out-of-distribution ones. However, such cases are
underrepresented in real-world corpus collected by human experts. To complement for the lack of data
diversity, we introduce a novel and scalable simulation framework capable of synthesizing massive
unseen states upon existing driving logs. Our pipeline utilizes advanced neural rendering with a
reactive environment to generate high-fidelity multi-view observations controlled by the perturbed
ego trajectory. Furthermore, we develop a pseudo-expert trajectory generation mechanism for these
newly simulated states to provide action supervision. Upon the synthesized data, we find that a
simple co-training strategy on both real-world and simulated samples can lead to significant
improvements in both robustness and generalization for various planning methods on challenging
real-world benchmarks, up to +8.6 EPDMS on navhard and +2.9 on navtest. More importantly, such
policy improvement scales smoothly by increasing simulation data only, even without extra real-world
data streaming in. We further reveal several crucial findings of such a sim-real learning system,
which we term SimScale, including the design of pseudo-experts and the scaling properties for
different policy architectures. Simulation data and code have been released at
https://github.com/OpenDriveLab/SimScale.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2653 - SimScale - Learning to Drive via Real-World Simulation at Scale]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tian, Haochen, Li, Tianyu, Liu, Haochen, Yang, Jiazhi, Qiu, Yihang, Li, Guang, Wang, Junli, Gao, Yinfeng, Zhang, Zhang, Wang, Liang, Ye, Hangjun, Chen, Long, Li, Hongyang

