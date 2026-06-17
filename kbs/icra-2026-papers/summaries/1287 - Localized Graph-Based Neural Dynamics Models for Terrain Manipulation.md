---
doc_type: short
full_text: sources/1287 - Localized Graph-Based Neural Dynamics Models for Terrain Manipulation.md
---

# 1287. Localized Graph-Based Neural Dynamics Models for Terrain Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Localized Graph-Based Neural Dynamics Models for Terrain Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2503.23270v3
- PDF: https://arxiv.org/pdf/2503.23270v3

## Abstract-backed summary

Predictive models can be particularly helpful for robots to effectively manipulate terrains in
construction sites and extraterrestrial surfaces. However, terrain state representations become
extremely high-dimensional especially to capture fine-resolution details and when depth is unknown
or unbounded. This paper introduces a learning-based approach for terrain dynamics modeling and
manipulation, leveraging the Graph-based Neural Dynamics (GBND) framework to represent terrain
deformation as motion of a graph of particles. Based on the principle that the moving portion of a
terrain is usually localized, our approach builds a large terrain graph (potentially millions of
particles) but only identifies a very small active subgraph (hundreds of particles) for predicting
the outcomes of robot-terrain interaction. To minimize the size of the active subgraph we introduce
a learning-based approach that identifies a small region of interest (RoI) based on the robot's
control inputs and the current scene. We also introduce a novel domain boundary feature encoding
that allows GBNDs to perform accurate dynamics prediction in the RoI interior while avoiding
particle penetration through RoI boundaries. Our proposed method is both orders of magnitude faster
than naive GBND and it achieves better overall prediction accuracy. We further evaluated our
framework on excavation and shaping tasks on terrain with different granularity.

## Key concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/manipulation-this|Manipulation This]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Source note

- [[sources/1287 - Localized Graph-Based Neural Dynamics Models for Terrain Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Chaoqi Liu, Yunzhu Li, Kris Hauser

