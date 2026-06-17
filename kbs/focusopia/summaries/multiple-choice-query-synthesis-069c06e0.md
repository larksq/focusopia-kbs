---
source_original_title: "Choose, Don't Label: Multiple-Choice Query Synthesis for Program Disambiguation"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "multiple-choice-query-synthesis-069c06e0"
source_nickname: "Multiple Choice Query Synthesis"
doc_type: short
full_text: sources/multiple-choice-query-synthesis-069c06e0.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/gamification-1947
  - focusopia/cluster/active-learning-1982
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Multiple Choice Query Synthesis

## Overview
This paper proposes a new [[concepts/active-learning]] paradigm for [[concepts/program-synthesis]]: instead of asking users to label examples, the system asks them to choose among a small set of high-level behavioral options. The goal is to resolve ambiguity in program specifications more reliably and with less user effort.

## Core idea
High-level code specifications are often underspecified, so multiple candidate programs may fit the same input-output examples. Prior interactive methods usually rely on labeled examples, which can be noisy, tedious, or insufficient to capture intent. The paper replaces that interaction pattern with **multiple-choice queries**:

- Each option describes a cluster of semantically similar candidate programs.
- Each option is formally represented as a **Hoare triple**.
- The user only needs to pick the intended behavior, rather than author new labels or examples.

This framing makes queries easier for people to answer while still giving the system structured information for disambiguation.

## Technical contribution
The key technical insight is that multiple-choice options can be reasoned about formally, not just heuristically. Because each answer choice corresponds to a semantic cluster, the system can evaluate:

- **informativeness**: how much a query reduces ambiguity,
- **interpretability**: how understandable the choices are to humans,
- **optimality**: how well the query advances program identification.

Building on this, the authors develop an active learning algorithm and implement it in **Socrates**, a tool that automatically synthesizes informative multiple-choice queries.

## Evaluation
Socrates is evaluated across **four domains**, spanning both symbolic and neurosymbolic settings. The results show that it:

- generates intuitive, easy-to-answer queries,
- converges efficiently,
- identifies the intended program more reliably than existing methods,
- maintains competitive runtime performance.

## Why it matters
The paper suggests a useful shift in human-in-the-loop synthesis: rather than asking users to provide exact labels or examples, systems can ask them to make a choice among well-structured alternatives. That makes interactive synthesis more practical for ambiguous tasks and may improve usability in [[concepts/symbolic-reasoning]] and [[concepts/neurosymbolic-systems]] workflows.

## Takeaway
Socrates demonstrates that carefully synthesized multiple-choice questions can be a stronger interface for program disambiguation than traditional labeling-based active learning.

## Related Concepts
- [[concepts/interactive-program-disambiguation]]
- [[concepts/formal_specification_synthesis]]
- [[concepts/requirement_level_attribution]]
- [[concepts/traceable_refinement]]
