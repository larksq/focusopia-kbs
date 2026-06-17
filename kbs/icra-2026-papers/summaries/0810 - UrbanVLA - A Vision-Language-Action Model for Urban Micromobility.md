---
doc_type: short
full_text: sources/0810 - UrbanVLA - A Vision-Language-Action Model for Urban Micromobility.md
---

# 0810. UrbanVLA: A Vision-Language-Action Model for Urban Micromobility

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** UrbanVLA: A Vision-Language-Action Model for Urban Micromobility
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.23576v1
- PDF: https://arxiv.org/pdf/2510.23576v1

## Abstract-backed summary

Urban micromobility applications, such as delivery robots, demand reliable navigation across
large-scale urban environments while following long-horizon route instructions. This task is
particularly challenging due to the dynamic and unstructured nature of real-world city areas, yet
most existing navigation methods remain tailored to short-scale and controllable scenarios.
Effective urban micromobility requires two complementary levels of navigation skills: low-level
capabilities such as point-goal reaching and obstacle avoidance, and high-level capabilities, such
as route-visual alignment. To this end, we propose UrbanVLA, a route-conditioned
Vision-Language-Action (VLA) framework designed for scalable urban navigation. Our method explicitly
aligns noisy route waypoints with visual observations during execution, and subsequently plans
trajectories to drive the robot. To enable UrbanVLA to master both levels of navigation, we employ a
two-stage training pipeline. The process begins with Supervised Fine-Tuning (SFT) using simulated
environments and trajectories parsed from web videos. This is followed by Reinforcement Fine-Tuning
(RFT) on a mixture of simulation and real-world data, which enhances the model's safety and
adaptability in real-world settings. Experiments demonstrate that UrbanVLA surpasses strong
baselines by more than 55% in the SocialNav task on MetaUrban. Furthermore, UrbanVLA achieves
reliable real-world navigation, showcasing both scalability to large-scale urban environments and
robustness against real-world uncertainties.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/language-instructions|Language Instructions]]

## Source note

- [[sources/0810 - UrbanVLA - A Vision-Language-Action Model for Urban Micromobility]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Anqi Li, Zhiyong Wang, Jiazhao Zhang, Minghan Li, Yunpeng Qi, Zhibo Chen, Zhizheng Zhang, He Wang

