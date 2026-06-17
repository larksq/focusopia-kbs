---
doc_type: source
venue: CVPR 2026
paper_index: 882
---

# 0882. Event Stream Filtering via Probability Flux Estimation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Event_Stream_Filtering_via_Probability_Flux_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Event_Stream_Filtering_via_Probability_Flux_Estimation_CVPR_2026_paper.pdf
- Authors: Chen, Jinze, Zhai, Wei, Cao, Yang, Li, Bin, Zha, Zheng-Jun
- Local PDF: not downloaded

## Linked summary

- [[summaries/0882 - Event Stream Filtering via Probability Flux Estimation]]

## Concepts

- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]

## Abstract

Event cameras asynchronously capture brightness changes with microsecond latency, offering
exceptional temporal precision but suffering from severe noise and signal inconsistencies. Unlike
conventional signals, events carry state information through polarities and process information
through inter-event time intervals. However, existing event filters often ignore the latter,
producing outputs that are sparser than the raw input and limiting the reconstruction of continuous
irradiance dynamics. We propose the Event Density Flow Filter (EDFilter), a framework that models
event generation as threshold-crossing probability fluxes arising from the stochastic diffusion of
irradiance trajectories. EDFilter performs nonparametric, kernel-based estimation of probability
flux and reconstructs the continuous event density flow using an O(1) recursive solver, enabling
real-time processing. The Rotary Event Dataset (RED), featuring microsecond-resolution ground-truth
irradiance flow under controlled illumination is also presented for event quality evaluation.
Experiments demonstrate that EDFilter achieves high-fidelity, physically interpretable event
denoising and motion reconstruction.

