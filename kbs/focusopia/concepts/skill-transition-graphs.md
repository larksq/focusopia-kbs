---
sources: [summaries/vision-language-neuro-symbolic-imitation-fc231563.md]
brief: Graph structures that map skills, scenarios, and transitions into planning abstractions
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/unification-1615
  - focusopia/cluster/unification-1948
  - focusopia/cluster/unification-1975
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Skill Transition Graphs for Planning

## Concept
A **skill transition graph** is a symbolic representation of task structure built from observed skill segments, their state changes, and the scenarios or contexts in which they occur. Each node represents an abstract skill state or scenario-linked state, and each edge captures a valid transition from one skill or state to another. The graph acts as a bridge between raw demonstrations or mined task data and a planning domain that can be used for structured execution, synthesis, or generation.

In the robotics setting described in [[summaries/vision-language-neuro-symbolic-imitation-fc231563]], the graph is constructed automatically from unannotated demonstrations using a Vision-Language Model (VLM) and then compiled into a PDDL planning domain via Answer Set Programming.

In the code-generation setting described in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0376__scogen-scenario-centric-graph-based-synthesis-of-real-world-code-problems]], a closely related graph structure is used to connect **domain knowledge**, **domain skills**, **coding skills**, and **application scenarios** mined from real-world datasets such as Stack Overflow and Kaggle. There, the graph does not describe robot actions, but it serves the same conceptual role: organizing reusable abstractions and transitions so that realistic tasks can be sampled or synthesized in a controlled way.

## Why it matters
Skill transition graphs make it possible to:

- recover task structure from demonstrations or mined examples,
- separate **what** the agent is doing from **how** it is controlled or generated,
- support symbolic planning over learned or extracted abstractions,
- reduce dependence on manual domain engineering,
- connect imitation learning, program synthesis, and symbolic reasoning,
- control task complexity and diversity when synthesizing new problems.

This is especially useful for [[concepts/neuro-symbolic-reasoning]] systems that need interpretable intermediate structure rather than end-to-end black-box policies. It is also relevant to [[concepts/program-synthesis]] workflows where task instances must be composed from reusable symbolic ingredients.

## How the graph is built
The exact construction differs by domain, but the common pattern is to extract meaningful units, relate them through valid transitions, and compile the result into a structured representation.

### In demonstration-driven planning systems
In the source robotics paper, the process works roughly as follows:

1. **Segment demonstrations into skills**  
   A demonstration is broken into a sequence of skill chunks.

2. **Classify skills with a VLM**  
   The model identifies the semantic role of each skill and recognizes when two observations correspond to the same high-level state.

3. **Construct transitions**  
   Equivalent states and skill outcomes are linked to form a directed state-transition graph.

4. **Synthesize a planning domain**  
   The graph is processed by an Answer Set Programming solver to generate a symbolic domain description suitable for planning.

### In scenario-centric code problem synthesis
In SCoGen, the process is structurally similar but applied to code tasks:

1. **Mine reusable elements from real-world corpora**  
   Domain knowledge, domain skills, and coding skills are extracted from sources such as Stack Overflow and Kaggle.

2. **Identify application scenarios**  
   Practical contexts are mined so generated problems are grounded in realistic use cases.

3. **Build a scenario-centric graph**  
   The extracted elements are connected into a graph that encodes how knowledge, skills, and scenarios relate.

4. **Sample the graph to synthesize problems**  
   A sampling strategy over the graph controls difficulty, diversity, and realism in the generated code problems.

## Relationship to planning
The key value of a skill transition graph is that it converts examples or mined task components into a structure that planning systems can use. Rather than learning only from trajectories or only from raw text, the method exposes:

- state abstractions,
- action or skill boundaries,
- valid next-step relationships,
- task-relevant constraints,
- scenario-conditioned composition rules.

This enables downstream construction of a planning model such as PDDL, which can be used for task-level reasoning and skill sequencing. In synthesis settings, the same structure can be used to regulate how training or benchmark tasks are assembled from reusable parts.

## Key properties
A useful skill transition graph typically has these properties:

- **Abstract nodes**: states or scenario elements are represented at a high semantic level.
- **Directed edges**: each edge captures a feasible transition or dependency.
- **Task relevance**: only the states, skills, and scenarios needed for the target setting are kept.
- **Compositionality**: skill segments can be recombined into longer plans or more complex problems.
- **Data efficiency**: the graph can be inferred from very few demonstrations or mined from existing corpora.
- **Controllability**: graph structure supports deliberate control over difficulty and diversity.

## Connections to related ideas
Skill transition graphs are closely related to:

- [[concepts/abstraction-learning]] — identifying reusable high-level states from experience,
- [[concepts/symbolic-reasoning]] — representing tasks in a discrete, interpretable form,
- [[concepts/program-synthesis]] — assembling task structure from symbolic primitives,
- [[compositional learning]] — combining smaller learned units into longer-horizon behavior,
- [[planning]] — searching over symbolic transitions to achieve goals,
- [[llm-code-generation]] — generating code tasks with structure grounded in realistic scenarios.

They also align with the broader idea of building task structure from examples or mined data rather than manually specifying it.

## From the source documents
Across the source papers, the graph is not merely descriptive; it is operationalized into learning or generation pipelines:

- in the robotics paper, it supports symbolic domain synthesis and skill-policy organization,
- in SCoGen, it organizes real-world knowledge and scenarios into a sampling space for problem synthesis,
- in both settings, it makes latent structure explicit and usable by downstream algorithms.

This shared pattern suggests a broader design principle: **graph-based abstractions can turn noisy or sparse examples into controllable symbolic structures**.

## Summary
Skill transition graphs for planning are a method for turning demonstrations or mined task elements into symbolic structure. In one setting they link perception, abstraction, planning, and control; in another they connect domain knowledge, skills, and scenarios to synthesize realistic code problems. In both cases, the graph is the intermediary that makes complex tasks more compositional, interpretable, and controllable.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0099__towards-automated-knowledge-transfer-in-evolutionary-multitasking-via-large-lang]]