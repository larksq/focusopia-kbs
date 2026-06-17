---
doc_type: source
venue: ICRA 2026
paper_index: 958
---

# 0958. MOVE: A Simple Motion-Based Data Collection Paradigm for Spatial Generalization in Robotic Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2512.04813v1
- PDF: https://arxiv.org/pdf/2512.04813v1
- Authors: Huanqian Wang, Chi Bene Chen, Yang Yue, Danhua Tao, Tong Guo, Shaoxuan Xie, Denghang Huang, Shiji Song, Guocai Yao, Gao Huang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0958 - MOVE - A Simple Motion-Based Data Collection Paradigm for Spatial Generalization in Robotic Manipulation]]

## Concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/manipulation-this|Manipulation This]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

Imitation learning method has shown immense promise for robotic manipulation, yet its practical
deployment is fundamentally constrained by the data scarcity. Despite prior work on collecting
large-scale datasets, there still remains a significant gap to robust spatial generalization. We
identify a key limitation: individual trajectories, regardless of their length, are typically
collected from a \emph{single, static spatial configuration} of the environment. This includes fixed
object and target spatial positions as well as unchanging camera viewpoints, which significantly
restricts the diversity of spatial information available for learning. To address this critical
bottleneck in data efficiency, we propose \textbf{MOtion-Based Variability Enhancement}
(\emph{MOVE}), a simple yet effective data collection paradigm that enables the acquisition of
richer spatial information from dynamic demonstrations. Our core contribution is an augmentation
strategy that injects motion into any movable objects within the environment for each demonstration.
This process implicitly generates a dense and diverse set of spatial configurations within a single
trajectory. We conduct extensive experiments in both simulation and real-world environments to
validate our approach. For example, in simulation tasks requiring strong spatial generalization,
\emph{MOVE} achieves an average success rate of 39.1\%, a 76.1\% relative improvement over the
static data collection paradigm (22.2\%), and yields up to 2--5$\times$ gains in data efficiency on
certain tasks. Our code is available at https://github.com/lucywang720/MOVE.

