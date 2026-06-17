---
doc_type: short
full_text: sources/0057 - Behavior Foundation Model for Humanoid Robots.md
---

# 0057. Behavior Foundation Model for Humanoid Robots

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Behavior Foundation Model for Humanoid Robots
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.13780v1
- PDF: https://arxiv.org/pdf/2509.13780v1

## Abstract-backed summary

Whole-body control (WBC) of humanoid robots has witnessed remarkable progress in skill versatility,
enabling a wide range of applications such as locomotion, teleoperation, and motion tracking.
Despite these achievements, existing WBC frameworks remain largely task-specific, relying heavily on
labor-intensive reward engineering and demonstrating limited generalization across tasks and skills.
These limitations hinder their response to arbitrary control modes and restrict their deployment in
complex, real-world scenarios. To address these challenges, we revisit existing WBC systems and
identify a shared objective across diverse tasks: the generation of appropriate behaviors that guide
the robot toward desired goal states. Building on this insight, we propose the Behavior Foundation
Model (BFM), a generative model pretrained on large-scale behavioral datasets to capture broad,
reusable behavioral knowledge for humanoid robots. BFM integrates a masked online distillation
framework with a Conditional Variational Autoencoder (CVAE) to model behavioral distributions,
thereby enabling flexible operation across diverse control modes and efficient acquisition of novel
behaviors without retraining from scratch. Extensive experiments in both simulation and on a
physical humanoid platform demonstrate that BFM generalizes robustly across diverse WBC tasks while
rapidly adapting to new behaviors. These results establish BFM as a promising step toward a
foundation model for general-purpose humanoid control.

## Key concepts

- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/enabling-robots|Enabling Robots]]
- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]

## Source note

- [[sources/0057 - Behavior Foundation Model for Humanoid Robots]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Weishuai Zeng, Shunlin Lu, Kangning Yin, Xiaojie Niu, Minyue Dai, Jingbo Wang, Jiangmiao Pang

