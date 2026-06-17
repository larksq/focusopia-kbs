---
sources: [summaries/x-coder-synthetic-tasks-d266a361.md, summaries/vibepass-vibe-check-cc4ab468.md]
brief: Generating inputs that distinguish correct behavior from a hidden bug.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2245
focusopia_cluster_tags:
  - focusopia/cluster/threshold-logic-2245
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/threshold-logic-1977
  - focusopia/cluster/threshold-logic-2220
  - focusopia/cluster/threshold-logic-2245
---

# Discriminative Test Generation

## Overview
Discriminative test generation is the task of constructing an input that does more than simply execute a program: it must **separate correct behavior from incorrect behavior** by exposing a hidden fault. In debugging, evaluation, and repair settings, such a test serves as a **witness** for the bug.

This concept appears in [[summaries/vibepass-vibe-check-cc4ab468]] as **Fault-Triggering Test Generation (FT-Test)**, where the challenge is not just producing a syntactically valid test but finding one that truly reveals a semantic failure. The same idea also underlies [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0923__is-your-code-generated-by-chatgpt-really-correct-rigorous-evaluation-of-large-la]], where stronger automated test generation is used to detect wrong code that original benchmark suites miss.

## What makes a test discriminative?
A test is discriminative when it:

- targets a specific suspected failure mode,
- triggers a buggy branch, edge case, or constraint violation,
- produces different outcomes for the faulty program and the intended specification,
- and provides evidence that can guide repair or re-evaluation.

In other words, a discriminative test has **diagnostic power**: it is not merely plausible, but informative.

## Why it matters
Discriminative test generation is a bottleneck in [[fault reasoning]] and [[self-correction]] for code agents. If a model cannot generate a test that actually exposes the bug, then downstream repair may be misled or degraded.

The importance of this concept becomes especially clear in code-generation evaluation. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0923__is-your-code-generated-by-chatgpt-really-correct-rigorous-evaluation-of-large-la]] shows that standard benchmark tests can be too weak to catch many incorrect LLM-generated programs. By augmenting HumanEval with much larger automatically generated suites, the EvalPlus framework reveals failures that curated tests miss and changes model rankings. That result reinforces a broader point: a test is only useful for evaluation or debugging if it is strong enough to discriminate the correct program from an incorrect one.

## Relationship to debugging and evaluation workflows
Discriminative test generation sits between bug suspicion and code repair:

1. infer a likely fault,
2. generate a test that exposes it,
3. observe the failure,
4. repair or re-evaluate using that evidence.

This makes it a bridge between [[test generation]], [[concepts/program-synthesis]], [[LLM-based debugging]], and [[benchmark-evaluation]]. In evaluation, the same mechanism is used to uncover false positives: programs that appear correct under weak tests but fail under stronger ones.

## Two related uses of discriminative tests
Discriminative tests show up in two closely related settings:

### 1. Fault localization and repair
Here, the goal is to create a witness input for a suspected bug so that a repair system can target the right failure mode. This is the setting emphasized by VIBEPASS and similar debugging workflows.

### 2. Rigorous benchmark evaluation
Here, the goal is to enlarge test coverage so that incorrect code synthesized by LLMs is more likely to fail. EvalPlus is a strong example: it uses LLM-based and mutation-based test generation to produce many additional cases, exposing errors that the original benchmark did not catch.

These settings differ in purpose, but they rely on the same principle: **a good test must separate correct from incorrect behavior**.

## In the context of VIBEPASS
VIBEPASS formalizes discriminative test generation as one half of its evaluation framework:

- **FT-Test**: generate a witness input that triggers the latent bug.
- **FPR**: use that evidence to perform fault-targeted repair.

The benchmark uses competitive programming problems with LLM-generated solutions that pass partial tests but fail on semantic edge cases. That setup isolates whether a model can discover an input that meaningfully distinguishes the buggy solution from the intended behavior.

## In the context of EvalPlus
EvalPlus generalizes the same idea from debugging to benchmark strengthening. Instead of searching for one bug-triggering input, it automatically produces large collections of additional tests to uncover hidden failures in LLM-generated code. The paper’s HumanEval+ benchmark shows that many programs judged correct by the original benchmark are actually incorrect once more discriminative tests are added.

This is important because it demonstrates that discriminative test generation is not only useful for finding a known bug, but also for revealing **test insufficiency** in the first place.

## Key takeaway
Discriminative test generation is about **finding the input that proves the bug exists**. The VIBEPASS study shows that this is a difficult reasoning problem in debugging, while EvalPlus shows that the same principle is essential for reliable evaluation of LLM-generated code. Together, they suggest that generating truly discriminative inputs remains a major limitation — and a major opportunity — for autonomous debugging and code synthesis systems.

## Related concepts
- [[fault reasoning]]
- [[self-correction]]
- [[test generation]]
- [[concepts/program-synthesis]]
- [[LLM-based debugging]]
- [[concepts/symbolic-reasoning]]
- [[benchmark-evaluation]]
- [[automated-testing]]

See also: [[summaries/x-coder-synthetic-tasks-d266a361]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0329__program-synthesis-via-test-time-transduction]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0648__autosafecoder-a-multi-agent-framework-for-securing-llm-code-generation-through-s]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0923__is-your-code-generated-by-chatgpt-really-correct-rigorous-evaluation-of-large-la]]