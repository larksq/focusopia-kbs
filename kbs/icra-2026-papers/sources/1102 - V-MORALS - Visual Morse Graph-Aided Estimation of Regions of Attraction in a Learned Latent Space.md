---
doc_type: source
venue: ICRA 2026
paper_index: 1102
---

# 1102. V-MORALS: Visual Morse Graph-Aided Estimation of Regions of Attraction in a Learned Latent Space

## Provenance

- arXiv: http://arxiv.org/abs/2602.23524v2
- PDF: https://arxiv.org/pdf/2602.23524v2
- Authors: Faiz Aladin, Ashwin Balasubramanian, Lars Lindemann, Daniel Seita
- Local PDF: not downloaded

## Linked summary

- [[summaries/1102 - V-MORALS - Visual Morse Graph-Aided Estimation of Regions of Attraction in a Learned Latent Space]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/high-level|High Level]]
- [[concepts/methods-often|Methods Often]]
- [[concepts/state-estimation|State Estimation]]

## Abstract

Reachability analysis has become increasingly important in robotics to distinguish safe from unsafe
states. Unfortunately, existing reachability and safety analysis methods often fall short, as they
typically require known system dynamics or large datasets to estimate accurate system models, are
computationally expensive, and assume full state information. A recent method, called MORALS, aims
to address these shortcomings by using topological tools to estimate Regions of Attraction (ROA) in
a low-dimensional latent space. However, MORALS still relies on full state knowledge and has not
been studied when only sensor measurements are available. This paper presents Visual Morse
Graph-Aided Estimation of Regions of Attraction in a Learned Latent Space (V-MORALS). V-MORALS takes
in a dataset of image-based trajectories of a system under a given controller, and learns a latent
space for reachability analysis. Using this learned latent space, our method is able to generate
well-defined Morse Graphs, from which we can compute ROAs for various systems and controllers.
V-MORALS provides capabilities similar to the original MORALS architecture without relying on state
knowledge, and using only high-level sensor data. Our project website is at:
https://v-morals.onrender.com.

