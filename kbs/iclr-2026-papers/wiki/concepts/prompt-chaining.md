---
sources: [summaries/0044 - Understanding vs. Generation - Navigating Optimization Dilemma in Multimodal Models.md, summaries/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents.md, summaries/0016 - How Well Does GPT-4o Understand Vision? Evaluating Multimodal Foundation Models on Standard Computer Vision Tasks.md]
brief: A multi-step prompting method that decomposes tasks into chained outputs.
---

# Prompt Chaining

## Overview
Prompt chaining is a multi-step prompting strategy where one model output becomes input for the next step. Instead of asking a multimodal model to solve a complex task in a single pass, the task is decomposed into smaller intermediate prompts that gradually transform the input into the desired output.

This concept is especially useful when working with [[concepts/multimodal-foundation-models]] that are limited to text outputs but still need to handle structured or dense vision tasks. In the paper [[summaries/0016 - How Well Does GPT-4o Understand Vision? Evaluating Multimodal Foundation Models on Standard Computer Vision Tasks]], prompt chaining is used to make standard computer vision benchmarks compatible with API-only multimodal models.

## Why it matters
Many vision tasks require outputs that are not naturally text-based, such as:

- segmentation masks
- object detections
- depth estimates
- surface normals
- other structured spatial predictions

Prompt chaining provides a practical bridge between these tasks and models that can only return text. It enables standardized evaluation without requiring weight access or native structured decoding.

## How it works
A prompt chain typically breaks a task into stages such as:

1. **Interpretation** — identify relevant objects, regions, or attributes in the image.
2. **Intermediate reasoning** — refine the model's understanding through additional prompts.
3. **Translation** — convert the reasoning into a target text-compatible format.
4. **Aggregation or post-processing** — combine chain outputs into a final benchmarkable result.

In the source paper, this method is used to translate conventional vision benchmarks into API-compatible workflows so that proprietary models can be evaluated consistently.

## Key properties
### Strengths
- Makes closed or API-only models testable on standard vision benchmarks.
- Allows comparison across models with different native output formats.
- Can expose differences in robustness, reasoning, and prompt sensitivity.
- Helps evaluate [[concepts/vision-benchmarks]] beyond captioning or VQA.

### Limitations
- Performance can depend heavily on prompt design.
- Errors may accumulate across steps.
- Less capable models can be more sensitive to prompt variation.
- Chained prompting may understate or distort a model's true potential if the decomposition is poorly designed.

## Findings from the source document
The paper on GPT-4o and related multimodal models shows that prompt chaining is not just a technical workaround; it also influences measured performance. The authors report that:

- prompt-chaining techniques affect benchmark results
- stronger models are less sensitive to prompt variations
- semantic tasks are easier to express through chaining than geometric tasks
- reasoning models such as o3 show gains on geometric tasks when chaining is used

These findings suggest that prompt chaining is both an enabling method and an evaluation variable.

## Related concepts
- [[concepts/vision-benchmarks]] — standardized evaluations for computer vision tasks
- [[concepts/multimodal-foundation-models]] — general-purpose models that process images and text
- [[concepts/proprietary-model-evaluation]] — testing models accessible only through APIs
- [[concepts/prompt-engineering]] — designing prompts to improve model behavior
- [[concepts/vision-language-models]] — models that connect visual input with language output

## Practical takeaway
Use prompt chaining when a vision task must be adapted for a model that cannot directly emit the required structured output. It is especially valuable for cross-model comparisons, but the chain design should be treated as part of the benchmark itself.

## Source connection
This concept is directly illustrated in [[summaries/0016 - How Well Does GPT-4o Understand Vision? Evaluating Multimodal Foundation Models on Standard Computer Vision Tasks]], where prompt chaining is the core mechanism for converting standard vision problems into standardized, API-compatible benchmark tasks.

See also: [[summaries/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents]]

See also: [[summaries/0044 - Understanding vs. Generation - Navigating Optimization Dilemma in Multimodal Models]]