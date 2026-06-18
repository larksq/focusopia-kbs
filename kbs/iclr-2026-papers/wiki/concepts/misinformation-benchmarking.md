---
sources: [summaries/0034 - JailNewsBench - Multi-Lingual and Regional Benchmark for Fake News Generation under Jailbreak Attacks.md]
brief: Methods and benchmarks for measuring misinformation risk in models.
---

# Misinformation Benchmarking

## Definition
Misinformation benchmarking is the practice of evaluating systems—especially [[concepts/llm-safety|LLMs]]—for their ability to resist, generate, detect, or amplify false or misleading information under realistic conditions.

## Why it matters
Misinformation risk is not just about whether a model can produce false statements. It also depends on:

- the language used
- the region or culture being targeted
- the prompt style and adversarial strategy
- whether safeguards can be bypassed through [[concepts/jailbreak-attacks|jailbreak attacks]]

A useful benchmark must therefore measure both content harmfulness and the conditions under which harmful generation emerges.

## Core ideas
Misinformation benchmarking usually involves several design choices:

- **Regional coverage** — fake news often reflects local political, social, and cultural context.
- **Multilingual coverage** — safety behavior can vary by language.
- **Adversarial prompting** — jailbreaks test whether guardrails hold under attack.
- **Judge-based scoring** — automated or LLM-as-a-Judge evaluation can estimate harmfulness, plausibility, and policy violation.
- **Comparative evaluation** — benchmarks should reveal differences across models, topics, and geographies.

## What JailNewsBench adds
The paper [[summaries/0034 - JailNewsBench - Multi-Lingual and Regional Benchmark for Fake News Generation under Jailbreak Attacks]] is a strong example of misinformation benchmarking because it formalizes the problem as fake-news generation under attack.

Key contributions from that work include:

- 34 regions and 22 languages
- 5 jailbreak attacks
- 8 evaluation sub-metrics
- about 300k instances
- evaluation of 9 LLMs

The study found very high vulnerability in some settings, with a maximum attack success rate of 86.3% and a maximum harmfulness score of 3.5/5. It also showed that multilingual models can be less safe on English and U.S.-related topics than on other regions, highlighting uneven defenses across contexts.

## Related concerns
Misinformation benchmarking overlaps with:

- [[concepts/fake-news-generation|fake news generation]]
- [[concepts/llm-safety|LLM safety]]
- adversarial robustness
- content moderation evaluation
- cross-lingual and cross-regional bias analysis

## Takeaway
Good misinformation benchmarks must go beyond simple truthfulness checks and measure how well systems remain safe under adversarial, multilingual, and region-specific misuse scenarios.

## Related pages
- [[summaries/0034 - JailNewsBench - Multi-Lingual and Regional Benchmark for Fake News Generation under Jailbreak Attacks]]
- [[concepts/fake-news-generation]]
- [[concepts/jailbreak-attacks]]
- [[concepts/llm-safety]]