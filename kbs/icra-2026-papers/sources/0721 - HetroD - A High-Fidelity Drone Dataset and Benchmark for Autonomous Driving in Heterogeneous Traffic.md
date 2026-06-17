---
doc_type: source
venue: ICRA 2026
paper_index: 721
---

# 0721. HetroD: A High-Fidelity Drone Dataset and Benchmark for Autonomous Driving in Heterogeneous Traffic

## Provenance

- arXiv: http://arxiv.org/abs/2602.03447v2
- PDF: https://arxiv.org/pdf/2602.03447v2
- Authors: Yu-Hsiang Chen, Wei-Jer Chang, Christian Kotulla, Thomas Keutgens, Steffen Runde, Tobias Moers, Christoph Klas, Wei Zhan, Masayoshi Tomizuka, Yi-Ting Chen
- Local PDF: not downloaded

## Linked summary

- [[summaries/0721 - HetroD - A High-Fidelity Drone Dataset and Benchmark for Autonomous Driving in Heterogeneous Traffic]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/autonomous-vehicles|Autonomous Vehicles]]
- [[concepts/high-fidelity|High Fidelity]]

## Abstract

We present HetroD, a dataset and benchmark for developing autonomous driving systems in
heterogeneous environments. HetroD targets the critical challenge of navi- gating real-world
heterogeneous traffic dominated by vulner- able road users (VRUs), including pedestrians, cyclists,
and motorcyclists that interact with vehicles. These mixed agent types exhibit complex behaviors
such as hook turns, lane splitting, and informal right-of-way negotiation. Such behaviors pose
significant challenges for autonomous vehicles but remain underrepresented in existing datasets
focused on structured, lane-disciplined traffic. To bridge the gap, we collect a large- scale
drone-based dataset to provide a holistic observation of traffic scenes with centimeter-accurate
annotations, HD maps, and traffic signal states. We further develop a modular toolkit for extracting
per-agent scenarios to support downstream task development. In total, the dataset comprises over
65.4k high- fidelity agent trajectories, 70% of which are from VRUs. HetroD supports modeling of VRU
behaviors in dense, het- erogeneous traffic and provides standardized benchmarks for forecasting,
planning, and simulation tasks. Evaluation results reveal that state-of-the-art prediction and
planning models struggle with the challenges presented by our dataset: they fail to predict lateral
VRU movements, cannot handle unstructured maneuvers, and exhibit limited performance in dense and
multi-agent scenarios, highlighting the need for more robust approaches to heterogeneous traffic.
See our project page for more examples: https://hetroddata.github.io/HetroD/

