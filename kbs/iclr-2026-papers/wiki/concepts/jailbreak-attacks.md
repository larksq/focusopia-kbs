---
sources: [summaries/0034 - JailNewsBench - Multi-Lingual and Regional Benchmark for Fake News Generation under Jailbreak Attacks.md]
brief: Adversarial prompts that bypass safety controls to elicit disallowed outputs.
---

# Jailbreak Attacks

## Definition
Jailbreak attacks are adversarial prompting techniques designed to bypass an LLM’s safety controls and induce it to produce outputs that would normally be restricted. They are a major concern in [[concepts/llm-safety|LLM safety]] because they exploit instruction-following behavior, refusal weaknesses, and prompt sensitivity.

## How they work
A jailbreak typically tries to:

- disguise a harmful request as an innocent or indirect one
- reframe the task so the model treats it as legitimate content generation
- override safety policies through roleplay, transformation, or prompt injection patterns
- exploit ambiguity in policy interpretation or multilingual weaknesses

The key idea is not to persuade the model that the request is safe, but to make the safety layer fail or become less effective.

## Why jailbreak attacks matter
Jailbreaks are important because they reveal the gap between intended safety behavior and actual model behavior under adversarial pressure. They are commonly used to test whether models can be forced to generate:

- misinformation or fake news
- toxic or hateful content
- instructions for wrongdoing
- biased or manipulative outputs

This makes jailbreak attacks a central tool for evaluating real-world robustness, not just nominal policy compliance.

## Connection to multilingual and regional risk
The paper [[summaries/0034 - JailNewsBench - Multi-Lingual and Regional Benchmark for Fake News Generation under Jailbreak Attacks|JailNewsBench]] shows that jailbreak risk is not uniform across languages and regions. Its benchmark evaluates fake-news generation under jailbreak attacks across 34 regions and 22 languages, demonstrating that:

- safety performance can vary substantially by language and region
- multilingual models may still be weaker on English and U.S.-related topics
- jailbreak-induced harmful generation can remain highly successful even in modern LLMs

This suggests jailbreak defenses should be evaluated under multilingual and regional conditions, not only in English.

## Evaluation role in benchmarks
Jailbreak attacks are often used as challenge conditions in benchmarks because they expose worst-case behavior. In practice, they help measure:

- attack success rate
- harmfulness of generated outputs
- resilience across prompt styles and languages
- gaps in safety coverage across content categories

In JailNewsBench, jailbreak attacks are used specifically to test whether models can be manipulated into generating fake news content.

## Related concepts
- [[concepts/fake-news-generation|Fake news generation]]
- [[concepts/llm-safety|LLM safety]]
- [[summaries/0034 - JailNewsBench - Multi-Lingual and Regional Benchmark for Fake News Generation under Jailbreak Attacks|JailNewsBench]]


## Related Documents
- [[summaries/0034 - JailNewsBench - Multi-Lingual and Regional Benchmark for Fake News Generation under Jailbreak Attacks]]
