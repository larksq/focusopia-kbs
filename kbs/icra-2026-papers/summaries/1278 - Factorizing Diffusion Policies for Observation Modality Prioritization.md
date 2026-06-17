---
doc_type: short
full_text: sources/1278 - Factorizing Diffusion Policies for Observation Modality Prioritization.md
---

# 1278. Factorizing Diffusion Policies for Observation Modality Prioritization

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Factorizing Diffusion Policies for Observation Modality Prioritization
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.16830v1
- PDF: https://arxiv.org/pdf/2509.16830v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/have-been|Have Been]]
- [[concepts/policy-that|Policy That]]
- [[concepts/robot-policies|Robot Policies]]

## Source note

- [[sources/1278 - Factorizing Diffusion Policies for Observation Modality Prioritization]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Omkar Patil, Prabin Rath, Kartikay Pangaonkar, Eric Rosen, Nakul Gopalan

