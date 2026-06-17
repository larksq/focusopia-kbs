---
doc_type: source
venue: ICRA 2026
paper_index: 1278
---

# 1278. Factorizing Diffusion Policies for Observation Modality Prioritization

## Provenance

- arXiv: http://arxiv.org/abs/2509.16830v1
- PDF: https://arxiv.org/pdf/2509.16830v1
- Authors: Omkar Patil, Prabin Rath, Kartikay Pangaonkar, Eric Rosen, Nakul Gopalan
- Local PDF: not downloaded

## Linked summary

- [[summaries/1278 - Factorizing Diffusion Policies for Observation Modality Prioritization]]

## Concepts

- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/have-been|Have Been]]
- [[concepts/policy-that|Policy That]]
- [[concepts/robot-policies|Robot Policies]]

## Abstract

Diffusion models have been extensively leveraged for learning robot skills from demonstrations.
These policies are conditioned on several observational modalities such as proprioception, vision
and tactile. However, observational modalities have varying levels of influence for different tasks
that diffusion polices fail to capture. In this work, we propose 'Factorized Diffusion Policies'
abbreviated as FDP, a novel policy formulation that enables observational modalities to have
differing influence on the action diffusion process by design. This results in learning policies
where certain observations modalities can be prioritized over the others such as
$\texttt{vision>tactile}$ or $\texttt{proprioception>vision}$. FDP achieves modality prioritization
by factorizing the observational conditioning for diffusion process, resulting in more performant
and robust policies. Our factored approach shows strong performance improvements in low-data regimes
with $15\%$ absolute improvement in success rate on several simulated benchmarks when compared to a
standard diffusion policy that jointly conditions on all input modalities. Moreover, our benchmark
and real-world experiments show that factored policies are naturally more robust with $40\%$ higher
absolute success rate across several visuomotor tasks under distribution shifts such as visual
distractors or camera occlusions, where existing diffusion policies fail catastrophically. FDP thus
offers a safer and more robust alternative to standard diffusion policies for real-world deployment.
Videos are available at https://fdp-policy.github.io/fdp-policy/ .

