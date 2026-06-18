---
sources: [summaries/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents.md, summaries/0028 - Not Search, But Scan - Benchmarking MLLMs on Scan-Oriented Academic Paper Reasoning.md]
brief: Mapping claims to the exact supporting evidence in a source document.
---

# Evidence Localization

## Overview
Evidence localization is the task of identifying the exact passages, figures, tables, or sections in a document that support a claim or answer. In academic document reasoning, it is not enough to produce the right conclusion; a model must also point to the specific evidence that justifies it.

This concept is central to scan-oriented evaluation, where systems must inspect an entire paper and locate supporting or contradictory material across the document. It is closely related to [[concepts/academic-paper-reasoning]], [[concepts/scan-oriented-reasoning]], and [[concepts/multimodal-large-language-models]]. It also connects to information-seeking agents that must ground their responses in retrieved evidence rather than relying on memory alone.

## Why it matters
Evidence localization improves:
- **Verifiability**: humans can inspect whether the answer is grounded in the source
- **Debuggability**: errors can be traced to missing or incorrect evidence
- **Trustworthiness**: reasoning is more transparent than a bare answer
- **Benchmarking**: evaluation can measure not only correctness, but also grounding quality

In document understanding tasks, a system may answer correctly for the wrong reason. Evidence localization helps distinguish true reasoning from lucky guessing.

## In scan-oriented academic reasoning
The paper [[summaries/0028 - Not Search, But Scan - Benchmarking MLLMs on Scan-Oriented Academic Paper Reasoning]] presents **ScholScan**, a benchmark for scan-oriented academic paper reasoning that includes detailed evidence localization annotations.

In that setting, evidence localization serves two purposes:
1. **Grounding the answer** in the relevant parts of the paper
2. **Supporting cross-checking** across sections to detect inconsistencies or errors

ScholScan’s design emphasizes that researcher-style reading often requires scanning the whole paper and locating support spread across multiple places, rather than retrieving one isolated snippet.

## In information-seeking agents
The paper [[summaries/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents]] broadens the idea of evidence localization from static documents to interactive search behavior.

In **SeekBench**, the authors evaluate whether LLM search agents demonstrate:
- **Groundedness**: generating reasoning steps supported by observed evidence
- **Recovery**: reformulating searches when initial results are low quality
- **Calibration**: judging whether the available evidence is sufficient to answer

This makes evidence localization part of a larger concept of [[epistemic competence]]: the agent should not only find evidence, but also use it appropriately, recover when evidence is weak, and know when the evidence is enough. In this view, localization is not just about pointing to a span in a document; it is also about maintaining an evidence trail across search steps and intermediate reasoning.

## Related ideas
Evidence localization is often used together with:
- [[concepts/benchmarking]] for evaluating retrieval and reasoning systems
- [[concepts/reasoning-traces]] for explaining how a model arrived at an answer
- [[concepts/document-grounding]] for tying outputs back to source material
- [[concepts/retrieval-augmented-generation]] when retrieval is used to find candidate evidence
- [[concepts/epistemic-competence]] for evaluating whether agents reason responsibly with evidence

## Practical implication
For systems that analyze papers or search the web, evidence localization is a key step toward reliable assistants. It enables the transition from answering questions to **showing where the answer comes from**.

In advanced agent settings, it also becomes a diagnostic tool: if an agent cannot ground its steps, recover from weak results, or assess sufficiency, it may still produce plausible answers while behaving unreliably.

## Summary
Evidence localization is the process of mapping an answer back to the exact supporting evidence in a document or search trace, making reasoning more transparent, testable, and useful for academic paper analysis and information-seeking agents.