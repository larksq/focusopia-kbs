---
source_original_title: "s2n-bignum-bench: A practical benchmark for evaluating low-level code reasoning of LLMs"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "s2n-bignum-bench-1e1dda46"
source_nickname: "s2n Bignum Bench"
doc_type: short
full_text: sources/s2n-bignum-bench-1e1dda46.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2244
focusopia_cluster_tags:
  - focusopia/cluster/gamification-2244
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/b-rep-grounding-1616
  - focusopia/cluster/b-rep-grounding-1945
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2215
  - focusopia/cluster/gamification-2244
---

# s2n Bignum Bench

## Overview

This paper introduces **s2n-bignum-bench**, a benchmark designed to test whether LLMs can produce **machine-checkable proof scripts** for **industrial low-level code**, specifically routines from the **s2n-bignum** cryptographic library.

Unlike competition-math benchmarks, this task evaluates reasoning about **real-world implementations** whose correctness has already been formally verified in **HOL Light**. The benchmark asks models to generate proofs that a theorem prover will accept within a fixed timeout.

## Core contribution

The main contribution is a **public benchmark for proof synthesis over verified assembly routines**. It provides:

- a formal specification of the target behavior,
- proof goals derived from verified cryptographic code,
- and a setting where an LLM must synthesize a valid HOL Light proof script.

This makes it a practical testbed for [[concepts/neurosymbolic-reasoning]] and [[concepts/theorem-proving-benchmarks]] beyond math word problems.

## Why it matters

The authors argue that success on mathematics benchmarks does not necessarily imply competence on proofs about **actual code**. By grounding the benchmark in an industrial cryptographic library, the task better reflects the challenges of [[concepts/formal-verification]] and low-level program reasoning.

In particular, the benchmark emphasizes:

- reasoning about assembly-level behavior,
- working with precise specifications,
- generating proofs that pass a formal checker,
- and bridging LLM reasoning with established theorem proving workflows.

## Benchmark setup

The benchmark is based on **s2n-bignum**, an AWS cryptographic library whose assembly routines were verified by human experts in HOL Light.

The benchmark workflow is:

1. provide the formal specification,
2. ask the model to synthesize a proof script,
3. validate the script with HOL Light,
4. require successful proof checking within a fixed timeout.

This makes the task objective and reproducible, with success defined by formal acceptance rather than heuristic scoring.

## Key ideas

### 1. Machine-checkable proof synthesis
The benchmark focuses on generating proofs that are not just plausible, but **accepted by a proof assistant**. This aligns with [[concepts/proof-synthesis]] and stresses exact symbolic reasoning.

### 2. Industrial code as a reasoning target
The benchmark uses real cryptographic assembly routines rather than synthetic puzzles, making it useful for studying [[concepts/low-level-code-reasoning]] and practical verification workloads.

### 3. Formal methods as an evaluation substrate
Because the target library was already verified, the benchmark can isolate the model's ability to reconstruct or synthesize proofs against a known formal specification.

## Claimed novelty

The paper describes s2n-bignum-bench as the **first public benchmark** for machine-checkable proof synthesis on industrial low-level cryptographic assembly routines in HOL Light.

## Availability

The benchmark code is released at the project repository linked in the paper:

- https://github.com/kings-crown/s2n-bignum-bench

## Related themes

This document connects to broader topics in the wiki such as:

- [[concepts/neurosymbolic-reasoning]]
- [[concepts/formal-verification]]
- [[concepts/theorem-proving-benchmarks]]
- [[concepts/proof-synthesis]]
- [[concepts/low-level-code-reasoning]]

It is especially relevant for tracking how LLMs are evaluated on tasks that require **precise symbolic reasoning over real software artifacts** rather than abstract benchmark problems.

## Related Concepts
- [[concepts/machine-checkable-proof-synthesis]]
- [[concepts/verifier-guided-synthesis]]
- [[concepts/specification-generation]]
- [[concepts/verifiable-structured-synthesis-benchmarks]]
- [[concepts/tool-integrated-reasoning]]
- [[concepts/solver-in-the-loop-training]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/interactive-software-benchmarks]]
