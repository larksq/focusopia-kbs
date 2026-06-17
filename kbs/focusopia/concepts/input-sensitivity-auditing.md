---
sources: [summaries/phi-former-interactions-573b9ce5.md, summaries/llm-advice-collapse-6039b422.md]
brief: Testing whether outputs change for the right inputs and reasons.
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

# Input Sensitivity Auditing

Input sensitivity auditing is the practice of testing whether a model's outputs meaningfully change in response to each relevant input feature. Instead of judging only whether an LLM gives a plausible answer, this approach asks a deeper question: **which variables actually matter to the model's decision, and by how much?**

This concept is especially important in high-stakes settings where correct behavior depends on individualized reasoning rather than generic pattern matching. In such settings, a model can appear helpful while still relying on only a small subset of cues. It also matters in multilingual and cross-lingual deployments, where the same prompt can produce different behavior depending on the input language rather than the underlying content.

## Why it matters

A model that ignores important inputs may produce advice or classifications that are:

- overly simplistic,
- biased toward a dominant proxy variable,
- weakly personalized,
- sensitive to irrelevant prompt wording or language choice,
- and unsafe in regulated or consequential domains.

Input sensitivity auditing helps reveal whether the model is truly integrating context or merely exhibiting [[concepts/heuristic-collapse]]. It also helps detect when model behavior is stable in one language but drifts in another, which is a different failure mode from ordinary feature neglect.

## Core idea

The central question is not just:

- “Is the answer good?”

but also:

- “Did the answer change for the right reasons?”
- “Which inputs drove the output?”
- “Are important factors being ignored?”
- “Does changing the language of the prompt alter the decision?”
- “Is the model calibrated consistently across languages and contexts?”

This makes input sensitivity auditing a complementary method to standard evaluation, because output quality alone can hide brittle reasoning. A model can score well on aggregate metrics while still being unstable under prompt-language shifts or unevenly responsive to specific inputs.

## Connection to the source documents

In [[summaries/llm-advice-collapse-6039b422]], Ross and Lo study LLM investment advice and show that allocation decisions are largely determined by self-reported risk tolerance, while other client factors have minimal influence. Their result motivates input sensitivity auditing as a necessary check for advisory systems.

That paper shows that:

- frontier LLMs can reduce a complex financial decision to a narrow heuristic,
- web search only partially reduces the problem,
- and model scale alone does not guarantee individualized reasoning.

In [[summaries/systematic-investing-trading-and-market-analysis__0118__cross-lingual-stability-and-bias-in-instruction-tuned-language-models-for-humani]], Nemkova et al. extend the same general concern into multilingual humanitarian NLP. Their benchmark shows that instruction-aligned models remain more stable across languages than open-weight models, while open-weight systems show stronger prompt-language sensitivity and calibration drift. That result broadens input sensitivity auditing beyond feature-level personalization: the “input” to audit may include the language itself, not just task variables.

Together, these studies show that input sensitivity auditing is useful for detecting both:

- **feature sensitivity problems** — where the model ignores relevant user-specific variables, and
- **cross-lingual sensitivity problems** — where the model's outputs shift for reasons tied to prompt language rather than task content.

## What to inspect

Common auditing questions include:

- Which input features dominate the prediction?
- Are some inputs effectively ignored?
- Does changing one factor at a time alter the response appropriately?
- Do correlated proxies overpower more relevant but subtler variables?
- Are model decisions stable across paraphrases or small context shifts?
- Do translations or language switches preserve the same decision boundary?
- Is calibration consistent across typologically distant or low-resource languages?

## Methods and signals

Input sensitivity audits often look for:

- **feature ablation effects** — removing an input should change the output if the input matters;
- **counterfactual prompts** — small edits should produce logically appropriate changes;
- **language swaps** — the same meaning should not trigger a different judgment;
- **calibration checks** — confidence should remain appropriate across conditions;
- **bias measurements** — whether one prompt language systematically favors or suppresses a label.

In multilingual settings, metrics such as Calibration Deviation (CD), Decision Bias (B), Language Robustness Score (LRS), and Language Stability Score (LSS) can be treated as auditing tools for language-level sensitivity. These measures help identify whether a system is robust to translation and prompt-language variation, not just accurate on a pooled benchmark.

## Practical uses

Input sensitivity auditing is useful for:

- financial advice systems,
- medical triage assistants,
- legal and compliance copilots,
- personalized recommendation engines,
- multilingual humanitarian classification systems,
- and any LLM deployed as an advisor or decision support tool.

In these domains, the goal is not simply to generate fluent answers, but to ensure the model responds to the correct evidence, context, and language conditions.

## Related concepts

- [[concepts/heuristic-collapse]]
- [[concepts/llm-advisors]]
- [[concepts/financial-advice-personalization]]
- [[concepts/web-search-augmentation]]
- [[concepts/model-evaluation]]
- [[concepts/multilingual-evaluation]]
- [[concepts/calibration-drift]]
- [[concepts/cross-lingual-robustness]]

## Takeaway

Input sensitivity auditing is a safeguard against superficial intelligence: it checks whether a model's apparent reasoning actually depends on the information that should matter, including the language and context in which that information is presented.

See also: [[summaries/phi-former-interactions-573b9ce5]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0127__tracer-a-forensic-framework-for-detecting-fraudulent-speedruns-from-game-replays]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0138__refining-critical-thinking-in-llm-code-generation-a-faulty-premise-based-evaluat]]