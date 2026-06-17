---
doc_type: source
venue: ICRA 2026
paper_index: 511
---

# 0511. Practical and Performant Enhancements for Maximization of Algebraic Connectivity

## Provenance

- arXiv: http://arxiv.org/abs/2511.08694v1
- PDF: https://arxiv.org/pdf/2511.08694v1
- Authors: Leonard Jung, Alan Papalia, Kevin Doherty, Michael Everett
- Local PDF: not downloaded

## Linked summary

- [[summaries/0511 - Practical and Performant Enhancements for Maximization of Algebraic Connectivity]]

## Concepts

- [[concepts/address-this|Address This]]
- [[concepts/long-term|Long Term]]
- [[concepts/remains-challenging|Remains Challenging]]
- [[concepts/state-estimation|State Estimation]]

## Abstract

Long-term state estimation over graphs remains challenging as current graph estimation methods scale
poorly on large, long-term graphs. To address this, our work advances a current state-of-the-art
graph sparsification algorithm, maximizing algebraic connectivity (MAC). MAC is a sparsification
method that preserves estimation performance by maximizing the algebraic connectivity, a spectral
graph property that is directly connected to the estimation error. Unfortunately, MAC remains
computationally prohibitive for online use and requires users to manually pre-specify a
connectivity-preserving edge set. Our contributions close these gaps along three complementary
fronts: we develop a specialized solver for algebraic connectivity that yields an average 2x runtime
speedup; we investigate advanced step size strategies for MAC's optimization procedure to enhance
both convergence speed and solution quality; and we propose automatic schemes that guarantee graph
connectivity without requiring manual specification of edges. Together, these contributions make MAC
more scalable, reliable, and suitable for real-time estimation applications.

