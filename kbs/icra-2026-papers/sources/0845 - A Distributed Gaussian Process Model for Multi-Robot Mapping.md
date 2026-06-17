---
doc_type: source
venue: ICRA 2026
paper_index: 845
---

# 0845. A Distributed Gaussian Process Model for Multi-Robot Mapping

## Provenance

- arXiv: http://arxiv.org/abs/2603.07351v1
- PDF: https://arxiv.org/pdf/2603.07351v1
- Authors: Seth Nabarro, Mark van der Wilk, Andrew J. Davison
- Local PDF: not downloaded

## Linked summary

- [[summaries/0845 - A Distributed Gaussian Process Model for Multi-Robot Mapping]]

## Concepts

- [[concepts/aerial-robot|Aerial Robot]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/neural-network|Neural Network]]

## Abstract

We propose DistGP: a multi-robot learning method for collaborative learning of a global function
using only local experience and computation. We utilise a sparse Gaussian process (GP) model with a
factorisation that mirrors the multi-robot structure of the task, and admits distributed training
via Gaussian belief propagation (GBP). Our loopy model outperforms Tree-Structured GPs
\cite{bui2014tree} and can be trained online and in settings with dynamic connectivity. We show that
such distributed, asynchronous training can reach the same performance as a centralised,
batch-trained model, albeit with slower convergence. Last, we compare to DiNNO \cite{yu2022dinno}, a
distributed neural network (NN) optimiser, and find DistGP achieves superior accuracy, is more
robust to sparse communication and is better able to learn continually.

