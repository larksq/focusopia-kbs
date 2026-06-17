---
doc_type: short
full_text: sources/0055 - From CAD to POMDP - Probabilistic Planning for Robotic Disassembly of End-Of-Life Products.md
---

# 0055. From CAD to POMDP: Probabilistic Planning for Robotic Disassembly of End-Of-Life Products

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** From CAD to POMDP: Probabilistic Planning for Robotic Disassembly of End-Of-Life Products
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.23407v1
- PDF: https://arxiv.org/pdf/2511.23407v1

## Abstract-backed summary

To support the circular economy, robotic systems must not only assemble new products but also
disassemble end-of-life (EOL) ones for reuse, recycling, or safe disposal. Existing approaches to
disassembly sequence planning often assume deterministic and fully observable product models, yet
real EOL products frequently deviate from their initial designs due to wear, corrosion, or
undocumented repairs. We argue that disassembly should therefore be formulated as a Partially
Observable Markov Decision Process (POMDP), which naturally captures uncertainty about the product's
internal state. We present a mathematical formulation of disassembly as a POMDP, in which hidden
variables represent uncertain structural or physical properties. Building on this formulation, we
propose a task and motion planning framework that automatically derives specific POMDP models from
CAD data, robot capabilities, and inspection results. To obtain tractable policies, we approximate
this formulation with a reinforcement-learning approach that operates on stochastic action outcomes
informed by inspection priors, while a Bayesian filter continuously maintains beliefs over latent
EOL conditions during execution. Using three products on two robotic systems, we demonstrate that
this probabilistic planning framework outperforms deterministic baselines in terms of average
disassembly time and variance, generalizes across different robot setups, and successfully adapts to
deviations from the CAD model, such as missing or stuck parts.

## Key concepts

- [[concepts/end-end|End End]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/planning-that|Planning That]]
- [[concepts/robotic-systems|Robotic Systems]]

## Source note

- [[sources/0055 - From CAD to POMDP - Probabilistic Planning for Robotic Disassembly of End-Of-Life Products]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jan Baumgärtner, Malte Hansjosten, David Hald, Adrian Hauptmannl, Alexander Puchta, Jürgen Fleischer

