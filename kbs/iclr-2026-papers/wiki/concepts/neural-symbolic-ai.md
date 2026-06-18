---
sources: [summaries/0044 - Understanding vs. Generation - Navigating Optimization Dilemma in Multimodal Models.md, summaries/0008 - CORDS - Continuous Representations of Discrete Structures.md, summaries/0003 - Neuron-Aware Data Selection in Instruction Tuning for Large Language Models.md, summaries/0002 - Decomposing LLM Computation with Jets.md]
brief: AI combining neural models with symbolic representations and reasoning.
---

# Neural-Symbolic AI

## Definition
Neural-symbolic AI is an approach that combines **neural computation** with **symbolic structure, representations, or reasoning**. The goal is to make machine intelligence both powerful and interpretable: neural systems learn from data, while symbolic components provide explicit structure that can support inspection, reasoning, and control.

## Why it matters
Pure neural models, especially large language models, often store knowledge in distributed and entangled forms. This makes them strong at pattern recognition and generation, but difficult to modularize, verify, or explain. Neural-symbolic methods aim to address this by exposing parts of the computation in a more explicit, structured form.

This makes the concept relevant to:
- [[concepts/interpretability]]
- [[concepts/explainable-ai]]
- [[concepts/model-auditing]]
- [[concepts/controllability]]
- [[concepts/ai-safety]]

## Core characteristics
Neural-symbolic systems often include one or more of the following:
- **Symbolic representations** such as rules, programs, graphs, or discrete states
- **Structured decomposition** of model behavior into interpretable parts
- **Reasoning over explicit abstractions** instead of only opaque latent features
- **Bridging learned and handcrafted knowledge** in one pipeline

## Connection to the source document
In [[summaries/0002 - Decomposing LLM Computation with Jets]], the paper introduces **Jet Expansions** as a way to decompose LLM computation into explicit input-to-output paths plus remainders. This is relevant to neural-symbolic AI because it turns some of the model’s internal computation into a more structured and inspectable form.

Key neural-symbolic connections from the paper include:
- **Computational decomposition**: jet operators separate entangled neural computation into explicit paths.
- **Structured inspection**: the resulting decomposition resembles symbolic analysis of model behavior.
- **n-gram statistics extracted from computation**: the paper sketches transformer behavior in a form closer to symbolic summaries.
- **Benchmark-free toxicity indexing**: the method supports evaluation through derived structure rather than only labeled datasets.

In this sense, the paper does not replace neural computation with symbols, but it moves toward a neural-symbolic style of analysis by extracting explicit, interpretable structure from a transformer.

## Relationship to adjacent ideas
Neural-symbolic AI overlaps with several nearby concepts:
- [[concepts/interpretability]] — understanding what a model is doing internally
- [[concepts/explainable-ai]] — producing human-understandable explanations
- [[concepts/transformers]] — the model class analyzed in the source paper
- [[concepts/n-grams]] — symbolic-like statistical summaries used in the paper
- [[concepts/model-monitoring]] — tracking behavior without relying only on static benchmarks

## Practical implications
Neural-symbolic methods are useful when a system needs to be:
- easier to **inspect**
- easier to **audit**
- easier to **constrain**
- easier to **debug**
- more transparent for **safety analysis**

The Jet Expansions paper suggests that even highly entangled LLMs may admit meaningful decompositions that expose symbolic-like regularities. That is a promising direction for future neural-symbolic work.

## Summary
Neural-symbolic AI seeks to combine the learning capacity of neural networks with the clarity of symbolic structure. In the context of [[summaries/0002 - Decomposing LLM Computation with Jets]], Jet Expansions provide an example of how transformer computation can be decomposed into explicit, inspectable paths, moving LLM analysis closer to a neural-symbolic workflow.

See also: [[summaries/0003 - Neuron-Aware Data Selection in Instruction Tuning for Large Language Models]]

See also: [[summaries/0008 - CORDS - Continuous Representations of Discrete Structures]]

See also: [[summaries/0044 - Understanding vs. Generation - Navigating Optimization Dilemma in Multimodal Models]]