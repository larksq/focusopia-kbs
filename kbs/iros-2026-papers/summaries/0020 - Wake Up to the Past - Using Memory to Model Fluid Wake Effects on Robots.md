---
doc_type: short
full_text: sources/0020 - Wake Up to the Past - Using Memory to Model Fluid Wake Effects on Robots.md
---

# 0020. Wake Up to the Past: Using Memory to Model Fluid Wake Effects on Robots

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** Wake Up to the Past: Using Memory to Model Fluid Wake Effects on Robots
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.22472v1
- PDF: https://arxiv.org/pdf/2603.22472v1

## Abstract-backed summary

Autonomous aerial and aquatic robots that attain mobility by perturbing their medium, such as
multicopters and torpedoes, produce wake effects that act as disturbances for adjacent robots. Wake
effects are hard to model and predict due to the chaotic spatio-temporal dynamics of the fluid,
entangled with the physical geometry of the robots and their complex motion patterns. Data-driven
approaches using neural networks typically learn a memory-less function that maps the current states
of the two robots to a force observed by the "sufferer" robot. Such models often perform poorly in
agile scenarios: since the wake effect has a finite propagation time, the disturbance observed by a
sufferer robot is some function of relative states in the past. In this work, we present an
empirical study of the properties a wake-effect predictor must satisfy to accurately model the
interactions between two robots mediated by a fluid. We explore seven data-driven models designed to
capture the spatio-temporal evolution of fluid wake effects in four different media. This allows us
to introspect the models and analyze the reasons why certain features enable improved accuracy in
prediction across predictors and fluids. As experimental validation, we develop a planar rectilinear
gantry for two spinning monocopters to test in real-world data with feedback control. The conclusion
is that support of history of previous states as input and transport delay prediction substantially
helps to learn an accurate wake-effect predictor.

## Key concepts

- [[concepts/act-disturbances-adjacent-robots|Act Disturbances Adjacent Robots]]
- [[concepts/adjacent-robots-wake|Adjacent Robots Wake]]
- [[concepts/adjacent-robots-wake-effects|Adjacent Robots Wake Effects]]
- [[concepts/aerial-aquatic-robots-that|Aerial Aquatic Robots That]]

## Source note

- [[sources/0020 - Wake Up to the Past - Using Memory to Model Fluid Wake Effects on Robots]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Luca Vendruscolo, Eduardo Sebastián, Amanda Prorok, Ajay Shankar

