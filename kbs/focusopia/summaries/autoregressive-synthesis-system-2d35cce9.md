---
source_original_title: "A Small-Scale System for Autoregressive Program Synthesis Enabling Controlled Experimentation"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "autoregressive-synthesis-system-2d35cce9"
source_nickname: "Autoregressive Synthesis System"
doc_type: short
full_text: sources/autoregressive-synthesis-system-2d35cce9.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/program-slicing-1983
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Autoregressive Synthesis System

## Overview
This paper introduces **Cadmus**, a small-scale system for studying autoregressive program synthesis under tightly controlled conditions. The core idea is to move away from heavy dependence on large language models and instead build an environment where researchers can precisely control the training distribution, inspect model behavior, and run affordable experiments on **true programs**.

## Main contribution
Cadmus combines three components:

- an **integer virtual machine (VM)**,
- a **dataset of true programs** covering diverse tasks,
- an **autoregressive transformer** trained for under **$200** of compute.

Together, these components create a research platform for probing **program completion**, **out-of-distribution representations**, **inductive reasoning**, and **instruction following** with much finer experimental control than is typically possible with large models.

## Why this matters
The authors argue that program synthesis research often relies on large models, which makes several questions hard to study cleanly:

- what is truly in or out of distribution,
- how fine-tuning changes behavior,
- how tokenization affects learning,
- and how priors from pretraining confound interpretation.

Cadmus is designed to make these issues observable and testable in a more transparent setting. This makes it useful for [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and related work on controlled reasoning systems.

## Findings
The paper shows that even small models in this setup can solve nontrivial reasoning tasks.

### Competitive performance
On a simple integer-arithmetic DSL completion task, Cadmus models reached **100% accuracy**, while **GPT-5 reached 95%**. The point is not merely performance, but that the small-scale setup can outperform a large model in a narrow domain while offering much better interpretability of the dataset-task relationship.

### Evidence of hidden priors in large models
The paper also reports that GPT-5 introduces **unknown priors** into its reasoning process when solving the same tasks. This is important because it shows that large-scale LLMs may distort experiments where researchers need to know exactly how the training data relates to the target task.

## Research value
Cadmus is positioned as an experimentation platform rather than just a benchmark result. It supports investigations into:

- **program completion** behavior,
- **inductive reasoning** in structured domains,
- **instruction following** under constrained data,
- **representation learning** for out-of-distribution inputs,
- and the emergence of reasoning patterns in small models.

This makes it relevant to discussions about [[concepts/arc-style-problem-solving]] and broader attempts to understand how compositional reasoning can emerge in systems with limited scale.

## Takeaway
The paper argues that small, inspectable systems can be more scientifically useful than large black-box models for some program-synthesis questions. By providing a controlled VM, a true-program dataset, and a cheap transformer training setup, Cadmus creates a practical environment for studying [[concepts/symbolic-reasoning]] with experimental precision.

## Authors
Russ Webb, Jason Ramapuram

## Related Concepts
- [[concepts/controlled-training-distributions]]
- [[concepts/inspectable-reasoning-benchmarks]]
- [[concepts/llm-hybrid-reasoning]]
- [[concepts/symbolic-model-synthesis]]
- [[concepts/abstraction-learning]]
- [[concepts/self-training-dynamics]]
- [[concepts/verifiable-stepwise-supervision]]
- [[concepts/adaptive-formal-verification]]
