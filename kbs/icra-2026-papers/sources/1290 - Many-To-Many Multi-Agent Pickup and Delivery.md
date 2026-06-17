---
doc_type: source
venue: ICRA 2026
paper_index: 1290
---

# 1290. Many-To-Many Multi-Agent Pickup and Delivery

## Provenance

- arXiv: http://arxiv.org/abs/2605.07835v1
- PDF: https://arxiv.org/pdf/2605.07835v1
- Authors: Ethan Schneider, Jingkai Chen, Tianyi Gu, Kunlei Lian, Seth Hutchinson, Sonia Chernova
- Local PDF: not downloaded

## Linked summary

- [[summaries/1290 - Many-To-Many Multi-Agent Pickup and Delivery]]

## Concepts

- [[concepts/multi-agent|Multi Agent]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/prior-work|Prior Work]]

## Abstract

Multi-robot systems in automated warehouses must manage continuous streams of pickup-and-delivery
tasks while ensuring efficiency and safety. Prior work on Multi-Agent Pickup-and-Delivery (MAPD) has
largely focused on the one-to-one variant, where each task has a fixed pickup and delivery location.
In contrast, real warehouses often present many-to-many MAPD scenarios, where items, tracked by
stock keeping unit (SKU) identifiers, can be retrieved from or stored at multiple locations,
resulting in an NP-hard four-dimensional assignment problem. To solve the many-to-many MAPD problem,
we contribute our algorithm: Many-to-Many Multi-Agent Pickup and Delivery (M2M). We experiment with
two variants of our algorithm: one that minimizes estimated task durations (M2M), and one which
incorporates SKU distribution into the objective function (M2M-wSKU). Simulation results over 8-hour
warehouse operations show that our method consistently matches or outperforms prior state of the
art, with M2M completing up to 22,000 more tasks on average across different environments and
warehouse inventory densities.

