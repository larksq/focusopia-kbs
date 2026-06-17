---
doc_type: short
full_text: sources/0735 - AnySafe - Adapting Latent Safety Filters at Runtime Via Safety Constraint Parameterization in the Latent Space.md
---

# 0735. AnySafe: Adapting Latent Safety Filters at Runtime Via Safety Constraint Parameterization in the Latent Space

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** AnySafe: Adapting Latent Safety Filters at Runtime Via Safety Constraint Parameterization in the Latent Space
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.19555v1
- PDF: https://arxiv.org/pdf/2509.19555v1

## Abstract-backed summary

Recent works have shown that foundational safe control methods, such as Hamilton-Jacobi (HJ)
reachability analysis, can be applied in the latent space of world models. While this enables the
synthesis of latent safety filters for hard-to-model vision-based tasks, they assume that the safety
constraint is known a priori and remains fixed during deployment, limiting the safety filter's
adaptability across scenarios. To address this, we propose constraint-parameterized latent safety
filters that can adapt to user-specified safety constraints at runtime. Our key idea is to define
safety constraints by conditioning on an encoding of an image that represents a constraint, using a
latent-space similarity measure. The notion of similarity to failure is aligned in a principled way
through conformal calibration, which controls how closely the system may approach the constraint
representation. The parameterized safety filter is trained entirely within the world model's
imagination, treating any image seen by the model as a potential test-time constraint, thereby
enabling runtime adaptation to arbitrary safety constraints. In simulation and hardware experiments
on vision-based control tasks with a Franka manipulator, we show that our method adapts at runtime
by conditioning on the encoding of user-specified constraint images, without sacrificing
performance. Video results can be found on https://any-safe.github.io

## Key concepts

- [[concepts/action-space|Action Space]]
- [[concepts/address-this|Address This]]
- [[concepts/have-shown|Have Shown]]
- [[concepts/safety-critical|Safety Critical]]

## Source note

- [[sources/0735 - AnySafe - Adapting Latent Safety Filters at Runtime Via Safety Constraint Parameterization in the Latent Space]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Sankalp Agrawal, Junwon Seo, Kensuke Nakamura, Ran Tian, Andrea Bajcsy

