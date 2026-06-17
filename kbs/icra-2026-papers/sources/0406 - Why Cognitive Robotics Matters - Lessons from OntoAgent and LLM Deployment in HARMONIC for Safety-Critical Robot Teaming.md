---
doc_type: source
venue: ICRA 2026
paper_index: 406
---

# 0406. Why Cognitive Robotics Matters: Lessons from OntoAgent and LLM Deployment in HARMONIC for Safety-Critical Robot Teaming

## Provenance

- arXiv: http://arxiv.org/abs/2603.26730v1
- PDF: https://arxiv.org/pdf/2603.26730v1
- Authors: Sanjay Oruganti, Sergei Nirenburg, Marjorie McShane, Jesse English, Michael Roberts, Christian Arndt, Ramviyas Parasuraman, Luis Sentis
- Local PDF: not downloaded

## Linked summary

- [[summaries/0406 - Why Cognitive Robotics Matters - Lessons from OntoAgent and LLM Deployment in HARMONIC for Safety-Critical Robot Teaming]]

## Concepts

- [[concepts/long-horizon|Long Horizon]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/robot-systems|Robot Systems]]
- [[concepts/safety-critical|Safety Critical]]

## Abstract

Deploying embodied AI agents in the physical world demands cognitive capabilities for long-horizon
planning that execute reliably, deterministically, and transparently. We present HARMONIC, a
cognitive-robotic architecture that pairs OntoAgent, a content-centric cognitive architecture
providing metacognitive self-monitoring, domain-grounded diagnosis, and consequence-based action
selection over ontologically structured knowledge, with a modular reactive tactical layer.
HARMONIC's modular design enables a functional evaluation of whether LLMs can replicate OntoAgent's
cognitive capabilities, evaluated within the same robotic system under identical conditions. Six
LLMs spanning frontier and efficient tiers replace OntoAgent in a collaborative maintenance scenario
under native and knowledge-equalized conditions. Results reveal that LLMs do not consistently assess
their own knowledge state before acting, causing downstream failures in diagnostic reasoning and
action selection. These deficits persist even with equivalent procedural knowledge, indicating the
issues are architectural rather than knowledge-based. These findings support the design of
physically embodied systems in which cognitive architectures retain primary authority for reasoning,
owing to their deterministic and transparent characteristics.

