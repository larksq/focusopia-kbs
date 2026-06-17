---
sources: [summaries/coding-agent-drivers-7e676b42.md]
brief: A prompting pattern where a model critiques and revises its own answer before finalizing.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-1613
  - focusopia/cluster/society-5-0-1973
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/society-5-0-2239
---

# Prompt Self-Critique

Prompt self-critique is a prompting pattern in which an LLM evaluates, identifies weaknesses in, and revises its own output before returning a final answer. The goal is to improve accuracy, completeness, structure, and instruction adherence without requiring a separate human review step.

This concept appears in [[summaries/systematic-investing-trading-and-market-analysis__0065__the-prompt-engineering-report-distilled-quick-start-guide-for-life-sciences]] as one of the six core techniques distilled from a larger prompt-engineering taxonomy. It is also reinforced by [[summaries/systematic-investing-trading-and-market-analysis__0138__refining-critical-thinking-in-llm-code-generation-a-faulty-premise-based-evaluat]], which shows that many models still struggle to detect faulty premises on their own.

## Why it matters

Self-critique is useful when the first pass is likely to be incomplete, overly confident, or poorly structured. It helps the model:

- catch obvious omissions
- notice contradictions or unsupported claims
- tighten formatting and style
- reduce hallucinations by forcing a second look
- improve outputs in multi-step or high-stakes tasks
- verify user assumptions before committing to an answer

This makes it especially relevant for research workflows, where quality often matters more than raw speed, and for code generation tasks where faulty premises can lead to cascading errors.

## How it works

A typical self-critique workflow has three phases:

1. **Draft** — the model produces an initial response.
2. **Review** — the model critiques that response against explicit criteria.
3. **Revise** — the model produces a corrected or improved final answer.

The critique step can be brief or detailed, but it should be anchored to a clear rubric. For example, the prompt may ask the model to check for factual gaps, missing steps, formatting errors, unsupported reasoning, or mistaken assumptions in the user prompt.

In the context of code generation, this means the model should not only inspect its own output, but also question whether the premise driving the solution is valid in the first place. The FPBench paper shows that when premises are faulty, many LLMs rely too heavily on explicit prompts for error detection and exhibit limited self-scrutiny.

## Key details from the source document

The source paper frames self-criticism as one of six practical techniques for life sciences prompting, alongside [[concepts/zero-shot-prompting]], [[concepts/few-shot-prompting]], [[concepts/thought-generation]], [[concepts/ensembling]], and [[concepts/decomposition]]. It presents self-critique as a way to make LLM use more systematic and reliable in tasks such as:

- literature summarization
- data extraction
- editorial and writing assistance

The newer FPBench study extends this idea into code generation by showing that premise checking is a distinct capability. Its findings suggest that self-critique is not just about polishing an answer after the fact; it is also about detecting whether the request itself rests on a faulty assumption. The benchmark identifies three categories of faulty premises and finds that they trigger different defect patterns, implying that robust self-critique may need to be premise-aware rather than purely output-aware.

The paper also emphasizes that prompting should be adapted to the model being used. Self-critique is often more effective when the model can reflect well on its own output, but it still benefits from explicit constraints and a clear task description.

## Strengths

- Improves output quality without requiring a second model
- Encourages more careful reasoning and self-checking
- Helps with instruction-following and formatting consistency
- Useful for tasks where errors are easy to introduce but costly to miss
- Can surface invalid premises before they are baked into code or analysis

## Limitations

- The model may miss its own mistakes or confidently reinforce them
- Extra critique steps can add latency and token usage
- Self-critique is not a substitute for external verification in high-stakes settings
- If the rubric is vague, the critique may become superficial
- Models may still fail to detect faulty premises unless the prompt makes error-checking explicit

## Best practices

- Ask for critique against specific criteria instead of generic reflection
- Separate draft, critique, and revision steps clearly
- Use it for tasks where structure, completeness, or consistency matter
- Add an explicit check for assumptions, premises, and hidden dependencies
- Combine with [[concepts/decomposition]] for complex tasks
- Combine with [[concepts/ensembling]] when robustness matters
- Do not rely on self-critique as the only guardrail for factual accuracy
- For code generation, ask the model to verify the problem statement before writing code

## Related concepts

- [[concepts/prompt-engineering]]
- [[concepts/thought-generation]]
- [[concepts/ensembling]]
- [[concepts/decomposition]]
- [[concepts/reliability-and-hallucination-mitigation]]
- [[concepts/research-workflows]]
- [[concepts/life-sciences-llms]]
- [[concepts/llm-evaluation]]
- [[concepts/hallucination-risk]]
- [[concepts/reasoning-models]]
- [[concepts/code-generation]]

See also: [[summaries/coding-agent-drivers-7e676b42]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0109__making-llms-reliable-when-it-matters-most-a-five-layer-architecture-for-high-sta]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0128__generative-ai-as-a-safety-net-for-survey-question-refinement]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0133__don-t-think-twice-over-reasoning-impairs-confidence-calibration]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0138__refining-critical-thinking-in-llm-code-generation-a-faulty-premise-based-evaluat]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0167__mathematical-language-models-a-survey]]