---
doc_type: source
venue: ICRA 2026
paper_index: 54
---

# 0054. Taxonomy-Aware Dynamic Motion Generation on Hyperbolic Manifolds

## Provenance

- arXiv: http://arxiv.org/abs/2509.21281v2
- PDF: https://arxiv.org/pdf/2509.21281v2
- Authors: Luis Augenstein, Noémie Jaquier, Tamim Asfour, Leonel Rozo
- Local PDF: not downloaded

## Linked summary

- [[summaries/0054 - Taxonomy-Aware Dynamic Motion Generation on Hyperbolic Manifolds]]

## Concepts

- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/aware-motion|Aware Motion]]
- [[concepts/geometry-aware|Geometry Aware]]
- [[concepts/which-often|Which Often]]

## Abstract

Human-like motion generation for robots often draws inspiration from biomechanical studies, which
often categorize complex human motions into hierarchical taxonomies. While these taxonomies provide
rich structural information about how movements relate to one another, this information is
frequently overlooked in motion generation models, leading to a disconnect between the generated
motions and their underlying hierarchical structure. This paper introduces the \ac{gphdm}, a novel
approach that learns latent representations preserving both the hierarchical structure of motions
and their temporal dynamics to ensure physical consistency. Our model achieves this by extending the
dynamics prior of the Gaussian Process Dynamical Model (GPDM) to the hyperbolic manifold and
integrating it with taxonomy-aware inductive biases. Building on this geometry- and taxonomy-aware
frameworks, we propose three novel mechanisms for generating motions that are both
taxonomically-structured and physically-consistent: two probabilistic recursive approaches and a
method based on pullback-metric geodesics. Experiments on generating realistic motion sequences on
the hand grasping taxonomy show that the proposed GPHDM faithfully encodes the underlying taxonomy
and temporal dynamics, and it generates novel physically-consistent trajectories.

