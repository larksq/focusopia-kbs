---
sources: [summaries/0024 - THEMIS - Towards Holistic Evaluation of MLLMs for Scientific Paper Fraud Forensics.md]
brief: Benchmarks that evaluate models on detecting and reasoning about fraud evidence.
---

# Fraud Forensics Benchmarks

Fraud forensics benchmarks are evaluation datasets designed to test whether models can detect, interpret, and reason about signs of misconduct in documents, images, and other evidence. Unlike general-purpose [[concepts/benchmark-design|benchmark design]], these benchmarks focus on adversarial or manipulated content where the model must identify subtle inconsistencies, trace tampering, and justify conclusions from visual or textual evidence.

## What they measure
Fraud forensics benchmarks typically assess capabilities such as:

- detecting altered or suspicious content
- localizing manipulated regions or evidence
- reasoning over stacked or multi-step manipulations
- distinguishing authentic material from realistic synthetic edits
- explaining why a sample appears fraudulent

These tasks often require more than classification. They demand [[concepts/visual-reasoning|visual reasoning]], evidence aggregation, and domain awareness.

## Why they matter
Real-world fraud is rarely obvious. In scientific publishing, for example, deceptive evidence may be hidden in figures, images, textures, or layout patterns. A benchmark in this area should therefore reflect:

- realistic source material
- multiple fraud types
- fine-grained manipulation operations
- complex examples that resemble real investigations

This makes fraud forensics benchmarks useful for evaluating robustness, not just pattern matching.

## THEMIS as an example
The paper [[summaries/0024 - THEMIS - Towards Holistic Evaluation of MLLMs for Scientific Paper Fraud Forensics]] is a strong example of this benchmark category. It introduces THEMIS, a multi-task benchmark for scientific paper fraud forensics with:

- over 4,000 questions
- seven scenarios derived from authentic retracted-paper cases and synthetic data
- five fraud types
- 16 fine-grained manipulation operations
- a capability mapping to five core visual fraud reasoning skills

THEMIS shows why fraud forensics benchmarks must be holistic: even leading [[concepts/multimodal-large-language-models|multimodal large language models]] can struggle when fraud evidence is subtle, layered, and context-dependent.

## Design principles
Good fraud forensics benchmarks usually emphasize:

1. **Realism** — samples should resemble actual fraud cases.
2. **Diversity** — multiple fraud categories and manipulation styles.
3. **Granularity** — fine-grained labels for operations and evidence.
4. **Reasoning depth** — tasks should require explanation, not only prediction.
5. **Diagnostic value** — results should reveal specific model weaknesses.

## Related concepts
- [[concepts/visual-reasoning]]
- [[concepts/benchmark-design]]
- [[concepts/evaluation]]
- [[concepts/scientific-integrity]]
- [[concepts/multimodal-large-language-models]]

## Related summary
- [[summaries/0024 - THEMIS - Towards Holistic Evaluation of MLLMs for Scientific Paper Fraud Forensics]]
