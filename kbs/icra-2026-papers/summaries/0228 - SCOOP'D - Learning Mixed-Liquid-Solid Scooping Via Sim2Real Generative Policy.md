---
doc_type: short
full_text: sources/0228 - SCOOP'D - Learning Mixed-Liquid-Solid Scooping Via Sim2Real Generative Policy.md
---

# 0228. SCOOP'D: Learning Mixed-Liquid-Solid Scooping Via Sim2Real Generative Policy

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SCOOP'D: Learning Mixed-Liquid-Solid Scooping Via Sim2Real Generative Policy
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.11566v1
- PDF: https://arxiv.org/pdf/2510.11566v1

## Abstract-backed summary

Scooping items with tools such as spoons and ladles is common in daily life, ranging from assistive
feeding to retrieving items from environmental disaster sites. However, developing a general and
autonomous robotic scooping policy is challenging since it requires reasoning about complex
tool-object interactions. Furthermore, scooping often involves manipulating deformable objects, such
as granular media or liquids, which is challenging due to their infinite-dimensional configuration
spaces and complex dynamics. We propose a method, SCOOP'D, which uses simulation from OmniGibson
(built on NVIDIA Omniverse) to collect scooping demonstrations using algorithmic procedures that
rely on privileged state information. Then, we use generative policies via diffusion to imitate
demonstrations from observational input. We directly apply the learned policy in diverse real-world
scenarios, testing its performance on various item quantities, item characteristics, and container
types. In zero-shot deployment, our method demonstrates promising results across 465 trials in
diverse scenarios, including objects of different difficulty levels that we categorize as "Level 1"
and "Level 2." SCOOP'D outperforms all baselines and ablations, suggesting that this is a promising
approach to acquiring robotic scooping skills. Project page is at https://scoopdiff.github.io/.

## Key concepts

- [[concepts/challenging-due|Challenging Due]]
- [[concepts/complex-dynamics|Complex Dynamics]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/policy-that|Policy That]]

## Source note

- [[sources/0228 - SCOOP'D - Learning Mixed-Liquid-Solid Scooping Via Sim2Real Generative Policy]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Kuanning Wang, Yongchong Gu, Yuqian Fu, Zeyu Shangguan, Sicheng He, Xiangyang Xue, Yanwei Fu, Daniel Seita

