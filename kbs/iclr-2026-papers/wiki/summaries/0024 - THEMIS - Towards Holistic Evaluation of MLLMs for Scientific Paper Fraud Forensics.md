---
doc_type: short
full_text: sources/0024 - THEMIS - Towards Holistic Evaluation of MLLMs for Scientific Paper Fraud Forensics.md
---

# THEMIS: Towards Holistic Evaluation of MLLMs for Scientific Paper Fraud Forensics

## Overview
THEMIS is a multi-task benchmark for assessing [[concepts/multimodal-large-language-models|multimodal large language models]] on visual fraud reasoning in scientific papers. It focuses on real-world academic fraud scenarios, combining authentic retracted-paper cases with realistic synthetic manipulations to test whether models can detect subtle visual evidence of misconduct.

## Why this paper matters
Existing benchmarks often miss the complexity of real fraud evidence. THEMIS addresses this gap by:

- using **over 4,000 questions** across **seven scenarios**
- grounding the benchmark in **authentic retracted-paper cases** plus curated synthetic data
- emphasizing **fine-grained visual fraud reasoning** rather than generic image understanding
- mapping fraud categories to core reasoning capabilities so performance can be analyzed in a more diagnostic way

## Benchmark design
THEMIS introduces three major design contributions:

### 1) Real-world scenarios and complexity
The benchmark includes a mix of real and synthetic examples that reflect the difficulty of academic fraud investigation. A notable characteristic is that **60.47% of images are complex-texture images**, which increases the challenge for visual inspection and reasoning.

### 2) Fraud-type diversity and granularity
THEMIS covers **five fraud types** and defines **16 fine-grained manipulation operations**. Many samples involve multiple stacked manipulations, making the benchmark harder than single-edit detection tasks.

### 3) Multi-dimensional capability evaluation
The paper builds a mapping from fraud types to **five core visual fraud reasoning capabilities**, enabling a more detailed analysis of where models succeed or fail. This turns the benchmark into not just a scorecard, but a diagnostic tool for model weaknesses.

## Main findings
Experiments on **16 leading MLLMs** show that the task remains difficult:

- even the best model, **GPT-5**, reaches only **56.15% overall performance**
- the results suggest that current MLLMs still struggle with realistic, fine-grained fraud reasoning
- performance varies by capability, indicating uneven strengths across detection, interpretation, and reasoning subskills

## Key ideas
- [[concepts/benchmark-design|Benchmark design]] should reflect real-world task complexity, not simplified synthetic cases.
- [[concepts/visual-reasoning|Visual reasoning]] for fraud forensics requires attention to subtle manipulations and compositional evidence.
- [[concepts/evaluation|Evaluation]] is more useful when it is multi-dimensional and tied to interpretable capabilities.
- [[concepts/scientific-integrity|Scientific integrity]] can benefit from AI tools, but only if those tools are tested against realistic fraud scenarios.

## Takeaway
THEMIS sets a stronger standard for evaluating MLLMs on scientific fraud forensics by combining realistic data, stacked manipulations, and capability-level analysis. It reveals that even top models are far from reliable on this demanding visual reasoning problem.

## Source
- OpenReview: https://openreview.net/forum?id=y3UkklvoW9
- PDF: https://openreview.net/pdf/e4a6d76ca82bf706797f818c6d30ed976276a89d.pdf

## Related Concepts
- [[concepts/visual-fraud-reasoning]]
- [[concepts/fraud-forensics-benchmarks]]
- [[concepts/dataset-benchmarking]]
- [[concepts/multi-modal-learning]]
- [[concepts/vision-benchmarking]]
- [[concepts/interpretability]]
- [[concepts/data-provenance]]
- [[concepts/ethical-data-sourcing]]
- [[concepts/alignment-auditing]]
