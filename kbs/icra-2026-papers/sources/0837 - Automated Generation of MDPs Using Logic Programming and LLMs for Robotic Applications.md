---
doc_type: source
venue: ICRA 2026
paper_index: 837
---

# 0837. Automated Generation of MDPs Using Logic Programming and LLMs for Robotic Applications

## Provenance

- arXiv: http://arxiv.org/abs/2511.23143v1
- PDF: https://arxiv.org/pdf/2511.23143v1
- Authors: Enrico Saccon, Davide De Martini, Matteo Saveriano, Edoardo Lamon, Luigi Palopoli, Marco Roveri
- Local PDF: not downloaded

## Linked summary

- [[summaries/0837 - Automated Generation of MDPs Using Logic Programming and LLMs for Robotic Applications]]

## Concepts

- [[concepts/natural-language|Natural Language]]
- [[concepts/robot-interaction|Robot Interaction]]
- [[concepts/robotic-applications|Robotic Applications]]
- [[concepts/that-integrates|That Integrates]]

## Abstract

We present a novel framework that integrates Large Language Models (LLMs) with automated planning
and formal verification to streamline the creation and use of Markov Decision Processes (MDP). Our
system leverages LLMs to extract structured knowledge in the form of a Prolog knowledge base from
natural language (NL) descriptions. It then automatically constructs an MDP through reachability
analysis, and synthesises optimal policies using the Storm model checker. The resulting policy is
exported as a state-action table for execution. We validate the framework in three human-robot
interaction scenarios, demonstrating its ability to produce executable policies with minimal manual
effort. This work highlights the potential of combining language models with formal methods to
enable more accessible and scalable probabilistic planning in robotics.

