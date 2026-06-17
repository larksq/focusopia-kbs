---
source_original_title: "Experiment-as-Code Labs: A Declarative Stack for AI-Driven Scientific Discovery"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "experiment-as-code-labs-865b9866"
source_nickname: "Experiment-As-Code Labs"
doc_type: short
full_text: sources/experiment-as-code-labs-865b9866.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/b-rep-grounding-1616
  - focusopia/cluster/b-rep-grounding-1945
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2215
  - focusopia/cluster/b-rep-grounding-2241
---

# Experiment-As-Code Labs

## Summary
This document proposes **Experiment-as-Code (EaC) Labs**, a new architecture for AI-driven scientific discovery that treats experiments as **declarative configurations** rather than ad hoc device procedures. The central idea is to bridge AI agents and real laboratory instruments through a compile-and-orchestrate stack inspired by computer systems.

The paper argues that fully realizing AI for Science requires moving beyond purely digital workflows. Because important scientific insight often emerges during direct interaction with instruments and physical systems, autonomous labs must support not just simulation and analysis, but also real-world experimental control. EaC Labs is presented as a science-agnostic, lab-agnostic, and instrument-independent framework for doing so.

## Core idea
EaC Labs decomposes the workflow into three layers:

1. **Intelligence layer**
   - AI agents generate hypotheses and experimental plans.
   - These plans are expressed as an ensemble of declarative configurations.

2. **Systems layer**
   - The platform performs program analysis.
   - It runs safety checks.
   - It handles resource assignment and job orchestration.
   - This layer acts as the compiler and control plane between intent and execution.

3. **Physical execution layer**
   - The compiled experiment is translated into device-level APIs.
   - Instruments are actuated programmatically.

## Main contribution
The main contribution is a **declarative, compiler-style abstraction for autonomous labs** that makes experimentation more manageable, safer, and more generalizable. Rather than having AI agents directly manipulate devices, the system constrains and structures their actions through higher-level experiment specifications.

This makes the framework conceptually similar to a programming language stack for science, where experiments become code-like artifacts that can be analyzed, validated, scheduled, and executed.

## Why it matters
The document highlights several motivations:

- **Physical lab access matters** because scientific discovery is not only about data processing; it also depends on tactile, instrument-level interaction.
- **Eureka moments are context-sensitive**, and can happen while a scientist is operating equipment.
- **Autonomous labs already exist**, but a more principled software abstraction is needed to connect AI agents to hardware reliably.
- **Computer systems ideas** such as compilation, safety analysis, orchestration, and resource management can improve laboratory automation.

## Notable themes
This work connects to several broader concepts:

- [[concepts/experiment-as-code]] — treating experiments as declarative, compilable artifacts.
- [[concepts/autonomous-labs]] — software-controlled laboratory systems.
- [[concepts/declarative-programming]] — specifying what to do rather than how to do it.
- [[concepts/program-synthesis]] — AI generating structured experimental plans from intent.
- [[concepts/symbolic-reasoning]] — high-level reasoning over experiment structure, constraints, and safety.

## Takeaway
EaC Labs reframes scientific experimentation as a layered programming problem: AI proposes, systems validate and orchestrate, and hardware executes. The result is a general infrastructure vision for AI-enabled science that is meant to scale across disciplines and instruments.

## Related Concepts
- [[concepts/program-induction]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/grounded-physical-verification]]
- [[concepts/world-model-planning]]
- [[concepts/hybrid-symbolic-numeric-methods]]
