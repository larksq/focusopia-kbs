---
doc_type: source
venue: ICRA 2026
paper_index: 771
---

# 0771. A Comprehensive Analysis of the Effects of Network Quality of Service on Robotic Telesurgery

## Provenance

- arXiv: http://arxiv.org/abs/2603.06824v1
- PDF: https://arxiv.org/pdf/2603.06824v1
- Authors: Zhaomeng Zhang, Seyed Hamid Reza Roodabeh, Homa Alemzadeh
- Local PDF: not downloaded

## Linked summary

- [[summaries/0771 - A Comprehensive Analysis of the Effects of Network Quality of Service on Robotic Telesurgery]]

## Concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/control-robotic|Control Robotic]]
- [[concepts/high-quality|High Quality]]
- [[concepts/neural-network|Neural Network]]

## Abstract

The viability of long-distance telesurgery hinges on reliable network Quality of Service (QoS), yet
the impact of realistic network degradations on task performance is not sufficiently understood.
This paper presents a comprehensive analysis of how packet loss, delay, and communication loss
affect telesurgical task execution. We introduce NetFI, a novel fault injection tool that emulates
different network conditions using stochastic QoS models informed by real-world network data. By
integrating NetFI with a surgical simulation platform, we conduct a user study involving 15
participants at three proficiency levels, performing a standardized Peg Transfer task under varying
levels of packet loss, delay, and communication loss. We analyze the effect of network QoS on
overall task performance and the fine-grained motion primitives (MPs) using objective performance
and safety metrics and subjective operator's perception of workload. We identify specific MPs
vulnerable to network degradation and find strong correlations between proficiency, objective
performance, and subjective workload. These findings offer quantitative insights into the
operational boundaries of telesurgery. Our open-source tools and annotated dataset provide a
foundation for developing robust and network-aware control and mitigation strategies.

