---
source_original_title: "StabilizerBench: A Benchmark for AI-Assisted Quantum Error Correction Circuit Synthesis"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "stabilizerbench-qec-d0824edc"
source_nickname: "StabilizerBench QEC"
doc_type: short
full_text: sources/stabilizerbench-qec-d0824edc.md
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

# StabilizerBench QEC

## Overview
StabilizerBench is a benchmark suite for evaluating AI systems on quantum error correction (QEC) circuit synthesis. The paper argues that as quantum hardware moves toward fault-tolerant operation, manual circuit design no longer scales, and AI-assisted synthesis needs a rigorous evaluation target. The benchmark is designed to measure not just whether a model can generate a valid circuit, but how well it can solve progressively harder circuit-design tasks.

## What the benchmark contains
StabilizerBench includes 192 stabilizer codes across 12 families, covering:
- 4 to 196 qubits
- code distances from 2 to 21
- three task levels of increasing difficulty

The three tasks are:
1. **State preparation circuit generation**
2. **Circuit optimization under semantic constraints**
3. **Fault-tolerant circuit synthesis**

This structure makes the benchmark useful for tracking both basic synthesis skill and more advanced [[concepts/optimization]] and robustness-aware reasoning.

## Why stabilizer circuits matter
Although the benchmark is motivated by QEC, the authors emphasize that stabilizer circuits test broader capabilities relevant to [[concepts/program-synthesis]] and [[concepts/symbolic-reasoning]]:
- gate decomposition
- qubit routing
- semantics-preserving transformations
- structured, compositional program construction

A key advantage is that stabilizer circuits can be verified efficiently using the Gottesman-Knill theorem, which allows the benchmark to scale without the exponential cost of full unitary comparison. This makes StabilizerBench a practical example of [[concepts/verifiable-reasoning]] for large structured outputs.

## Scoring and evaluation
The benchmark uses a unified generator-weighted scoring system with two tiers:
- **Capability score**: breadth of successful task completion
- **Quality score**: merit of the produced circuit

It also introduces continuous metrics for:
- fault tolerance
- circuit optimization

These metrics go beyond binary pass/fail judgments and better capture graded improvements, resilience, and solution quality.

## Benchmark philosophy
Like SWE-bench, StabilizerBench defines the inputs, verification oracles, and scoring rules while leaving prompts and agent strategies open. That design encourages fair comparison across different AI approaches without overfitting the benchmark to a specific prompting style or controller.

## Findings
The authors evaluate three frontier AI agents and report that:
- the benchmark meaningfully separates model performance
- different tasks expose different failure modes
- there is still substantial room for improvement

In other words, the benchmark is discriminative rather than trivially solvable, which is a useful property for a durable evaluation suite.

## Relevance to this topic
This paper fits the broader theme of [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and benchmark design for hard structured tasks. It extends the idea of evaluation beyond natural language generation into domains where correctness can be checked against formal semantics and where search, decomposition, and transformation skills matter.

## Takeaway
StabilizerBench provides a scalable, semantically grounded benchmark for AI-assisted QEC circuit synthesis, with task tiers and scoring designed to measure both correctness and quality.

## Related Concepts
- [[concepts/verifiable-structured-synthesis-benchmarks]]
- [[concepts/quantum-compilation]]
- [[concepts/program-induction]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/contract-guarded-generation]]
- [[concepts/verifiable-synthetic-task-generation]]
- [[concepts/interactive-software-benchmarks]]
